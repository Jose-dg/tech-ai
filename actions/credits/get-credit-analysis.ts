import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import {
  CompleteAnalysisData,
  CreditAnalysisResponse,
  AnalysisQueryParams,
  Client,
  CreditAnalysisSummary
} from "../../src/types/credit-analysis";

// Función para obtener análisis completo de créditos
export const fetchCreditAnalysis = async (
  params: AnalysisQueryParams,
  accessToken?: string
): Promise<CreditAnalysisResponse<CompleteAnalysisData>> => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/insights/credits/analysis/`,
      {
        params,
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error fetching credit analysis:', error);
    throw error;
  }
};

// Hook para análisis completo
export const useCreditAnalysis = (
  params: AnalysisQueryParams,
  accessToken?: string,
  enabled: boolean = true
) => {
  return useQuery<CreditAnalysisResponse<CompleteAnalysisData>, Error>({
    queryKey: ["CreditAnalysis", params],
    queryFn: () => fetchCreditAnalysis(params, accessToken),
    enabled: enabled && !!params.start_date && !!params.end_date,
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 3,
    refetchOnWindowFocus: false,
  });
};
