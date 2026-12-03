import type { Metadata } from 'next';
import { clients } from '@/content/projects';
import { ClientGrid } from '@/components/site/ClientLogos';
import { CtaBand, PageHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Clients',
  description: 'KPRS transformer customers: electricity supply companies, water boards, public-sector manufacturers, industry, hospitals and developers.',
  alternates: { canonical: '/clients' },
};

export default function ClientsPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        layout="text"
        crumbs={[{ label: 'Company', href: '/about' }, { label: 'Clients' }]}
        eyebrow={`Clients · ${clients.length} organisations`}
        title={['Supplying utilities,', 'industry and', 'institutions']}
        lede="Electricity supply companies, water and drainage boards, public-sector manufacturers, industry, hospitals, educational institutions and developers."
      />
      <section className="sec sec--tight surface-sky" data-tone="paper" aria-label="Client logos">
        <div className="wrap"><ClientGrid /></div>
      </section>
      <CtaBand title={['Join them']} body="Tell us what your site needs. The design team will respond with a proposal."
        primary={{ href: '/contact', label: 'Send an enquiry' }} secondary={{ href: '/installations', label: 'See installations' }} />
    </main>
  );
}
