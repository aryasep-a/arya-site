// Console chat. Input is rendered via textContent (no HTML injection).
// LLM output: raw markdown is converted to safe HTML (escaped first, then a
// tiny whitelist renderer for bold/code/tables/lists — no links, no raw HTML).
const history: { role: 'user' | 'assistant'; content: string }[] = [];
let busy = false;

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] || c);
}

function inline(s: string): string {
  // whitelist inline markdown on an already-escaped string
  return s
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderMarkdown(raw: string): string {
  const lines = escapeHtml(raw).split('\n');
  const out: string[] = [];
  let table: string[] = [];
  let list: string[] = [];
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !/^\|[\s:|-]+\|$/.test(r.trim()));
    const cells = rows.map((r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    if (cells.length) {
      const [head, ...body] = cells;
      out.push('<table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>');
    }
    table = [];
  };
  const flushList = () => {
    if (list.length) {
      out.push('<ul>' + list.map((li) => `<li>${inline(li)}</li>`).join('') + '</ul>');
      list = [];
    }
  };
  for (const line of lines) {
    const t = line.trim();
    if (/^\|.+\|$/.test(t)) { flushList(); table.push(t); continue; }
    flushTable();
    if (/^[-*]\s+/.test(t)) { list.push(t.replace(/^[-*]\s+/, '')); continue; }
    flushList();
    if (/^#{1,6}\s+/.test(t)) { out.push(`<strong>${inline(t.replace(/^#{1,6}\s+/, ''))}</strong>`); continue; }
    if (!t) continue;
    out.push(`<p>${inline(t)}</p>`);
  }
  flushTable();
  flushList();
  return out.join('');
}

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
        pending.querySelector('.body')!.innerHTML = renderMarkdown(d.reply);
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
