import axios from "axios";
import { format } from "date-fns";

export interface KPIData {
  total_credit_amount: number;
  credit_count: number;
  avg_credit_amount: number;
  avg_credit_days: number;
  abonos: number;
  expected_recaudo: number;
  cumplimiento_recaudo: number;
  morosos_count: number;
  morosidad_rate: number;
  prev_total_credit_amount: number;
  prev_abonos: number;
  prev_expected_recaudo: number;
  prev_cumplimiento_recaudo: number;
  prev_morosos_count: number;
  prev_morosidad_rate: number;
}

interface GetMainKPIsParams {
  from: Date | null;
  to: Date | null;
}

export async function getMainKPIs({ from, to }: GetMainKPIsParams): Promise<KPIData> {
  if (!from || !to) throw new Error("Fechas inválidas");
  const startDate = format(from, "yyyy-MM-dd");
  const endDate = format(to, "yyyy-MM-dd");
  const url = `${process.env.NEXT_PUBLIC_API_URL}/dashboard/kpi/summary/?start_date=${startDate}&end_date=${endDate}`;
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || error.message || "Error al obtener KPIs");
  }
}
