'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { Icon } from './icons';
import { SERVICE_VISUALS, GenericVisual } from './ServiceVisuals';
import { SITE } from '@/data/site';

/** Renders one chapter of services. `group` filters to a serviceGroups id;
 *  omit it to render everything (used by the condensed home teaser via `limit`). */
export default function ServicesBento({ group, limit, id, eyebrow, heading, lede, alt }) {
  const [hovered, setHovered] = useState(null);

  let items = SITE.services;
  if (group) items = items.filter((s) => s.g === group);
  if (limit) items = items.slice(0, limit);

  return (
    <section className={`band accent${alt ? ' alt' : ''}`}>
      <div className="section-blob navy" style={{ width: 320, height: 320, top: -90, right: -70 }} aria-hidden="true" />
      <div className="section-blob red" style={{ width: 220, height: 220, bottom: -60, left: -40 }} aria-hidden="true" />
      <div className="wrap">
        {/* zero-height marker: its scroll-margin-top makes the browser's native
            hash scroll land exactly where our JS does, so the two cannot fight */}
        <span className="anchor" id={id || 'services'} aria-hidden="true" />
        <Reveal as="div" className="head">
          {eyebrow && <span className="tag">{eyebrow}</span>}
          <h2>{heading}</h2>
          {lede && <p>{lede}</p>}
        </Reveal>
        <div className="bento">
          {items.map((s, i) => {
            const Visual = (s.visual && SERVICE_VISUALS[s.visual]) || (() => <GenericVisual icon={s.i} />);
            const state = hovered === null ? '' : hovered === i ? 'active' : 'dim';
            return (
              <TiltCard
                key={s.t}
                as="article"
                className={`card ${s.size || ''} has-visual ${state}`}
                onHoverChange={(over) => setHovered(over ? i : null)}
              >
                <div className="glow" />
                <Icon name={s.i} />
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                {s.photo
                  ? <div className="svz svz-photo"><img src={s.photo} alt={`${s.t} example`} loading="lazy" /></div>
                  : <Visual />}
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
