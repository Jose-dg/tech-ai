import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

export interface ExecutiveDashboardData {
  total_portfolio: string;
  active_credits: number;
  monthly_disbursements: string;
  monthly_earnings: string;
  pending_amount: string;
  overdue_credits: number;
  new_users_this_month: number;
  total_users: number;
  collection_rate: number;
  default_rate: number;
}

export interface ExecutiveDashboardResponse {
  success: boolean;
  data: ExecutiveDashboardData;
}

export const fetchExecutiveDashboard = async (accessToken?: string, dateRange?: DateRange): Promise<ExecutiveDashboardData> => {
  try {
    const params = new URLSearchParams();
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }

    const response = await axios.get<ExecutiveDashboardResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/dashboard/executive/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener datos ejecutivos");
  }
};

export const useExecutiveDashboard = (accessToken?: string, dateRange?: DateRange) => {
  return useQuery<ExecutiveDashboardData, Error>({
    queryKey: ["ExecutiveDashboard", dateRange],
    queryFn: () => fetchExecutiveDashboard(accessToken, dateRange),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};
