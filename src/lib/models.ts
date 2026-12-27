import { motorcycles } from '@/data/motorcycles';

export function getMotorcycle(slug: string) {
  return motorcycles.find((model) => model.id === slug);
}

export function getMotorcycleSlugs() {
  return motorcycles.map((model) => ({ slug: model.id }));
}
