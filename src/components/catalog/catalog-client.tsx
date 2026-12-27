'use client';

import { useEffect, useRef, useMemo, useState } from 'react';
import { motorcycles } from '@/data/motorcycles';
import { filterMotorcycles, sortMotorcycles, type ActiveFilter } from '@/lib/catalog';
import { useCatalogStore } from '@/stores/catalog-store';
import { filterGroups, FilterSidebar } from '@/components/catalog/filter-sidebar';
import { MotorcycleCard } from '@/components/product/motorcycle-card';
import { CompareTray } from '@/components/comparison/compare-tray';
import { CompareDialog } from '@/components/comparison/compare-dialog';

export function CatalogClient() {
  const [filters, setFilters] = useState<ActiveFilter[]>([]);
  const [sort, setSort] = useState<'default' | 'name' | 'price'>('default');
  const [modalOpen, setModalOpen] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const specs = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof motorcycles)[number]>();
  const [toast, setToast] = useState('');
  const [urlReady, setUrlReady] = useState(false);
  const comparedIds = useCatalogStore((state) => state.comparedIds);
  const filteredModels = useMemo(() => sortMotorcycles(filterMotorcycles(motorcycles, filters), sort), [filters, sort]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const available = filterGroups.flatMap((group) => group.options.map((option) => ({ group: group.group, ...option })));
    const restored = params.getAll('filter').flatMap((value) => value.split(',')).map((token) => {
      const [group, optionValue] = token.split(':');
      const option = available.find((candidate) => candidate.group === group && candidate.value === optionValue);
      return option ? { group: option.group, value: option.value, label: option.label } : null;
    }).filter((filter): filter is ActiveFilter => Boolean(filter));
    const restoredSort = params.get('sort');
    setFilters(restored);
    if (restoredSort === 'name' || restoredSort === 'price') setSort(restoredSort);
    setUrlReady(true);
  }, []);
  useEffect(() => {
    if (!urlReady) return;
    const url = new URL(window.location.href);
    url.searchParams.delete('filter');
    if (filters.length) url.searchParams.set('filter', filters.map((filter) => `${filter.group}:${filter.value}`).join(','));
    if (sort === 'default') url.searchParams.delete('sort');
    else url.searchParams.set('sort', sort);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, [filters, sort, urlReady]);
  const feedback = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  return <>
    <section className="catalog-layout page-grid" id="models" aria-label="Motorcycle model catalog">
      <button className="mobile-filter action" onClick={() => sheet.current?.showModal()}>Filters {filters.length > 0 && '(' + filters.length + ')'}</button>
      <dialog className="filter-sheet" ref={sheet} aria-label="Model filters"><button className="close-sheet" onClick={() => sheet.current?.close()}>Close ×</button>
        <FilterSidebar filters={filters} setFilters={setFilters} /><button className="action" onClick={() => sheet.current?.close()}>Show {filteredModels.length} models</button>
      </dialog>
      <dialog className="spec-sheet" ref={specs} aria-label="Technical specifications"><button className="close-sheet" onClick={() => specs.current?.close()}>Close ×</button>
        {selected && <><h2>{selected.name}</h2><dl>{[['Engine',selected.engine],['Power',selected.power],['Torque',selected.torque],['Weight',selected.weight],['Seat height',selected.seatHeight],['Fuel tank',selected.tank]].map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl><a href={selected.sourceUrl}>Technical information ↗</a></>}
      </dialog>
      <FilterSidebar filters={filters} setFilters={setFilters} />
      <div className="models-area">
        <h2 className="collection-count" aria-live="polite">All models ({filteredModels.length})</h2>
        {filters.length > 0 && <div className="catalog-toolbar"><div className="filter-chips">{filters.map((filter) => <span className="filter-chip" key={`${filter.group}-${filter.value}`}>{filter.label}<button type="button" aria-label={`Remove ${filter.label}`} onClick={() => setFilters(filters.filter((item) => item.group !== filter.group || item.value !== filter.value))}>×</button></span>)}</div></div>}
        {filteredModels.length ? <div className="motorcycle-grid">{filteredModels.map((model,index) => <MotorcycleCard key={model.id} model={model} priority={index < 2} onTechnical={bike => { setSelected(bike); specs.current?.showModal(); }} />)}</div> : <div className="empty-state"><span>↗</span><h3>No models match this line.</h3><p>Try removing a filter to bring the collection back into view.</p><button className="text-button" type="button" onClick={() => setFilters([])}>Reset filters</button></div>}
      </div>
    </section>
    <CompareTray onOpen={() => comparedIds.length > 1 ? setModalOpen(true) : feedback('Select at least two models to compare.')} />
    {modalOpen && <CompareDialog ids={comparedIds} onClose={() => setModalOpen(false)} />}
    {toast && <div className="toast is-visible" role="status">{toast}</div>}
  </>;
}
