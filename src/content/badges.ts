// Certification badges, presented as on the original kprs.in homepage slider:
//  - banners SLIDER2.jpg / SLIDER3.jpg: ISI mark, BEE "Energy is life" logo and
//    the BEE "More stars more savings" label in one row, captioned
//    "BIS and BEE licence star rated transformers conforming to IS:1180";
//  - banners 3.jpg / 111.jpg: GMSQR + AIAO-BAR accreditation marks with an
//    "ISO 9001:2015 Certified" mark, and "Vendor approval from reputed DISCOM".
//
// Artwork (src/assets/badges) is the original KPRS artwork, cut out of those
// banners; the GMSQR / AIAO-BAR marks come from the ISO certificate scan itself.
// Nothing was redrawn. The BEE label shows BEE's 1-to-5 star SCALE ("more stars,
// more savings"), not a KPRS rating: the only KPRS rating in the documents is
// EEL-2 (two-star), in the BESCOM approval of 22.09.2023.
//
// STATUS. A credential is shown on the live site only when it is 'confirmed'
// against a current document. 'pending' groups are hidden in production builds,
// and shown in development (or with NEXT_PUBLIC_SHOW_PENDING_CREDENTIALS=1) with
// an "awaiting confirmation" tag, so the client can review them. To publish one,
// set its status to 'confirmed' once the current certificate has been checked.
import type { StaticImageData } from 'next/image';
import isiMark from '@/assets/badges/isi-mark.png';
import beeLogo from '@/assets/badges/bee-logo.png';
import beeLabel from '@/assets/badges/bee-label.png';
import iso9001 from '@/assets/badges/iso-9001-2015.png';
import gmsqrAiao from '@/assets/badges/gmsqr-aiao-bar.png';

export type CredentialStatus = 'confirmed' | 'pending';

export interface Badge { src: StaticImageData; alt: string }
export interface BadgeGroup {
  id: string;
  caption: string;
  detail: string;
  status: CredentialStatus;
  /** Why it is pending: shown only in development, next to the tag. */
  pendingReason?: string;
  badges: Badge[];
}

export const showPendingCredentials =
  process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_SHOW_PENDING_CREDENTIALS === '1';

export const isShown = (status: CredentialStatus) => status === 'confirmed' || showPendingCredentials;

export const badgeGroups: BadgeGroup[] = [
  {
    id: 'bis-bee',
    caption: 'BIS and BEE licence star rated transformers conforming to IS 1180',
    detail: 'BIS licence CM/L-6200079812, IS 1180 (Part 1). Star rating on record: EEL-2 (two-star) distribution transformers.',
    status: 'pending',
    pendingReason: 'Latest BIS endorsement on file is dated 05.03.2019; no BEE licence document on file.',
    badges: [
      { src: isiMark, alt: 'ISI mark (Bureau of Indian Standards)' },
      { src: beeLogo, alt: 'Bureau of Energy Efficiency logo: Energy is life, conserve it' },
      { src: beeLabel, alt: 'BEE star label: more stars, more savings, power savings guide' },
    ],
  },
  {
    id: 'iso',
    caption: 'ISO 9001:2015 certified quality management system',
    detail: 'Registered by GMSQR Certifications Pvt. Ltd., accredited by AIAO-BAR, for the design, manufacture, supply and servicing of distribution, power and special transformers.',
    status: 'pending',
    pendingReason: 'Certificate on file was valid until 04.10.2026.',
    badges: [
      { src: gmsqrAiao, alt: 'GMSQR certification mark and AIAO-BAR QMS accredited mark' },
      { src: iso9001, alt: 'ISO 9001:2015 certified' },
    ],
  },
];

/** Text-only in the original too ("Vendor approval from reputed DISCOM"). */
export const discomApproval = {
  caption: 'Vendor approval from DISCOM',
  detail: 'Approved BESCOM vendor for 63, 100, 250 and 500 kVA star-rated distribution transformers, renewed 22.09.2023.',
  status: 'confirmed' as CredentialStatus,
};
