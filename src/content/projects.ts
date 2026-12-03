// Installations, gallery, clients, certificates, service desk and testimonials.
//
// SOURCE: https://kprs.in gallery.php, events.php, clients.php, certificate.php
// and services.php (read 2026-12-02). Nothing here is invented:
//  - installation ratings and project names are exactly as captioned on gallery.php;
//    the two further site photographs carry no caption there, so none is given here.
//  - client logos are shown as published; names are read from the logos for alt text.
//  - testimonials: the official site publishes none. The list is empty until the
//    client supplies approved quotes; the section is hidden while it is empty.
import type { StaticImageData } from 'next/image';
import type { Photo } from './company';
import * as m from './media';
import { certMap, logoMap } from './logos';
import type { CredentialStatus } from './badges';

export { m as media };

/* -------------------------------------------------------------- company */

export const ESTABLISHED = 1992;
/** Years in business, computed at build time (1992 → 34 years in 2026). */
export const YEARS = new Date().getFullYear() - ESTABLISHED;

/** Verified registrations and approvals (certificate.php, about.php, home banners). */
// Trust indicators for the homepage hero. Every line is read from a certificate
// scan in src/assets/certificates (verified December 2026):
//  - iso.jpg: ISO 9001:2015 certificate of registration, GMSQR Certifications
//    Pvt. Ltd.; scope: design, development, manufacture, supply and servicing of
//    distribution, power and special transformers. NOTE: the scan is valid until
//    04.10.2026; a current certificate must be confirmed by the client.
//  - bis-licence*.jpg, endorsement-*.jpg: BIS licence CM/L-6200079812 to
//    IS 1180 (Part 1):2014, outdoor oil-immersed distribution transformers.
//    The latest endorsement on file is dated 05.03.2019: confirm current validity.
//  - bescom2023.jpg: BESCOM vendor approval renewed 22.09.2023 for 63, 100, 250
//    and 500 kVA EEL-2 (2-star rated) distribution transformers to IS 1180,
//    valid to 07.08.2028 / 15.08.2028.
// The star rating that can be verified is EEL-2 (two-star); no five-star rating
// appears in any KPRS document, so none is shown.
// status: see content/badges.ts. 'pending' items are hidden in production builds.
export const credentials: { k: string; v: string; status: CredentialStatus }[] = [
  { k: 'ISO 9001:2015', v: 'Quality management system, registered by GMSQR Certifications', status: 'pending' },
  { k: 'BIS licence', v: 'IS 1180 (Part 1) distribution transformers, CM/L‑6200079812', status: 'pending' },
  { k: 'BEE star rated', v: 'EEL-2 (2-star) distribution transformers to IS 1180', status: 'pending' },
  { k: 'BESCOM approved', v: 'Vendor for 63–500 kVA star-rated distribution transformers', status: 'confirmed' },
];

/* ---------------------------------------------------------- service desk */

export const serviceDesk = {
  phones: [
    { label: '974-115-8600', href: 'tel:+919741158600' },
    { label: '974-115-8601', href: 'tel:+919741158601' },
  ],
  // CONFIGURE: the service email has not been supplied yet. Set it here
  // (e.g. 'service@…') and it appears on the Services page and footer.
  email: null as string | null,
};

/** FAQs: every answer restates services.php / process.php; nothing is added. */
export const serviceFaqs = [
  { q: 'Do you repair transformers from other manufacturers?', a: 'Yes. KPRS undertakes the repair of transformers of any manufacturer.' },
  { q: 'What does an annual maintenance contract cover?', a: 'Periodic oil filtration and attention to minor defects at site, on an annual basis, so the transformer stays in continuous, uninterrupted service. The AMC service is aimed especially at small and medium enterprises.' },
  { q: 'Can an off-load tap switch be converted to an on-load tap changer?', a: 'Yes. KPRS modifies transformers from tap switch to OLTC, and from OLTC to tap switch, as the customer requires.' },
  { q: 'How quickly can a service team respond?', a: 'Services are provided in a time-bound manner, at short notice, case by case, to put the equipment back into use with minimum downtime.' },
];

/* ----------------------------------------------------------- installations */

export interface Installation { name: string; place?: string; rating: string; photos: Photo[] }

