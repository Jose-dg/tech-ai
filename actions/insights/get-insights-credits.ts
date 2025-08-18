import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

export interface MonthlyTrend {
  month: string;
  total_credits: number;
  total_amount: string;
  total_earnings: string;
  completed_credits: number;
}

export interface CategoryDistribution {
  subcategory__name: string;
  count: number;
  total_amount: string;
  avg_amount: string;
}

export interface CreditState {
  state: string;
  count: number;
  total_amount: string;
}

export interface TopSeller {
  seller__user__username: string;
  credits_created: number;
  total_amount: string;
  completion_rate: number;
}

export interface DailyTrend {
  date: string;
  count: number;
  total_amount: string;
}

export interface CreditAnalyticsData {
  monthly_trends: MonthlyTrend[];
  category_distribution: CategoryDistribution[];
  credit_states: CreditState[];
  top_sellers: TopSeller[];
  daily_trends: DailyTrend[];
  period_days: number;
}

export interface CreditAnalyticsResponse {
  success: boolean;
  data: CreditAnalyticsData;
}

export const fetchCreditAnalytics = async (accessToken?: string, dateRange?: DateRange): Promise<CreditAnalyticsData> => {
  try {
    const params = new URLSearchParams();
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }

    const response = await axios.get<CreditAnalyticsResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/dashboard/credits/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener analytics de créditos");
  }
};

export const useCreditAnalytics = (accessToken?: string, dateRange?: DateRange) => {
  return useQuery<CreditAnalyticsData, Error>({
    queryKey: ["CreditAnalytics", dateRange],
    queryFn: () => fetchCreditAnalytics(accessToken, dateRange),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};

