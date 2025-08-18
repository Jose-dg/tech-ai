'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  DollarSign, 
  TrendingUp, 
  Target, 
  BarChart3,
  TrendingDown,
  Percent
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useRevenueDashboard } from "../../../../../../actions/insights"
import { useInsights } from "../context/insights-context"

export function RevenueDashboard() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useRevenueDashboard(session?.accessToken, dateRange)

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

  const totalRevenue = data.revenue_trends.reduce((sum, month) => sum + parseFloat(month.total_revenue), 0)
  const totalCredits = data.revenue_trends.reduce((sum, month) => sum + month.total_credits, 0)
  const avgRevenuePerCredit = totalRevenue / totalCredits
  const avgProfitMargin = data.profitability_by_category.reduce((sum, category) => sum + category.profit_margin, 0) / data.profitability_by_category.length

  return (
    <div className="space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Ingresos del Mes"
          value={`$${parseFloat(data.current_month_revenue).toLocaleString()}`}
          description="Ingresos del mes actual"
          icon={DollarSign}
          trend={{ value: data.growth_rate, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Ingresos Totales"
          value={`$${totalRevenue.toLocaleString()}`}
          description="Ingresos acumulados del período"
          icon={TrendingUp}
          trend={{ value: 18.7, isPositive: true, period: "período anterior" }}
          variant="success"
        />
        <MetricCard
          title="Promedio por Crédito"
          value={`$${avgRevenuePerCredit.toLocaleString()}`}
          description="Ingreso promedio por crédito"
          icon={Target}
          trend={{ value: 5.2, isPositive: true, period: "período anterior" }}
        />
        <MetricCard
          title="Margen de Ganancia"
          value={`${avgProfitMargin.toFixed(1)}%`}
          description="Margen promedio de ganancia"
          icon={Percent}
          trend={{ value: 2.1, isPositive: true, period: "período anterior" }}
          variant="success"
        />
      </div>

      {/* Tendencias de Ingresos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Tendencias de Ingresos Mensuales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.revenue_trends.slice(-3).map((month) => (
              <div key={month.month} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{month.month}</span>
                  <Badge variant="outline">{month.total_credits} créditos</Badge>
                </div>
                <div className="text-2xl font-bold text-green-600">
                  ${parseFloat(month.total_revenue).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  Promedio: ${parseFloat(month.avg_earnings).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rentabilidad por Categoría */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="h-4 w-4 mr-2" />
            Rentabilidad por Categoría
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Categoría</TableHead>
                <TableHead>Ingresos</TableHead>
                <TableHead>Costos</TableHead>
                <TableHead>Margen</TableHead>
                <TableHead>ROI</TableHead>
                <TableHead>Créditos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.profitability_by_category.map((category) => (
                <TableRow key={category.subcategory__name}>
                  <TableCell className="font-medium">
                    {category.subcategory__name}
                  </TableCell>
                  <TableCell>${parseFloat(category.total_revenue).toLocaleString()}</TableCell>
                  <TableCell>${parseFloat(category.total_cost).toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={category.profit_margin > 10 ? "default" : "secondary"}
                    >
                      {category.profit_margin}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={category.roi > 25 ? "default" : "secondary"}
                    >
                      {category.roi}%
                    </Badge>
                  </TableCell>
                  <TableCell>{category.credit_count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Top Productos */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Productos por Ingresos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.top_products.map((product, index) => (
                <div key={product.subcategory__name} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Badge variant="outline" className="mr-3">
                      #{index + 1}
                    </Badge>
                    <div>
                      <div className="font-medium">{product.subcategory__name}</div>
                      <div className="text-sm text-muted-foreground">
                        ROI: {product.roi}% | Margen: {product.profit_margin}%
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${parseFloat(product.total_revenue).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Análisis de Rentabilidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Ingresos Totales</span>
                <span className="font-medium">${totalRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Costos Totales</span>
                <span className="font-medium">${(totalRevenue * 0.8).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Ganancias Netas</span>
                <span className="font-medium text-green-600">${(totalRevenue * 0.2).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Margen Promedio</span>
                <span className="font-medium">{avgProfitMargin.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Tasa de Crecimiento</span>
                <span className="font-medium text-green-600">+{data.growth_rate}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Tendencias de Ingresos"
          description="Evolución mensual de ingresos y ganancias"
          chartType="line"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de líneas - Tendencias de ingresos
          </div>
        </ChartContainer>

        <ChartContainer
          title="Rentabilidad por Categoría"
          description="Comparación de márgenes y ROI por producto"
          chartType="bar"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de barras - Rentabilidad por categoría
          </div>
        </ChartContainer>
      </div>

      {/* Resumen Financiero */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen Financiero</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-green-600">Fortalezas</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Crecimiento sostenido de ingresos</li>
                <li>• Margen de ganancia saludable</li>
                <li>• Diversificación de productos</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-blue-600">Oportunidades</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Optimizar costos operativos</li>
                <li>• Expandir productos rentables</li>
                <li>• Mejorar eficiencia de cobranza</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-orange-600">Métricas Clave</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• ROI promedio: 27.5%</li>
                <li>• Margen promedio: 11.3%</li>
                <li>• Crecimiento: +15.5%</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
