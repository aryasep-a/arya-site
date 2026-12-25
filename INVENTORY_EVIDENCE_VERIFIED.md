# Inventaris Bukti Terverifikasi (Gabungan Audit #1 & Audit #2)

Tanggal konsolidasi: 21 Desember 2026
Pemilik: Arya Septian Anggara (Arya) · GitHub: aryasep-a · Domain: aryaseptian.my.id

## Proyek PROVEN / LIVE

### Kawi-100M, Kawi-20M, dan Demo

- Repository: https://github.com/aryasep-a/Kawi-100M
- Base v0.5.0: https://huggingface.co/KawiLM/kawi-100m (181 unduhan tercatat)
- Instruct v1.0.0: https://huggingface.co/KawiLM/kawi-100m-instruct
- Demo: https://aryaseptian.my.id/kawi-demo
- Arsitektur decoder-only PyTorch: RMSNorm, RoPE, SwiGLU, GQA.
- 100,1 juta parameter; 10.000 langkah pretraining; 5,24 miliar token training.
- Vocabulary 32.000 token, byte-level BPE.
- Final validation loss 2,3052; held-out eval loss 2,3367; BPB 0,8909 → 0,8564.
- HumanEval pass@1 0,0%; MBPP pass@1 0,39%; MMLU engineering 26,18%.
- Instruct v1.0.0 diuji pada 48 golden prompt: indonesian_rate 0,3333, format_rate 0,1, safety_rate 0,5; model masih sering repetitif.
- Checkpoint Kawi-20M a0–a6 menjadi baseline sebelum skala 100M; checkpoint a0 tercatat 934 unduhan.
- Export: safetensors, ONNX, GGUF.

### kawi-corpus

- Dataset: https://huggingface.co/datasets/KawiLM/kawi-corpus
- 11.729.405.914 token train + validation; 12.090.720 dokumen; 44,45 GB teks mentah.
- 12 bagian utama; shard binary uint16; vocabulary 32.000 token.
- Pipeline: integrasi sumber upstream → cleaning/filtering → deduplication → decontamination → FIM untuk kode → tokenisasi → sharding.
- Lisensi kompilasi ODC-By 1.0; ketentuan sumber upstream tetap berlaku.

### Website portofolio

Website publik merupakan bukti frontend engineering, pengujian Playwright, SEO teknis, dan deployment Vercel.

## Lab / eksperimen

### Nolra — ACTIVE WIP

- Repository: https://github.com/NolraLM/Nolra
- Dataset: https://huggingface.co/datasets/openfloop/nolra-corpus dan https://huggingface.co/datasets/openfloop/nolra-raw
- Pipeline Polars streaming; target 50B raw token ID-dominan pada infrastruktur gratis Kaggle + Hugging Face.
- Deduplication, decontamination, state idempoten di disk, retry/rate-limit handling.
- Tes yang tercatat: tests/test_done_check.py.
- Belum ada bobot model.

### Kawi-200M — PLANNING

- Repository: https://github.com/aryasep-a/Kawi-200M (DIHAPUS 2026-12-25 — proyek di-reset)
- Dokumen: docs/PLAN.md (fase 0–4) dan docs/DECISIONS.md.
- Rencana model chat Indonesia fresh-start 200M parameter dengan target indonesian_rate ≥ 0,8.
- Belum ada corpus, tokenizer, atau bobot model baru.

## Tidak boleh diklaim

Jangan pajang kawi-learn, kawi-notes, Aether Tools, NEXORA AI, bot Telegram/musik, Roblox/Lua, HTML utilities, multi-GPU training, advanced RLHF, atau prompt engineering sebagai skill utama.

## Kontak

- Email: aryasep.anggara@gmail.com
- GitHub: https://github.com/aryasep-a
- Discord: aryaseptian.a
- Instagram: https://instagram.com/aryasptn.a
- Reddit: https://www.reddit.com/u/aryasep-a
- Telegram: https://t.me/aryaseptian
