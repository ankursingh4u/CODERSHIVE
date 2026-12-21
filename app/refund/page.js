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
          <p><em>Last updated: December 2026</em></p>
          <h2>1. Project engagements</h2>
          <p>Deposits secure your slot and cover discovery work already performed. Completed milestones are non-refundable; unstarted milestones are refundable in full.</p>
          <h2>2. Products and subscriptions</h2>
          <p>Subscription products can be cancelled any time; access runs to the end of the paid period. Refund requests within 7 days of first purchase are honoured.</p>
          <h2>3. Third-party costs</h2>
          <p>Costs paid on your behalf to third parties — domains, hosting, licences, app-store fees, ad spend — are non-refundable once incurred.</p>
          <h2>4. How to request</h2>
          <p>Email {SITE.contact.email} with your invoice number. We reply within one working day, and approved refunds are returned to the original payment method within 7–10 working days.</p>
        </div>
      </section>
    </main>
  );
}
