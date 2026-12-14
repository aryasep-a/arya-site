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
      <figcaption className="diagram-head"><span>WORK / FLOW</span><span>{label}</span></figcaption>
      <svg viewBox="0 0 620 150" role="img" aria-label={`Diagram alur kerja ${label}`} className="diagram-svg">
        {kind === "llm" ? <>
          <Node x={10} y={38} w={104} label="CORPUS" sub="training data" />
          <Arrow x1={114} y1={66} x2={166} y2={66} />
          <Node x={166} y={38} w={104} label="TOKENIZER" sub="text to tokens" />
          <Arrow x1={270} y1={66} x2={322} y2={66} />
          <Node x={322} y={38} w={104} label="MODEL" sub="Kawi" active />
          <Arrow x1={426} y1={66} x2={478} y2={66} />
          <Node x={478} y={38} w={132} label="TRAINING" sub="checkpoint" />
        </> : null}
        {kind === "dataset" ? <>
          <Node x={10} y={38} w={112} label="SOURCES" sub="text data" />
          <Arrow x1={122} y1={66} x2={186} y2={66} />
          <Node x={186} y={38} w={120} label="CURATION" sub="clean / organize" active />
          <Arrow x1={306} y1={66} x2={374} y2={66} />
          <Node x={374} y={38} w={112} label="CORPUS" sub="Kawi dataset" />
          <Arrow x1={486} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="HUB" sub="public data" />
        </> : null}
        {kind === "telegram" ? <>
          <Node x={10} y={38} w={112} label="TELEGRAM" sub="users / chat" />
          <Arrow x1={122} y1={66} x2={186} y2={66} />
          <Node x={186} y={38} w={120} label="PYTHON BOT" sub="music features" active />
          <Arrow x1={306} y1={66} x2={374} y2={66} />
          <Node x={374} y={38} w={112} label="DATABASES" sub="MongoDB / PG" />
          <Arrow x1={486} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="VPS" sub="runtime" />
        </> : null}
        {kind === "game" ? <>
          <Node x={10} y={38} w={120} label="ROBLOX MAP" sub="game experience" />
          <Arrow x1={130} y1={66} x2={196} y2={66} />
          <Node x={196} y={38} w={120} label="LUA TOOLS" sub="custom scripts" active />
          <Arrow x1={316} y1={66} x2={382} y2={66} />
          <Node x={382} y={38} w={108} label="UI PARTS" sub="music / emote" />
          <Arrow x1={490} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="PLAYER" sub="interaction" />
        </> : null}
        {kind === "website" ? <>
          <Node x={10} y={38} w={116} label="VISITOR" sub="browser" />
          <Arrow x1={126} y1={66} x2={190} y2={66} />
          <Node x={190} y={38} w={116} label="NEXT.JS" sub="portfolio" active />
          <Arrow x1={306} y1={66} x2={374} y2={66} />
          <Node x={374} y={38} w={112} label="VERCEL" sub="preview deploy" />
          <Arrow x1={486} y1={66} x2={526} y2={66} />
          <Node x={526} y={38} w={84} label="SITE" sub="web" />
        </> : null}
      </svg>
      <p className="diagram-note">Ringkasan alur kerja berdasarkan catatan proyek lama, bukan klaim metrik atau arsitektur produksi.</p>
    </figure>
  );
}
