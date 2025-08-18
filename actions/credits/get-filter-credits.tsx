import axios from "axios";
import { Credit } from "../../types/interface";

// Interfaz para los parámetros de filtrado según la especificación del API
export interface CreditFilterParams {
  // Filtros de Usuario
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  label?: string;
  
  // Filtros de Periodicidad
  periodicity_days?: number;
  periodicity_id?: string;
  
  // Filtros de Estado
  is_in_default?: boolean;
  morosidad_level?: string;
  state?: string;
  
  // Búsqueda Combinada (Recomendada)
  search?: string;
  
  // Filtros de Fecha (opcionales para compatibilidad)
  start_date?: string;
  end_date?: string;
}

// Interfaz para la respuesta del API
interface APIResponse {
  count?: number;
  next?: string;
  previous?: string;
  results?: Credit[];
  [key: string]: any; // Para otros campos que pueda tener la respuesta
}

export const fetchFilteredCredits = async ({
  filters,
  accessToken,
}: {
  filters: CreditFilterParams;
  accessToken?: string;
}): Promise<Credit[]> => {
  try {
    // Validar que tenemos al menos un filtro
    const hasFilters = Object.keys(filters).length > 0;
    if (!hasFilters) {
      console.warn('No se proporcionaron filtros para la búsqueda');
      return [];
    }

    // Validar que tenemos un token de acceso
    if (!accessToken) {
      throw new Error('Token de acceso requerido para filtrar créditos');
    }

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://fintech-7wkz.onrender.com';
    const endpoint = `${API_BASE_URL}/dashboard/credits/filter/`;

    console.log('🔍 Enviando consulta al API:', {
      endpoint,
      filters,
      hasToken: !!accessToken
    });

    const response = await axios.post<APIResponse>(endpoint, filters, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
      timeout: 15000, // 15 segundos de timeout
    });

    console.log('✅ Respuesta del API recibida:', {
      status: response.status,
      hasResults: !!response.data.results,
      resultsCount: response.data.results?.length || 0,
      totalCount: response.data.count
    });

    // Verificar la estructura de la respuesta
    if (!response.data) {
      throw new Error('Respuesta vacía del servidor');
    }

    // Si la respuesta tiene la estructura esperada con 'results'
    if (response.data.results && Array.isArray(response.data.results)) {
      return response.data.results;
    }

    // Si la respuesta es directamente un array (caso alternativo)
    if (Array.isArray(response.data)) {
      return response.data;
    }

    // Si no hay resultados, devolver array vacío
    console.warn('Estructura de respuesta inesperada:', response.data);
    return [];

  } catch (error: any) {
    console.error('❌ Error al filtrar créditos:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      filters
    });

    // Manejar errores específicos
    if (error.response?.status === 401) {
      throw new Error('No autorizado. Verifica tu token de acceso.');
    }
    
    if (error.response?.status === 403) {
      throw new Error('Acceso denegado. No tienes permisos para acceder a estos datos.');
    }
    
    if (error.response?.status === 400) {
      throw new Error(`Error en los parámetros de búsqueda: ${error.response.data?.detail || error.message}`);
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
    throw new Error(`Error al consultar créditos: ${error.message}`);
  }
};

// Función de conveniencia para búsqueda simple
export const searchCredits = async ({
  search,
  accessToken,
}: {
  search: string;
  accessToken?: string;
}): Promise<Credit[]> => {
  if (!search.trim()) {
    console.warn('Búsqueda vacía proporcionada');
    return [];
  }

  return fetchFilteredCredits({
    filters: { search: search.trim() },
    accessToken,
  });
};

// Función para búsqueda inteligente que maneja nombres con espacios
export const smartSearchCredits = async ({
  query,
  accessToken,
}: {
  query: string;
  accessToken?: string;
}): Promise<Credit[]> => {
  if (!query.trim()) {
    console.warn('Consulta vacía proporcionada');
    return [];
  }

  const filters: CreditFilterParams = {};
  
  // Siempre usar búsqueda combinada para mejor compatibilidad
  filters.search = query.trim();

  console.log('🧠 Búsqueda inteligente:', {
    originalQuery: query,
    processedQuery: filters.search,
    hasSpaces: query.includes(' ')
  });

  return fetchFilteredCredits({
    filters,
    accessToken,
  });
};

// Función para filtros avanzados
export const advancedFilterCredits = async ({
  name,
  label,
  state,
  isInDefault,
  periodicityDays,
  morosidadLevel,
  accessToken,
}: {
  name?: string;
  label?: string;
  state?: string;
  isInDefault?: boolean;
  periodicityDays?: number;
  morosidadLevel?: string;
  accessToken?: string;
}): Promise<Credit[]> => {
  const filters: CreditFilterParams = {};
  
  if (name && name.trim()) {
    // Para nombres con espacios, usar búsqueda combinada
    if (name.includes(' ')) {
      filters.search = name.trim();
    } else {
      // Para nombres simples, buscar en múltiples campos
      filters.search = name.trim();
    }
  }

  if (label && label.trim()) filters.label = label.trim();
  if (state && state.trim()) filters.state = state.trim();
  if (isInDefault !== undefined) filters.is_in_default = isInDefault;
  if (periodicityDays && periodicityDays > 0) filters.periodicity_days = periodicityDays;
  if (morosidadLevel && morosidadLevel.trim()) filters.morosidad_level = morosidadLevel.trim();

  console.log('🔧 Filtros avanzados aplicados:', filters);

  return fetchFilteredCredits({
    filters,
    accessToken,
  });
};

// Función de compatibilidad para mantener el código existente
export const fetchFilteredCreditsLegacy = async ({
  search,
  startDate,
  endDate,
  accessToken,
}: {
  search: string;
  startDate: string;
  endDate: string;
  accessToken?: string;
}): Promise<Credit[]> => {
  console.log('⚠️ Usando función legacy - considera migrar a smartSearchCredits');
  
  return fetchFilteredCredits({
    filters: { 
      search: search.trim(),
      start_date: startDate,
      end_date: endDate,
    },
    accessToken,
  });
};
