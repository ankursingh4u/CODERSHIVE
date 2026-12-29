import PageHeader from '@/components/PageHeader';
import MarqueeBand from '@/components/MarqueeBand';
import ProcessStages from '@/components/ProcessStages';
import Stack from '@/components/Stack';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'How we work | CodersHive',
  description: 'Discover, design, build, launch, grow — clear steps, a working demo every week, no surprises on the invoice.'
};

export default function ProcessPage() {
  return (
    <main>
      <PageHeader
        eyebrow="How we work"
        ghost="Process"
        title="From idea to launch, without the guesswork."
        lede="Five steps, a working demo every week, and a scope you agreed to before anyone wrote code."
      />
      <MarqueeBand words={['Discover', 'Design', 'Build', 'Launch', 'Grow']} />
      <div data-bg="coding"><ProcessStages /></div>
      <div data-bg="team"><Stack /></div>
      <NextStep
        title="Ready to start at step one?"
        text="Discovery is a conversation, not an invoice. We will tell you what the build actually involves before you commit."
        href="/contact" label="Book a call" secondary={['/work', 'See the results']}
      />
    </main>
  );
}
