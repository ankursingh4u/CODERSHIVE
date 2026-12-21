import HeroReflekt from '@/components/HeroReflekt';
import Stage from '@/components/Stage';
import HighlightScroll from '@/components/HighlightScroll';
import LinkRows from '@/components/LinkRows';
import OnAir from '@/components/OnAir';
import WorkRail from '@/components/WorkRail';
import ServicesGiant from '@/components/ServicesGiant';
import ServicesSticky from '@/components/ServicesSticky';
import ProcessTeaser from '@/components/ProcessTeaser';
import ContactCTA from '@/components/ContactCTA';

export default function Home() {
  return (
    <main>
      <HeroReflekt />
      <Stage />
      <section className="band intro-band" id="intro">
        <div className="wrap intro-grid">
          <span className="intro-k"><i />Intro</span>
          <div>
            <HighlightScroll text="→ Most software gets bought once and fought with daily. We build the other kind: web apps, CRM tools, PMS for hotels and hospitals, Shopify apps, iOS and Android apps — then we grow them with SEO, marketing and affiliate programs, and take Indian businesses global." />
            <LinkRows rows={[
              ['/contact', 'Start a project', '→'],
              ['/products', 'See our products', '↘']
            ]} />
          </div>
        </div>
      </section>
      <OnAir />
      <WorkRail />
      <ServicesGiant />
      <ServicesSticky />
      <ProcessTeaser />
      <ContactCTA />
    </main>
  );
}
