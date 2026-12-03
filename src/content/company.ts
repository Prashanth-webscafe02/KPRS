// Company, product and facility content for the inner pages.
//
// SOURCE: the official site, https://kprs.in — index, about, power, distribution,
// dry, furnace, process, infrastructure, certificate, services, guidelines and
// contact pages (read 2026-11-13). Copy is edited for clarity; no fact is added.
// The official site writes "KV" for ratings where kVA is evidently meant; ratings
// below are shown in kVA / MVA.
//
// AWAITING CLIENT CONFIRMATION (search "CONFIRM"), deliberately NOT published:
//  - Distribution upper rating: "25KV to 3150 KV" (intro) vs "25 KV to 2500 KV" (spec).
//  - ISO 9001 edition: "ISO 9001-2008" (about, footer) vs "ISO 9001:2015" (certificate).
//    Shown as "ISO 9001" only.
//  - Factory area: "total area of 14000 sq ft with covered area of over 40000 sq ft"
//    (covered cannot exceed total). No area is shown.
//  - 132 kV: power.php says KPRS "is presently supporting" 132 kV; infrastructure.php
//    says it is "in the process of augmenting" capacity for 132 kV. Shown as the
//    power page states it ("build and test … 50 MVA and 132 kV class").
//  - Client names: clients.php shows logos only, no names. No Clients page.
//  - Primary telephone number: all three published numbers are listed.
import type { StaticImageData } from 'next/image';
// product photographs, studio white removed (originals and white-plate crops kept);
// the white crops remain for link previews, where transparency is not safe
import power from '@/assets/kprs/product-power-cut.png';
import powerOg from '@/assets/kprs/product-power-plate.jpg';
import distribution from '@/assets/kprs/product-distribution-cut.png';
import distributionOg from '@/assets/kprs/product-distribution-plate.jpg';
import dry from '@/assets/kprs/product-dry-cut.png';
import dryOg from '@/assets/kprs/product-dry-plate.jpg';
import furnace from '@/assets/kprs/product-furnace-cut.png';
import furnaceOg from '@/assets/kprs/product-furnace-plate.jpg';
import aboutPhoto from '@/assets/kprs/about.jpg';
import * as m from './media';

// studio: process photo shot on studio white; shown whole on a studio-white stage
export interface Photo { src: StaticImageData; alt: string; studio?: boolean; og?: StaticImageData }

export const company = {
  name: 'Kiran Power Rectification Services Pvt. Ltd.',
  brand: 'KPRS Transformers',
  short: 'KPRS',
  established: 1992,
  city: 'Bangalore',
  email: 'sales@kprsindia.com',
  phones: [
    { label: '080 4207 7095', href: 'tel:+918042077095' },
    { label: '+91 97411 58600', href: 'tel:+919741158600' },
    { label: '+91 99015 99774', href: 'tel:+919901599774' },
  ],
  whatsapp: 'https://wa.me/919901599774',
  address: {
    street: 'Plot No. 10, Bommasandra–Jigani Link Road',
    locality: 'Bommasandra',
    city: 'Bangalore',
    region: 'Karnataka',
    country: 'India',
  },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Plot+No.+10+Bommasandra+Jigani+Link+Road+Bommasandra+Bangalore',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kprs-transformers-b3b280174/' },
    { label: 'Instagram', href: 'https://www.instagram.com/kprstrans' },
    { label: 'X / Twitter', href: 'https://twitter.com/Kprstrans' },
  ],
  officialSite: 'https://kprs.in',
};

/* ------------------------------------------------------------------ about */

