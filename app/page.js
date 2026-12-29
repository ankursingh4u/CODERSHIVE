import Link from 'next/link';
import HeroReflekt from '@/components/HeroReflekt';
import Stage from '@/components/Stage';
import HighlightScroll from '@/components/HighlightScroll';
import LinkRows from '@/components/LinkRows';
import OnAir from '@/components/OnAir';
import WorkRail from '@/components/WorkRail';
import FeatureStory from '@/components/FeatureStory';
import Story from '@/components/Story';
import Counter from '@/components/Counter';
import Reveal from '@/components/Reveal';
import MarqueeBand from '@/components/MarqueeBand';
import ServicesGiant from '@/components/ServicesGiant';
import ServicesSticky from '@/components/ServicesSticky';
import ProcessTeaser from '@/components/ProcessTeaser';
import ContactCTA from '@/components/ContactCTA';
import SectionBackdrops from '@/components/SectionBackdrops';
import { SITE } from '@/data/site';

export default function Home() {
  return (
    <main>
      <SectionBackdrops />
      <HeroReflekt />
      <Stage />
      <section className="band intro-band" id="intro" data-bg="team">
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
      <div data-bg="team"><Story /></div>
      <OnAir />
      <div data-bg="studio"><WorkRail /></div>
      <FeatureStory />
      <div data-bg="coding"><ServicesGiant /></div>
      <ServicesSticky />
      <section className="band tight" data-bg="growth">
        <div className="wrap">
          <Reveal as="div" className="nextstep">
            <div>
              <h2>You make the product. We sell it online.</h2>
              <p>One page for small product sellers — jewellery, handmade goods, clothing — with no tech words on it.</p>
            </div>
            <div className="nextstep-cta">
              <Link className="btn" href="/grow">Grow your brand</Link>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="band tight" data-bg="seo">
        <div className="wrap">
          <div className="head">
            <span className="tag">The numbers</span>
            <h2>Proof, not promises.</h2>
          </div>
          <div className="stats">
            {SITE.stats.map((s, i) => (
              <Reveal as="div" className="stat" key={s.label} delay={i * 0.08}>
                <Counter n={s.n} pre={s.pre} suf={s.suf} />
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ProcessTeaser />
      <MarqueeBand words={['Build', 'Grow', 'Manage', 'Go global']} alt />
      <ContactCTA />
    </main>
  );
}
