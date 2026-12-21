'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import MaskText from './MaskText';
import { SITE } from '@/data/site';

const EASE = [0.22, 1, 0.36, 1];

/* Home: three doors into the site, laid straight on the page as editorial rows
   separated by hairlines — no boxes. */
export default function Chapters() {
  return (
    <section id="chapters" className="band">
      <div className="wrap">
        <div className="head">
          <span className="tag">What we do</span>
          <MaskText as="h2" text="Three kinds of work. Usually in this order." />
          <MaskText
            as="p" className="lede" delay={0.18} step={0.012}
            text="Most clients start at one and grow into the rest. Pick the one that matches where you are now."
          />
        </div>

        <div className="rows">
          {SITE.serviceGroups.map((g, i) => {
            const items = SITE.services.filter((s) => s.g === g.id);
            return (
              <Link href={`/services#${g.id}`} className="row" key={g.id}>
                <motion.span
                  className="row-line"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.1, delay: i * 0.08, ease: EASE }}
                />
                <span className="row-n">{String(i + 1).padStart(2, '0')}</span>

                <div className="row-main">
                  <MaskText as="h3" text={g.t} />
                  <MaskText as="p" className="row-h" text={g.h} delay={0.08} step={0.02} />
                  <MaskText as="p" className="row-d" text={g.d} delay={0.14} step={0.008} />
                  <span className="row-go">Explore {g.t.toLowerCase()} <i>&rarr;</i></span>
                </div>

                <ul className="row-list">
                  {items.map((s, k) => (
                    <motion.li
                      key={s.t}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.1 + k * 0.05, ease: EASE }}
                    >
                      {s.t}
                    </motion.li>
                  ))}
                </ul>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
