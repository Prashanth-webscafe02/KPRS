// Testimonials. Renders nothing until approved quotes are added to
// content/projects.ts (the official site publishes none, and none is invented).
import { testimonials } from '@/content/projects';
import { Lines } from './ui';

export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="sec testi surface-paper" data-tone="paper" aria-labelledby="testi-h">
      <div className="wrap">
        <p className="eyebrow" data-reveal>Testimonials</p>
        <h2 className="h2" id="testi-h" data-reveal="lines"><Lines lines={['In our customers’ words']} /></h2>
        <ul className="testi__list" data-reveal="stagger">
          {testimonials.map((t, i) => (
            <li key={i}>
              <blockquote>
                <p>“{t.quote}”</p>
                <footer><strong>{t.name}</strong>{t.role && `, ${t.role}`}{t.org && <span> · {t.org}</span>}</footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
