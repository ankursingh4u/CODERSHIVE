import TeamHero from '@/components/TeamHero';
import Team from '@/components/Team';

export const metadata = {
  title: 'Team | CodersHive',
  description: 'A small senior team in Jaipur. The people you meet in the first call are the people who build the thing.'
};

export default function TeamPage() {
  return (
    <main>
      <TeamHero />
      <div data-bg="team"><Team /></div>
    </main>
  );
}
