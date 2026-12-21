'use client';
import Reveal from './Reveal';
import { SITE } from '@/data/site';

function loop(arr) {
  return (
    <>
      {arr.map((x, i) => <span key={'a' + i}>{x}</span>)}
      <span aria-hidden="true" className="dup">{arr.map((x, i) => <span key={'b' + i}>{x}</span>)}</span>
    </>
  );
}

export default function Stack() {
  return (
    <section className="band tight">
      <div className="wrap">
        <Reveal as="div" className="head"><h2>Our toolbox.</h2></Reveal>
      </div>
      <div className="marquee alt">
        <div className="marquee-in">{loop(SITE.stack)}</div>
      </div>
    </section>
  );
}