export const about = {
  photo: { src: aboutPhoto, alt: 'KPRS team at a meeting table reviewing engineering drawings' } as Photo,
  intro:
    'Kiran Power Rectification Services is a transformer manufacturer and service company in Bangalore. It designs, builds, tests and services power, distribution, dry-type and furnace-duty transformers, and sells them under the KPRS brand across southern India.',
  paragraphs: [
    'KPRS was established in 1992 to serve the needs of the power sector. It has since grown into transformer manufacturing: designing power and distribution transformers to the specifications of distribution companies, utilities, electricity boards and REC, as well as star-rated energy-efficient units.',
    'Alongside standard designs, KPRS engineers customised transformers for the specific duty a customer describes.',
  ],
  promoter:
    'KPRS is promoted by Mr. R. Ramarao, who serves as a Director. He is a technocrat and entrepreneur with wide experience of running a business efficiently.',
  outlook:
    'Demand for power transformers is growing across every sector of industry. KPRS is strengthening its design division with experienced senior engineers and investing in plant, process and infrastructure to meet it.',
  vision:
    'Value for money, and an uninterrupted supply of power to the end user. Customers’ growing demands are met by working with them, to their standards.',
  principles: [
    'Develop quality as a habit; keep updating the skills of the people who build the machines.',
    'Involve staff in setting and meeting targets.',
    'Treat vendors as partners in meeting the customer’s quality needs.',
    'Make an uncompromising effort to satisfy the customer.',
  ],
  registrations: [
    { k: 'BIS', v: 'Licensed' },
    { k: 'ISO 9001', v: 'Certified' },
    { k: 'MSME & SSI', v: 'Registered' },
    { k: 'BEE', v: 'Star-rated transformers' },
  ],
};

export const qualityPolicy = [
  'Supply quality products that meet customer requirements.',
  'Ensure total customer satisfaction.',
  'Quality by process control.',
  'Quality in all functions.',
  'Delivery, in time, every time.',
  'Continual improvement of processes.',
  'Build teams that work in a focused environment.',
  'Comply with national and international standards, with a system orientation to ISO requirements.',
];

/* --------------------------------------------------------------- products */

export interface Product {
  slug: string;
  name: string;
  short: string;
  index: string;
  photo: Photo;
  lede: string;
  body: string[];
  headline: [string, string][];
  specs: [string, string][];
  applications: string[];
  engineering: { title: string; body: string }[];
  accessories?: { standard: string[]; optional: string[] };
  note?: string;
  /** Illustrative 3D model (see components/site/ProductModel.tsx). Only for a
   *  family the shared procedural model can stand for; every part note is taken
   *  from this product's published fittings or the process page. */
  model?: { parts: ModelPart[] };
}

export type ModelPartId = 'conservator' | 'hv' | 'lv' | 'radiators' | 'tapchanger' | 'tank';
export interface ModelPart { id: ModelPartId; name: string; body: string }

const POWER_MODEL_PARTS: ModelPart[] = [
  { id: 'conservator', name: 'Oil conservator', body: 'Takes up the expansion of the oil. Standard, with a drain plug and a dehydrating silica-gel breather.' },
  { id: 'hv', name: 'HV terminals', body: 'Outdoor bushings as standard; an HV cable box is optional.' },
  { id: 'lv', name: 'LV terminals', body: 'Outdoor bushings as standard; an LV cable box with neutral bushing, or bus duct, is optional.' },
  { id: 'radiators', name: 'Cooling radiators', body: 'Standard fittings on every KPRS power transformer.' },
  { id: 'tapchanger', name: 'Tap changer', body: 'On-load, 17 positions, available with automatic voltage regulation and an RTCC panel.' },
  { id: 'tank', name: 'Tank', body: 'Mild steel, leak-proof and built to withstand pressure. Finished in shade 631 admiralty grey to IS 5, or the colour ordered.' },
];

const POWER_STANDARD = [
  'Rating and diagram plate', 'Earthing terminals (2)', 'Lifting lugs (2)', 'Oil level indicator',
  'Drain-cum-bottom filter valve with plug', 'Thermometer pocket', 'Air release plug',
  'Oil conservator with drain plug', 'Dehydrating silica gel breather', 'Top filter valve with plug',
  'Cooling radiators', 'HV terminals — outdoor bushings', 'LV terminals — outdoor bushings',
  'Explosion vent with diaphragm', 'Off-load tap changer',
];
const POWER_OPTIONAL = [
  'LV cable box with additional neutral bushing / bus duct', 'HV cable box', 'Uni-directional flat rollers',
  'Buchholz relay with trip and alarm', 'Dial thermometer with contacts', 'Jacking lugs',
  'Marshalling box', 'Magnetic oil level gauge', 'Winding temperature indicator with trip and alarm',
  'Oil temperature indicator with trip and alarm', 'Oil surge relay', 'On-load tap changer with AVR and RTCC panel',
];

