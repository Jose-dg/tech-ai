'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Settings, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Users,
  TrendingUp,
  BarChart3
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useOperationalDashboard } from "../../../../../../actions/insights"
import { useInsights } from "../context/insights-context"

export function OperationalDashboard() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useOperationalDashboard(session?.accessToken, dateRange)

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600">Error al cargar datos: {error.message}</p>
          <button 
            onClick={() => refetch()}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Tasa de Completitud"
          value={`${data.processing_efficiency.completion_rate}%`}
          description="Créditos procesados exitosamente"
          icon={CheckCircle}
          trend={{ value: 2.5, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Créditos Pendientes"
          value={data.processing_efficiency.pending_credits}
          description="Créditos en proceso de aprobación"
          icon={Clock}
          trend={{ value: -5.2, isPositive: true, period: "mes anterior" }}
        />
        <MetricCard
          title="Créditos Rechazados"
          value={data.processing_efficiency.rejected_credits}
          description="Créditos no aprobados"
          icon={AlertTriangle}
          trend={{ value: -15.3, isPositive: true, period: "mes anterior" }}
          variant="warning"
        />
        <MetricCard
          title="Tiempo Promedio"
          value="2.3 días"
          description="Tiempo promedio de procesamiento"
          icon={TrendingUp}
          trend={{ value: -8.7, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
      </div>

      {/* Eficiencia de Procesamiento */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Eficiencia de Procesamiento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center">
                  <CheckCircle className="h-4 w-4 mr-1 text-green-600" />
                  Completados
                </span>
                <Badge variant="secondary">{data.processing_efficiency.completed_credits}</Badge>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {((data.processing_efficiency.completed_credits / data.processing_efficiency.total_credits) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center">
                  <Clock className="h-4 w-4 mr-1 text-yellow-600" />
                  Pendientes
                </span>
                <Badge variant="secondary">{data.processing_efficiency.pending_credits}</Badge>
              </div>
              <div className="text-2xl font-bold text-yellow-600">
                {((data.processing_efficiency.pending_credits / data.processing_efficiency.total_credits) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-1 text-red-600" />
                  Rechazados
                </span>
                <Badge variant="secondary">{data.processing_efficiency.rejected_credits}</Badge>
              </div>
              <div className="text-2xl font-bold text-red-600">
                {((data.processing_efficiency.rejected_credits / data.processing_efficiency.total_credits) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Total</span>
                <Badge variant="outline">{data.processing_efficiency.total_credits}</Badge>
              </div>
              <div className="text-2xl font-bold">
                100%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rendimiento de Vendedores */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Rendimiento de Vendedores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendedor</TableHead>
                <TableHead>Créditos Creados</TableHead>
                <TableHead>Monto Total</TableHead>
                <TableHead>Tasa de Completitud</TableHead>
                <TableHead>Promedio por Crédito</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.seller_performance.map((seller, index) => (
                <TableRow key={seller.seller__user__username}>
                  <TableCell className="font-medium">
                    <div className="flex items-center">
                      <Badge variant="outline" className="mr-2">
                        #{index + 1}
                      </Badge>
                      {seller.seller__user__username}
                    </div>
                  </TableCell>
                  <TableCell>{seller.credits_created}</TableCell>
                  <TableCell>${parseFloat(seller.total_amount).toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <span className="mr-2">{seller.completion_rate}%</span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${seller.completion_rate}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>${parseFloat(seller.avg_amount).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alertas Operacionales */}
      <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
        <CardHeader>
          <CardTitle className="flex items-center text-orange-800 dark:text-orange-200">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Alertas Operacionales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Créditos en Mora</span>
                <Badge variant="destructive">{data.alerts.overdue_credits}</Badge>
              </div>
              <Progress value={data.alerts.overdue_credits} className="h-2" />
              <p className="text-xs text-orange-600">Requiere atención inmediata</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Aprobaciones Pendientes</span>
                <Badge variant="default">{data.alerts.pending_approvals}</Badge>
              </div>
              <Progress value={data.alerts.pending_approvals} className="h-2" />
              <p className="text-xs text-orange-600">En espera de revisión</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Cuentas con Saldo Bajo</span>
                <Badge variant="secondary">{data.alerts.low_balance_accounts}</Badge>
              </div>
              <Progress value={data.alerts.low_balance_accounts} className="h-2" />
              <p className="text-xs text-orange-600">Monitorear saldos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Eficiencia de Procesamiento"
          description="Tasa de completitud y tiempos de procesamiento"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de barras - Eficiencia de procesamiento
          </div>
        </ChartContainer>

        <ChartContainer
          title="Rendimiento de Vendedores"
          description="Comparación de tasas de completitud"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de barras - Rendimiento de vendedores
          </div>
        </ChartContainer>
      </div>
    </div>
  )
}
