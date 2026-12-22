import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap section">
      <h1>Page not found</h1>
      <p>The requested page does not exist.</p>
      <Link className="button primary" href="/">
        Return to portfolio
      </Link>
    </main>
  );
}
