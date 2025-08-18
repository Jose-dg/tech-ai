'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  AlertTriangle,
  CreditCard,
  CheckCircle
} from "lucide-react";
import { useCreditAnalysis } from "../../../actions/credits";
import { AnalysisQueryParams } from "../../types/credit-analysis";

interface CreditAnalysisViewProps {
  params: AnalysisQueryParams;
  accessToken?: string;
  enabled?: boolean;
}

export function CreditAnalysisView({ params, accessToken, enabled = true }: CreditAnalysisViewProps) {
  const { data, isLoading, error, refetch } = useCreditAnalysis(params, accessToken, enabled);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2">
                <Skeleton className="h-4 w-20" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto" />
            <div>
              <h3 className="text-lg font-semibold text-red-600">Error al cargar análisis</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {error.message || 'Ocurrió un error al cargar los datos'}
              </p>
            </div>
            <Button onClick={() => refetch()} variant="outline">
              Reintentar
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data?.data) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-muted-foreground">No hay datos disponibles</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { summary, clients_table } = data.data;
  const summaryData = summary.summary;

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'bg-green-100 text-green-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'HIGH': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Resumen de KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Créditos
              </CardTitle>
              <CreditCard className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.total_credits.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {summaryData.unique_clients} clientes únicos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Solicitado
              </CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${summaryData.total_requested.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Pagado
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${summaryData.total_paid.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {summaryData.payment_percentage.toFixed(1)}% del total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                En Mora
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {summaryData.clients_in_default}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de Clientes */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Análisis de Clientes</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {clients_table.length} clientes
              </Badge>
              <Button onClick={() => refetch()} variant="outline" size="sm">
                Actualizar
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2">Cliente</th>
                  <th className="text-left py-2 px-2">Créditos</th>
                  <th className="text-left py-2 px-2">Solicitado</th>
                  <th className="text-left py-2 px-2">Pagado</th>
                  <th className="text-left py-2 px-2">% Pago</th>
                  <th className="text-left py-2 px-2">Riesgo</th>
                </tr>
              </thead>
              <tbody>
                {clients_table.map((client) => (
                  <tr key={client.client_id} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-2">
                      <div>
                        <div className="font-medium">{client.full_name}</div>
                        <div className="text-sm text-muted-foreground">{client.email}</div>
                      </div>
                    </td>
                    <td className="py-2 px-2">
                      <div className="flex items-center gap-1">
                        <span>{client.total_credits}</span>
                        {client.credits_in_default > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {client.credits_in_default}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-2">
                      ${client.total_requested.toLocaleString()}
                    </td>
                    <td className="py-2 px-2">
                      ${client.total_paid.toLocaleString()}
                    </td>
                    <td className="py-2 px-2">
                      <div className="flex items-center gap-1">
                        <span>{client.payment_percentage.toFixed(1)}%</span>
                        {client.payment_percentage >= 80 ? (
                          <TrendingUp className="h-3 w-3 text-green-600" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-600" />
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-2">
                      <Badge className={getRiskLevelColor(client.risk_level)}>
                        {client.risk_level}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
