'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/* Site-wide themed backdrops: full-bleed photos behind the content that
 * cross-fade to match the section in view (team, coding, studio, growth,
 * analytics, ops). Sections opt in with data-bg="<theme>"; dark set pieces
 * have solid backgrounds, so the backdrop naturally disappears behind them.
 * Re-observes on every route change. */
const THEMES = [
  { key: 'team', img: '/assets/gall/hive-08.jpg' },
  { key: 'coding', img: '/assets/photos/web-dev.jpg' },
  { key: 'studio', img: '/assets/photos/service-photostudio.jpg' },
  { key: 'growth', img: '/assets/photos/crm.jpg' },
  { key: 'seo', img: '/assets/photos/seo.jpg' },
  { key: 'ops', img: '/assets/photos/service-parcels.jpg' }
];

export default function SectionBackdrops() {
  const [on, setOn] = useState('');
  const path = usePathname();

  useEffect(() => {
    setOn('');
    const els = document.querySelectorAll('[data-bg]');
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setOn(e.target.dataset.bg);
      }
    }, { rootMargin: '-38% 0px -38% 0px' });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [path]);

  return (
    <div className="secbg" aria-hidden="true">
      {THEMES.map((t) => (
        <i key={t.key} className={on === t.key ? 'on' : ''}
          style={{ backgroundImage: `url(${t.img})` }} />
      ))}
    </div>
  );
}
