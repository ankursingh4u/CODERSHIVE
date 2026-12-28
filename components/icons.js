export const ICONS = {
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  crm: 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6|M16 5h5M16 9h5M18 13h3',
  bed: 'M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6',
  bag: 'M5 8h14l-1 12H6z|M9 8a3 3 0 0 1 6 0',
  apple: '',
  phone: '',
  search: 'M15.5 15.5 21 21M8 11l2 2 3.5-4',
  mega: 'M3 10v4h4l6 4V6L7 10z|M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1|M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  globe: 'M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  headset: 'M4 13a8 8 0 0 1 16 0|M19 20a4 4 0 0 1-4 2h-2',
  router: 'M7 16v3M12 16v3M17 16v3|M8 9c0-3 2-5 4-5s4 2 4 5|M6.6 12.5h.1',
  cloud: 'M7 18a4.5 4.5 0 0 1-.5-9 5.5 5.5 0 0 1 10.6-1.8A4.5 4.5 0 0 1 17 18z|M9.5 12.5 12 10l2.5 2.5M12 10v7',
  radar: 'M12 12 18 6M12 12h.1',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z|M9 12l2 2 4-4',
  backup: 'M7 17a4.5 4.5 0 0 1-.5-9 5.5 5.5 0 0 1 10.6-1.8A4.5 4.5 0 0 1 17 17z|M12 11v7M9.5 15.5 12 18l2.5-2.5',
  key: 'M11 12 20 3M16 4l2.5 2.5M19 1l2.5 2.5',
  report: 'M8 8h8M8 12h8M8 16h5',
  camera: 'M8.5 6.5 10 4h4l1.5 2.5',
  store: 'M4 9.5 5.5 4h13L20 9.5|M4 9.5a2.65 2.65 0 1 0 5.3 0a2.65 2.65 0 1 0 5.3 0a2.65 2.65 0 1 0 5.4 0|M5.5 12.5V20h13v-7.5|M10 20v-4.5h4V20',
  chart: 'M4 20h16|M7 16.5v-5M12 16.5V7M17 16.5V9.5'
};

export const ICON_SHAPES = {
  crm: { circle: { cx: 9, cy: 8, r: 3.2 } },
  bed: { circle: { cx: 7, cy: 11, r: 2 } },
  apple: { rect: { x: 7, y: 2.5, width: 10, height: 19, rx: 2.5 }, extra: 'M11 18.5h2' },
  phone: { rect: { x: 6, y: 2.5, width: 12, height: 19, rx: 2 }, extra: 'M6 6h12M6 18h12' },
  search: { circle: { cx: 10.5, cy: 10.5, r: 6.5 } },
  globe: { circle: { cx: 12, cy: 12, r: 9 } },
  shield: {},
  headset: { rects: [{ x: 3, y: 13, width: 5, height: 7, rx: 2 }, { x: 16, y: 13, width: 5, height: 7, rx: 2 }] },
  router: { rect: { x: 3, y: 9, width: 18, height: 7, rx: 2 } },
  radar: { circles: [{ cx: 12, cy: 12, r: 9 }, { cx: 12, cy: 12, r: 5 }] },
  key: { circle: { cx: 8, cy: 15, r: 4 } },
  report: { rect: { x: 4, y: 3, width: 16, height: 18, rx: 2 } },
  camera: { rect: { x: 2.5, y: 6.5, width: 19, height: 14, rx: 2.5 }, circle: { cx: 12, cy: 13.5, r: 4 } }
};

export function Icon({ name, className = 'ico' }) {
  const paths = (ICONS[name] || '').split('|').filter(Boolean);
  const shape = ICON_SHAPES[name] || {};
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {shape.circle && <circle cx={shape.circle.cx} cy={shape.circle.cy} r={shape.circle.r} />}
      {shape.circles && shape.circles.map((c, i) => <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />)}
      {shape.rect && <rect x={shape.rect.x} y={shape.rect.y} width={shape.rect.width} height={shape.rect.height} rx={shape.rect.rx} />}
      {shape.rects && shape.rects.map((rc, i) => <rect key={i} x={rc.x} y={rc.y} width={rc.width} height={rc.height} rx={rc.rx} />)}
      {shape.extra && <path d={shape.extra} />}
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
