import axios from 'axios';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AlertUser {
  username: string;
  first_name: string;
  last_name: string;
}

export interface FinancialAlert {
  id: number;
  user: AlertUser;
  alert_type: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'active' | 'acknowledged' | 'resolved' | 'expired';
  created_at: string;
  assigned_to?: number;
  expires_at?: string;
  alert_data?: Record<string, any>;
}

export interface AlertsListResponse {
  success: boolean;
  data: {
    results: FinancialAlert[];
    pagination: {
      count: number;
      num_pages: number;
      current_page: number;
      has_next: boolean;
      next_page: number | null;
      has_previous: boolean;
      previous_page: number | null;
    };
  };
  message?: string;
}

export interface CreateAlertRequest {
  user_id: number;
  alert_type: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  alert_data?: Record<string, any>;
}

export interface CreateAlertResponse {
  success: boolean;
  data: FinancialAlert;
  message?: string;
}

export interface AlertsFilters {
  page?: number;
  page_size?: number;
  status?: 'active' | 'acknowledged' | 'resolved' | 'expired';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  alert_type?: string;
}

// Función para obtener el token de autenticación
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }
  return null;
};

// Obtener lista de alertas
export async function getAlerts(filters: AlertsFilters = {}): Promise<AlertsListResponse> {
  try {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.page_size) params.append('page_size', filters.page_size.toString());
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.alert_type) params.append('alert_type', filters.alert_type);

    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/alerts/?${params.toString()}`, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching alerts:', error);
    throw error;
  }
}

// Crear nueva alerta
export async function createAlert(alertData: CreateAlertRequest): Promise<CreateAlertResponse> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.post(`${API_URL}/insights/financial-control/alerts/`, alertData, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error creating alert:', error);
    throw error;
  }
}

// Actualizar estado de alerta
export async function updateAlertStatus(alertId: number, status: string): Promise<{ success: boolean; message?: string }> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.patch(`${API_URL}/insights/financial-control/alerts/${alertId}/`, {
      status
    }, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error updating alert status:', error);
    throw error;
  }
}

// Hook para usar en componentes React
export function useAlerts(filters: AlertsFilters = {}) {
  const [data, setData] = useState<AlertsListResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getAlerts(filters);
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching alerts');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters.page, filters.page_size, filters.status, filters.priority, filters.alert_type]);

  return { data, loading, error };
}
