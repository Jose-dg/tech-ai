'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  AlertTriangle, 
  DollarSign, 
  TrendingDown, 
  Users,
  Clock,
  Shield,
  Activity,
  BarChart3,
  AlertCircle,
  CheckCircle
} from "lucide-react"

import { MetricCard } from "../../insights/components/metric-card"
import { ChartContainer } from "../../insights/components/chart-container"
import { useCreditsAnalysis } from "../../../../../../actions/credits"
import { useInsights } from "../../insights/context/insights-context"

export function DefaultAnalysis() {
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

  const defaultAnalysis = data.default_analysis
  const summary = data.summary.summary

  const getRiskLevel = (defaultRate: number) => {
    if (defaultRate <= 5) return { level: "Bajo", color: "text-green-600", bg: "bg-green-100" }
    if (defaultRate <= 15) return { level: "Medio", color: "text-orange-600", bg: "bg-orange-100" }
    return { level: "Alto", color: "text-red-600", bg: "bg-red-100" }
  }

  const riskInfo = getRiskLevel(defaultAnalysis.default_summary.default_rate)

  return (
    <div className="space-y-6">
      {/* KPIs de Morosidad */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Créditos en Mora"
          value={defaultAnalysis.default_summary.total_defaulted_credits.toLocaleString()}
          description="Número de créditos en mora"
          icon={AlertTriangle}
          trend={{ value: -2.5, isPositive: false, period: "período anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Monto en Mora"
          value={`$${defaultAnalysis.default_summary.total_defaulted_amount.toLocaleString()}`}
          description="Valor total de créditos en mora"
          icon={DollarSign}
          trend={{ value: -8.3, isPositive: false, period: "período anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Tasa de Morosidad"
          value={`${defaultAnalysis.default_summary.default_rate.toFixed(1)}%`}
          description="Porcentaje de créditos en mora"
          icon={TrendingDown}
          trend={{ value: -1.2, isPositive: false, period: "período anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Clientes en Mora"
          value={summary.clients_in_default.toLocaleString()}
          description="Número de clientes con mora"
          icon={Users}
          trend={{ value: -3.1, isPositive: false, period: "período anterior" }}
          variant="danger"
        />
      </div>

      {/* Indicador de Riesgo */}
      <Card className={`border-l-4 border-l-red-500 ${riskInfo.bg}`}>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Nivel de Riesgo Actual
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-3xl font-bold ${riskInfo.color}`}>
                {riskInfo.level}
              </div>
              <p className="text-sm text-muted-foreground">
                Tasa de morosidad: {defaultAnalysis.default_summary.default_rate.toFixed(1)}%
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Recomendación</div>
              <div className="font-medium">
                {riskInfo.level === "Bajo" && "Mantener políticas actuales"}
                {riskInfo.level === "Medio" && "Revisar criterios de aprobación"}
                {riskInfo.level === "Alto" && "Implementar medidas urgentes"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gráficos de Morosidad */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Morosidad por Nivel"
          description="Distribución de créditos en mora por nivel de riesgo"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="space-y-4">
            {defaultAnalysis.default_by_level.map((level) => (
              <div key={level.level} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{level.level}</span>
                  <Badge variant="outline">{level.count} créditos</Badge>
                </div>
                <div className="text-2xl font-bold text-red-600">
                  ${level.amount.toLocaleString()}
                </div>
                <Progress 
                  value={(level.amount / defaultAnalysis.default_summary.total_defaulted_amount) * 100} 
                  className="h-2 bg-red-100" 
                />
              </div>
            ))}
          </div>
        </ChartContainer>

        <ChartContainer
          title="Tendencia de Morosidad"
          description="Evolución de la tasa de morosidad en el tiempo"
          chartType="line"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de líneas - Tendencia de morosidad
          </div>
        </ChartContainer>
      </div>

      {/* Top Clientes en Mora */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertCircle className="h-4 w-4 mr-2" />
            Top Clientes en Mora
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {defaultAnalysis.top_defaulted_clients.slice(0, 5).map((client, index) => (
              <div key={client.client_id} className="flex items-center justify-between p-4 border rounded-lg bg-red-50">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-red-500 text-white rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{client.full_name}</div>
                    <div className="text-sm text-muted-foreground">@{client.username}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-red-600">
                    ${client.defaulted_amount.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {client.defaulted_credits} créditos • {client.avg_days_overdue.toFixed(1)} días en mora
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Gestión de Riesgo */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Exposición al Riesgo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {((defaultAnalysis.default_summary.total_defaulted_amount / summary.total_requested) * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Porcentaje del portafolio en riesgo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Promedio de Días en Mora</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {defaultAnalysis.top_defaulted_clients.length > 0 
                ? (defaultAnalysis.top_defaulted_clients.reduce((sum, client) => sum + client.avg_days_overdue, 0) / defaultAnalysis.top_defaulted_clients.length).toFixed(1)
                : "0"
              }
            </div>
            <p className="text-xs text-muted-foreground">
              Días promedio de morosidad
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Concentración de Riesgo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {defaultAnalysis.top_defaulted_clients.length > 0 
                ? ((defaultAnalysis.top_defaulted_clients[0]?.defaulted_amount || 0) / defaultAnalysis.default_summary.total_defaulted_amount * 100).toFixed(1)
                : "0"
              }%
            </div>
            <p className="text-xs text-muted-foreground">
              % del riesgo concentrado en el mayor deudor
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alertas y Recomendaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-4 w-4 mr-2" />
            Alertas y Recomendaciones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {defaultAnalysis.default_summary.default_rate > 10 && (
              <div className="flex items-start space-x-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                <div>
                  <div className="font-medium text-red-800">Alta Tasa de Morosidad</div>
                  <div className="text-sm text-red-600">
                    La tasa de morosidad del {defaultAnalysis.default_summary.default_rate.toFixed(1)}% supera el umbral recomendado del 10%. 
                    Se recomienda revisar los criterios de aprobación de créditos.
                  </div>
                </div>
              </div>
            )}
            
            {defaultAnalysis.top_defaulted_clients.some(client => client.avg_days_overdue > 60) && (
              <div className="flex items-start space-x-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <Clock className="h-5 w-5 text-orange-500 mt-0.5" />
                <div>
                  <div className="font-medium text-orange-800">Morosidad Prolongada</div>
                  <div className="text-sm text-orange-600">
                    Algunos clientes tienen más de 60 días en mora. Considerar acciones de cobranza más agresivas.
                  </div>
                </div>
              </div>
            )}

            {defaultAnalysis.top_defaulted_clients.length > 0 && 
             (defaultAnalysis.top_defaulted_clients[0]?.defaulted_amount || 0) / defaultAnalysis.default_summary.total_defaulted_amount > 0.3 && (
              <div className="flex items-start space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <Shield className="h-5 w-5 text-yellow-500 mt-0.5" />
                <div>
                  <div className="font-medium text-yellow-800">Concentración de Riesgo</div>
                  <div className="text-sm text-yellow-600">
                    El mayor deudor representa más del 30% del riesgo total. Considerar diversificar el portafolio.
                  </div>
                </div>
              </div>
            )}

            {defaultAnalysis.default_summary.default_rate <= 5 && (
              <div className="flex items-start space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <div className="font-medium text-green-800">Bajo Riesgo</div>
                  <div className="text-sm text-green-600">
                    La tasa de morosidad está dentro de parámetros saludables. Mantener las políticas actuales.
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
