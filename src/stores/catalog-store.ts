'use client';

import { create } from 'zustand';

type CatalogState = {
  comparedIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
};

export const useCatalogStore = create<CatalogState>((set) => ({
  comparedIds: [],
  toggleCompare: (id) => set((state) => ({ comparedIds: state.comparedIds.includes(id) ? state.comparedIds.filter((item) => item !== id) : [...state.comparedIds, id] })),
  clearCompare: () => set({ comparedIds: [] }),
}));
