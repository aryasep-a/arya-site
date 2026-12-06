// kawi-tiny live demo — real numpy inference via /api/demo (no AI API).
// Wrong output? The user's correction is stored as a training sample
// via /api/learn ("support kawi").
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;

export function initDemo(): void {
  const promptIn = $('demo-prompt') as HTMLInputElement | null;
  const go = $('demo-go') as HTMLButtonElement | null;
  const out = $('demo-out');
  const actions = $('demo-actions');
  const fixBox = $('demo-fix') as HTMLTextAreaElement | null;
  const sendFix = $('demo-send-fix') as HTMLButtonElement | null;
  if (!promptIn || !go || !out || !actions || !fixBox || !sendFix) return;

  const elPrompt: HTMLInputElement = promptIn;
  const elGo: HTMLButtonElement = go;
  const elOut: HTMLElement = out;
  const elActions: HTMLElement = actions;
  const elFix: HTMLTextAreaElement = fixBox;
  const elSend: HTMLButtonElement = sendFix;

  let lastPrompt = '';
  let lastOutput = '';

  elGo.addEventListener('click', run);
  elPrompt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') run();
  });

  async function run(): Promise<void> {
    const prompt = elPrompt.value.trim();
    if (!prompt) return;
    elGo.disabled = true;
    lastPrompt = prompt;
    elOut.innerHTML = `<span class="src">&gt; ${escapeHtml(prompt)}</span><br/>`;
    elOut.classList.add('waiting');
    elOut.scrollTop = elOut.scrollHeight;
    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, max_tokens: 48, temperature: 0.7 }),
      });
      const data = (await res.json()) as { text?: string; out_tokens?: number; ms?: number; error?: string };
      if (!res.ok || data.error) throw new Error(data.error || 'error');
      lastOutput = data.text || '';
      elOut.innerHTML =
        `<span class="src">&gt; ${escapeHtml(prompt)}</span>` +
        escapeHtml(lastOutput) +
        `<br/><br/><span style="color:var(--muted)">[${data.out_tokens ?? 0} tokens · ${data.ms ?? 0} ms]</span>`;
      elActions.hidden = false;
    } catch {
      elOut.innerHTML += `<br/><span style="color:var(--warm)">demo temporarily unavailable — try again.</span>`;
    } finally {
      elOut.classList.remove('waiting');
      elGo.disabled = false;
    }
  }

  elSend.addEventListener('click', async () => {
    const correction = elFix.value.trim();
    if (!correction) return;
    elSend.disabled = true;
    elSend.textContent = 'saving…';
    try {
      const res = await fetch('/api/learn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: lastPrompt, kawiOutput: lastOutput, correction }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || String(res.status));
      elFix.value = '';
      elActions.hidden = true;
      elOut.innerHTML += `<br/><span style="color:var(--success)">✓ correction saved — kawi thanks you.</span>`;
    } catch (e) {
      const msg = String((e as Error).message || '');
      const clientError = /^(400|403|413)/.test(msg);
      elOut.innerHTML += `<br/><span style="color:var(--warm)">` +
        (clientError
          ? `correction not saved — check your input and try again.`
          : `service is temporarily down — your correction wasn't lost, please retry.`) +
        `</span>`;
    } finally {
      elSend.disabled = false;
      elSend.textContent = 'support kawi';
    }
  });
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] || c);
}
