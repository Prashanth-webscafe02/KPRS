// Copy for the homepage assembly section. Every sentence restates content KPRS
// already publishes (the manufacturing stages in content/company.ts and the
// power-transformer fittings list); nothing here adds a rating or a figure.
// The 3D model it accompanies is ILLUSTRATIVE: the generic three-phase,
// oil-immersed transformer used across the site, not a drawing of a KPRS unit.
import { process } from './company';
import * as m from './media';
import type { StaticImageData } from 'next/image';

const stage = (slug: string) => process.find(s => s.slug === slug)!;

/** Anchors the scene can draw a connector to (see three/assemblyScene.ts). */
export type AssemblyAnchor =
  | 'conservator' | 'bushing' | 'radiator' | 'tank' | 'cover'
  | 'core' | 'yoke' | 'winding' | 'hv' | 'lv' | 'barrier';

export interface AssemblyStep {
  no: string;
  title: string;
  body: string;
  /** Labels shown on the model while this step is active. */
  labels: { anchor: AssemblyAnchor; text: string }[];
  /** Shown instead of the model on phones, without WebGL, or with reduced motion. */
  photo: { src: StaticImageData; alt: string };
  link?: { href: string; label: string };
}

export const assemblySteps: AssemblyStep[] = [
  {
    no: '01',
    title: 'The complete machine',
    body: 'An oil-immersed power transformer: the tank, its radiators, the oil conservator and the outdoor bushings that bring the windings out.',
    labels: [
      { anchor: 'conservator', text: 'Oil conservator' },
      { anchor: 'bushing', text: 'HV bushings' },
      { anchor: 'radiator', text: 'Radiators' },
    ],
    photo: { src: m.prodPower1, alt: 'A KPRS power transformer with conservator and radiators' },
  },
  {
    no: '02',
    title: 'Cover and fittings',
    body: 'The cover carries the bushings and the oil conservator. Porcelain or epoxy-cast bushings, the conservator and protection devices are fitted at final assembly.',
    labels: [
      { anchor: 'cover', text: 'Tank cover' },
      { anchor: 'bushing', text: 'Bushings' },
    ],
    photo: { src: m.tankCloseup, alt: 'Close-up of a KPRS transformer tank and fittings' },
    link: { href: '/manufacturing/final-assembly', label: 'Final assembly' },
  },
  {
    no: '03',
    title: 'Inside the tank',
    body: `${stage('tank-assembly').summary} Inside it sits the active part: the windings assembled on the core.`,
    labels: [
      { anchor: 'tank', text: 'Mild-steel tank' },
      { anchor: 'winding', text: 'Core coil assembly' },
    ],
    photo: { src: m.ccaHv, alt: 'Core coil assembly of a KPRS power transformer, HV side' },
    link: { href: '/manufacturing/tank-assembly', label: 'Tank assembly' },
  },
  {
    no: '04',
    title: 'The magnetic core',
    body: `${stage('core-assembly').points[0]}, built with ${stage('core-assembly').points[1].toLowerCase()} and held in an ${stage('core-assembly').points[2]}.`,
    labels: [
      { anchor: 'core', text: 'CRGO core limb' },
      { anchor: 'yoke', text: 'Top yoke' },
    ],
    photo: { src: m.coreFrame, alt: 'A three-limb transformer core in its clamping frame' },
    link: { href: '/manufacturing/core-assembly', label: 'Core assembly' },
  },
  {
    no: '05',
    title: 'Copper windings',
    body: `${stage('winding').summary} ${stage('core-coil-assembly').points[0]} and ${stage('core-coil-assembly').points[1].toLowerCase()} hold them in place.`,
    labels: [
      { anchor: 'hv', text: 'HV winding' },
      { anchor: 'lv', text: 'LV winding' },
      { anchor: 'barrier', text: 'Insulation barrier' },
    ],
    photo: { src: m.coilsPair, alt: 'Finished windings in the KPRS works' },
    link: { href: '/manufacturing/winding', label: 'Winding' },
  },
  {
    no: '06',
    title: 'Reassembled and tested',
    body: `The active part is dried, tanked and closed up. ${stage('testing-and-inspection').summary}`,
    labels: [],
    photo: { src: m.testDesk, alt: 'The test control desk in the KPRS works' },
    link: { href: '/manufacturing/testing-and-inspection', label: 'Testing & inspection' },
  },
];
