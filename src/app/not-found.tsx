import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap case-study">
      <div className="case-header">
        <h1>Page not found</h1>
        <p className="case-summary">The page you’re looking for may have moved.</p>
        <Link className="button button-solid" href="/#work">Explore selected work</Link>
      </div>
    </section>
  );
}
