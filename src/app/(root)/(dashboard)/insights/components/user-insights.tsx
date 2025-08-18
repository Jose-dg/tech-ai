'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Users, 
  UserPlus, 
  Activity, 
  TrendingUp, 
  Crown,
  Clock,
  DollarSign,
  BarChart3
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useUserInsights } from "../../../../../../actions/insights"
import { useInsights } from "../context/insights-context"

export function UserInsights() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useUserInsights(session?.accessToken, dateRange)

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

  if (isLoading || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Verificar que data tenga la estructura esperada y proporcionar valores por defecto
  const userSegments = data.user_segments || { high_value: 0, medium_value: 0, low_value: 0, new_users: 0 }
  const userGrowth = data.user_growth || []
  const userBehavior = data.user_behavior || []
  const topUsers = data.top_users || []

  const totalUsers = Object.values(userSegments).reduce((sum, count) => sum + count, 0)
  const totalActiveUsers = userGrowth.length > 0 ? userGrowth[userGrowth.length - 1]?.active_users || 0 : 0
  const totalNewUsers = userGrowth.length > 0 ? userGrowth[userGrowth.length - 1]?.new_users || 0 : 0
  const avgRetentionRate = userBehavior.length > 0 
    ? userBehavior.reduce((sum, behavior) => sum + behavior.retention_rate, 0) / userBehavior.length 
    : 0

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getUserInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase()
  }

  return (
    <div className="space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Usuarios"
          value={totalUsers.toLocaleString()}
          description="Usuarios registrados totales"
          icon={Users}
          trend={{ value: 3.4, isPositive: true, period: "mes anterior" }}
        />
        <MetricCard
          title="Usuarios Activos"
          value={totalActiveUsers.toLocaleString()}
          description="Usuarios con actividad reciente"
          icon={Activity}
          trend={{ value: 8.7, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Nuevos Usuarios"
          value={totalNewUsers}
          description="Usuarios registrados este mes"
          icon={UserPlus}
          trend={{ value: 12.5, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Tasa de Retención"
          value={`${avgRetentionRate.toFixed(1)}%`}
          description="Promedio de retención por segmento"
          icon={TrendingUp}
          trend={{ value: 2.1, isPositive: true, period: "mes anterior" }}
        />
      </div>

      {/* Segmentación de Usuarios */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Segmentación de Usuarios
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center">
                  <Crown className="h-4 w-4 mr-1 text-yellow-600" />
                  Alto Valor
                </span>
                <Badge variant="secondary">{userSegments.high_value}</Badge>
              </div>
              <div className="text-2xl font-bold text-yellow-600">
                {totalUsers > 0 ? ((userSegments.high_value / totalUsers) * 100).toFixed(1) : '0.0'}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Medio Valor</span>
                <Badge variant="secondary">{userSegments.medium_value}</Badge>
              </div>
              <div className="text-2xl font-bold text-blue-600">
                {totalUsers > 0 ? ((userSegments.medium_value / totalUsers) * 100).toFixed(1) : '0.0'}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Bajo Valor</span>
                <Badge variant="secondary">{userSegments.low_value}</Badge>
              </div>
              <div className="text-2xl font-bold text-gray-600">
                {totalUsers > 0 ? ((userSegments.low_value / totalUsers) * 100).toFixed(1) : '0.0'}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center">
                  <UserPlus className="h-4 w-4 mr-1 text-green-600" />
                  Nuevos
                </span>
                <Badge variant="secondary">{userSegments.new_users}</Badge>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {totalUsers > 0 ? ((userSegments.new_users / totalUsers) * 100).toFixed(1) : '0.0'}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <ChartContainer
          title="Crecimiento de Usuarios"
          description="Evolución mensual de usuarios registrados y activos"
          chartType="line"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de líneas - Crecimiento de usuarios
          </div>
        </ChartContainer>

        <ChartContainer
          title="Distribución por Segmentos"
          description="Distribución de usuarios por valor"
          chartType="pie"
          onRefresh={refetch}
          isLoading={isLoading}
        >
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de dona - Distribución por segmentos
          </div>
        </ChartContainer>
      </div>

      {/* Top Usuarios */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Crown className="h-4 w-4 mr-2" />
            Top Usuarios por Valor
          </CardTitle>
        </CardHeader>
        <CardContent>
          {topUsers.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Créditos</TableHead>
                  <TableHead>Monto Total</TableHead>
                  <TableHead>Transacciones</TableHead>
                  <TableHead>Última Actividad</TableHead>
                  <TableHead>Segmento</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topUsers.map((user, index) => (
                  <TableRow key={user.id_user}>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <Avatar className="h-8 w-8 mr-3">
                          <AvatarImage src={`/avatars/${user.username}.jpg`} />
                          <AvatarFallback>{getUserInitials(user.username)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.username}</div>
                          <div className="text-sm text-muted-foreground">ID: {user.id_user}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.credit_count}</Badge>
                    </TableCell>
                    <TableCell>${parseFloat(user.total_amount).toLocaleString()}</TableCell>
                    <TableCell>{user.transaction_count}</TableCell>
                    <TableCell>{formatDate(user.last_activity)}</TableCell>
                    <TableCell>
                      <Badge variant={index === 0 ? "default" : "secondary"}>
                        {index === 0 ? "Premium" : "Alto Valor"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No hay datos de usuarios disponibles
            </div>
          )}
        </CardContent>
      </Card>

      {/* Métricas de Engagement */}
      <Card>
        <CardHeader>
          <CardTitle>Métricas de Engagement</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">85%</div>
              <div className="text-sm text-muted-foreground">Tasa de Activación</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">12.5</div>
              <div className="text-sm text-muted-foreground">Sesiones Promedio</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">3.2</div>
              <div className="text-sm text-muted-foreground">Créditos Promedio</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">45 días</div>
              <div className="text-sm text-muted-foreground">Tiempo Promedio</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
