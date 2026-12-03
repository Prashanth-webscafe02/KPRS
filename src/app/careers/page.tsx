import type { Metadata } from 'next';
import { company } from '@/content/company';
import { media as m } from '@/content/projects';
import { PageHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Careers at KPRS Transformers, Bangalore: design, winding, assembly, testing and service.',
  alternates: { canonical: '/careers' },
};

// The official careers page lists no openings and gives no careers address.
// CONFIGURE: when KPRS supplies openings or a careers email, add them here.
export default function CareersPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        crumbs={[{ label: 'Company', href: '/about' }, { label: 'Careers' }]}
        eyebrow="Careers"
        title={['Build transformers', 'with us']}
        lede="KPRS trains its people across processes, from design and winding to assembly, testing and service, and keeps updating the skills of the people who build the machines."
        photo={{ src: m.coilTeam, alt: 'KPRS technicians assembling windings on the core' }}
      >
        <div className="careers-note">
          <p className="h4">No openings are listed at the moment.</p>
          <p className="muted">To introduce yourself, write to <a className="accent" href={`mailto:${company.email}?subject=${encodeURIComponent('Careers enquiry')}`}>{company.email}</a> with “Careers” in the subject, or call <a className="accent" href={company.phones[0].href}>{company.phones[0].label}</a>.</p>
        </div>
      </PageHead>
    </main>
  );
}
