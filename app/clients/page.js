import PageHeader from '@/components/PageHeader';
import VaultRequest from '@/components/VaultRequest';

export const metadata = {
  title: 'Client portfolio | CodersHive',
  description: 'Request private access to our named client portfolio.',
  robots: { index: false, follow: false }
};

/* The public site shows every case study without client names. Verified
   businesses get the named version through a private, expiring link. */
export default function ClientsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Client portfolio"
        ghost="Private"
        title="Who we work with, shared privately."
        lede="We keep client names off the public site to protect the businesses we work with. Tell us who you are, and if it checks out we send you a private link with the full named portfolio. The link is personal to you and expires in 48 hours."
      />
      <section className="band tight">
        <div className="wrap">
          <VaultRequest />
        </div>
      </section>
    </main>
  );
}
