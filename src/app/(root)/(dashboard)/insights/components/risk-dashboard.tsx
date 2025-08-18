'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Shield, 
  AlertTriangle, 
  TrendingDown, 
  DollarSign, 
  Clock,
  BarChart3,
  Eye,
  AlertCircle
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useRiskDashboard } from "../../../../../../actions/insights"
import { useInsights } from "../context/insights-context"

export function RiskDashboard() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useRiskDashboard(session?.accessToken, dateRange)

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
  const totalOverdueAmount = data.overdue_by_days.reduce((sum, item) => sum + parseFloat(item.amount), 0)
  const totalOverdueCredits = data.overdue_by_days.reduce((sum, item) => sum + item.credits_count, 0)
  const avgDefaultRate = data.default_by_category.reduce((sum, item) => sum + item.default_rate, 0) / data.default_by_category.length

  const getRiskLevel = (rate: number) => {
    if (rate < 3) return { level: "Bajo", color: "success" }
    if (rate < 7) return { level: "Medio", color: "warning" }
    return { level: "Alto", color: "danger" }
  }

  return (
    <div className="space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Créditos en Mora"
          value={data.overdue_credits}
          description="Total de créditos con pagos vencidos"
          icon={AlertTriangle}
          trend={{ value: 5.2, isPositive: false, period: "mes anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Monto en Mora"
          value={`$${totalOverdueAmount.toLocaleString()}`}
          description="Valor total de pagos vencidos"
          icon={DollarSign}
          trend={{ value: 8.7, isPositive: false, period: "mes anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Cuotas Vencidas"
          value={data.overdue_installments.count}
          description="Número de cuotas con retraso"
          icon={Clock}
          trend={{ value: -2.1, isPositive: true, period: "mes anterior" }}
          variant="warning"
        />
        <MetricCard
          title="Tasa de Morosidad"
          value={`${avgDefaultRate.toFixed(1)}%`}
          description="Porcentaje promedio de morosidad"
          icon={TrendingDown}
          trend={{ value: -1.5, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
      </div>

      {/* Alertas de Riesgo */}
      <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
        <CardHeader>
          <CardTitle className="flex items-center text-red-800 dark:text-red-200">
            <AlertCircle className="h-5 w-5 mr-2" />
            Alertas de Riesgo Crítico
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Préstamos Vivienda</span>
                <Badge variant="destructive">10.0%</Badge>
              </div>
              <Progress value={10} className="h-2" />
              <p className="text-xs text-red-600">Tasa de morosidad crítica</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Cuotas &gt;30 días</span>
                <Badge variant="destructive">15</Badge>
              </div>
              <Progress value={33} className="h-2" />
              <p className="text-xs text-red-600">Requiere atención inmediata</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Monto Crítico</span>
                <Badge variant="destructive">$45,000</Badge>
              </div>
              <Progress value={36} className="h-2" />
              <p className="text-xs text-red-600">Pagos vencidos por más de 30 días</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gráficos de Riesgo */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Morosidad por Días de Retraso"
          description="Distribución de créditos en mora por tiempo de retraso"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de barras - Morosidad por días de retraso
          </div>
        </ChartContainer>

        <ChartContainer
          title="Riesgo por Categoría"
          description="Tasa de morosidad por tipo de crédito"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de barras - Riesgo por categoría
          </div>
        </ChartContainer>
      </div>

      {/* Análisis Detallado de Riesgo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Análisis de Riesgo por Categoría
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Categoría</TableHead>
                <TableHead>Total Créditos</TableHead>
                <TableHead>En Mora</TableHead>
                <TableHead>Tasa de Morosidad</TableHead>
                <TableHead>Nivel de Riesgo</TableHead>
                <TableHead>Monto Pendiente</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.default_by_category.map((category) => {
                const riskLevel = getRiskLevel(category.default_rate)
                return (
                  <TableRow key={category.subcategory__name}>
                    <TableCell className="font-medium">
                      {category.subcategory__name}
                    </TableCell>
                    <TableCell>{category.total_credits}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">
                        {category.overdue_credits}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <span className="mr-2">{category.default_rate}%</span>
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              riskLevel.color === "success" ? "bg-green-600" :
                              riskLevel.color === "warning" ? "bg-yellow-600" : "bg-red-600"
                            }`}
                            style={{ width: `${Math.min(category.default_rate * 10, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          riskLevel.color === "success" ? "secondary" :
                          riskLevel.color === "warning" ? "default" : "destructive"
                        }
                      >
                        {riskLevel.level}
                      </Badge>
                    </TableCell>
                    <TableCell>${parseFloat(category.total_pending).toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                        <Eye className="h-3 w-3 mr-1" />
                        Ver
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Métricas de Cuotas Vencidas */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Resumen de Cuotas Vencidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Total Cuotas Vencidas</span>
                <span className="text-2xl font-bold text-red-600">
                  {data.overdue_installments.count}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Monto Total Vencido</span>
                <span className="text-2xl font-bold text-red-600">
                  ${parseFloat(data.overdue_installments.total_amount).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Promedio Días de Retraso</span>
                <span className="text-2xl font-bold text-orange-600">
                  {data.overdue_installments.avg_days_overdue}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Monto Promedio por Cuota</span>
                <span className="text-2xl font-bold">
                  ${(parseFloat(data.overdue_installments.total_amount) / data.overdue_installments.count).toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución por Nivel de Morosidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.default_distribution.map((level) => (
                <div key={level.morosidad_level} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="capitalize font-medium">{level.morosidad_level}</span>
                    <Badge variant="outline">{level.count} créditos</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ${parseFloat(level.total_amount).toLocaleString()}
                  </div>
                  <Progress 
                    value={(level.count / data.overdue_credits) * 100} 
                    className="h-2" 
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Predicción de Riesgo */}
      <ChartContainer
        title="Predicción de Riesgo"
        description="Análisis predictivo de riesgo por categoría"
        chartType="bar"
        onRefresh={refetch}
        isLoading={isLoading}
      >
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          Gráfico de barras - Predicción de riesgo
        </div>
      </ChartContainer>

      {/* Recomendaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Recomendaciones de Gestión de Riesgo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-red-600">Acciones Inmediatas</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Contactar 15 clientes con retraso &gt;30 días</li>
                <li>• Revisar política de Préstamos Vivienda</li>
                <li>• Implementar alertas automáticas</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-yellow-600">Acciones a Mediano Plazo</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mejorar scoring crediticio</li>
                <li>• Optimizar procesos de cobranza</li>
                <li>• Capacitar equipo de riesgo</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-green-600">Prevención</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Implementar monitoreo continuo</li>
                <li>• Desarrollar modelos predictivos</li>
                <li>• Establecer límites por categoría</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
