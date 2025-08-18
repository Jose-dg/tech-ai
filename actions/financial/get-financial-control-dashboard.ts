import axios from 'axios';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface FinancialControlDashboardData {
  total_metrics: number;
  active_defaulters: number;
  total_overdue_amount: string;
  risk_distribution: Array<{
    risk_level: string;
    count: number;
    total_amount: string;
  }>;
  active_alerts: number;
  new_defaulters_30_days: number;
  default_rate: number;
  recovery_potential: {
    high: number;
    medium: number;
    total_recoverable: number;
  };
}

export interface FinancialControlDashboardResponse {
  success: boolean;
  data: FinancialControlDashboardData;
  message?: string;
}

// Función para obtener el token de autenticación
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }
  return null;
};

export async function getFinancialControlDashboard(): Promise<FinancialControlDashboardResponse> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/dashboard/`, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching financial control dashboard:', error);
    throw error;
  }
}

// Hook para usar en componentes React
export function useFinancialControlDashboard() {
  const [data, setData] = useState<FinancialControlDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getFinancialControlDashboard();
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}
