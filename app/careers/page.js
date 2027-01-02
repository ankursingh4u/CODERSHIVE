import PageHeader from '@/components/PageHeader';
import MarqueeBand from '@/components/MarqueeBand';
import Careers from '@/components/Careers';

export const metadata = {
  title: 'Careers | CodersHive',
  description: 'No roles are open right now, but we always read applications from people who build. Send us your work and tell us what you are good at.'
};

export default function CareersPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Careers"
        title="Join the hive."
        lede="No roles are open right now. But we hire people who want to ship real things early — if that sounds like you, send an open application and we will keep it on file."
      />
      <MarqueeBand words={['Join the hive', 'Build', 'Learn', 'Ship']} />
      <div data-bg="team"><Careers /></div>
    </main>
  );
}
