import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";

// Interfaces para el análisis de créditos
export interface Client {
  client_id: number;
  username: string;
  full_name: string;
  email: string;
  total_credits: number;
  credits_without_payment: number;
  credits_in_default: number;
  total_requested: number;
  total_paid: number;
  total_pending: number;
  payment_percentage: number;
  avg_credit_amount: number;
  max_credit_amount: number;
  min_credit_amount: number;
  first_credit_date: string;
  last_credit_date: string;
  total_payments_made: number;
  total_amount_paid: number;
  avg_payment_amount: number;
  avg_days_overdue: number;
  risk_level: "LOW" | "MEDIUM" | "HIGH";
}

export interface Summary {
  total_credits: number;
  total_requested: number;
  total_paid: number;
  total_pending: number;
  unique_clients: number;
  clients_without_payments: number;
  clients_in_default: number;
  payment_percentage: number;
}

export interface PaymentsAnalysis {
  payment_summary: {
    total_payments: number;
    total_amount_paid: number;
    avg_payment_amount: number;
  };
  payments_by_month: Array<{
    month: number;
    year: number;
    total_payments: number;
    total_amount: number;
    avg_amount: number;
  }>;
  top_paying_clients: Array<{
    client_id: number;
    username: string;
    full_name: string;
    total_payments: number;
    total_amount_paid: number;
    avg_payment: number;
  }>;
}

export interface DefaultAnalysis {
  default_summary: {
    total_defaulted_credits: number;
    total_defaulted_amount: number;
    default_rate: number;
  };
  default_by_level: Array<{
    level: string;
    count: number;
    amount: number;
  }>;
  top_defaulted_clients: Array<{
    client_id: number;
    username: string;
    full_name: string;
    defaulted_credits: number;
    defaulted_amount: number;
    avg_days_overdue: number;
  }>;
}

export interface CreditsAnalysisData {
  summary: {
    period: {
      start_date: string;
      end_date: string;
    };
    summary: Summary;
  };
  clients_table: Client[];
  payments_analysis: PaymentsAnalysis;
  default_analysis: DefaultAnalysis;
}

export interface CreditsAnalysisResponse {
  success: boolean;
  data: CreditsAnalysisData;
  parameters: {
    start_date: string;
    end_date: string;
    limit?: number;
    include_payments?: boolean;
    include_defaults?: boolean;
  };
}

export const fetchCreditsAnalysis = async (
  accessToken?: string, 
  dateRange?: DateRange,
  options: {
    limit?: number;
    includePayments?: boolean;
    includeDefaults?: boolean;
  } = {}
): Promise<CreditsAnalysisData> => {
  try {
    const params = new URLSearchParams();
    
    if (dateRange?.from) {
      params.append('start_date', dateRange.from.toISOString().split('T')[0]);
    }
    if (dateRange?.to) {
      params.append('end_date', dateRange.to.toISOString().split('T')[0]);
    }
    
    if (options.limit) {
      params.append('limit', options.limit.toString());
    }
    if (options.includePayments !== undefined) {
      params.append('include_payments', options.includePayments.toString());
    }
    if (options.includeDefaults !== undefined) {
      params.append('include_defaults', options.includeDefaults.toString());
    }

    const response = await axios.get<CreditsAnalysisResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/credits/analysis/?${params.toString()}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );
    return response.data.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener análisis de créditos");
  }
};

export const useCreditsAnalysis = (
  accessToken?: string, 
  dateRange?: DateRange,
  options: {
    limit?: number;
    includePayments?: boolean;
    includeDefaults?: boolean;
  } = {}
) => {
  return useQuery<CreditsAnalysisData, Error>({
    queryKey: ["CreditsAnalysis", dateRange, options],
    queryFn: () => fetchCreditsAnalysis(accessToken, dateRange, options),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 3,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.from && !!dateRange?.to, // Solo ejecutar cuando hay fechas
  });
};