export const installations: Installation[] = [
  {
    name: 'Super Chepe', place: 'Nepal', rating: '12.75 MVA, 33 kV',
    photos: [
      { src: m.siteSuperChepe1, alt: 'KPRS power transformer installed at the Super Chepe project, Nepal' },
      { src: m.siteSuperChepe2, alt: 'Radiator banks of the KPRS transformer at Super Chepe, Nepal' },
    ],
  },
  {
    name: 'SomPower, Bocado', place: 'Somaliland', rating: '6.3 MVA, 33 kV',
    photos: [
      { src: m.siteSompower1, alt: 'KPRS 6.3 MVA transformer installed beside the SomPower building, Bocado' },
      { src: m.siteSompower2, alt: 'KPRS transformer with conservator at the SomPower site, Bocado' },
    ],
  },
  {
    name: 'Ugar Sugar Works Ltd', rating: '2.5 MVA, 11 / 0.433 kV',
    photos: [
      { src: m.siteUgar1, alt: 'KPRS transformers installed in the Ugar Sugar Works yard' },
      { src: m.siteUgar2, alt: 'KPRS transformers with conservators at Ugar Sugar Works' },
      { src: m.siteUgar3, alt: 'Transformer yard at Ugar Sugar Works' },
    ],
  },
];

/** Site photographs published without a project caption. */
export const sitePhotos: Photo[] = [
  { src: m.siteNight, alt: 'KPRS team commissioning a power transformer at a substation at night' },
  { src: m.siteSubstation, alt: 'KPRS power transformer at an outdoor substation' },
];

/* ----------------------------------------------------------------- gallery */

export type GalleryCategory = 'products' | 'shop-floor' | 'installations' | 'events';
export interface GalleryItem extends Photo { cat: GalleryCategory; caption?: string }

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'products', label: 'Products' },
  { id: 'shop-floor', label: 'Shop floor' },
  { id: 'installations', label: 'Installations' },
  { id: 'events', label: 'Events' },
];

export const gallery: GalleryItem[] = [
  { cat: 'products', src: m.prodDistribution1, alt: 'KPRS oil-filled transformer with conservator and radiators', studio: true },
  { cat: 'products', src: m.prodFurnace1, alt: 'KPRS furnace duty transformer', studio: true },
  { cat: 'products', src: m.prodDryEnclosure, alt: 'KPRS dry type transformer in its ventilated enclosure', studio: true },
  { cat: 'products', src: m.prodFurnace2, alt: 'KPRS furnace duty transformer with rotary off-load tap switch', studio: true },
  { cat: 'products', src: m.prodPower2, alt: 'KPRS power transformer', studio: true },
  { cat: 'products', src: m.prodDistribution2, alt: 'KPRS transformer, three-quarter view', studio: true },
  { cat: 'products', src: m.prodFurnace3, alt: 'KPRS furnace duty transformer, side view', studio: true },
  { cat: 'products', src: m.prodPower1, alt: 'KPRS power transformer with OLTC control panel', studio: true },
  { cat: 'shop-floor', src: m.ccaHv, alt: 'Core coil assembly, HV side' },
  { cat: 'shop-floor', src: m.power25mvaWide, alt: 'KPRS 25 MVA power transformer on the shop floor' },
  { cat: 'shop-floor', src: m.ccaPair, alt: 'Two core coil assemblies with their insulated leads' },
  { cat: 'shop-floor', src: m.coilLift, alt: 'Technicians lowering a winding onto the core' },
  { cat: 'shop-floor', src: m.windingBay, alt: 'Winding bay' },
  { cat: 'shop-floor', src: m.ovenCca, alt: 'Active part in the vacuum drying oven' },
  { cat: 'shop-floor', src: m.coilsPair, alt: 'Finished windings' },
  { cat: 'shop-floor', src: m.ccaOltc, alt: 'Core coil assembly with on-load tap changer' },
  { cat: 'shop-floor', src: m.coilTeam, alt: 'Windings assembled on the core' },
  { cat: 'shop-floor', src: m.ovenDoor, alt: 'Vacuum drying oven' },
  { cat: 'shop-floor', src: m.testDesk, alt: 'Test control desk' },
  { cat: 'shop-floor', src: m.coilDisc, alt: 'Disc winding' },
  { cat: 'shop-floor', src: m.windingMachine, alt: 'Winding machine' },
  { cat: 'shop-floor', src: m.painting, alt: 'Painting booth' },
  { cat: 'installations', src: m.siteSuperChepe1, alt: 'Super Chepe, Nepal', caption: 'Super Chepe, Nepal · 12.75 MVA, 33 kV' },
  { cat: 'installations', src: m.siteSompower1, alt: 'SomPower, Bocado', caption: 'SomPower, Bocado · 6.3 MVA, 33 kV' },
  { cat: 'installations', src: m.siteUgar2, alt: 'Ugar Sugar Works', caption: 'Ugar Sugar Works · 2.5 MVA, 11 / 0.433 kV' },
  { cat: 'installations', src: m.siteSompower2, alt: 'SomPower, Bocado', caption: 'SomPower, Bocado · 6.3 MVA, 33 kV' },
  { cat: 'installations', src: m.siteNight, alt: 'Commissioning at a substation at night' },
  { cat: 'installations', src: m.siteSuperChepe2, alt: 'Super Chepe, Nepal', caption: 'Super Chepe, Nepal · 12.75 MVA, 33 kV' },
  { cat: 'installations', src: m.siteUgar1, alt: 'Ugar Sugar Works', caption: 'Ugar Sugar Works · 2.5 MVA, 11 / 0.433 kV' },
  { cat: 'installations', src: m.siteSubstation, alt: 'KPRS transformer at an outdoor substation' },
  { cat: 'events', src: m.eventExpo1, alt: 'KPRS team at the Himalayan Hydro Expo 2022', caption: 'Himalayan Hydro Expo 2022' },
  { cat: 'events', src: m.eventExpo2, alt: 'Himalayan Hydro Expo 2022 entrance', caption: 'Himalayan Hydro Expo 2022' },
  { cat: 'events', src: m.eventExpo3, alt: 'Himalayan Hydro Expo 2022 exhibition hall', caption: 'Himalayan Hydro Expo 2022' },
  { cat: 'events', src: m.eventPooja2019, alt: 'Dussehra pooja at the KPRS works, 2019', caption: 'Dussehra pooja, 2019' },
  { cat: 'events', src: m.eventTeam2018, alt: 'KPRS team on the shop floor, Dussehra 2018', caption: 'Dussehra pooja, 2018' },
];

