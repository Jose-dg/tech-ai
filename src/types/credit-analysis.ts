// Interfaces para el análisis de créditos según la documentación de la API

export interface CreditAnalysisPeriod {
  start_date: string;
  end_date: string;
}

export interface CreditAnalysisSummary {
  total_credits: number;
  total_requested: number;
  total_paid: number;
  total_pending: number;
  unique_clients: number;
  clients_without_payments: number;
  clients_in_default: number;
  payment_percentage: number;
}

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

export interface CompleteAnalysisData {
  summary: {
    period: CreditAnalysisPeriod;
    summary: CreditAnalysisSummary;
  };
  clients_table: Client[];
}

export interface CreditAnalysisResponse<T> {
  success: boolean;
  data: T;
  parameters: Record<string, any>;
}

export interface AnalysisQueryParams {
  start_date: string;
  end_date: string;
  limit?: number;
  include_payments?: boolean;
  include_defaults?: boolean;
}
