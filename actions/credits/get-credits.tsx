import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { Credit } from "../../types/interface";

export interface CreditsResponse {
  results: Credit[];
  next: string | null;
  previous: string | null;
  count: number;
}

export const fetchCreditsPage = async ({
  pageParam,
  startDate,
  endDate,
  status,
  accessToken,
}: {
  pageParam: number;
  startDate: string;
  endDate: string;
  status?: string;
  accessToken?: string;
}): Promise<CreditsResponse> => {
  console.log('🔍 fetchCreditsPage: Función iniciando con parámetros:', {
    pageParam,
    startDate,
    endDate,
    status,
    hasAccessToken: !!accessToken
  });

  try {
    // Validar que tenemos un token de acceso
    if (!accessToken) {
      console.log('🔍 fetchCreditsPage: Error - No hay token de acceso');
      throw new Error('Token de acceso requerido para obtener créditos');
    }

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://fintech-7wkz.onrender.com';
    const endpoint = `${API_BASE_URL}/dashboard/credits/`;

    console.log('🔍 Enviando consulta de créditos:', {
      endpoint,
      pageParam,
      startDate,
      endDate,
      status,
      hasToken: !!accessToken
    });

    const response = await axios.post<CreditsResponse>(
      endpoint,
      {
        start_date: startDate,
        end_date: endDate,
        page: pageParam,
        page_size: 20, // Tamaño de página por defecto según la documentación
        ...(status ? { status } : {}),
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
        },
        timeout: 15000, // 15 segundos de timeout
      }
    );

    console.log('✅ Respuesta de créditos recibida:', {
      status: response.status,
      hasResults: !!response.data.results,
      resultsCount: response.data.results?.length || 0,
      totalCount: response.data.count,
      hasNext: !!response.data.next
    });

    return response.data;
  } catch (error: any) {
    console.error('❌ Error al obtener créditos:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data
    });

    // Manejar errores específicos
    if (error.response?.status === 401) {
      throw new Error('No autorizado. Verifica tu token de acceso.');
    }
    
    if (error.response?.status === 403) {
      throw new Error('Acceso denegado. No tienes permisos para acceder a estos datos.');
    }
    
    if (error.response?.status === 400) {
      throw new Error(`Error en los parámetros: ${error.response.data?.error || error.message}`);
    }
    
    if (error.response?.status >= 500) {
      throw new Error('Error interno del servidor. Intenta más tarde.');
    }

    // Error de red o timeout
    if (error.code === 'ECONNABORTED') {
      throw new Error('Timeout: La consulta tardó demasiado en responder.');
    }

    if (error.code === 'NETWORK_ERROR') {
      throw new Error('Error de red: No se pudo conectar al servidor.');
    }

    // Error genérico
    throw new Error(`Error al obtener créditos: ${error.message}`);
  }
};

export const useInfiniteCredits = (
  startDate?: string,
  endDate?: string,
  status?: string,
  accessToken?: string,
  enabled: boolean = true
) => {
  console.log('🔍 useInfiniteCredits: Hook iniciando con parámetros:', {
    startDate,
    endDate,
    status,
    hasAccessToken: !!accessToken,
    enabled
  });

  // Fechas por defecto si no se proporcionan
  const defaultStartDate = startDate || '2024-01-01';
  const defaultEndDate = endDate || '2025-12-30';

  console.log('🔍 useInfiniteCredits: Fechas por defecto:', {
    defaultStartDate,
    defaultEndDate
  });

  return useInfiniteQuery<CreditsResponse, Error>({
    queryKey: ["CreditsInfinite", defaultStartDate, defaultEndDate, status, accessToken],
    queryFn: ({ pageParam = 1 }) => {
      console.log('🔍 useInfiniteCredits: Ejecutando queryFn con pageParam:', pageParam);
      return fetchCreditsPage({ 
        pageParam: pageParam as number, 
        startDate: defaultStartDate, 
        endDate: defaultEndDate, 
        status, 
        accessToken 
      });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: CreditsResponse) => {
      // Mejorar la lógica de paginación según la documentación
      if (lastPage.next) {
        // Intentar extraer el número de página de la URL next
        const match = lastPage.next.match(/page=(\d+)/);
        if (match) {
          return Number(match[1]);
        }
        
        // Si no hay match, verificar si hay más resultados
        const currentCount = lastPage.results?.length || 0;
        const totalCount = lastPage.count || 0;
        const pageSize = 20; // Tamaño de página por defecto
        
        if (currentCount < totalCount) {
          // Calcular la siguiente página basada en el conteo
          const currentPage = Math.ceil((totalCount - (totalCount - currentCount)) / pageSize);
          return currentPage + 1;
        }
      }
      return undefined;
    },
    enabled: enabled && !!accessToken, // Solo ejecutar si está habilitado y hay token (las fechas tienen valores por defecto)
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos en cache
    retry: (failureCount: number, error: Error) => {
      // No reintentar en errores de autenticación o permisos
      if (error.message.includes('No autorizado') || error.message.includes('Acceso denegado')) {
        return false;
      }
      return failureCount < 3;
    },
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
};