/* ----------------------------------------------------------------- clients */

const logos = (k: string) => logoMap[k];

/** Client logos as shown on clients.php (two duplicates removed). Names read from the logos. */
const CLIENTS: [string, string][] = [
  ['c21', 'BESCOM'], ['c22', 'MESCOM'], ['c23', 'GESCOM'], ['c24', 'HESCOM'], ['c25', 'CESC Mysore'],
  ['c2', 'Hindustan Aeronautics Limited'], ['c27', 'Bharat Electronics'], ['c26', 'BWSSB'], ['c28', 'KUWSDB'],
  ['c9', 'Bruhat Bengaluru Mahanagara Palike'], ['krishna-niravari-nigam', 'Krishna Bhagya Jala Nigam'], ['water-supply', 'Water supply and drainage board'],
  ['c1', 'APC by Schneider Electric'], ['c10', 'ELCIA'], ['c3', 'Indo-MIM'], ['c30', 'Bill Forge'], ['cn1', 'Sundram Fasteners'],
  ['cn2', 'Ceratizit'], ['c29', 'bspl'], ['c34', 'Mecamidi HPP'], ['c35', 'Flovel'], ['c36', 'Global Hydro'],
  ['c32', 'Troyer'], ['flowmore', 'Flowmore'], ['cln1', 'Synergy'], ['cn3', 'Mulberry Silk'], ['c4', 'Medreich'],
  ['c15', 'Manipal Hospitals'], ['c7', 'Apollo Hospitals'], ['c13', 'HCG'], ['c12', 'BGS Global Hospitals'], ['c18', 'Narayana Nethralaya'],
  ['c11', 'Brigade Group'], ['c16', 'Prestige Group'], ['embassy', 'Embassy'], ['c5', 'Puravankara'], ['c20', 'Mantri'],
  ['c14', 'Kalyani'], ['jp', 'Jaypee Group'], ['c6', 'Ajmera'], ['c31', 'Srinivasa Constructions'], ['c33', 'Amrutha Constructions'],
  ['century-builders', 'Century Builders'], ['c17', 'PES Institute of Technology'], ['c8', 'Client'], ['c19', 'Client'],
];

export const clients = CLIENTS.map(([k, name]) => ({ key: k, name, logo: logos(k) }));

/* ------------------------------------------------------------ certificates */

const cert = (k: string) => certMap[k];

