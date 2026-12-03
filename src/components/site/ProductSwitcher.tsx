'use client';

// Homepage product portfolio: a list of the four families; hovering or focusing
// one brings its photograph and headline ratings into the stage beside it.
// Every row is a real link to the product page. On phones the rows stack with
// their own photograph and the stage is hidden.
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/content/company';

export default function ProductSwitcher({ products }: { products: Product[] }) {
  const [a, setA] = useState(0);
  const p = products[a];
  return (
    <div className="psw">
      <ol className="psw__list">
        {products.map((x, i) => (
          <li key={x.slug} data-active={i === a || undefined}>
            <Link href={`/products/${x.slug}`} onMouseEnter={() => setA(i)} onFocus={() => setA(i)}>
              <span className="psw__no">{x.index}</span>
              <span className="psw__name">{x.name}</span>
              <span className="psw__spec">{x.headline[0][1]}</span>
              <span className="psw__go" aria-hidden="true">→</span>
              <span className="psw__mob ph studio">
                <Image src={x.photo.src} alt="" sizes="80vw" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="psw__stage" aria-hidden="true">
        {products.map((x, i) => (
          <figure key={x.slug} className="psw__fig" data-active={i === a || undefined}>
            <Image src={x.photo.src} alt="" sizes="(max-width: 860px) 1px, 44vw" />
          </figure>
        ))}
        <div className="psw__meta">
          <p className="psw__lede">{p.lede}</p>
          <dl>
            {p.headline.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </div>
  );
}
