'use client'

import { create } from 'zustand';

interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrent?: boolean;
}

interface BreadcrumbStore {
  items: BreadcrumbItem[];
  setItems: (items: BreadcrumbItem[]) => void;
  addItem: (item: BreadcrumbItem) => void;
  clearItems: () => void;
}

export const useBreadcrumb = create<BreadcrumbStore>((set) => ({
  items: [
    { label: "Building Your Application", href: "#" },
    { label: "Data Fetching", isCurrent: true }
  ],
  setItems: (items) => set({ items }),
  addItem: (item) => set((state) => ({ 
    items: [...state.items, item] 
  })),
  clearItems: () => set({ 
    items: [
      { label: "Building Your Application", href: "#" },
      { label: "Data Fetching", isCurrent: true }
    ] 
  }),
}));
