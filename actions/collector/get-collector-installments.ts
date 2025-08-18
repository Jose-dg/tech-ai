import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface Installment {
  id: number;
  number: number;
  due_date: string;
  amount: string;
  status: "pending" | "paid" | "overdue";
  credit_uid: string;
  user_name: string;
  remaining_amount_calc: string;
  days_overdue_calc: number;
  late_fee_calc: string;
  total_amount_due: string;
}

export interface InstallmentsResponse {
  count: number;
  date: string;
  installments: Installment[];
}

export type InstallmentCategory = "due-today" | "due-tomorrow" | "upcoming" | "overdue";

const getEndpointUrl = (category: InstallmentCategory): string => {
  const endpoints = {
    "due-today": "/fintech/collector/due-today/",
    "due-tomorrow": "/fintech/collector/due-tomorrow/",
    "upcoming": "/fintech/collector/upcoming/",
    "overdue": "/fintech/collector/overdue/",
  };
  return endpoints[category];
};

export const fetchInstallments = async (
  category: InstallmentCategory,
  accessToken?: string
): Promise<InstallmentsResponse> => {
  const endpoint = getEndpointUrl(category);
  const response = await axios.get<InstallmentsResponse>(
    `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
    {
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    }
  );
  return response.data;
};

export const useInstallments = (
  category: InstallmentCategory,
  accessToken?: string,
  enabled: boolean = true
) => {
  return useQuery<InstallmentsResponse, Error>({
    queryKey: ["installments", category],
    queryFn: () => fetchInstallments(category, accessToken),
    enabled: enabled, // Solo ejecutar si está habilitado
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 3,
    refetchOnWindowFocus: false,
  });
}; 