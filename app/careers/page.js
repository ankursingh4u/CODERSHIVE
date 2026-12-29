import PageHeader from '@/components/PageHeader';
import MarqueeBand from '@/components/MarqueeBand';
import Careers from '@/components/Careers';

export const metadata = {
  title: 'Careers | CodersHive',
  description: 'Six-month paid internships in software, digital marketing and operations at CodersHive, Jaipur. Real client projects with senior mentorship.'
};

export default function CareersPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Careers"
        title="Join the hive."
        lede="We hire people who want to ship real things early. You will work on live client projects from your first week, with someone senior reviewing everything you touch."
      />
      <MarqueeBand words={['Join the hive', 'Build', 'Learn', 'Ship']} />
      <div data-bg="team"><Careers /></div>
    </main>
  );
}
