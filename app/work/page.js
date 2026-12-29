import PageHeader from '@/components/PageHeader';
import MarqueeBand from '@/components/MarqueeBand';
import CaseStudies from '@/components/CaseStudies';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'Work | CodersHive',
  description: 'Case studies: global expansion, CRM tools, hotel PMS and Shopify builds.'
};

export default function WorkPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Work"
        title="Work that moved the numbers."
        lede="A look at recent projects — what the client needed, what we built, and what changed afterwards."
      />
      <MarqueeBand words={['Selected work', 'Explorations', 'CodersHive']} />
      <div data-bg="studio"><CaseStudies /></div>
      <NextStep
        title="Your project could be the next one here."
        text="Tell us where you are now and where you need to be. We will scope it honestly, including the parts we would not charge you for."
        href="/contact" label="Book a call" secondary={['/process', 'How we work']}
      />
    </main>
  );
}
