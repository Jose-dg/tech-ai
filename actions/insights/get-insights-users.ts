import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

export interface UserSegments {
  high_value: number;
  medium_value: number;
  low_value: number;
  new_users: number;
}

export interface TopUser {
  id_user: string;
  username: string;
  credit_count: number;
  total_amount: string;
  transaction_count: number;
  last_activity: string;
}

export interface ActiveUser {
  id_user: string;
  username: string;
  credit_count: number;
  transaction_count: number;
  total_credit_amount: string;
  last_activity: string;
}

export interface UserGrowth {
  month: string;
  new_users: number;
  active_users: number;
  total_users: number;
}

export interface UserBehavior {
  segment: string;
  avg_credits: number;
  avg_amount: string;
  retention_rate: number;
}

export interface UserInsightsData {
  user_segments: UserSegments;
  top_users: TopUser[];
  active_users: ActiveUser[];
  user_growth: UserGrowth[];
  user_behavior: UserBehavior[];
}

export interface UserInsightsResponse {
  success: boolean;
  data: UserInsightsData;
}

export const fetchUserInsights = async (accessToken?: string, dateRange?: DateRange): Promise<UserInsightsData> => {
  try {
    const params = new URLSearchParams();
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }

    const response = await axios.get<UserInsightsResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/dashboard/users/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener insights de usuarios");
  }
};

export const useUserInsights = (accessToken?: string, dateRange?: DateRange) => {
  return useQuery<UserInsightsData, Error>({
    queryKey: ["UserInsights", dateRange],
    queryFn: () => fetchUserInsights(accessToken, dateRange),
    staleTime: 1000 * 60 * 5,
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};
