import PageHeader from '@/components/PageHeader';
import MarqueeBand from '@/components/MarqueeBand';
import Careers from '@/components/Careers';

export const metadata = {
  title: 'Careers | CodersHive',
  description: 'Work at CodersHive, Jaipur. We hire people who build — send us your work and tell us what you are good at.'
};

export default function CareersPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Careers"
        title="Join the hive."
        lede="We hire people who want to ship real things early. You will work on live client projects with someone senior reviewing everything you touch — tell us what you are good at."
      />
      <MarqueeBand words={['Join the hive', 'Build', 'Learn', 'Ship']} />
      <div data-bg="team"><Careers /></div>
    </main>
  );
}
