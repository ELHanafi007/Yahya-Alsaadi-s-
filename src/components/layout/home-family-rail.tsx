'use client';

import { useRef, useState, type ReactNode } from 'react';

export function HomeFamilyRail({ children, count }: { children: ReactNode; count: number }) {
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function advance(index: number) {
    const root = rail.current;
    if (!root) return;
    const tile = root.children[index] as HTMLElement;
    root.scrollTo({ left: tile.offsetLeft - root.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <><div className="home-family-grid" ref={rail} onScroll={() => {
    const root = rail.current;
    if (!root) return;
    const stride = (root.children[1] as HTMLElement).offsetLeft - (root.children[0] as HTMLElement).offsetLeft;
    if (stride) setCurrent(Math.min(count-1, Math.round(root.scrollLeft / stride)));
  }}>{children}</div><div className="home-rail-controls" aria-label="Browse riding styles">
    <button aria-label="Previous riding style" disabled={current===0} onClick={()=>advance(current-1)}>←</button>
    <span aria-live="polite">{current+1} / {count}</span>
    <button aria-label="Next riding style" disabled={current===count-1} onClick={()=>advance(current+1)}>→</button>
  </div></>;
}
