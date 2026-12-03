import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="content" className="pg">
      <section className="phead phead--text" data-tone="paper">
        <div className="wrap phead__grid">
          <div className="phead__text">
            <p className="eyebrow">404 · Page not found</p>
            <h1 className="h1">This page is not in the register.</h1>
            <p className="lede">The page may have moved. Start from the products, or go back to the homepage.</p>
            <div className="actions">
              <Link href="/products" className="btn">Products <span className="arr" aria-hidden="true">→</span></Link>
              <Link href="/" className="link-arrow">Homepage <span className="arr" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
