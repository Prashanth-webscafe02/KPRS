import type { Metadata } from 'next';
import { gallery, galleryCategories } from '@/content/projects';
import GalleryGrid from '@/components/site/GalleryGrid';
import { CtaBand, PageHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photographs of KPRS transformers, the shop floor at Bommasandra, installations at site and company events.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        layout="text"
        crumbs={[{ label: 'Projects', href: '/installations' }, { label: 'Gallery' }]}
        eyebrow="Gallery"
        title={['Products, the shop', 'floor and the field']}
        lede="Photographs from the KPRS works and from site. Filter by subject, and select any photograph to view it larger."
      />
      <section className="sec sec--tight gal" data-tone="paper" aria-label="Photographs">
        <div className="wrap">
          <GalleryGrid items={gallery} categories={galleryCategories} />
        </div>
      </section>
      <CtaBand title={['See a transformer', 'being built']} body="Follow the eight stages of manufacture, with photographs of each."
        primary={{ href: '/manufacturing', label: 'Manufacturing process' }} secondary={{ href: '/installations', label: 'Installations' }} />
    </main>
  );
}
