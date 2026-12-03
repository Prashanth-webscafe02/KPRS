import type { Metadata } from 'next';
import { approvals } from '@/content/company';
import { certificates } from '@/content/projects';
import { CtaBand, PageHead, SecHead } from '@/components/site/ui';
import ViewerGrid from '@/components/site/ViewerGrid';

export const metadata: Metadata = {
  title: 'Certifications',
  description: 'KPRS certifications and approvals: ISO 9001:2015, BIS licence and endorsements, BEE star rating, and BESCOM, MESCOM and CHESCOM vendor approvals.',
  alternates: { canonical: '/certifications' },
};

const GROUPS = ['ISO', 'BIS', 'BESCOM', 'MESCOM', 'CHESCOM'] as const;

export default function CertificationsPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        layout="text"
        crumbs={[{ label: 'Company', href: '/about' }, { label: 'Certifications' }]}
        eyebrow="Certifications & approvals"
        title={['Licensed, rated', 'and approved']}
        lede="KPRS offers ISI-licensed, star-rated transformers certified by the Bureau of Energy Efficiency and approved to BIS standards, for utilities, industrial customers, multi-storey buildings and other users."
      >
        <ul className="regs regs--inline">
          {approvals.map(a => <li key={a.name}><strong>{a.name}</strong><span>{a.body}</span></li>)}
        </ul>
      </PageHead>

      {GROUPS.map((g, i) => {
        const docs = certificates.filter(c => c.group === g);
        return (
          <section key={g} className={`sec sec--tight ${i % 2 ? '' : 'surface-mist'}`} data-tone="paper" aria-label={`${g} documents`}>
            <div className="wrap">
              <SecHead eyebrow={`${String(i + 1).padStart(2, '0')} · ${g}`} title={[docs[0].issuer]}
                intro={`${docs.length} document${docs.length > 1 ? 's' : ''}, as published. Select one to read it.`} />
              <div data-reveal>
                <ViewerGrid className="certgrid" label={`${g} certificates`} sizes="(max-width: 600px) 50vw, 22vw" tint={false}
                  items={docs.map(d => ({ src: d.img, alt: d.title, caption: `${d.title} · ${d.issuer}`, title: d.title }))} />
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand title={['Need copies for', 'vendor registration?']} body="The sales team can share current certificates and approvals with your purchase or vendor-development department."
        primary={{ href: '/contact', label: 'Request documents' }} secondary={{ href: '/standards', label: 'Standards & guidelines' }} />
    </main>
  );
}
