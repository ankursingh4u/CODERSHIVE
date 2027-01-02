import PageHeader from '@/components/PageHeader';
import Pricing from '@/components/Pricing';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'Pricing | CodersHive',
  description: 'Simple pricing to get your business online. Start with a one-time setup, choose a monthly plan, or build your own and see the price straight away.'
};

export default function PricingPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Pricing"
        ghost="PRICING"
        title="Simple pricing to get your business online."
        lede="Start with a one-time setup, choose a monthly plan, or build your own and see the price straight away."
      />
      <Pricing />
      <NextStep
        title="Not sure which plan fits?"
        text="Send us a message — we will look at your business and tell you honestly what you need, and what you don't."
        href="/contact" label="Talk to us"
        secondary={['/work', 'See our work first']}
      />
    </main>
  );
}