export interface Certificate { title: string; issuer: string; group: 'ISO' | 'BIS' | 'BESCOM' | 'MESCOM' | 'CHESCOM'; img: StaticImageData }

/** Certificate scans as published on certificate.php, with their published captions. */
export const certificates: Certificate[] = [
  { group: 'ISO', title: 'ISO 9001:2015 certificate of registration', issuer: 'Quality management system', img: cert('iso.jpg') },
  { group: 'BIS', title: 'BIS licence', issuer: 'Bureau of Indian Standards', img: cert('bis-licence.jpg') },
  { group: 'BIS', title: 'BIS licence', issuer: 'Bureau of Indian Standards', img: cert('bis-licence-2.jpg') },
  { group: 'BIS', title: 'Endorsement to licence', issuer: 'Bureau of Indian Standards', img: cert('endorsement-11.jpg') },
  { group: 'BIS', title: 'Endorsement to licence', issuer: 'Bureau of Indian Standards', img: cert('endorsement-9.jpg') },
  { group: 'BIS', title: 'Endorsement to licence', issuer: 'Bureau of Indian Standards', img: cert('endorsement-8.jpg') },
  { group: 'BESCOM', title: 'BESCOM approval, 22.09.2023', issuer: 'Bangalore Electricity Supply Company', img: cert('bescom2023.jpg') },
  { group: 'BESCOM', title: 'BESCOM approval, 13.03.2018', issuer: 'Bangalore Electricity Supply Company', img: cert('bescom-2018.jpg') },
  { group: 'BESCOM', title: 'BESCOM approval, 09.06.2017', issuer: 'Bangalore Electricity Supply Company', img: cert('bescom-2017.jpg') },
  { group: 'MESCOM', title: 'MESCOM approval letter', issuer: 'Mangalore Electricity Supply Company', img: cert('mescom-1.jpg') },
  { group: 'MESCOM', title: 'MESCOM approval letter', issuer: 'Mangalore Electricity Supply Company', img: cert('mescom-2.jpg') },
  { group: 'CHESCOM', title: 'CHESCOM approval', issuer: 'Chamundeshwari Electricity Supply Corporation', img: cert('chescom-1.jpg') },
  { group: 'CHESCOM', title: 'CHESCOM approval', issuer: 'Chamundeshwari Electricity Supply Corporation', img: cert('chescom-2.jpg') },
];

/* ------------------------------------------------------------ testimonials */

export interface Testimonial { quote: string; name: string; role?: string; org?: string }

// AWAITING CLIENT: approved testimonials. Add them here; the section appears
// automatically (home, after Installations; and the Installations page).
export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------- product galleries */

export const productPhotos: Record<string, Photo[]> = {
  'power-transformers': [
    { src: m.power25mva, alt: 'KPRS 25 MVA power transformer on the shop floor, with conservator and radiator banks' },
    { src: m.prodPower2, alt: 'KPRS power transformer', studio: true },
    { src: m.prodPower1, alt: 'KPRS power transformer with OLTC control panel', studio: true },
    { src: m.siteSuperChepe1, alt: 'KPRS 12.75 MVA, 33 kV transformer at Super Chepe, Nepal' },
    { src: m.prodPowerFloor, alt: 'KPRS power transformer with radiators and marshalling box in the works' },
  ],
  'distribution-transformers': [
    { src: m.prodDistribution1, alt: 'KPRS oil-filled transformer', studio: true },
    { src: m.prodDistribution2, alt: 'KPRS oil-filled transformer, three-quarter view', studio: true },
    { src: m.siteUgar1, alt: 'KPRS transformers installed at Ugar Sugar Works' },
    { src: m.prodDistributionFloor, alt: 'KPRS oil-filled transformer with HV bushings and conservator in the works' },
  ],
  'dry-type-transformers': [
    { src: m.prodDryEnclosure, alt: 'KPRS dry type transformer in its ventilated enclosure', studio: true },
    { src: m.prodDry2, alt: 'KPRS dry type transformer', studio: true },
    { src: m.ccaDryStudio, alt: 'Dry type core coil assembly', studio: true },
  ],
  'furnace-duty-transformers': [
    { src: m.prodFurnace1, alt: 'KPRS furnace duty transformer', studio: true },
    { src: m.prodFurnace2, alt: 'KPRS furnace duty transformer with rotary off-load tap switch', studio: true },
    { src: m.prodFurnace3, alt: 'KPRS furnace duty transformer, side view', studio: true },
  ],
};