export const products: Product[] = [
  {
    slug: 'power-transformers',
    name: 'Power transformers',
    short: 'Power',
    index: '01',
    photo: { src: power, og: powerOg, alt: 'KPRS power transformer with conservator, radiators and on-load tap changer control panel' },
    lede: 'The link between the companies that generate power and the ones that distribute it.',
    body: [
      'Transmission joins generation to distribution, and power transformers make that joint. KPRS supplies transmission companies with power transformers of the 132 kV class.',
      'The works has the facilities to build and test power transformers of up to 50 MVA in the 132 kV class.',
    ],
    headline: [['Rating', '5 – 50 MVA'], ['Voltage class', 'up to 132 kV'], ['Tap changer', 'On-load, 17 position']],
    specs: [
      ['Rating', '5 MVA up to 50 MVA'],
      ['Primary voltage', '33 / 66 / 132 kV'],
      ['Secondary voltage', '11 / 22 / 33 kV; other classes to order'],
      ['Tap changer', 'On-load, 17 positions'],
      ['Frequency', '50 / 60 Hz'],
      ['Vector group', 'As per IS 2026 and IEC'],
      ['Standards', 'IEC 60076 · IS 2026 · IS 1180'],
    ],
    applications: ['Transmission companies', 'Grid and receiving substations', 'Large industrial supply'],
    engineering: [
      { title: 'Vacuum drying', body: 'Power transformers above 33 kV are dried under vacuum, so the paper and pressboard insulation reaches the tank free of moisture.' },
      { title: 'On-load regulation', body: 'A 17-position on-load tap changer, available with automatic voltage regulation and a remote tap-change control (RTCC) panel.' },
      { title: 'Protection', body: 'Buchholz relay, oil-surge relay and winding and oil temperature indicators with trip and alarm contacts can be fitted.' },
    ],
    accessories: { standard: POWER_STANDARD, optional: POWER_OPTIONAL },
    model: { parts: POWER_MODEL_PARTS },
  },
  {
    slug: 'furnace-duty-transformers',
    name: 'Furnace duty transformers',
    short: 'Furnace duty',
    index: '02',
    photo: { src: furnace, og: furnaceOg, alt: 'KPRS furnace-duty transformer with conservator and rotary off-load tap switch' },
    lede: 'High currents for melting metal, and a design that takes repeated short circuits.',
    body: [
      'Furnace transformers develop the high currents that melt metal held in a crucible. They see heavy short circuits, intermittently, as molten metal is charged and discharged.',
      'Their design is critical to the application. They are generally given protection between the primary and secondary windings against the surges that are frequent while the furnace is being charged.',
    ],
    headline: [['Rating', '63 – 2 500 kVA'], ['Cooling', 'Oil / forced oil'], ['Tap change', 'Off-load rotary']],
    specs: [
      ['Rating', '63 – 2 500 kVA, or customised'],
      ['Voltage class', 'Suitable to application'],
      ['Cooling', 'Oil cooled; forced-oil cooled'],
      ['Tap changer', 'Off-load, rotary-type switches'],
      ['Frequency', '50 Hz'],
      ['Vector group', 'Suitable to application'],
    ],
    applications: ['Metal-melting furnaces', 'Foundries', 'Applications with frequent load surges'],
    engineering: [
      { title: 'Short-circuit duty', body: 'Built for heavy, intermittent short circuits during charging and discharging.' },
      { title: 'Surge protection', body: 'Protection between primary and secondary windings for the surges that occur while charging.' },
      { title: 'Built to the furnace', body: 'Ratings, voltages and vector group are set by the application.' },
    ],
  },
  {
    slug: 'dry-type-transformers',
    name: 'Dry type transformers',
    short: 'Dry-type',
    index: '03',
    photo: { src: dry, og: dryOg, alt: 'KPRS dry-type transformer in a ventilated enclosure' },
    lede: 'No oil. Low maintenance. Made to live indoors, close to the load.',
    body: [
      'KPRS builds class F and class H dry-type transformers conforming to IS 11171. They are housed in a ventilated enclosure of a suitable IP class, with HV taps controlled by an off-circuit link or an on-load tap changer.',
      'The self-quenching insulation helps contain fire, so the transformer can be installed close to the load centre — in dust, humidity, or salt- and chemical-laden air.',
    ],
    headline: [['Rating', '63 – 2 000 kVA'], ['Voltage', '11 000 / 433 V'], ['Insulation', 'Class F / H']],
    specs: [
      ['Rating', '63 – 2 000 kVA, with or without OLTC'],
      ['Voltage', '11 000 / 433 V'],
      ['Insulation class', 'F / H'],
      ['Cooling', 'Air cooled'],
      ['Tap changer', 'Fixed tap; off-load 5-position link in 2.5 % steps; or 17-position OLTC'],
      ['Frequency', '50 Hz'],
      ['Termination', 'Bare bushings, cable boxes or bus duct'],
      ['Vector group', 'To customer requirement'],
      ['Standard', 'IS 11171'],
    ],
    applications: ['Hotels', 'Commercial complexes', 'Multi-storey buildings', 'Dusty, humid or corrosive sites'],
    engineering: [
      { title: 'Fire behaviour', body: 'Self-quenching insulation materials help contain fire, allowing installation near the load centre.' },
      { title: 'Enclosure', body: 'Ventilated enclosure with an IP class chosen for the site.' },
      { title: 'Maintenance', body: 'With no oil to filter or test, routine maintenance is light.' },
    ],
  },
  {
    slug: 'distribution-transformers',
    name: 'Distribution transformers',
    short: 'Distribution',
    index: '04',
    photo: { src: distribution, og: distributionOg, alt: 'KPRS oil-filled distribution transformer with conservator and radiators' },
    lede: 'The last step down: power delivered to industries, buildings and consumers.',
    body: [
      'Distribution transformers carry power to consumers through a ring main or similar network. KPRS builds them in oil-filled construction.',
      'Customers choose aluminium or copper conductor for the active part. The choice is usually set by the local distribution authority, which also limits the capacity.',
      'KPRS distribution transformers are BIS licensed, and star-rated energy-efficient units are built to the levels recommended by BEE under IS 1180.',
    ],
    // CONFIRM upper rating (2 500 vs 3 150 kVA): only the verified lower bound is shown.
    headline: [['Rating', 'from 25 kVA'], ['Primary', '11 / 22 / 33 kV'], ['Secondary', '433 V']],
    specs: [
      ['Rating', 'from 25 kVA'],
      ['Primary voltage', '11 / 22 / 33 kV'],
      ['Secondary voltage', '433 V, or other classes to order'],
      ['Cooling', 'Oil cooled / air cooled'],
      ['Tap changer', 'Off-load, 5, 7 or 9 positions; on-load, 9, 11 or 17 positions'],
      ['Frequency', '50 / 60 Hz'],
      ['Conductor', 'Aluminium or copper'],
      ['Vector group', 'As per IS 1180 and IS 2026'],
    ],
    applications: ['Industries and works', 'Multi-storey buildings', 'Utility distribution networks', 'Ring-main supply'],
    engineering: [
      { title: 'Energy efficiency', body: 'Star-rated designs to the energy-efficiency levels of IS 1180, as recommended by the Bureau of Energy Efficiency.' },
      { title: 'Conductor choice', body: 'Aluminium or copper windings, to the stipulation of the local distribution authority.' },
      { title: 'Air drying', body: 'Distribution transformers below the 33 kV class are air-dried before tanking.' },
    ],
    note: 'Upper rating to be confirmed with KPRS for your requirement.',
  },
];

