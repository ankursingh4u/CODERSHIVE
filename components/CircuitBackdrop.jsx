'use client';
import { useEffect, useRef } from 'react';

/* Site-wide animated backdrop: orthogonal circuit traces with signal pulses
   routing along them. Reads as software + infrastructure rather than generic
   decoration. Deliberately low-contrast so body copy stays readable. */

const NAVY = '11,11,12';
const RED = '107,12,21';
const STEP = 86;          // lattice spacing in CSS px
const PULSE_LEN = 150;    // length of the comet tail, in px along the path

/** Random orthogonal walk across the lattice -> an array of points. */
function buildTrace(cols, rows, rand) {
  const segs = 3 + Math.floor(rand() * 4);
  let cx = Math.floor(rand() * cols);
  let cy = Math.floor(rand() * rows);
  const pts = [{ x: cx, y: cy }];
  let horizontal = rand() < 0.5;
  for (let s = 0; s < segs; s++) {
    const span = 1 + Math.floor(rand() * 4);
    const dir = rand() < 0.5 ? -1 : 1;
    if (horizontal) cx = Math.max(0, Math.min(cols, cx + span * dir));
    else cy = Math.max(0, Math.min(rows, cy + span * dir));
    const last = pts[pts.length - 1];
    if (last.x !== cx || last.y !== cy) pts.push({ x: cx, y: cy });
    horizontal = !horizontal;
  }
  return pts.map((p) => ({ x: p.x * STEP, y: p.y * STEP }));
}

/** Cumulative arc length, so a pulse can be positioned by distance. */
function measure(pts) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return cum;
}

function pointAt(pts, cum, d) {
  const total = cum[cum.length - 1];
  const dist = Math.max(0, Math.min(total, d));
  let i = 1;
  while (i < cum.length - 1 && cum[i] < dist) i++;
  const segLen = cum[i] - cum[i - 1] || 1;
  const t = (dist - cum[i - 1]) / segLen;
  return {
    x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
    y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
    seg: i
  };
}

/** Sub-polyline between two distances — keeps the pulse bending around corners. */
function subPath(pts, cum, from, to) {
  const a = pointAt(pts, cum, from);
  const b = pointAt(pts, cum, to);
  const out = [{ x: a.x, y: a.y }];
  for (let i = a.seg; i < b.seg; i++) out.push(pts[i]);
  out.push({ x: b.x, y: b.y });
  return out;
}

export default function CircuitBackdrop() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let traces = [];
    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;

    // Scroll state: the lattice drifts with the page (parallax), pulses speed up
    // with scroll velocity, and the whole field brightens while you are moving.
    let scrollY = window.scrollY;
    let lastScrollY = scrollY;
    let velocity = 0;   // smoothed |px per frame|
    let energy = 0;     // 0..1, decays back to rest when scrolling stops

    // Pointer torch: traces and pulses brighten near the cursor.
    let px = -1e4;
    let py = -1e4;

    function onScroll() {
      scrollY = window.scrollY;
    }
    function onPointer(e) {
      px = e.clientX;
      py = e.clientY;
    }
    function onPointerGone() {
      px = -1e4;
      py = -1e4;
    }

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(w / STEP);
      // +2 rows of overscan so the parallax drift never exposes a bare strip
      const rows = Math.ceil(h / STEP) + 2;
      const count = Math.max(12, Math.min(40, Math.round((w * h) / 46000)));

      // Deterministic per-size layout, so a resize does not reshuffle wildly.
      let seed = 1337;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      traces = [];
      for (let i = 0; i < count; i++) {
        const pts = buildTrace(cols, rows, rand);
        if (pts.length < 2) continue;
        const cum = measure(pts);
        if (cum[cum.length - 1] < STEP) continue;
        traces.push({
          pts,
          cum,
          total: cum[cum.length - 1],
          red: rand() < 0.22,
          speed: 26 + rand() * 46,
          offset: rand() * cum[cum.length - 1]
        });
      }
    }

    function drawStatic(lineAlpha = 0.028, nodeAlpha = 0.05) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const tr of traces) {
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let i = 1; i < tr.pts.length; i++) ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
        ctx.strokeStyle = `rgba(${NAVY},${lineAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // solder points at each bend
        for (const p of tr.pts) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${NAVY},${nodeAlpha})`;
          ctx.fill();
        }
      }
    }

    function strokePath(path, color, width) {
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) ctx.lineTo(path[i].x, path[i].y);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    let clock = 0;  // advances faster while the page is moving

    function frame(now) {
      // --- scroll-reactive state -------------------------------------------
      const delta = scrollY - lastScrollY;
      lastScrollY = scrollY;
      velocity += (Math.min(Math.abs(delta), 90) - velocity) * 0.12;
      const targetEnergy = Math.min(1, velocity / 26);
      energy += (targetEnergy - energy) * (targetEnergy > energy ? 0.18 : 0.045);

      clock += (1 / 60) * (1 + energy * 2.6);

      // Parallax: the lattice drifts at a fraction of page scroll, wrapped so the
      // field is endless rather than running out at the bottom of a long page.
      const drift = -(scrollY * 0.12) % STEP;

      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(0, drift);

      const lineA = 0.028 + energy * 0.03;
      const nodeA = 0.05 + energy * 0.05;
      drawStatic(lineA, nodeA);

      // soft torch wash under the cursor so the lattice feels lit, not flat
      if (px > -1e3) {
        const g = ctx.createRadialGradient(px, py - drift, 0, px, py - drift, 240);
        g.addColorStop(0, `rgba(${RED},0.045)`);
        g.addColorStop(1, `rgba(${RED},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(px - 240, py - drift - 240, 480, 480);
      }

      for (const tr of traces) {
        const head = (tr.offset + clock * tr.speed) % (tr.total + PULSE_LEN * 2);
        const tail = head - PULSE_LEN;
        if (head <= 0 || tail >= tr.total) continue;
        const path = subPath(tr.pts, tr.cum, Math.max(0, tail), Math.min(tr.total, head));
        const base = tr.red ? RED : NAVY;

        const tip = pointAt(tr.pts, tr.cum, Math.min(tr.total, head));
        // pulses passing near the cursor flare up
        const near = Math.max(0, 1 - Math.hypot(tip.x - px, tip.y + drift - py) / 260);
        const boost = energy * 0.3 + near * 0.5;

        strokePath(path, `rgba(${base},${0.05 + boost * 0.12})`, 3.5 + energy * 1.4 + near * 2);   // soft halo
        strokePath(path, `rgba(${base},${0.16 + boost * 0.3})`, 1.2 + energy * 0.5 + near * 0.6);  // bright core

        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 2.2 + energy * 1.4 + near * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${base},${0.22 + boost * 0.35})`;
        ctx.fill();
      }

      ctx.restore();
      if (running) raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf || !running) return;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function onResize() {
      build();
      if (reduced) {
        ctx.clearRect(0, 0, w, h);
        drawStatic();
      }
    }

    function onVisibility() {
      running = !document.hidden && !reduced;
      if (running) start();
      else stop();
    }

    build();
    if (reduced) {
      running = false;
      drawStatic();
    } else {
      start();
    }

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerGone);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      running = false;
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('pointerleave', onPointerGone);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="circuit-bg" aria-hidden="true" />;
}
