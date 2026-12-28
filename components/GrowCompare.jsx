'use client';
import { useState } from 'react';

/** Drag-to-compare: a phone photo of a product next to our studio photo of the
 *  same one. The whole block is one invisible range input — drag with a finger
 *  or mouse, or use the arrow keys — so it needs no library and stays keyboard
 *  friendly. Until the real photo pair arrives, both sides are clearly marked
 *  placeholders rather than stand-in photos. */
export default function GrowCompare({ before, after }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="cmp" style={{ '--pos': `${pos}%` }}>
      <div className="cmp-side">
        {after
          ? <img src={after} alt="Studio photo of the product" />
          : (
            <div className="cmp-ph studio">
              <span>PLACEHOLDER</span>
              <b>Studio photo</b>
              <p>Our photo of the same product</p>
            </div>
          )}
      </div>
      <div className="cmp-side cmp-before" aria-hidden="true">
        {before
          ? <img src={before} alt="" />
          : (
            <div className="cmp-ph phone">
              <span>PLACEHOLDER</span>
              <b>Phone photo</b>
              <p>The photo most sellers start with</p>
            </div>
          )}
      </div>
      <div className="cmp-handle" aria-hidden="true"><i>&harr;</i></div>
      <span className="cmp-tag left" aria-hidden="true">PHONE PHOTO</span>
      <span className="cmp-tag right" aria-hidden="true">STUDIO PHOTO</span>
      <input
        type="range" className="cmp-range" min="0" max="100" step="1" value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare the phone photo with the studio photo"
      />
    </div>
  );
}
