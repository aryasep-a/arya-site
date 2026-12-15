import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found-code">ARYA / PORTFOLIO</p>
      <h1>404</h1>
      <p>Halaman yang dicari tidak tersedia.</p>
      <Link href="/">Kembali ke beranda ↗</Link>
    </main>
  );
}
