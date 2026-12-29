import PageHeader from '@/components/PageHeader';
import MarqueeBand from '@/components/MarqueeBand';
import HighlightScroll from '@/components/HighlightScroll';
import LinkRows from '@/components/LinkRows';
import Products from '@/components/Products';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'Products | CodersHive',
  description: 'Software we build and run ourselves: a URL shortener, an AI search visibility platform, a news aggregator, a CRM, and client builds.'
};

export default function ProductsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Products"
        title="Software we run ourselves."
        lede="We do not only build for clients. These are our own products — the same stack, the same standards, shipped and maintained in public."
      />
      <MarqueeBand words={['URL shortener', 'AI search', 'News aggregator', 'CRM', 'Client builds']} />
      <section className="band tight intro-band">
        <div className="wrap intro-grid">
          <span className="intro-k"><i />Proof</span>
          <div>
            <HighlightScroll text="→ The fastest way to judge a studio is to use something it built for itself. Every product below is live, maintained and paying its own way — same stack, same standards we ship to clients." />
            <LinkRows rows={[
              ['/contact', 'Build something with us', '→'],
              ['/work', 'See client work', '↘']
            ]} />
          </div>
        </div>
      </section>
      <div data-bg="coding"><Products /></div>
      <NextStep
        title="Want something like this for your business?"
        text="Every product here started as the same conversation: a specific problem, a scope, and a date."
        href="/contact" label="Start a project" secondary={['/services', 'Browse services']}
      />
    </main>
  );
}
