import PageHeader from '@/components/PageHeader';
import ServicePanels from '@/components/ServicePanels';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'Services | CodersHive',
  description: 'Web and mobile apps, CRM and PMS tools, Shopify builds, SEO and marketing, plus managed IT, security and backups.'
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="Build it, grow it, keep it running."
        lede="Three chapters of work. Take one, or hand us the whole lifecycle and deal with a single team."
      />
      <div data-bg="coding"><ServicePanels group="build" id="build" label="Chapter 01 — Build" /></div>
      <div data-bg="seo"><ServicePanels group="grow" id="grow" label="Chapter 02 — Grow" /></div>
      <div data-bg="ops"><ServicePanels group="manage" id="manage" label="Chapter 03 — Manage" /></div>
      <NextStep
        title="Not sure which of these you need?"
        text="Tell us the problem rather than the service. We will tell you what it actually takes, and what it does not."
        href="/contact" label="Book a call" secondary={['/work', 'See the work']}
      />
    </main>
  );
}
