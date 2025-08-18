import axios from 'axios';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface TopDefaulter {
  user: {
    id: number;
    username: string;
    email: string;
  };
  total_overdue_amount: string;
  overdue_credits_count: number;
  days_in_default: number;
  risk_level: string;
  risk_score: number;
}

export interface RiskDistributionItem {
  risk_level: string;
  count: number;
  total_amount: string;
  avg_days: number;
}

export interface AlertByPriority {
  priority: string;
  count: number;
}

export interface RecoveryPotential {
  high: number;
  medium: number;
  total_recoverable: number;
}

export interface DefaultersSummary {
  total_defaulters: number;
  total_overdue_amount: string;
  new_defaulters_7_days: number;
  default_rate: number;
}

export interface DefaultersEnhancedData {
  summary: DefaultersSummary;
  risk_distribution: RiskDistributionItem[];
  top_defaulters: TopDefaulter[];
  alerts_by_priority: AlertByPriority[];
  recovery_potential: RecoveryPotential;
}

export interface DefaultersEnhancedResponse {
  success: boolean;
  data: DefaultersEnhancedData;
  message?: string;
}

// Función para obtener el token de autenticación
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }
  return null;
};

export async function getDefaultersEnhanced(): Promise<DefaultersEnhancedResponse> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/defaulters/enhanced/`, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching enhanced defaulters data:', error);
    throw error;
  }
}

// Hook para usar en componentes React
export function useDefaultersEnhanced() {
  const [data, setData] = useState<DefaultersEnhancedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getDefaultersEnhanced();
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching enhanced data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}
