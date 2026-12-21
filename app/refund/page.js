import PageHeader from '@/components/PageHeader';
import { SITE } from '@/data/site';

export const metadata = { title: 'Refund policy | CodersHive' };

export default function RefundPage() {
  return (
    <main>
      <PageHeader eyebrow="Legal" ghost="Refunds" title="Refund policy."
        lede="How refunds work for project engagements and our products." />
      <section className="band tight">
        <div className="wrap legal-body">
          <p className="legal-note">PLACEHOLDER — replace each section below with your counsel-approved text before launch.</p>
          <h2>1. Project engagements</h2>
          <p>Deposits secure your slot and cover discovery work already performed. Completed milestones are non-refundable; unstarted milestones are refundable in full.</p>
          <h2>2. Products and subscriptions</h2>
          <p>Subscription products can be cancelled any time; access runs to the end of the paid period. Refund requests within 7 days of first purchase are honoured.</p>
          <h2>3. How to request</h2>
          <p>Email {SITE.contact.email} with your invoice number. We reply within one working day.</p>
        </div>
      </section>
    </main>
  );
}
