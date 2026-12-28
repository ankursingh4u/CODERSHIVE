import { ImageResponse } from 'next/og';

/* Share image for /grow, rendered at build time with Next's built-in
   ImageResponse — a branded text card, so no photo is needed. */
export const alt = 'CodersHive — You make it. We take it online and to the world.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: 72,
        background: 'linear-gradient(170deg, #1a1a1c, #0b0b0c 60%)', color: '#e8e8ea'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 700 }}>
          Coders<span style={{ color: '#ecd5d6' }}>Hive</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: 84, height: 8, background: '#6b0c15', marginBottom: 36 }} />
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.08, maxWidth: 980, color: '#ffffff' }}>
            You make it. We take it online and to the world.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#b9b9bd' }}>
          <span>Grow your brand</span>
          <span>codershive.in/grow</span>
        </div>
      </div>
    ),
    size
  );
}
