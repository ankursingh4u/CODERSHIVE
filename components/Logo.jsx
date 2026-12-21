/* Inherits currentColor for the main mark so it works on both the silver nav
   and the maroon footer; the accent keeps the brand maroon (air-red on dark). */
export default function Logo({ width = 38, height = 21 }) {
  return (
    <svg viewBox="0 0 116 64" width={width} height={height} aria-hidden="true">
      <circle cx="34" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" pathLength="100" strokeDasharray="74 26" strokeDashoffset="-13" />
      <circle cx="37" cy="32" r="7" fill="#ff3b30" />
      <circle cx="61" cy="22" r="11" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" pathLength="100" strokeDasharray="50 50" strokeDashoffset="-25" />
      <circle cx="61" cy="44" r="11" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" pathLength="100" strokeDasharray="50 50" strokeDashoffset="-75" />
      <path d="M69 16 L84 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="84" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M88 10 Q91 6 96 6" stroke="#ff3b30" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M86 13 Q92 3 102 3" stroke="#ff3b30" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".75" />
      <path d="M84 16 Q93 0 109 0" stroke="#ff3b30" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".5" />
    </svg>
  );
}
