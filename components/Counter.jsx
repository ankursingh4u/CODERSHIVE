'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

export default function Counter({ n, pre = '', suf = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, n, {
      duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v))
    });
    return () => controls.stop();
  }, [inView, n]);

  return <b ref={ref}>{pre}{val}{suf}</b>;
}
