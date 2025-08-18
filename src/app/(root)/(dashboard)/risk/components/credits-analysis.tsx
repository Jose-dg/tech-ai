'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  CreditCard,
  CheckCircle,
  Clock,
  Target,
  Activity,
  Shield
} from "lucide-react"

import { MetricCard } from "../../insights/components/metric-card"
import { ChartContainer } from "../../insights/components/chart-container"
import { useCreditsAnalysis } from "../../../../../../actions/credits"
import { useInsights } from "../../insights/context/insights-context"

export function CreditsAnalysis() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useCreditsAnalysis(session?.accessToken, dateRange, {
    limit: 20,
    includePayments: true,
    includeDefaults: true
  })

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

  const summary = data.summary.summary

  return (
    <div className="space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total de Créditos"
          value={summary.total_credits.toLocaleString()}
          description="Número total de créditos otorgados"
          icon={CreditCard}
          trend={{ value: 12.5, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Monto Total Solicitado"
          value={`$${summary.total_requested.toLocaleString()}`}
          description="Valor total de créditos solicitados"
          icon={DollarSign}
          trend={{ value: 8.3, isPositive: true, period: "período anterior" }}
        />
        <MetricCard
          title="Monto Total Pagado"
          value={`$${summary.total_paid.toLocaleString()}`}
          description="Valor total de pagos realizados"
          icon={CheckCircle}
          trend={{ value: 15.2, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Monto Pendiente"
          value={`$${summary.total_pending.toLocaleString()}`}
          description="Valor total pendiente de pago"
          icon={Clock}
          trend={{ value: -5.2, isPositive: false, period: "período anterior" }}
          variant="warning"
        />
      </div>

      {/* Segunda fila de KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Clientes Únicos"
          value={summary.unique_clients.toLocaleString()}
          description="Número de clientes únicos"
          icon={Users}
          trend={{ value: 6.8, isPositive: true, period: "período anterior" }}
        />
        <MetricCard
          title="Porcentaje de Pago"
          value={`${summary.payment_percentage.toFixed(1)}%`}
          description="Porcentaje de créditos pagados"
          icon={Target}
          trend={{ value: 2.1, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Clientes sin Pagos"
          value={summary.clients_without_payments.toLocaleString()}
          description="Clientes que no han realizado pagos"
          icon={AlertTriangle}
          trend={{ value: -3.5, isPositive: false, period: "período anterior" }}
          variant="warning"
        />
        <MetricCard
          title="Clientes en Mora"
          value={summary.clients_in_default.toLocaleString()}
          description="Clientes con créditos en mora"
          icon={AlertTriangle}
          trend={{ value: -1.2, isPositive: false, period: "período anterior" }}
          variant="danger"
        />
      </div>

      {/* Gráficos y Análisis */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Distribución de Pagos"
          description="Proporción de créditos pagados vs pendientes"
          chartType="pie"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Pagado</span>
              <span className="text-sm font-bold text-green-600">
                ${summary.total_paid.toLocaleString()}
              </span>
            </div>
            <Progress value={summary.payment_percentage} className="h-2" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Pendiente</span>
              <span className="text-sm font-bold text-orange-600">
                ${summary.total_pending.toLocaleString()}
              </span>
            </div>
            <Progress value={100 - summary.payment_percentage} className="h-2 bg-orange-100" />
          </div>
        </ChartContainer>

        <ChartContainer
          title="Tendencias de Créditos"
          description="Evolución mensual de créditos otorgados"
          chartType="line"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de líneas - Tendencias de créditos
          </div>
        </ChartContainer>
      </div>

      {/* Resumen de Riesgo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Resumen de Riesgo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {((summary.total_paid / summary.total_requested) * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Tasa de Recuperación</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {((summary.clients_in_default / summary.unique_clients) * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Tasa de Morosidad</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                ${(summary.total_requested / summary.total_credits).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Promedio por Crédito</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
