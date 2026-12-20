import { CSP } from "./csp";

// Kawi-100M live demo (transformers.js in-browser).
// HTML sumber: kawi-demo/index.html (repo Kawi); CSP scoped karena halaman ini
// memuat script dari cdn.jsdelivr.net dan mengunduh bobot dari huggingface.co.
const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Kawi-100M — Live Demo</title>
<style>
  :root { --bg:#0d0f14; --card:#151823; --line:#262b3a; --txt:#e8eaf2; --dim:#9aa1b5; --acc:#8b5cf6; }
  * { box-sizing:border-box; }
  body { margin:0; font:15px/1.6 ui-sans-serif,system-ui,sans-serif; background:var(--bg); color:var(--txt); display:flex; justify-content:center; padding:24px 16px; }
  .card { width:min(720px,100%); background:var(--card); border:1px solid var(--line); border-radius:14px; padding:24px; }
  h1 { font-size:20px; margin:0 0 4px; }
  .sub { color:var(--dim); font-size:13px; margin:0 0 18px; }
  .sub b { color:var(--txt); }
  label { display:block; font-size:12px; letter-spacing:.08em; color:var(--dim); margin:14px 0 6px; }
  textarea { width:100%; min-height:84px; background:#0d0f14; color:var(--txt); border:1px solid var(--line); border-radius:10px; padding:12px; font:inherit; resize:vertical; }
  .row { display:flex; gap:10px; align-items:center; margin-top:14px; flex-wrap:wrap; }
  button { background:var(--acc); color:#fff; border:0; border-radius:10px; padding:10px 20px; font:600 14px inherit; cursor:pointer; }
  button:disabled { opacity:.5; cursor:default; }
  select { background:#0d0f14; color:var(--txt); border:1px solid var(--line); border-radius:8px; padding:8px 10px; font:inherit; }
  .status { color:var(--dim); font-size:13px; }
  .out { margin-top:16px; padding:14px; background:#0d0f14; border:1px solid var(--line); border-radius:10px; min-height:70px; white-space:pre-wrap; word-break:break-word; font-size:14px; }
  .out .cursor { animation: blink 1s steps(2) infinite; }
  @keyframes blink { 50% { opacity:0; } }
  .presets { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
  .presets button { background:#0d0f14; border:1px solid var(--line); color:var(--dim); font-weight:400; padding:6px 12px; border-radius:8px; font-size:12px; }
  .presets button:hover { color:var(--txt); border-color:var(--acc); }
  footer { margin-top:18px; font-size:12px; color:var(--dim); }
  a { color:var(--acc); text-decoration:none; }
</style>
</head>
<body>
<div class="card">
  <h1>Kawi-100M — Live Demo</h1>
  <p class="sub">LLM bilingual (Indonesia/Inggris) 100M parameter, dilatih <b>100% dari nol</b> —
  tanpa bobot pretrained, tanpa distilasi. Model berjalan <b>sepenuhnya di browser Anda</b>
  (transformers.js + WebAssembly): tidak ada data yang dikirim ke server.
  Ini base model, eksperimental — keluaran bisa melanjutkan teks alih-alih menjawab.</p>

  <label>PROMPT</label>
  <textarea id="prompt" placeholder="Tulis sesuatu…">Ibu kota Indonesia adalah</textarea>
  <div class="presets">
    <button data-p="Ibu kota Indonesia adalah">ID · ibu kota</button>
    <button data-p="def fibonacci(n):">kode · fibonacci</button>
    <button data-p="The capital of Indonesia is">EN · capital</button>
    <button data-p="Resep membuat nasi goreng:">ID · resep</button>
    <button data-p="Pantai Bali terkenal karena">ID · pantai</button>
  </div>

  <div class="row">
    <select id="maxtok"><option value="48">48 token</option><option value="96" selected>96 token</option><option value="160">160 token</option></select>
    <button id="run" disabled>Memuat model…</button>
    <span class="status" id="status">inisialisasi…</span>
  </div>

  <div class="out" id="out">Keluaran akan muncul di sini.</div>
  <footer>Bobot: <a href="https://huggingface.co/KawiLM/kawi-100m" target="_blank" rel="noreferrer">KawiLM/kawi-100m</a> (Apache-2.0) ·
  Pipeline: <a href="https://github.com/aryasep-a/Kawi" target="_blank" rel="noreferrer">github.com/aryasep-a/Kawi</a> ·
  Arsitektur: Llama-style (RMSNorm, RoPE, SwiGLU, GQA), BPE 32K</footer>
</div>

<script type="module">
  const $ = (id) => document.getElementById(id);
  const status = $("status"), runBtn = $("run"), out = $("out"), promptEl = $("prompt");
  let generator = null, generating = false;

  for (const b of document.querySelectorAll(".presets button")) {
    b.addEventListener("click", () => { promptEl.value = b.dataset.p; });
  }

  status.textContent = "memuat transformers.js…";
  try {
    const { pipeline } = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5");
    status.textContent = "mengunduh bobot (~100MB, sekali saja — tersimpan di cache browser)…";
    generator = await pipeline("text-generation", "KawiLM/kawi-100m", { dtype: "q8" });
    status.textContent = "siap — model jalan lokal di device Anda";
    runBtn.textContent = "Generate";
    runBtn.disabled = false;
  } catch (err) {
    status.textContent = "gagal memuat model: " + (err?.message ?? err);
    return;
  }

  runBtn.addEventListener("click", async () => {
    if (generating) return;
    const prompt = promptEl.value.trim();
    if (!prompt) return;
    generating = true;
    runBtn.disabled = true;
    out.innerHTML = "";
    const span = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "cursor"; cursor.textContent = "▌";
    out.append(span, cursor);
    try {
      const streamer = {
        token_callback_function(t) {
          span.textContent += t;
          out.scrollTop = out.scrollHeight;
        },
        finally() { cursor.remove(); },
      };
      await generator(prompt, {
        max_new_tokens: Number($("maxtok").value),
        do_sample: true,
        temperature: 0.8,
        repetition_penalty: 1.35,
        streamer,
      });
    } catch (err) {
      status.textContent = "error: " + (err?.message ?? err);
    }
    if (cursor.isConnected) cursor.remove();
    status.textContent = "selesai · dieksekusi lokal di browser";
    generating = false;
    runBtn.disabled = false;
  });
</script>
</body>
</html>
`;

export async function GET() {
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": CSP,
      "x-content-type-options": "nosniff",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
