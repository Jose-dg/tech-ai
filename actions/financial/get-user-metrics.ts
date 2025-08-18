import axios from 'axios';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface UserMetricsUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface UserMetricsData {
  id: number;
  user: UserMetricsUser;
  total_overdue_amount: string;
  overdue_credits_count: number;
  days_in_default: number;
  max_days_overdue: number;
  risk_level: string;
  risk_score: number;
  payment_frequency: number;
  avg_payment_delay: number;
  overdue_percentage: number;
  is_high_risk: boolean;
  last_calculation: string;
}

export interface UserMetricsResponse {
  success: boolean;
  data: UserMetricsData;
  message?: string;
}

// Función para obtener el token de autenticación
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }
  return null;
};

export async function getUserMetrics(userId: number): Promise<UserMetricsResponse> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/metrics/user/${userId}/`, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching user metrics:', error);
    throw error;
  }
}

// Hook para usar en componentes React
export function useUserMetrics(userId: number) {
  const [data, setData] = useState<UserMetricsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getUserMetrics(userId);
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching user metrics');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  return { data, loading, error };
}
