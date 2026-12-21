'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import MaskText from './MaskText';
import { SITE } from '@/data/site';

const EASE = [0.22, 1, 0.36, 1];

function Chapter({ s, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 35%'] });
  const dotScale = useTransform(scrollYProgress, [0, 1], [0.4, 1]);
  const dotOpacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <article className="story-step" ref={ref}>
      <div className="story-marker" aria-hidden="true">
        <motion.span className="story-dot" style={{ scale: dotScale, opacity: dotOpacity }} />
      </div>
      <div className="story-body">
        <motion.span
          className="story-k"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {s.k}
        </motion.span>
        <MaskText as="h3" text={s.t} />
        <MaskText as="p" className="story-d" text={s.d} delay={0.12} step={0.008} />
      </div>
    </article>
  );
}

export default function Story() {
  const rail = useRef(null);
  // The rail fills as the section scrolls, tying the chapters together.
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <section id="story" className="band story">
      <div className="wrap">
        <div className="head">
          <span className="tag">Our story</span>
          <MaskText as="h2" text="From one room in Rajasthan to launches on four continents." />
          <MaskText
            as="p" className="lede" delay={0.18} step={0.012}
            text="We did not start with an office or a network. We started with the work."
          />
        </div>

        <div className="story-rail" ref={rail}>
          <div className="story-track" aria-hidden="true">
            <motion.div className="story-fill" style={{ scaleY: fill }} />
          </div>
          {SITE.story.map((s, i) => <Chapter key={s.k} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
