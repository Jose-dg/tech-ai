import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

export interface ProcessingEfficiency {
  total_credits: number;
  completed_credits: number;
  pending_credits: number;
  rejected_credits: number;
  completion_rate: number;
}

export interface SellerPerformance {
  seller__user__username: string;
  credits_created: number;
  total_amount: string;
  completion_rate: number;
  avg_amount: string;
}

export interface OperationalAlerts {
  overdue_credits: number;
  pending_approvals: number;
  low_balance_accounts: number;
}

export interface OperationalData {
  processing_efficiency: ProcessingEfficiency;
  seller_performance: SellerPerformance[];
  alerts: OperationalAlerts;
}

export interface OperationalResponse {
  success: boolean;
  data: OperationalData;
}

export const fetchOperationalDashboard = async (accessToken?: string, dateRange?: DateRange): Promise<OperationalData> => {
  try {
    const params = new URLSearchParams();
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }

    const response = await axios.get<OperationalResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/dashboard/operational/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener datos operacionales");
  }
};

export const useOperationalDashboard = (accessToken?: string, dateRange?: DateRange) => {
  return useQuery<OperationalData, Error>({
    queryKey: ["OperationalDashboard", dateRange],
    queryFn: () => fetchOperationalDashboard(accessToken, dateRange),
    staleTime: 1000 * 60 * 5,
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};

