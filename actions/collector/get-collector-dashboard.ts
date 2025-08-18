import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface CollectorDashboardResponse {
  summary: {
    due_today: number;
    due_tomorrow: number;
    overdue: number;
    total_pending: number;
  };
  date: string;
}

export const fetchCollectorDashboard = async (
  accessToken?: string
): Promise<CollectorDashboardResponse> => {
  const response = await axios.get<CollectorDashboardResponse>(
    `${process.env.NEXT_PUBLIC_API_URL}/fintech/collector/dashboard/`,
    {
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    }
  );
  return response.data;
};

export const useCollectorDashboard = (accessToken?: string, enabled: boolean = true) => {
  return useQuery<CollectorDashboardResponse, Error>({
    queryKey: ["collector-dashboard"],
    queryFn: () => fetchCollectorDashboard(accessToken),
    enabled: enabled, // Solo ejecutar si está habilitado
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 3,
    refetchOnWindowFocus: false,
  });
}; 