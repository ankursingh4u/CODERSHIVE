'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const EASE = [0.65, 0, 0.15, 1];

/* rising dust embers — fixed values so the server and client render the same */
const DUST = [
  { l: 6, d: 13, w: 0 }, { l: 14, d: 17, w: 4 }, { l: 23, d: 11, w: 8 },
  { l: 31, d: 19, w: 2 }, { l: 42, d: 14, w: 6 }, { l: 51, d: 21, w: 10 },
  { l: 58, d: 12, w: 3 }, { l: 66, d: 18, w: 7 }, { l: 74, d: 15, w: 1 },
  { l: 81, d: 20, w: 9 }, { l: 89, d: 13, w: 5 }, { l: 95, d: 16, w: 11 }
];

/* Ditto of Reflekt's home hero: near-black stage, a giant ghosted wordmark,
   and the glass tile that genuinely MAGNIFIES the letters passing beneath it —
   a scaled bright clone of the wordmark clipped inside the tile, with a glint
   sweeping across. Mouse moves the lens and the mark drifts against it. */
export default function HeroReflekt() {
  const ref = useRef(null);
  const [tone, setTone] = useState('graphite');

  /* pointer parallax: lens follows, wordmark drifts the other way */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lensX = useSpring(mx, { stiffness: 90, damping: 20 });
  const lensY = useSpring(my, { stiffness: 90, damping: 20 });
  const slow = useTransform(mx, (v) => v * 0.04);
  const wordX = useSpring(slow, { stiffness: 40, damping: 18 });
  /* true-magnifier math: the glass shows the hero-fixed text, so the clone
     counter-shifts against the lens and follows the wordmark drift */
  const innerX = useTransform([wordX, lensX], ([w, l]) => w - l);
  const innerY = useTransform(lensY, (l) => -l);

  function onMove(e) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    /* the lens parks dead on the cursor, anywhere in the hero */
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  }
  function onLeave() { mx.set(0); my.set(0); }

  /* while the graphite hero is under the nav, the nav must run light */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const dark = tone === 'graphite' && window.scrollY < el.offsetHeight - 90;
      document.body.classList.toggle('nav-on-dark', dark);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => {
      removeEventListener('scroll', update);
      document.body.classList.remove('nav-on-dark');
    };
  }, [tone]);

  const word = (cls) => (
    <span className={`rhero-word ${cls || ''}`}>CodersHive<i>.</i></span>
  );

  return (
    <section ref={ref} className={`rhero ${tone}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* dim monochrome code reel running behind the whole stage */}
      <video className="rhero-video" src="/assets/video/tech-hero.mp4"
        autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      {/* ambient set dressing: two drifting colour washes + rising dust embers */}
      <div className="rhero-fx" aria-hidden="true">
        <i className="rhero-aur a" />
        <i className="rhero-aur b" />
        <span className="rhero-dust">
          {DUST.map((p, i) => (
            <i key={i} style={{ left: p.l + '%', animationDuration: p.d + 's', animationDelay: -p.w + 's' }} />
          ))}
        </span>
      </div>
      <div className="rhero-in wrap">
        <motion.p className="rhero-blurb" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}>
          CodersHive is a software, web and app studio in Jaipur. <b>Founded in one
          room in Rajasthan,</b> built by developers, marketers and operators who
          make one thing: software your business runs on.
        </motion.p>

        {/* scattered mono annotations, Reflekt-style */}
        <span className="rhero-note n1" aria-hidden="true">RUN ON IT</span>
        <span className="rhero-note n2" aria-hidden="true">26.91° N&nbsp;&nbsp;75.79° E</span>
        <span className="rhero-note n3" aria-hidden="true">SOFTWARE WORTH A SECOND LOOK</span>
        <span className="rhero-note n4" aria-hidden="true">HOW IT RUNS&nbsp;&nbsp;↓</span>

        <div className="rhero-mark" aria-hidden="true">
          <motion.span className="rhero-drift" style={{ x: wordX }}
            initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE }}>
            {word()}
          </motion.span>

          <div className="rhero-lenspos">
            <motion.div className="rhero-lens" style={{ x: lensX, y: lensY }}
              initial={{ opacity: 0, y: 70, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.4, ease: EASE }}>
              {/* the magnified, bright clone — same center, scaled up, clipped */}
              <div className="rhero-lens-in">
                <motion.span className="rhero-lens-drift" style={{ x: innerX, y: innerY }}>
                  {word('zoom')}
                </motion.span>
              </div>
              <i className="rhero-glint" />
            </motion.div>
          </div>
        </div>

        <div className="rhero-foot">
          <div>
            <motion.p className="rhero-k" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}>
              (CODERSHIVE) WHAT WE DO
            </motion.p>
            <h1>
              <span className="rhero-line"><motion.span
                initial={{ y: '112%' }} animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.68, ease: EASE }}>
                We build the software</motion.span></span>
              <span className="rhero-line"><motion.b
                initial={{ y: '112%' }} animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.8, ease: EASE }}>
                your business runs on.</motion.b></span>
            </h1>
          </div>
          <motion.div className="rhero-tones" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}>
            <button type="button" className={tone === 'graphite' ? 'on' : ''}
              onClick={() => setTone('graphite')} aria-pressed={tone === 'graphite'}>
              <i />GRAPHITE
            </button>
            <button type="button" className={tone === 'silver' ? 'on' : ''}
              onClick={() => setTone('silver')} aria-pressed={tone === 'silver'}>
              <i />SILVER
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
