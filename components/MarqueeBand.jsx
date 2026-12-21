/** Full-width rolling type band (CSS-driven), reusable on any page. */
export default function MarqueeBand({ words, alt = false }) {
  const run = (k) => (
    <span key={k} aria-hidden={k !== 'a'}>
      {words.map((w, i) => <span key={w + i}>{w}</span>)}
    </span>
  );
  return (
    <div className={`marquee band-marquee ${alt ? 'alt' : ''}`} aria-hidden="true">
      <div className="marquee-in">{run('a')}<span className="dup">{words.map((w, i) => <span key={'d' + i}>{w}</span>)}</span></div>
    </div>
  );
}
