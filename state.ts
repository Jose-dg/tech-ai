import { create } from 'zustand';
import { LucideIcon } from 'lucide-react';

interface DateRange {
  from: Date | null;
  to: Date | null;
}

interface TimeFilter {
  title: string;
  displayTitle: string; 
  value: string;
  icon: LucideIcon;
  dateRange: {
    from: Date;
    to: Date;
  };
}

interface DateStore {
  dateRange: {
    from: Date | null;
    to: Date | null;
  };
  currentPage: number;
  url: string | undefined;
  activeTimeFilter: TimeFilter | null;
  setDateRange: (range: { from: Date | null; to: Date | null }) => void;
  setCurrentPage: (page: number) => void;
  setUrl: (url: string | undefined) => void;
  setActiveTimeFilter: (filter: TimeFilter) => void;
  setActiveDateRange: (range: string) => void; 
}

export const useDateStore = create<DateStore>((set) => ({
  dateRange: { from: null, to: null },
  currentPage: 1,
  url: undefined,
  activeTimeFilter: null,
  setDateRange: (range) => set({ dateRange: range }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setUrl: (url) => set({ url: url }),
  setActiveTimeFilter: (filter) => set((state) => ({ 
    activeTimeFilter: filter,
    dateRange: filter.dateRange // Actualizamos automáticamente el dateRange cuando cambia el filtro
  })),
  setActiveDateRange: (range) => {
    const now = new Date();
    let from = new Date();
    let to = now;
    
    switch (range) {
      case "90d":
        from.setDate(now.getDate() - 90);
        break;
      case "30d":
        from.setDate(now.getDate() - 30);
        break;
      case "7d":
        from.setDate(now.getDate() - 7);
        break;
      case "this-year":
        from = new Date(now.getFullYear(), 0, 1); // 1 de enero del año actual
        break;
      case "last-month":
        from = new Date(now.getFullYear(), now.getMonth() - 1, 1); // 1 del mes anterior
        to = new Date(now.getFullYear(), now.getMonth(), 0); // último día del mes anterior
        break;
      case "current-month":
        from = new Date(now.getFullYear(), now.getMonth(), 1); // 1 del mes actual
        break;
      case "all":
        from = new Date(2024, 0, 1); // 1 de enero de 2024
        break;
      default:
        from.setDate(now.getDate() - 30); // default a 30 días
    }
    
    set({ dateRange: { from, to } });
  },
}));

interface PaymentsStore {
  expandedPaymentId: string | null;
  expandedDetailsId: string | null;
  expandedAdjustmentsId: string | null;
  setExpandedPayment: (id: string | null) => void;
  setExpandedDetails: (id: string | null) => void;
  setExpandedAdjustments: (id: string | null) => void;
}

export const usePaymentsStore = create<PaymentsStore>((set) => ({
  expandedPaymentId: null,
  expandedDetailsId: null,
  expandedAdjustmentsId: null,
  setExpandedPayment: (id) => set({ expandedPaymentId: id }),
  setExpandedDetails: (id) => set({ expandedDetailsId: id }),
  setExpandedAdjustments: (id) => set({ expandedAdjustmentsId: id }),
}));
