import Link from "next/link";
export default function NotFound() {
  return (
    <main className="section page-top narrow">
      <p className="ref-kicker mono">404 — no such reference</p>
      <h1>That page is not in the index.</h1>
      <p>The ten references, however, are all exactly where they should be.</p>
      <Link className="btn btn-brass" href="/halden/shop">Browse the reference index</Link>
    </main>
  );
}
