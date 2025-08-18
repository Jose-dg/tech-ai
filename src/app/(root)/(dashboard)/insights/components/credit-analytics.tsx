'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  TrendingUp, 
  CreditCard, 
  DollarSign, 
  Users, 
  CheckCircle,
  Clock,
  AlertTriangle,
  BarChart3
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useCreditAnalytics } from "../../../../../../actions/insights"
import { useInsights } from "../context/insights-context"

export function CreditAnalytics() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useCreditAnalytics(session?.accessToken, dateRange)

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

  // Calcular métricas agregadas
  const totalCredits = data.monthly_trends.reduce((sum, month) => sum + month.total_credits, 0)
  const totalAmount = data.monthly_trends.reduce((sum, month) => sum + parseFloat(month.total_amount), 0)
  const totalEarnings = data.monthly_trends.reduce((sum, month) => sum + parseFloat(month.total_earnings), 0)
  const avgCompletionRate = data.monthly_trends.reduce((sum, month) => sum + (month.completed_credits / month.total_credits * 100), 0) / data.monthly_trends.length

  return (
    <div className="space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Créditos"
          value={totalCredits.toLocaleString()}
          description="Créditos creados en el período"
          icon={CreditCard}
          trend={{ value: 15.2, isPositive: true, period: "período anterior" }}
        />
        <MetricCard
          title="Monto Total"
          value={`$${totalAmount.toLocaleString()}`}
          description="Valor total de créditos"
          icon={DollarSign}
          trend={{ value: 18.7, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Ganancias Totales"
          value={`$${totalEarnings.toLocaleString()}`}
          description="Ganancias generadas"
          icon={TrendingUp}
          trend={{ value: 22.3, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Tasa de Completitud"
          value={`${avgCompletionRate.toFixed(1)}%`}
          description="Porcentaje de créditos completados"
          icon={CheckCircle}
          trend={{ value: 2.1, isPositive: true, period: "período anterior" }}
        />
      </div>

      {/* Gráficos Principales */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Tendencias Mensuales"
          description="Evolución de créditos y montos por mes"
          chartType="line"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de líneas - Tendencias mensuales de créditos
          </div>
        </ChartContainer>

        <ChartContainer
          title="Distribución por Categoría"
          description="Distribución de créditos por tipo"
          chartType="pie"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de dona - Distribución por categoría
          </div>
        </ChartContainer>
      </div>

      {/* Estados de Créditos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Estados de Créditos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {data.credit_states.map((state) => (
              <div key={state.state} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">
                    {state.state === 'completed' && <CheckCircle className="h-4 w-4 mr-1 text-green-600" />}
                    {state.state === 'active' && <Clock className="h-4 w-4 mr-1 text-blue-600" />}
                    {state.state === 'pending' && <Clock className="h-4 w-4 mr-1 text-yellow-600" />}
                    {state.state === 'overdue' && <AlertTriangle className="h-4 w-4 mr-1 text-red-600" />}
                    {state.state}
                  </span>
                  <Badge variant={state.state === 'overdue' ? 'destructive' : 'secondary'}>
                    {state.count}
                  </Badge>
                </div>
                <div className="text-2xl font-bold">
                  ${parseFloat(state.total_amount).toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">
                  Promedio: ${(parseFloat(state.total_amount) / state.count).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Vendedores */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Top Vendedores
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
              {data.top_sellers.map((seller, index) => (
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
                  <TableCell>${(parseFloat(seller.total_amount) / seller.credits_created).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Tendencias Diarias */}
      <ChartContainer
        title="Tendencias Diarias"
        description="Actividad de créditos por día"
        chartType="bar"
        onRefresh={refetch}
        isLoading={isLoading}
      >
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          Gráfico de barras - Tendencias diarias
        </div>
      </ChartContainer>

      {/* Análisis Detallado */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Análisis de Categorías</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.category_distribution.map((category) => (
                <div key={category.subcategory__name} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{category.subcategory__name}</p>
                    <p className="text-sm text-muted-foreground">
                      {category.count} créditos • ${parseFloat(category.total_amount).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${parseFloat(category.avg_amount).toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Promedio</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Métricas de Rendimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Tasa de Aprobación</span>
                <span className="font-medium">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span>Tiempo Promedio de Procesamiento</span>
                <span className="font-medium">2.3 días</span>
              </div>
              <div className="flex justify-between">
                <span>Valor Promedio por Crédito</span>
                <span className="font-medium">$3,200</span>
              </div>
              <div className="flex justify-between">
                <span>Duración Promedio</span>
                <span className="font-medium">12 meses</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
