import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface MonthlyChartData {
  month: string; 
  credits: number; 
  payments: number;
  earnings: number;
}

export const getMonthlyChartData = async (
  months: number = 6,
  sellerId?: number,
  subcategoryId?: number
): Promise<MonthlyChartData[]> => {
  const response = await axios.post<MonthlyChartData[]>(
    `${process.env.NEXT_PUBLIC_API_URL}/dashboard/chart/monthly/`,
    {
      months,
      seller_id: sellerId,
      subcategory_id: subcategoryId,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  console.log("✅ Datos recibidos desde backend (MonthlyChartData):", response.data);
  
  return response.data;
};

// Hook de React Query para usar en el componente
export const useMonthlyChartData = (
  months: number = 6,
  sellerId?: number,
  subcategoryId?: number
) => {
  return useQuery<MonthlyChartData[], Error>({
    queryKey: ["MonthlyChartData", months, sellerId, subcategoryId],
    queryFn: () => getMonthlyChartData(months, sellerId, subcategoryId),
    enabled: !!months,
    staleTime: 1000 * 60 * 5,
    retry: 3,
    refetchOnWindowFocus: false,
  });
};
