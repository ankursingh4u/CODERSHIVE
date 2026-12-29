/* Site-wide ambient background: three slow colour washes drifting behind the
   circuit lattice. Transform-only keyframes, so it costs nothing per frame. */
export default function AuroraBg() {
  return (
    <div className="aurora" aria-hidden="true">
      <i className="a1" />
      <i className="a2" />
      <i className="a3" />
      <span className="ab1" />
      <span className="ab2" />
    </div>
  );
}
