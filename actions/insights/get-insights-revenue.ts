import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

export interface RevenueTrend {
  month: string;
  total_revenue: string;
  total_credits: number;
  total_amount: string;
  avg_earnings: string;
}

export interface ProfitabilityByCategory {
  subcategory__name: string;
  total_revenue: string;
  total_cost: string;
  total_price: string;
  credit_count: number;
  profit_margin: number;
  roi: number;
}

export interface TopProduct {
  subcategory__name: string;
  total_revenue: string;
  profit_margin: number;
  roi: number;
}

export interface RevenueData {
  revenue_trends: RevenueTrend[];
  profitability_by_category: ProfitabilityByCategory[];
  top_products: TopProduct[];
  current_month_revenue: string;
  growth_rate: number;
}

export interface RevenueResponse {
  success: boolean;
  data: RevenueData;
}

export const fetchRevenueDashboard = async (accessToken?: string, dateRange?: DateRange): Promise<RevenueData> => {
  try {
    const params = new URLSearchParams();
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }

    const response = await axios.get<RevenueResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/dashboard/revenue/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener datos de ingresos");
  }
};

export const useRevenueDashboard = (accessToken?: string, dateRange?: DateRange) => {
  return useQuery<RevenueData, Error>({
    queryKey: ["RevenueDashboard", dateRange],
    queryFn: () => fetchRevenueDashboard(accessToken, dateRange),
    staleTime: 1000 * 60 * 5,
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};
