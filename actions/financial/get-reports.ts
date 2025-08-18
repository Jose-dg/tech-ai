import axios from 'axios';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface DefaultersReport {
  id: number;
  report_type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'custom';
  total_defaulters: number;
  total_overdue_amount: string;
  risk_distribution: Array<{
    risk_level: string;
    count: number;
    total_amount: string;
  }>;
  recovery_potential: {
    high: number;
    medium: number;
    total_recoverable: number;
  };
  generated_at: string;
  generated_by: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
  };
  report_data?: Record<string, any>;
}

export interface ReportsListResponse {
  success: boolean;
  data: {
    results: DefaultersReport[];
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

export interface CreateReportRequest {
  report_type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'custom';
  custom_date_range?: {
    start_date: string;
    end_date: string;
  };
}

export interface CreateReportResponse {
  success: boolean;
  data: DefaultersReport;
  message?: string;
}

export interface ReportsFilters {
  page?: number;
  page_size?: number;
  report_type?: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'custom';
  generated_by?: number;
}

// Función para obtener el token de autenticación
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }
  return null;
};

// Obtener lista de reportes
export async function getReports(filters: ReportsFilters = {}): Promise<ReportsListResponse> {
  try {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.page_size) params.append('page_size', filters.page_size.toString());
    if (filters.report_type) params.append('report_type', filters.report_type);
    if (filters.generated_by) params.append('generated_by', filters.generated_by.toString());

    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/reports/?${params.toString()}`, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw error;
  }
}

// Generar nuevo reporte
export async function generateReport(reportData: CreateReportRequest): Promise<CreateReportResponse> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.post(`${API_URL}/insights/financial-control/reports/`, reportData, {
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error generating report:', error);
    throw error;
  }
}

// Descargar reporte
export async function downloadReport(reportId: number, format: 'pdf' | 'excel' | 'csv' = 'pdf'): Promise<Blob> {
  try {
    const token = getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await axios.get(`${API_URL}/insights/financial-control/reports/${reportId}/download/?format=${format}`, {
      responseType: 'blob',
      headers,
    });

    return response.data;
  } catch (error) {
    console.error('Error downloading report:', error);
    throw error;
  }
}

// Hook para usar en componentes React
export function useReports(filters: ReportsFilters = {}) {
  const [data, setData] = useState<ReportsListResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getReports(filters);
        setData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching reports');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters.page, filters.page_size, filters.report_type, filters.generated_by]);

  return { data, loading, error };
}
