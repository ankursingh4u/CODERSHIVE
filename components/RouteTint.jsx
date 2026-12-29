'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Tags <html> with the current route's first segment so CSS can give each
 *  page its own aurora tint (see "per-page aurora tints" in globals.css). */
export default function RouteTint() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.dataset.route = path.split('/')[1] || 'home';
  }, [path]);
  return null;
}
