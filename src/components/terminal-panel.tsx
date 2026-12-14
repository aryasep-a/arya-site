const lines = [
  "whoami → Arya Septian Anggara",
  "location → Kota Tangerang, Indonesia",
  "stack → Next.js / TypeScript / Python / PyTorch",
  "focus → Kawi / corpus / web systems",
  "availability → open for website inquiries",
];

export function TerminalPanel() {
  return (
    <div className="terminal" role="region" aria-label="Terminal profil Arya">
      <div className="terminal-top"><span>SESSION / PROFILE</span><span className="terminal-state"><i /> LOCAL</span></div>
      <div className="terminal-body" aria-hidden="true">
        <p className="terminal-command"><span><b>arya@console</b>:~$ ./whoami</span></p>
        {lines.map((line, index) => (
          <p className={`terminal-line terminal-line--${index + 1}`} key={line}>
            <span>{line}{index === lines.length - 1 ? <i className="cursor" aria-hidden="true" /> : null}</span>
          </p>
        ))}
      </div>
      <div className="sr-only" aria-label="Informasi terminal">
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>
      <div className="terminal-bottom"><span>PROFILE.DAT</span><span>READ ONLY</span></div>
    </div>
  );
}
