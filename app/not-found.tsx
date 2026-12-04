import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <section className="status">
        <h1>Page not found</h1>
        <p>The page you requested is not in the ShipYard catalog.</p>
        <Link className="status-link" href="/">
          Return to catalog
        </Link>
      </section>
    </main>
  );
}
