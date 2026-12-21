'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import MaskText from './MaskText';
import { Icon } from './icons';
import { SERVICE_VISUALS } from './ServiceVisuals';
import { SITE } from '@/data/site';

const EASE = [0.22, 1, 0.36, 1];

function Panel({ s, index, groupLabel }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Background drifts slower than the page; the slight scale keeps the edges covered.
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.16, 1.08, 1.16]);

  const Mock = !s.photo && s.visual ? SERVICE_VISUALS[s.visual] : null;
  const side = index % 2 === 0 ? 'left' : 'right';

  return (
    <section className={`panel panel-${side}${s.photo ? ' has-photo' : ''}`} ref={ref}>
      <div className="panel-bg" aria-hidden="true">
        {s.photo ? (
          <motion.img src={s.photo} alt="" style={{ y: bgY, scale: bgScale }} loading="lazy" />
        ) : (
          <motion.div className="panel-grad" style={{ y: bgY, scale: bgScale }}>
            <Icon name={s.i} className="panel-watermark" />
          </motion.div>
        )}
        <span className="panel-scrim" />
      </div>

      <div className="wrap panel-in">
        <div className="panel-copy">
          <motion.span
            className="panel-ix"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {String(index + 1).padStart(2, '0')} <i /> {groupLabel}
          </motion.span>

          <MaskText as="h3" className="panel-title" text={s.t} />
          <MaskText as="p" className="panel-text" text={s.d} delay={0.18} step={0.012} />

          <motion.div
            className="panel-rule"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.42, ease: EASE }}
          >
            <Link className="panel-cta" href="/contact">
              Talk to us about this <i>&rarr;</i>
            </Link>
          </motion.div>
        </div>

        {Mock && (
          <motion.div
            className="panel-mock"
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            aria-hidden="true"
          >
            <Mock />
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default function ServicePanels({ group, id, label }) {
  const items = SITE.services.filter((s) => s.g === group);
  const meta = SITE.serviceGroups.find((g) => g.id === group);

  return (
    <>
      <section className="chapter-intro">
        <span className="anchor" id={id || group} aria-hidden="true" />
        <div className="wrap head">
          <span className="tag">{label}</span>
          <MaskText as="h2" text={meta.h} />
          <MaskText as="p" className="lede" text={meta.d} delay={0.16} step={0.012} />
        </div>
      </section>
      {items.map((s, i) => (
        <Panel key={s.t} s={s} index={i} groupLabel={meta.t} />
      ))}
    </>
  );
}
