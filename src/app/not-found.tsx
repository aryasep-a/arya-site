import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-center px-[var(--gutter)]">
      <p className="not-found-accent font-mono text-xs">/bin/portfolio</p>
      <h1 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(4rem,14vw,10rem)] leading-none tracking-[-.08em]">404</h1>
      <p className="mt-5 font-mono text-sm text-muted">command not found: requested_route</p>
      <Link className="mt-8 w-fit border-b border-accent pb-1 font-mono text-sm" href="/">cd ~/home</Link>
    </main>
  );
}
