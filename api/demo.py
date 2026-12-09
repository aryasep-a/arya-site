"""Kawi demo — real model inference (numpy, no torch, no third-party AI API).

Loads kawi-20m-a0 weights from the private HF repo on cold start (cached per
instance), runs a verified numpy forward pass (bit-accurate vs torch, max
diff 1e-5), greedy/sampled continuation.

POST /api/demo  { "prompt": "...", "max_tokens": 48, "temperature": 0.7 }
-> { "text": "...", "tokens": N, "ms": N }
"""
from __future__ import annotations

import io
import json
import os
import time
import urllib.request

import numpy as np

MODEL_REPO = "KawiLM/kawi-20m-ckpt-a0"
WEIGHTS_FILE = "weights_fp16.npz"
CONFIG_FILE = "demo_config.json"
max_duration = 60  # matches vercel.json functions config (audit2: was 30 here, 60 there)

_state: dict = {}
_RATE: dict = {}
RATE_LIMIT = 30        # runs per window per IP (audit2: demo had no throttling at all)
RATE_WINDOW = 300.0    # 5 minutes, matches the concierge's window


def _rate_ok(ip: str) -> bool:
    now = time.time()
    hits = [t for t in _RATE.get(ip, []) if now - t < RATE_WINDOW]
    if len(hits) >= RATE_LIMIT:
        _RATE[ip] = hits
        return False
    hits.append(now)
    _RATE[ip] = hits
    return True


def _origin_ok(request) -> bool:
    """Same-origin enforcement like api/chat.js and api/learn.js (audit2 fix).

    Server-to-server callers have no Origin and are also rejected — the demo is
    a browser feature of this site, not a public API.
    """
    origin = request.headers.get("origin", "")
    try:
        return bool(origin) and __import__("urllib.parse", fromlist=["urlparse"]).urlparse(origin).netloc == "aryaseptian.my.id"
    except ValueError:
        return False


def _hf_url(repo: str, fname: str) -> str:
    return f"https://huggingface.co/{MODEL_REPO}/resolve/main/{fname}"


def _fetch(fname: str, cache_path: str) -> bytes:
    if os.path.exists(cache_path):
        with open(cache_path, "rb") as f:
            return f.read()
    req = urllib.request.Request(_hf_url(MODEL_REPO, fname))
    tok = os.environ.get("HF_TOKEN", "")
    if tok:
        req.add_header("Authorization", f"Bearer {tok}")
    with urllib.request.urlopen(req, timeout=50) as r:
        data = r.read()
    try:
        with open(cache_path, "wb") as f:
            f.write(data)
    except OSError:
        pass
    return data


# ---------------- numpy model (verified vs torch) ----------------

def rmsnorm(x, w, eps):
    return (x / np.sqrt(np.mean(x * x, axis=-1, keepdims=True) + eps)) * w


def _rope_tables(head_dim, seq_len, theta):
    inv = 1.0 / (theta ** (np.arange(0, head_dim, 2, dtype=np.float32) / head_dim))
    t = np.arange(seq_len, dtype=np.float32)
    freqs = np.outer(t, inv)
    return np.cos(freqs), np.sin(freqs)


def apply_rope(x, cos, sin):
    d = x.shape[-1] // 2
    x1, x2 = x[..., :d], x[..., d:]
    c, s = cos[None, :, :], sin[None, :, :]
    return np.concatenate([x1 * c - x2 * s, x1 * s + x2 * c], axis=-1)


def _softmax(x, axis=-1):
    x = x - x.max(axis=axis, keepdims=True)
    e = np.exp(x)
    return e / e.sum(axis=axis, keepdims=True)


class KawiNumpy:
    def __init__(self, weights: dict, cfg: dict):
        self.w = {k: v.astype(np.float32) for k, v in weights.items()}
        self.cfg = cfg
        self.hd = cfg["dim"] // cfg["n_heads"]
        self.cos, self.sin = _rope_tables(self.hd, cfg["max_seq_len"], cfg["rope_theta"])
        self.tied = cfg.get("tie_embeddings", True) and "lm_head.weight" not in self.w
        self.layers = list(range(cfg["n_layers"]))

    def _lm_head(self, x):
        if self.tied:
            return x @ self.w["embed_tokens.weight"].T
        return x @ self.w["lm_head.weight"].T

    def logits(self, tokens, pos, kcache=None):
        w, cfg = self.w, self.cfg
        x = w["embed_tokens.weight"][np.asarray(tokens, dtype=np.int64)]
        T = x.shape[0]
        cos, sin = self.cos[pos:pos + T], self.sin[pos:pos + T]
        n_h, n_kv, hd = cfg["n_heads"], cfg["n_kv_heads"], self.hd
        rep = n_h // n_kv
        for li in self.layers:
            p = f"layers.{li}."
            h = rmsnorm(x, w[p + "input_layernorm.weight"], cfg["norm_eps"])
            q = (h @ w[p + "self_attn.q_proj.weight"].T).reshape(T, n_h, hd).transpose(1, 0, 2)
            k = (h @ w[p + "self_attn.k_proj.weight"].T).reshape(T, n_kv, hd).transpose(1, 0, 2)
            v = (h @ w[p + "self_attn.v_proj.weight"].T).reshape(T, n_kv, hd).transpose(1, 0, 2)
            q, k = apply_rope(q, cos, sin), apply_rope(k, cos, sin)
            if kcache is not None:
                if kcache[li][0] is not None:
                    k = np.concatenate([kcache[li][0], k], axis=1)
                    v = np.concatenate([kcache[li][1], v], axis=1)
                kcache[li][0], kcache[li][1] = k, v
            if rep > 1:
                k, v = np.repeat(k, rep, axis=0), np.repeat(v, rep, axis=0)
            att = q @ k.transpose(0, 2, 1) / np.sqrt(hd).astype(np.float32)
            if T > 1:
                S = att.shape[-1]
                mask = np.triu(np.ones((T, S), dtype=bool), k=S - T + 1)
                att = np.where(mask, -1e30, att)
            att = _softmax(att, axis=-1)
            y = (att @ v).transpose(1, 0, 2).reshape(T, -1)
            x = x + y @ w[p + "self_attn.o_proj.weight"].T
            h = rmsnorm(x, w[p + "post_attention_layernorm.weight"], cfg["norm_eps"])
            gate = h @ w[p + "mlp.gate_proj.weight"].T
            up = h @ w[p + "mlp.up_proj.weight"].T
            silu = gate / (1.0 + np.exp(-gate))
            x = x + (silu * up) @ w[p + "mlp.down_proj.weight"].T
        x = rmsnorm(x[-1:], w["norm.weight"], cfg["norm_eps"])
        return self._lm_head(x)

    def generate(self, tokens, max_new, temperature=0.7, eos_ids=(2, 6), seed=0):
        rng = np.random.default_rng(seed)
        kc = [[None, None] for _ in self.layers]
        out = []
        logits = self.logits(tokens, 0, kc)
        pos = len(tokens)
        last = logits[-1]
        for _ in range(max_new):
            if temperature <= 0.05:
                nxt = int(np.argmax(last))
            else:
                probs = _softmax(last / temperature)
                nxt = int(rng.choice(len(probs), p=probs))
            if nxt in eos_ids:
                break
            out.append(nxt)
            last = self.logits([nxt], pos - 1, kc)[0]
            pos += 1
        return out