export const productBySlug = (slug: string) => products.find(p => p.slug === slug);

export const special =
  'Transformers for other applications — isolation and motor starting among them — are manufactured to customer specification.';

export const services = {
  intro: 'KPRS maintains a service and maintenance department to keep transformers in continuous, uninterrupted service.',
  items: [
    { title: 'Maintenance', body: 'Periodic oil filtration and attention to minor defects at site.' },
    { title: 'Annual maintenance contracts', body: 'Year-round maintenance, aimed especially at small and medium enterprises, with time-bound response at short notice.' },
    { title: 'Repairs', body: 'Repair of transformers from any manufacturer.' },
    { title: 'Modification', body: 'Conversion from off-load tap switch to on-load tap changer, and back, to the customer’s requirement.' },
  ],
};

/* ---------------------------------------------------------- manufacturing */
// Eight stages, named as on https://kprs.in/process.php. Every photograph is a
// genuine KPRS shop-floor or studio photograph from the official site.

export interface ProcessStep {
  no: string; slug: string; title: string; summary: string; body: string[];
  points: string[]; cover: Photo; photos: Photo[];
}

export const process: ProcessStep[] = [
  {
    no: '01', slug: 'core-assembly', title: 'Core assembly',
    summary: 'The main assembly frame: core, clamping structure, feet and the supports for tap and line terminals.',
    body: [
      'The core is built from cold-rolled grain-oriented silicon steel sheets, available in various thicknesses and grades. The grade defines the loss per kilogram while the transformer is energised; rising power tariffs have made economical, optimum-loss design central to every order.',
      'The core is mitred and assembled in a step-lap formation, with minimum gap at the mitred joints.',
      'The clamping structure is a fabricated steel frame of standard IS angles, channels or plate, held vertically and horizontally by tie rods. The vertical tie rods also exert force on the coils during clamping, to counter the stresses generated in operation. The transformer rests on its feet, and the clamping structure carries the framework that routes the tap and line terminals.',
    ],
    points: ['CRGO silicon-steel laminations', 'Mitred, step-lap joints', 'IS-section clamping frame with tie rods'],
    cover: { src: m.coreFrame, alt: 'Three-limb transformer core in its red clamping frame', studio: true },
    photos: [
      { src: m.coreFrame, alt: 'Three-limb transformer core in its clamping frame', studio: true },
      { src: m.coreAssembly, alt: 'Core and clamping structure with terminal supports', studio: true },
      { src: m.coreStacking, alt: 'KPRS technicians stacking core laminations' },
    ],
  },
  {
    no: '02', slug: 'winding', title: 'Winding',
    summary: 'Primary and secondary windings in electrical-grade, high-conductivity copper or aluminium.',
    body: [
      'The main components of a transformer are its primary and secondary windings, made from electrical-grade high-conductivity copper and aluminium. The conductor is drawn to various sizes in round and rectangular section; the choice of conductor and insulation covering depends on the voltage class, current, cooling and insulation clearances.',
      'Coils are formed as helical or spiral windings, multi-turn bobbin type, single-coil multi-turn, or continuous and split disc windings. They are transposed during winding to keep eddy-current loss low.',
      'Each winding is designed with cooling ducts, so that its surfaces are exposed to oil that flows freely without obstruction. The winding ends are left free and long for brazed end connections, and the windings are supported on insulated cylinders for handling and insulation.',
    ],
    points: ['Helical, spiral, bobbin and disc windings', 'Transposed to limit eddy-current loss', 'Cooling ducts for free oil flow'],
    cover: { src: m.windingBay, alt: 'HV and LV winding machines in the KPRS winding bay' },
    photos: [
      { src: m.windingBay, alt: 'Winding bay with HV and LV winding machines' },
      { src: m.windingMachine, alt: 'Winding machine with a coil in progress' },
      { src: m.windingPaper, alt: 'Insulating paper on a winding machine' },
      { src: m.coilsPair, alt: 'Finished windings on their insulated cylinders' },
      { src: m.coilDisc, alt: 'Disc winding with spacers forming the cooling ducts' },
    ],
  },
  {
    no: '03', slug: 'core-coil-assembly', title: 'Core coil assembly',
    summary: 'The windings assembled on the core: the active part of the transformer.',
    body: [
      'The core coil assembly (CCA) is the winding assembly on the core, the vital part of the transformer known as the active part. Its construction defines the insulation scheme, cooling, dynamic withstand capability and handling.',
      'Major insulation withstands the high voltages and isolates the primary from the secondary winding; minor insulation covers turn insulation and joint protection. Both are equally important to successful operation.',
      'Frequent loading and unloading create buckling and bursting forces in the windings. Sufficient radial and axial supports, and firm axial clamping, keep those stresses from damaging the windings. Insulated vertical and horizontal strips form the framework that routes the terminals, and the assembly is built to be lowered into its tank and lifted out again.',
    ],
    points: ['Major and minor insulation', 'Radial and axial supports', 'Clamped for dynamic withstand'],
    cover: { src: m.ccaHv, alt: 'Core coil assembly, HV side, with insulated tap leads and on-load tap changer' },
    photos: [
      { src: m.ccaHv, alt: 'Core coil assembly, HV side' },
      { src: m.ccaLv, alt: 'Core coil assembly, LV side' },
      { src: m.ccaLeadsTeam, alt: 'KPRS technicians routing the leads of a core coil assembly' },
      { src: m.coilLift, alt: 'KPRS technicians lowering a winding onto the core' },
      { src: m.coilTeam, alt: 'Windings being assembled on the core in the KPRS works' },
      { src: m.ccaOltc, alt: 'Three-phase core coil assembly with on-load tap changer' },
    ],
  },
  {
    no: '04', slug: 'drying', title: 'Drying',
    summary: 'Moisture driven out of the paper and wood insulation, by air or under vacuum.',
    body: [
      'Drying is a very important process in transformer manufacture. A significant part of a transformer’s insulation is paper and wood based, with a high affinity for moisture, which weakens its insulation properties and its resistance to high voltage and can cause flashover.',
      'The transformer is dried at various stages depending on its rating and voltage class. Air drying is used for distribution transformers below the 33 kV class; vacuum drying is used for all power transformers of voltage class above 33 kV.',
    ],
    points: ['Air drying below the 33 kV class', 'Vacuum drying above 33 kV', 'Staged by rating and voltage class'],
    cover: { src: m.ovenDoor, alt: 'Vacuum drying oven in the KPRS works' },
    photos: [
      { src: m.ovenCca, alt: 'Core coil assembly inside the vacuum drying oven' },
      { src: m.ovenDoor, alt: 'Vacuum drying oven door on the shop floor' },
      { src: m.ovenOpen, alt: 'Active parts in the open drying oven' },
      { src: m.ovenLoaded, alt: 'Core coil assemblies loaded in the drying oven' },
      { src: m.ovenTrolleys, alt: 'Remote-controlled electric trolleys that carry assemblies into the oven' },
    ],
  },
  {
    no: '05', slug: 'tank-assembly', title: 'Tank assembly',
    summary: 'A leak-proof mild-steel enclosure that holds the active part and provides for cooling.',
    body: [
      'The enclosure of a transformer is its tank: a fabricated structure of mild steel of adequate thickness, formed into a rectangular tank.',
      'The tank has two main functions: to hold the core coil assembly with proper clearances for voltage and oil flow, and to provide for cooling, safety and maintenance. It must be leak-proof and withstand pressure.',
    ],
    points: ['Mild steel of adequate thickness', 'Clearances for voltage and oil flow', 'Leak-proof, pressure-withstanding'],
    cover: { src: m.prodDistribution2, alt: 'KPRS transformer tank with radiators and conservator', studio: true },
    photos: [
      { src: m.prodDistribution2, alt: 'KPRS transformer tank with radiators and conservator', studio: true },
      { src: m.tankCloseup, alt: 'Conservator and bushings on a KPRS transformer' },
      { src: m.fabricationWelding, alt: 'Welder fabricating steel in the KPRS works' },
    ],
  },
  {
    no: '06', slug: 'final-assembly', title: 'Final assembly',
    summary: 'The active part goes into its tank, and every fitting and termination is brought out.',
    body: [
      'The core coil assembly is inserted into the tank and every internal clearance is checked; the assembly must stand freely inside the tank. The primary and secondary terminations are brought out through porcelain or epoxy-cast bushings, and tap-switch or OLTC connections are made to the insulated board on the tank.',
      'Handling and jacking facilities are provided to lift the tank or jack it for fixing detachable rollers, and valves are fitted for oil filling, filtration, sampling and draining. Safety devices such as the Buchholz relay, pressure relief valve, temperature recording and control instruments, neutral current transformer, and protection and instrument transformers are available as customised features.',
      'A conservator takes up the expansion and contraction of the oil over the operating cycle; with an OLTC, a separate conservator is also provided. Terminals are identified on the bushings.',
    ],
    points: ['Clearances checked inside the tank', 'Porcelain or epoxy-cast bushings', 'Conservator and protection devices'],
    cover: { src: m.tankFinal, alt: 'Active part with insulated leads ready for tanking' },
    photos: [
      { src: m.tankFinal, alt: 'Active part with insulated leads ready for tanking' },
      { src: m.ccaThreeLimb, alt: 'Three-limb core coil assembly with clamping frame', studio: true },
      { src: m.powerAssembled, alt: 'Assembled KPRS power transformer with conservator and radiators' },
    ],
  },
  {
    no: '07', slug: 'testing-and-inspection', title: 'Testing & inspection',
    summary: 'Every transformer routine-tested to IS 2026 and IS 1180, with a report for each unit.',
    body: [
      'All transformers manufactured are subjected to 100% routine testing as per IS 2026 and IS 1180. Test reports and certificates for each KPRS transformer are made available to the customer.',
      'The test area is equipped with high-voltage test transformers of 70 kV and 170 kV, a motor-generator set for high-frequency testing, an intermediate transformer, ratio meter, megger, micro-ohm meter, power analyser and BDV tester.',
    ],
    points: ['100% routine testing', 'IS 2026 and IS 1180', 'Report and certificate with every unit'],
    cover: { src: m.testDesk, alt: 'Test control desk in the KPRS test area' },
    photos: [
      { src: m.testDesk, alt: 'Test control desk in the KPRS test area' },
      { src: m.coilStore, alt: 'Tap-changer racks and a finished winding on the shop floor' },
    ],
  },
  {
    no: '08', slug: 'painting-and-dispatch', title: 'Painting & dispatch',
    summary: 'Primed, finished in shade 631 admiralty grey or the colour ordered, and dispatched.',
    body: [
      'All transformers are given a final coat of finish paint before delivery; the tank is first primer-coated. The finish is generally shade 631 admiralty grey as per IS 5, and another colour is applied if the customer specifies it in the purchase order. Extra paint for touch-up is given on request.',
      'The transformer is dispatched to the customer’s destination as per the agreed terms.',
    ],
    points: ['Primer and finish coat', 'Shade 631 admiralty grey, IS 5', 'Dispatched on agreed terms'],
    cover: { src: m.painting, alt: 'Transformer in the KPRS painting booth' },
    photos: [
      { src: m.painting, alt: 'Transformer in the KPRS painting booth' },
      { src: m.prodDistribution1, alt: 'Finished KPRS transformer in admiralty grey', studio: true },
    ],
  },
];

