import PageHeader from '@/components/PageHeader';
import Global from '@/components/Global';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'Go global | CodersHive',
  description: 'Company setup in the US, UK, UAE or Singapore, cross-border payments, global infrastructure and localized marketing.'
};

export default function GlobalPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Go global"
        ghost="Global"
        title="Take your Indian business global."
        lede="Incorporation, banking, payments and marketing in four markets — handled as one project, with compliance built in. Never sold online before? Even better: you keep making the product, we run the selling."
      />
      <div data-bg="ops"><Global /></div>
      <NextStep
        title="Which market are you aiming at?"
        text="Each one has different costs, timelines and tax consequences. We will walk you through the real numbers before you pick."
        href="/contact" label="Talk to us" secondary={['/work', 'See an expansion']}
      />
    </main>
  );
}
