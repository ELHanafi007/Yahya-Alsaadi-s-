import type { Motorcycle, FilterGroup } from '@/types/motorcycle';

export type ActiveFilter = { group: FilterGroup; value: string; label: string };

const matches = (model: Motorcycle, filter: ActiveFilter) => {
  if (filter.group === 'type') return model.type === filter.value;
  if (filter.group === 'brand') return model.brand.toLowerCase() === filter.value;
  return model.priceMad !== undefined && model.priceMad <= Number(filter.value);
};

export function filterMotorcycles(models: Motorcycle[], filters: ActiveFilter[]) {
  const groups = [...new Set(filters.map((filter) => filter.group))];
  return models.filter((model) => groups.every((group) => filters.filter((filter) => filter.group === group).some((filter) => matches(model, filter))));
}

export function sortMotorcycles(models: Motorcycle[], sort: 'default' | 'name' | 'price') {
  if (sort === 'name') return [...models].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'price') return [...models].sort((a, b) => (a.priceMad ?? Number.MAX_SAFE_INTEGER) - (b.priceMad ?? Number.MAX_SAFE_INTEGER));
  return models;
}
