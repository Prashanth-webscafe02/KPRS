// Client logos on a contrasting highlight band. Logos sit on white tiles in full
// colour, so they read without hovering; hover lifts the tile. The marquee pauses
// on hover and focus, and stops entirely for reduced motion (the rows then wrap).
import Image from 'next/image';
import { clients } from '@/content/projects';

export function ClientMarquee() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];
  return (
    <div className="mq" aria-label="Client logos">
      {rows.map((row, r) => (
        <div key={r} className={`mq__row ${r ? 'mq__row--rev' : ''}`}>
          {/* the track holds the row twice so the loop is seamless; the copy is hidden from assistive tech */}
          <ul className="mq__track">
            {[...row, ...row].map((c, i) => (
              <li key={`${c.key}-${i}`} className="logo-tile" aria-hidden={i >= row.length || undefined}>
                <Image src={c.logo} alt={i >= row.length ? '' : c.name === 'Client' ? 'Client logo' : c.name} sizes="180px" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ClientGrid() {
  return (
    <ul className="logo-grid" data-reveal="stagger">
      {clients.map(c => (
        <li key={c.key} className="logo-tile">
          <Image src={c.logo} alt={c.name === 'Client' ? 'Client logo' : c.name} sizes="200px" />
        </li>
      ))}
    </ul>
  );
}
