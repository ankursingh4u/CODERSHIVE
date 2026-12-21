import Link from 'next/link';

/** Reflekt-style thin-rule link rows: mono label between hairlines, arrow right. */
export default function LinkRows({ rows }) {
  return (
    <div className="linkrows">
      {rows.map(([href, label, glyph]) => (
        <Link className="linkrow" key={href} href={href}>
          <span>{label}</span>
          <i aria-hidden="true">{glyph || '→'}</i>
        </Link>
      ))}
    </div>
  );
}
