import { terminalLines } from "@/content/site";

export function TerminalPanel() {
  return (
    <div className="terminal" role="region" aria-label="Terminal profil Arya">
      <div className="terminal-top"><span>SESSION / PROFILE</span><span className="terminal-state"><i /> LOCAL</span></div>
      <div className="terminal-body" aria-hidden="true">
        <p className="terminal-command"><span><b>arya@console</b>:~$ ./whoami</span></p>
        {terminalLines.map((line, index) => (
          <p className={`terminal-line terminal-line--${index + 1}`} key={line}>
            <span>{line}{index === terminalLines.length - 1 ? <i className="cursor" aria-hidden="true" /> : null}</span>
          </p>
        ))}
      </div>
      <div className="sr-only" aria-label="Informasi terminal">
        {terminalLines.map((line) => <p key={line}>{line}</p>)}
      </div>
      <div className="terminal-bottom"><span>PROFILE.DAT</span><span>READ ONLY</span></div>
    </div>
  );
}
