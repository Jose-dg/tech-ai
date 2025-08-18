import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

export interface OverdueByDays {
  days: number;
  credits_count: number;
  amount: string;
}

export interface DefaultByCategory {
  subcategory__name: string;
  total_credits: number;
  overdue_credits: number;
  total_pending: string;
  default_rate: number;
}

export interface OverdueInstallments {
  count: number;
  total_amount: string;
  avg_days_overdue: number;
}

export interface RiskPrediction {
  subcategory__name: string;
  total_credits: number;
  defaulted_credits: number;
  risk_score: number;
}

export interface DefaultDistribution {
  morosidad_level: string;
  count: number;
  total_amount: string;
}

export interface RiskByCategory {
  subcategory__name: string;
  count: number;
  total_pending: string;
  avg_pending: string;
}

export interface RiskDashboardData {
  overdue_by_days: OverdueByDays[];
  default_by_category: DefaultByCategory[];
  overdue_installments: OverdueInstallments;
  risk_prediction: RiskPrediction[];
  overdue_credits: number;
  default_distribution: DefaultDistribution[];
  risk_by_category: RiskByCategory[];
}

export interface RiskDashboardResponse {
  success: boolean;
  data: RiskDashboardData;
}

export const fetchRiskDashboard = async (accessToken?: string, dateRange?: DateRange): Promise<RiskDashboardData> => {
  try {
    const params = new URLSearchParams();
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }

    const response = await axios.get<RiskDashboardResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/dashboard/risk/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener datos de riesgo");
  }
};

export const useRiskDashboard = (accessToken?: string, dateRange?: DateRange) => {
  return useQuery<RiskDashboardData, Error>({
    queryKey: ["RiskDashboard", dateRange],
    queryFn: () => fetchRiskDashboard(accessToken, dateRange),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};

