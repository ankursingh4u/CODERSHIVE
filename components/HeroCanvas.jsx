'use client';
import dynamic from 'next/dynamic';

const Scene = dynamic(() => import('./three/Scene'), { ssr: false });

export default function HeroCanvas() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Scene />
    </div>
  );
}
