'use client';

import { useId, useState } from 'react';
import { motorcycles } from '@/data/motorcycles';
import type { ActiveFilter } from '@/lib/catalog';
import type { FilterGroup } from '@/types/motorcycle';

type Props = { filters: ActiveFilter[]; setFilters: (filters: ActiveFilter[]) => void };
type Group = { label: string; group: FilterGroup; options: Array<{ value: string; label: string; count: number }> };

const categories = ['adventure', 'scooter', 'sport', 'naked', 'cruiser'] as const;
export const filterGroups: Group[] = [
  { label: 'Category', group: 'type', options: categories.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1), count: motorcycles.filter((model) => model.type === value).length })).filter((option) => option.count > 0) },
  { label: 'Brand', group: 'brand', options: [...new Set(motorcycles.map((model) => model.brand))].map((brand) => ({ value: brand.toLowerCase(), label: brand, count: motorcycles.filter((model) => model.brand === brand).length })) },
  { label: 'Price up to', group: 'price', options: [50000, 80000, 100000, 130000].map((max) => ({ value: String(max), label: `Up to ${String(max).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} DH`, count: motorcycles.filter((model) => model.priceMad !== undefined && model.priceMad <= max).length })) },
];

export function FilterSidebar({ filters, setFilters }: Props) {
  const [open, setOpen] = useState<string>('type');
  const panelId = useId();
  function toggle(group: FilterGroup, value: string, label: string) {
    const selected = filters.some(filter => filter.group === group && filter.value === value);
    const remaining = filters.filter(filter => filter.group !== group || (group !== 'price' && filter.value !== value));
    setFilters(selected ? remaining : [...remaining, { group, value, label }]);
  }

  return <aside className="filter-sidebar" aria-label="Model filters">
    <div className="facet-panel">
      {filterGroups.map(item => {
        const expanded = open === item.group;
        const selected = filters.filter(filter => filter.group === item.group);
        const contentId = panelId + item.group;
        return <section key={item.group} className="facet-section">
          <button type="button" className="facet-title" aria-expanded={expanded} aria-controls={contentId}
            onClick={() => setOpen(expanded ? '' : item.group)}>
            {item.label}
            {selected.length > 0 && <small>{selected.length}</small>}
            <i aria-hidden="true" />
          </button>
          <div id={contentId} hidden={!expanded} className="facet-options">
            {item.options.map(option => {
              const checked = selected.some(filter => filter.value === option.value);
              const bike = item.group === 'type' && motorcycles.find(model => model.type === option.value);
              return <label key={option.value} className="facet-choice">
                <input type="checkbox" checked={checked} onChange={() => toggle(item.group, option.value, option.label)} />
                {bike && <img src={bike.image} alt="" width="54" height="34" />}
                <span>{option.label}</span><small>{option.count}</small>
              </label>;
            })}
          </div>
        </section>;
      })}
      {filters.length > 0 && <button className="facet-reset" type="button" onClick={() => setFilters([])}>Reset filters <span aria-hidden="true">↺</span></button>}
    </div>
  </aside>;
}
