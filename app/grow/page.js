import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import GrowCompare from '@/components/GrowCompare';
import GrowCards from '@/components/GrowCards';
import GrowSteps from '@/components/GrowSteps';
import GrowFaq from '@/components/GrowFaq';
import WhatsAppCta from '@/components/WhatsAppCta';
import NextStep from '@/components/NextStep';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Grow your brand | CodersHive',
  description: 'You make the product — jewellery, handmade goods or clothing. We photograph it, build your online store, bring buyers and take it to the world.',
  openGraph: {
    title: 'Grow your brand | CodersHive',
    description: 'You make it. We take it online and to the world.',
    type: 'website'
  }
};

/* One page for small product sellers, written without tech words. Each section
   says its thing once; anything another page already explains is one line and
   a link (/global, /process, /work). */
export default function GrowPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Grow your brand"
        ghost="Grow"
        title="You make it. We take it online and to the world."
        lede="For people who make and sell real products — jewellery, handmade goods, clothing. No tech knowledge needed."
      >
        <div className="cta"><WhatsAppCta /></div>
      </PageHeader>

      <section className="band tight" data-bg="studio">
        <div className="wrap">
          <div className="head">
            <span className="tag">Photos sell products</span>
            <h2>One product. Two photos.</h2>
            <p>Drag the line. Left is a phone photo. Right is our studio photo of the same product.</p>
          </div>
          <Reveal as="div">
            <GrowCompare
              before="/assets/photos/grow-before-phone.jpg"
              after="/assets/photos/grow-after-studio.jpg"
            />
          </Reveal>
        </div>
      </section>

      <div data-bg="growth"><GrowCards /></div>
      <div data-bg="team"><GrowSteps /></div>

      <NextStep
        title="A village workshop now sells to the world."
        text="38 women artisans make handcrafted pooja products. We run their store, brand, payments and the push into other countries."
        href="/work" label="Read their story" secondary={['/global', 'How selling abroad works']}
      />

      <GrowFaq />

      <section className="gfinal">
        <div className="wrap gfinal-in">
          <span className="gfinal-k">START TODAY</span>
          <h2>Your product deserves to be seen.</h2>
          <p>Send us one photo on WhatsApp. We reply within one working day.</p>
          <WhatsAppCta />
          <p className="gfinal-alt">No WhatsApp? <Link href="/contact">Write to us here</Link>.</p>
        </div>
      </section>
    </main>
  );
}
