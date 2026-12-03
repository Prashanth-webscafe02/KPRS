// Certification badges in the arrangement of the original kprs.in slider: each
// lockup is a row of the genuine marks at one common height, with the original
// caption set in capitals beneath it. Artwork and claims: content/badges.ts.
// Groups awaiting confirmation arrive here only in development (review = true),
// where they carry a visible "awaiting confirmation" tag.
import Image from 'next/image';
import type { BadgeGroup, CredentialStatus } from '@/content/badges';

interface Props {
  groups: BadgeGroup[];
  discom: { caption: string; detail: string; status: CredentialStatus };
  review: boolean;
}

export default function CredentialBadges({ groups, discom, review }: Props) {
  return (
    <div className="badges" data-reveal>
      {groups.map(g => (
        <section key={g.id} className={`badges__group badges__group--${g.id}`} aria-label={g.caption}>
          <div className="badges__marks">
            {g.badges.map(b => (
              <span key={b.alt} className="badges__mark">
                <Image src={b.src} alt={b.alt} sizes="160px" />
              </span>
            ))}
          </div>
          <p className="badges__cap">{g.caption}</p>
          <p className="badges__detail">{g.detail}</p>
          {review && g.status === 'pending' && (
            <p className="badges__pending"><b>Awaiting client confirmation</b> · hidden on the live site. {g.pendingReason}</p>
          )}
        </section>
      ))}
      {(discom.status === 'confirmed' || review) && (
        <section className="badges__group badges__group--discom" aria-label={discom.caption}>
          <p className="badges__cap">{discom.caption}</p>
          <p className="badges__detail">{discom.detail}</p>
        </section>
      )}
    </div>
  );
}
