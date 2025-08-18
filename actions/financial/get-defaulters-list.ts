import axios from 'axios';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface DefaulterUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface DefaulterItem {
  id: number;
  user: DefaulterUser;
  total_overdue_amount: string;
  overdue_credits_count: number;
  risk_level: string;
  risk_score: number;
  days_in_default: number;
  overdue_percentage: number;
  is_high_risk: boolean;
}

export interface PaginationInfo {
  count: number;
  num_pages: number;
  current_page: number;
  has_next: boolean;
  next_page: number | null;
  has_previous: boolean;
  previous_page: number | null;
}

export interface DefaultersListResponse {
  success: boolean;
  data: {
    results: DefaulterItem[];
    pagination: PaginationInfo;
  };
  message?: string;
}

export interface DefaultersFilters {
  page?: number;
  page_size?: number;
  risk_level?: 'low' | 'medium' | 'high' | 'critical';
  min_overdue_amount?: number;
  max_overdue_amount?: number;
  min_days_overdue?: number;
}

// Función para obtener el token de autenticación
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }
  return null;
};

export async function getDefaultersList(filters: DefaultersFilters = {}): Promise<DefaultersListResponse> {
  try {
    const params = new URLSearchParams();
    
    // Parámetros de paginación
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.page_size) params.append('page_size', filters.page_size.toString());
    
    // Filtros de riesgo
    if (filters.risk_level) params.append('risk_level', filters.risk_level);
    
    // Filtros de monto
    if (filters.min_overdue_amount) params.append('min_overdue_amount', filters.min_overdue_amount.toString());
    if (filters.max_overdue_amount) params.append('max_overdue_amount', filters.max_overdue_amount.toString());
    
    // Filtros de días
    if (filters.min_days_overdue) params.append('min_days_overdue', filters.min_days_overdue.toString());

    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/defaulters/?${params.toString()}`, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching defaulters list:', error);
    throw error;
  }
}

// Hook para usar en componentes React con React Query
export function useDefaultersList(filters: DefaultersFilters = {}) {
  const [data, setData] = useState<DefaultersListResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getDefaultersList(filters);
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching defaulters');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters.page, filters.page_size, filters.risk_level, filters.min_overdue_amount, filters.max_overdue_amount, filters.min_days_overdue]);

  return { data, loading, error };
}
