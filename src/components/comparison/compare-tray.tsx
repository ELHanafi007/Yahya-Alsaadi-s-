'use client';

import { useCatalogStore } from '@/stores/catalog-store';
import './comparison.css';

export function CompareTray({ onOpen }: { onOpen: () => void }) {
  const count = useCatalogStore(state => state.comparedIds.length);
  const clear = useCatalogStore(state => state.clearCompare);
  if (!count) return null;
  return <aside className="match-tray" id="compare" aria-label="Selected bikes">
    <div aria-live="polite"><strong>{count} selected</strong>{count === 1 && <small>Select another bike</small>}</div>
    <button className="match-open" disabled={count < 2} onClick={onOpen}>Compare models ↗</button>
    <button onClick={clear} aria-label="Clear comparison">Clear</button>
  </aside>;
}
