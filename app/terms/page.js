import PageHeader from '@/components/PageHeader';
import { SITE } from '@/data/site';

export const metadata = { title: 'Terms and conditions | CodersHive' };

export default function TermsPage() {
  return (
    <main>
      <PageHeader eyebrow="Legal" ghost="Terms" title="Terms and conditions."
        lede="The ground rules for working with CodersHive and using this website." />
      <section className="band tight">
        <div className="wrap legal-body">
          <p><em>Last updated: December 2026</em></p>
          <h2>1. Who we are</h2>
          <p>CodersHive is a software, web and app studio based in Jaipur, India. These terms govern the use of this website and the engagement of our services.</p>
          <h2>2. Services and scope</h2>
          <p>Every engagement is defined by a written scope agreed before work begins. Changes to scope are agreed in writing and may affect timeline and cost.</p>
          <h2>3. Payments</h2>
          <p>Invoices are payable per the schedule in your proposal. Work may be paused on overdue invoices.</p>
          <h2>4. Intellectual property</h2>
          <p>On full payment, deliverables created for you are yours. Tools, libraries and know-how we bring remain ours and are licensed for your use.</p>
          <h2>5. Timelines and cooperation</h2>
          <p>Timelines assume timely feedback, content and approvals from your side. Delays in those inputs move the timeline by at least the same amount.</p>
          <h2>6. Liability</h2>
          <p>Our liability is limited to the fees paid for the engagement giving rise to the claim, to the extent permitted by law. We are not liable for indirect or consequential losses.</p>
          <h2>7. Governing law</h2>
          <p>These terms are governed by the laws of India, with courts in Jaipur, Rajasthan having jurisdiction.</p>
          <h2>8. Contact</h2>
          <p>Questions about these terms: {SITE.contact.email}</p>
        </div>
      </section>
    </main>
  );
}