export const stageBySlug = (slug: string) => process.find(s => s.slug === slug);

/* --------------------------------------------------------- infrastructure */

export const infrastructure = {
  location: 'Bommasandra Industrial Area, Bangalore',
  design:
    'The company’s strength is in design. Experienced engineers develop HV-class transformers using in-house design software, and a customised resource-planning system runs enquiries, order booking, production planning, purchasing, inventory and sales reporting.',
  production:
    'Every assembly and sub-assembly is produced in-house and checked by stage inspection. Staff are trained across processes, and flexible manufacturing makes the most of the floor space. Customers visit for inspection, vendor development and audits.',
  machinery: [
    'EOT cranes', 'HV winding machines', 'LV winding machines', 'Heating oven with vacuum drying',
    'Bending and punching machine', 'Band saw', 'Drilling machine', 'Welding transformers',
    'Vacuum filter machine', 'Fabricated oil storage tank', 'Underground storage tank',
    'Bench grinder', 'Insulation cutting machine', 'Painting booth',
  ],
  photos: [
    { src: m.windingBay, alt: 'Winding bay with HV and LV winding machines' },
    { src: m.ovenDoor, alt: 'Vacuum drying oven on the shop floor' },
    { src: m.testDesk, alt: 'Test control desk' },
    { src: m.painting, alt: 'Painting booth' },
    { src: m.windingMachine, alt: 'Winding machine' },
    { src: m.coilStore, alt: 'Tap-changer racks and a finished winding' },
  ] as Photo[],
};

