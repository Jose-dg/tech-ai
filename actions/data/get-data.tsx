// components/dashboard/get-chart-data.tsx
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// Definimos la interfaz del resultado del gráfico
interface ChartData {
  date: string;
  credits: number;
  payments: number;
  earnings: number;
}

// Función para obtener los datos del gráfico desde el API
export const getChartData = async (
  range: number = 90,
  sellerId?: number,
  subcategoryId?: number
): Promise<ChartData[]> => {
  const response = await axios.post<ChartData[]>(
    `${process.env.NEXT_PUBLIC_API_URL}/dashboard/chart/sellers/`,
    {
      range,
      seller_id: sellerId,
      subcategory_id: subcategoryId,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
};

// Hook para React Query
export const useChartData = (range: number, sellerId?: number, subcategoryId?: number, enabled: boolean = true) => {
   return useQuery<ChartData[], Error>({
     queryKey: ["ChartData", range, sellerId, subcategoryId],
     queryFn: () => getChartData(range, sellerId, subcategoryId),
     enabled: enabled && !!range, // Solo se ejecuta si está habilitado y hay rango
     staleTime: 1000 * 60 * 5, // 5 minutos
     retry: 3,
     refetchOnWindowFocus: false,
   });
 };
