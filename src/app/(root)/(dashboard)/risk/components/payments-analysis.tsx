'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  CheckCircle, 
  DollarSign, 
  TrendingUp, 
  Users,
  Calendar,
  Target,
  Activity,
  BarChart3
} from "lucide-react"

import { MetricCard } from "../../insights/components/metric-card"
import { ChartContainer } from "../../insights/components/chart-container"
import { useCreditsAnalysis } from "../../../../../../actions/credits"
import { useInsights } from "../../insights/context/insights-context"

export function PaymentsAnalysis() {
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

  const paymentsAnalysis = data.payments_analysis
  const summary = data.summary.summary

  return (
    <div className="space-y-6">
      {/* KPIs de Pagos */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total de Pagos"
          value={paymentsAnalysis.payment_summary.total_payments.toLocaleString()}
          description="Número total de pagos realizados"
          icon={CheckCircle}
          trend={{ value: 15.2, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Monto Total Pagado"
          value={`$${paymentsAnalysis.payment_summary.total_amount_paid.toLocaleString()}`}
          description="Valor total de pagos realizados"
          icon={DollarSign}
          trend={{ value: 12.8, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Promedio por Pago"
          value={`$${paymentsAnalysis.payment_summary.avg_payment_amount.toLocaleString()}`}
          description="Valor promedio por pago"
          icon={Target}
          trend={{ value: 5.3, isPositive: true, period: "período anterior" }}
        />
        <MetricCard
          title="Porcentaje de Pago"
          value={`${summary.payment_percentage.toFixed(1)}%`}
          description="Porcentaje de créditos pagados"
          icon={TrendingUp}
          trend={{ value: 2.1, isPositive: true, period: "período anterior" }}
          variant="success"
        />
      </div>

      {/* Gráficos de Pagos */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Pagos por Mes"
          description="Evolución mensual de pagos realizados"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="space-y-4">
            {paymentsAnalysis.payments_by_month.slice(-6).map((month) => (
              <div key={`${month.year}-${month.month}`} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {new Date(month.year, month.month - 1).toLocaleDateString('es-ES', { 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </span>
                  <Badge variant="outline">{month.total_payments} pagos</Badge>
                </div>
                <div className="text-2xl font-bold text-green-600">
                  ${month.total_amount.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  Promedio: ${month.avg_amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </ChartContainer>

        <ChartContainer
          title="Distribución de Pagos"
          description="Proporción de pagos por rango de montos"
          chartType="pie"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de dona - Distribución de pagos
          </div>
        </ChartContainer>
      </div>

      {/* Top Clientes Pagadores */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Top Clientes Pagadores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {paymentsAnalysis.top_paying_clients.slice(0, 5).map((client, index) => (
              <div key={client.client_id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{client.full_name}</div>
                    <div className="text-sm text-muted-foreground">@{client.username}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-green-600">
                    ${client.total_amount_paid.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {client.total_payments} pagos • Prom: ${client.avg_payment.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Rendimiento */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Eficiencia de Cobranza</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {((paymentsAnalysis.payment_summary.total_amount_paid / summary.total_requested) * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Porcentaje del monto total solicitado que ha sido pagado
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Frecuencia de Pagos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {(paymentsAnalysis.payment_summary.total_payments / summary.total_credits).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">
              Promedio de pagos por crédito
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Velocidad de Pago</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {summary.payment_percentage >= 80 ? "Alta" : summary.payment_percentage >= 60 ? "Media" : "Baja"}
            </div>
            <p className="text-xs text-muted-foreground">
              Clasificación basada en % de pago
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tendencias de Pago */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Tendencias de Pago
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <h4 className="font-medium">Meses con Mayor Actividad</h4>
              {paymentsAnalysis.payments_by_month
                .sort((a, b) => b.total_amount - a.total_amount)
                .slice(0, 3)
                .map((month) => (
                  <div key={`${month.year}-${month.month}`} className="flex items-center justify-between">
                    <span className="text-sm">
                      {new Date(month.year, month.month - 1).toLocaleDateString('es-ES', { 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </span>
                                         <span className="font-medium text-green-600">
                       ${month.total_amount.toLocaleString()}
                     </span>
                  </div>
                ))}
            </div>
            <div className="space-y-4">
              <h4 className="font-medium">Estadísticas Generales</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Total de transacciones:</span>
                  <span className="font-medium">{paymentsAnalysis.payment_summary.total_payments}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Monto promedio:</span>
                  <span className="font-medium">${paymentsAnalysis.payment_summary.avg_payment_amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Monto máximo mensual:</span>
                  <span className="font-medium">
                    ${Math.max(...paymentsAnalysis.payments_by_month.map(m => m.total_amount)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Monto mínimo mensual:</span>
                  <span className="font-medium">
                    ${Math.min(...paymentsAnalysis.payments_by_month.map(m => m.total_amount)).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
