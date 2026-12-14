import type { DiagramKind } from "@/content/projects";

const common = {
  stroke: "var(--muted)",
  accent: "var(--accent)",
  fill: "var(--panel)",
  text: "var(--ink)",
};

function Node({ x, y, w, label, sub, active = false }: { x: number; y: number; w: number; label: string; sub?: string; active?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="56" fill={common.fill} stroke={active ? common.accent : common.stroke} strokeWidth="1" />
      <text x={x + 12} y={y + 23} fill={common.text} fontSize="11" fontFamily="var(--font-mono)">{label}</text>
      {sub ? <text x={x + 12} y={y + 40} fill={common.stroke} fontSize="8" fontFamily="var(--font-mono)">{sub}</text> : null}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <path d={`M${x1} ${y1} H${x2 - 7} M${x2 - 12} ${y2 - 4} L${x2 - 7} ${y2} L${x2 - 12} ${y2 + 4}`} fill="none" stroke={common.accent} strokeWidth="1.3" />;
}

export function ArchitectureDiagram({ kind, label }: { kind: DiagramKind; label: string }) {
  return (
    <figure className="diagram">
      <figcaption className="diagram-head"><span>SYS / FLOW</span><span>{label}</span></figcaption>
      <svg viewBox="0 0 620 150" role="img" aria-label={`Diagram alur sistem ${label}`} className="diagram-svg">
        {kind === "workspace" ? <>
          <Node x={10} y={38} w={116} label="WORKSPACE" sub="Next.js / TS" />
          <Arrow x1={126} y1={66} x2={190} y2={66} />
          <Node x={190} y={38} w={116} label="AI ROUTER" sub="request" active />
          <path d="M306 66 H345 V34 H380 M345 66 V102 H380" fill="none" stroke={common.accent} strokeWidth="1.2" />
          <Node x={380} y={6} w={108} label="GEMINI API" />
          <Node x={380} y={74} w={108} label="GROQ API" />
          <path d="M488 34 H520 V66 M488 102 H520 V66" fill="none" stroke={common.stroke} strokeWidth="1.2" />
          <Node x={520} y={38} w={90} label="VPS" sub="Docker / Nginx" />
        </> : null}
        {kind === "telegram" ? <>
          <Node x={10} y={38} w={112} label="TENANTS" sub="Telegram users" />
          <Arrow x1={122} y1={66} x2={186} y2={66} />
          <Node x={186} y={38} w={120} label="BOT LAYER" sub="HazelUB / Kurigram" active />
          <Arrow x1={306} y1={66} x2={374} y2={66} />
          <Node x={374} y={38} w={112} label="MONGODB" sub="data layer" />
          <Arrow x1={486} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="VPS" sub="ARM64" />
        </> : null}
        {kind === "llm" ? <>
          <Node x={10} y={38} w={120} label="RESEARCH" sub="papers / goals" />
          <Arrow x1={130} y1={66} x2={196} y2={66} />
          <Node x={196} y={38} w={120} label="MODEL DESIGN" sub="in progress" active />
          <Arrow x1={316} y1={66} x2={382} y2={66} />
          <Node x={382} y={38} w={108} label="EXPERIMENT" sub="not published" />
          <Arrow x1={490} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="EVAL" sub="planned" />
        </> : null}
        {kind === "chat" ? <>
          <Node x={10} y={38} w={116} label="CHAT UI" sub="message stream" />
          <Arrow x1={126} y1={66} x2={190} y2={66} />
          <Node x={190} y={38} w={116} label="GEMINI API" sub="generation" active />
          <path d="M306 66 H350 V34 H390 M350 66 V102 H390" fill="none" stroke={common.accent} strokeWidth="1.2" />
          <Node x={390} y={6} w={112} label="MEMORY" sub="context" />
          <Node x={390} y={74} w={112} label="STREAM" sub="incremental output" />
          <path d="M502 34 H550 V66 M502 102 H550 V66" fill="none" stroke={common.stroke} strokeWidth="1.2" />
          <Node x={550} y={38} w={60} label="UI" />
        </> : null}
        {kind === "landing" ? <>
          <Node x={10} y={38} w={116} label="STORY" sub="brand / product" />
          <Arrow x1={126} y1={66} x2={190} y2={66} />
          <Node x={190} y={38} w={116} label="MENU" sub="food selection" active />
          <Arrow x1={306} y1={66} x2={374} y2={66} />
          <Node x={374} y={38} w={112} label="DETAILS" sub="price / info" />
          <Arrow x1={486} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="CTA" sub="contact" />
        </> : null}
      </svg>
      <p className="diagram-note">Sketsa alur berdasarkan komponen yang tercantum pada catatan proyek.</p>
    </figure>
  );
}