/* ---------------------------------------------------------------- quality */

export const testEquipment = [
  { name: 'High-voltage test transformer', detail: '70 kV and 170 kV' },
  { name: 'Motor-generator set', detail: 'For high-frequency testing' },
  { name: 'Intermediate transformer', detail: '' },
  { name: 'Ratio meter', detail: '' },
  { name: 'Megger', detail: 'Insulation resistance' },
  { name: 'Micro-ohm meter', detail: 'Winding resistance' },
  { name: 'Power analyser', detail: '' },
  { name: 'BDV tester', detail: 'Oil breakdown voltage' },
  { name: 'Dimmerstat', detail: '' },
  { name: 'Oil filtration system', detail: '' },
  { name: 'Pressure gauges and flow meter', detail: '' },
  { name: 'Micrometer, vernier caliper, steel scale and tape', detail: 'Dimensional inspection' },
  { name: 'Air compressor', detail: '' },
];

export const standards = [
  { code: 'IS 2026', scope: 'Power transformers' },
  { code: 'IS 1180', scope: 'Distribution transformers, including energy-efficiency levels (IS 1180:2014 and amendments)' },
  { code: 'IS 11171', scope: 'Dry-type transformers' },
  { code: 'IEC 60076', scope: 'Power transformers' },
  { code: 'IS 5', scope: 'Finish paint colours (shade 631, admiralty grey)' },
];

