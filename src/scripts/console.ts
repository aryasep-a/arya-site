// Console chat. Input is rendered via textContent (no HTML injection).
// History kept short; server enforces length caps and rate limiting too.
const history: { role: 'user' | 'assistant'; content: string }[] = [];
let busy = false;

function add(out: HTMLElement, cls: string, who: string, text: string): HTMLElement {
  const d = document.createElement('div');
  d.className = 'msg ' + cls;
  const whoEl = document.createElement('div');
  whoEl.className = 'who';
  whoEl.textContent = who;
  const bodyEl = document.createElement('div');
  bodyEl.className = 'body';
  bodyEl.textContent = text;
  d.append(whoEl, bodyEl);
  out.appendChild(d);
  out.scrollTop = out.scrollHeight;
  return d;
}

export function initConsole(): void {
  const out = document.getElementById('out');
  const input = document.getElementById('in') as HTMLInputElement | null;
  const sendBtn = document.getElementById('send') as HTMLButtonElement | null;
  if (!out || !input || !sendBtn) return;

  async function send() {
    if (busy) return;
    const q = input!.value.trim().slice(0, 500);
    if (!q) return;
    input!.value = '';
    add(out!, 'user', 'you', q);
    const pending = add(out!, 'ai', 'concierge', '…');
    busy = true;
    sendBtn!.disabled = true;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...history, { role: 'user', content: q }] }),
      });
      const d = await r.json();
      if (r.ok && d.reply) {
        pending.querySelector('.body')!.textContent = d.reply;
        history.push({ role: 'user', content: q });
        history.push({ role: 'assistant', content: d.reply });
        while (history.length > 12) history.shift();
      } else {
        pending.className = 'msg system';
        pending.querySelector('.body')!.textContent = d.error || 'request failed — try again later';
      }
    } catch {
      pending.className = 'msg system';
      pending.querySelector('.body')!.textContent = 'network error — check your connection';
    } finally {
      busy = false;
      sendBtn!.disabled = false;
    }
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') send();
  });
}
