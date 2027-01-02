'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const LINKS = [
  ['/services', 'Services'], ['/grow', 'Grow your brand'], ['/work', 'Work'],
  ['/pricing', 'Pricing'], ['/global', 'Go global'], ['/team', 'Team']
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  // close the drawer on navigation
  useEffect(() => { setOpen(false); }, [path]);

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''}`} id="top">
        <Link className="brand" href="/" aria-label="CodersHive home">
          <Logo />
          <span className="brand-word">Coders<span className="hive">Hive</span></span>
        </Link>
        <nav className="links" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? 'active' : ''}
              aria-current={path === href ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="btn small" href="/contact">Book a call<i className="air-dot" /></Link>
        <button className="menu" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </header>
      <div className="drawer">
        {[...LINKS, ['/products', 'Products'], ['/process', 'Process'], ['/contact', 'Contact']].map(([href, label]) => (
          <Link key={href} href={href} className={path === href ? 'active' : ''}>{label}</Link>
        ))}
      </div>
    </>
  );
}