export const approvals = [
  { name: 'BIS licence', body: 'Bureau of Indian Standards' },
  { name: 'Star-rated transformers', body: 'Bureau of Energy Efficiency (BEE)' },
  { name: 'ISO 9001', body: 'Quality management system' },
  { name: 'BESCOM approval', body: 'Bangalore Electricity Supply Company' },
  { name: 'MESCOM approval', body: 'Mangalore Electricity Supply Company' },
  { name: 'CHESCOM approval', body: 'Chamundeshwari Electricity Supply Corporation' },
];

/* ------------------------------------------------------------ navigation */

export interface NavLink { href: string; label: string; note?: string }
export interface NavGroup { label: string; href: string; links: NavLink[] }

/** Primary navigation: four groups, plus Services and Contact. */
export const navGroups: NavGroup[] = [
  {
    label: 'Company', href: '/about', links: [
      { href: '/about', label: 'About company', note: 'Since 1992, Bangalore' },
      { href: '/infrastructure', label: 'Infrastructure & facilities', note: 'Plant, machinery, test bay' },
      { href: '/certifications', label: 'Certifications', note: 'BIS, ISO 9001, utility approvals' },
      { href: '/standards', label: 'Standards & guidelines', note: 'IS 2026, IS 1180, BEE' },
      { href: '/clients', label: 'Clients', note: 'Utilities, industry, buildings' },
      { href: '/careers', label: 'Careers', note: 'Work with KPRS' },
    ],
  },
  {
    label: 'Products', href: '/products', links: [
      { href: '/products/power-transformers', label: 'Power transformers', note: '5 – 50 MVA' },
      { href: '/products/furnace-duty-transformers', label: 'Furnace duty transformers', note: '63 – 2 500 kVA' },
      { href: '/products/dry-type-transformers', label: 'Dry type transformers', note: '63 – 2 000 kVA' },
      { href: '/products/distribution-transformers', label: 'Distribution transformers', note: 'from 25 kVA' },
    ],
  },
  {
    label: 'Manufacturing', href: '/manufacturing', links: [
      { href: '/manufacturing', label: 'Manufacturing process', note: 'All eight stages' },
      ...process.map(s => ({ href: `/manufacturing/${s.slug}`, label: s.title, note: s.no })),
    ],
  },
  {
    label: 'Projects', href: '/installations', links: [
      { href: '/installations', label: 'Installations', note: 'Transformers at site' },
      { href: '/gallery', label: 'Gallery', note: 'Products, shop floor, events' },
    ],
  },
];

export const navSingles: NavLink[] = [{ href: '/services', label: 'Services' }];

/** Kept for older imports. */
export const nav = [
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/manufacturing', label: 'Manufacturing' },
  { href: '/infrastructure', label: 'Infrastructure' },
  { href: '/standards', label: 'Standards' },
] as const;
