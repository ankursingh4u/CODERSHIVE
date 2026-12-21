import Link from 'next/link';

/* Ditto of Reflekt's dark Process band: mono line left, a giant "● Process"
   right, hairlines above and below. */
export default function ProcessTeaser() {
  return (
    <section className="pteaser">
      <Link href="/process" className="pteaser-in wrap">
        <span className="pteaser-k">FOUR STAGES, ONE TEAM,<br />NO HAND-OFFS BETWEEN STRANGERS.</span>
        <span className="pteaser-word"><i /> Process</span>
      </Link>
    </section>
  );
}