def _get_model():
    if "model" not in _state:
        cfg = json.loads(_fetch(CONFIG_FILE, "/tmp/kawi_cfg.json").decode())
        npz = np.load(io.BytesIO(_fetch(WEIGHTS_FILE, "/tmp/kawi_weights.npz")))
        _state["model"] = KawiNumpy({k: npz[k] for k in npz.files}, cfg)
        _state["cfg"] = cfg
    return _state["model"], _state["cfg"]


def _get_tokenizer():
    if "tok" not in _state:
        from tokenizers import Tokenizer
        _state["tok"] = Tokenizer.from_str(
            _fetch("tokenizer.json", "/tmp/kawi_tokenizer.json").decode()
        )
    return _state["tok"]


def handler(request):
    t0 = time.time()
    if request.method == "OPTIONS":
        return {"statusCode": 204, "headers": _cors()}
    if not _origin_ok(request):
        return _json({"error": "forbidden origin"}, 403)
    ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or "unknown"
    if not _rate_ok(ip):
        return _json({"error": "rate limited — max 30 runs per 5 minutes"}, 429)
    # body cap: reject oversized payloads before parsing (bad input = 4xx, not 503)
    if len(request.body or b"") > 16384:
        return _json({"error": "payload too large"}, 413)
    try:
        body = json.loads(request.body or "{}")
        if not isinstance(body, dict):
            return _json({"error": "body must be a JSON object"}, 400)
        prompt = str(body.get("prompt", ""))[:400]
        max_new = min(int(body.get("max_tokens", 48)), 64)
        temperature = min(max(float(body.get("temperature", 0.7)), 0.05), 1.2)
        seed = int(body.get("seed", int(time.time()) % 2**31))
        if not prompt.strip():
            return _json({"error": "empty prompt"}, 400)
        model, _ = _get_model()
        tok = _get_tokenizer()
        ids = tok.encode(prompt).ids[:512]
        out_ids = model.generate(ids, max_new, temperature, seed=seed)
        text = tok.decode(out_ids)
        return _json({
            "text": text,
            "prompt_tokens": len(ids),
            "out_tokens": len(out_ids),
            "ms": int((time.time() - t0) * 1000),
        })
    except (ValueError, TypeError):
        # malformed input (bad JSON, wrong types) is a client error
        return _json({"error": "invalid request body"}, 400)
    except Exception as e:  # noqa: BLE001 — generic error, no internals leaked
        print("demo error:", repr(e))
        return _json({"error": "demo temporarily unavailable"}, 503)


def _cors():
    return {
        "Access-Control-Allow-Origin": "https://aryaseptian.my.id",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
    }


def _json(obj, code=200):
    return {"statusCode": code, "headers": {"Content-Type": "application/json", **_cors()}, "body": json.dumps(obj)}


# --- WSGI entrypoint (Vercel python runtime requires ASGI or WSGI) ---
class _Req:
    def __init__(self, environ):
        self.method = environ.get("REQUEST_METHOD", "GET")
        length = int(environ.get("CONTENT_LENGTH") or 0)
        self.body = environ["wsgi.input"].read(length) if length else b""
        self.headers = {k[5:].replace("_", "-").lower(): v
                        for k, v in environ.items() if k.startswith("HTTP_")}


def app(environ, start_response):  # WSGI
    req = _Req(environ)
    try:
        result = handler(req)
    except Exception as e:  # noqa: BLE001
        print("demo wsgi error:", repr(e))
        result = _json({"error": "demo temporarily unavailable"}, 503)
    status = f"{result['statusCode']} OK"
    headers = [(k, v) for k, v in result["headers"].items()]
    start_response(status, headers)
    return [result["body"].encode()]
