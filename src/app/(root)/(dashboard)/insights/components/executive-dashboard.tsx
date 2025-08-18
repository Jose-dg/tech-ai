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
  Building2,
  Target,
  Activity
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useExecutiveDashboard } from "../../../../../../actions/insights"
import { useInsights } from "../context/insights-context"

export function ExecutiveDashboard() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useExecutiveDashboard(session?.accessToken, dateRange)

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
          title="Portafolio Total"
          value={`$${data.total_portfolio}`}
          description="Valor total de créditos activos"
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Créditos Activos"
          value={data.active_credits.toLocaleString()}
          description="Número de créditos vigentes"
          icon={CreditCard}
          trend={{ value: 8.3, isPositive: true, period: "mes anterior" }}
        />
        <MetricCard
          title="Desembolsos Mensuales"
          value={`$${data.monthly_disbursements}`}
          description="Desembolsos del mes actual"
          icon={TrendingUp}
          trend={{ value: 15.2, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Ganancias Mensuales"
          value={`$${data.monthly_earnings}`}
          description="Ganancias del mes actual"
          icon={Target}
          trend={{ value: 18.7, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
      </div>

      {/* Segunda fila de KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Monto Pendiente"
          value={`$${data.pending_amount}`}
          description="Pagos pendientes de cobro"
          icon={AlertTriangle}
          trend={{ value: -5.2, isPositive: false, period: "mes anterior" }}
          variant="warning"
        />
        <MetricCard
          title="Créditos en Mora"
          value={data.overdue_credits}
          description="Créditos con pagos vencidos"
          icon={AlertTriangle}
          trend={{ value: 2.1, isPositive: false, period: "mes anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Nuevos Usuarios"
          value={data.new_users_this_month}
          description="Usuarios registrados este mes"
          icon={Users}
          trend={{ value: 25.0, isPositive: true, period: "mes anterior" }}
        />
        <MetricCard
          title="Total Usuarios"
          value={data.total_users.toLocaleString()}
          description="Usuarios registrados totales"
          icon={Building2}
          trend={{ value: 3.4, isPositive: true, period: "mes anterior" }}
        />
      </div>

      {/* Métricas de Rendimiento */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-4 w-4 mr-2" />
              Tasa de Cobranza
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-600">
                  {data.collection_rate}%
                </span>
                <Badge variant="secondary">Excelente</Badge>
              </div>
              <Progress value={data.collection_rate} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Meta: 95% | Actual: {data.collection_rate}%
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Tasa de Morosidad
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-red-600">
                  {data.default_rate}%
                </span>
                <Badge variant="destructive">Controlado</Badge>
              </div>
              <Progress value={data.default_rate} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Meta: &lt;5% | Actual: {data.default_rate}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Tendencias Mensuales"
          description="Evolución de créditos, ganancias y desembolsos"
          chartType="line"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de líneas - Tendencias mensuales
          </div>
        </ChartContainer>

        <ChartContainer
          title="Distribución por Categoría"
          description="Distribución del portafolio por tipo de crédito"
          chartType="pie"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de dona - Distribución por categoría
          </div>
        </ChartContainer>
      </div>

      {/* Resumen Ejecutivo */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen Ejecutivo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Fortalezas</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Tasa de cobranza excelente (97%)</li>
                <li>• Crecimiento sostenido en desembolsos</li>
                <li>• Base de usuarios en expansión</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Oportunidades</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Reducir tasa de morosidad</li>
                <li>• Optimizar procesos de cobranza</li>
                <li>• Expandir productos financieros</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Alertas</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• 45 créditos en mora requieren atención</li>
                <li>• $45,000 en pagos pendientes</li>
                <li>• Monitorear tendencias de morosidad</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
