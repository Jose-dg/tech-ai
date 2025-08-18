'use client'

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign,
  Shield,
  Clock,
  Target,
  Activity,
  AlertCircle,
  CheckCircle,
  UserCheck,
  Crown,
  Percent,
  Zap,
  Eye,
  Download,
  Filter,
  Search,
  MoreHorizontal
} from "lucide-react"

import { MetricCard } from "./metric-card"
import { ChartContainer } from "./chart-container"
import { useInsights } from "../context/insights-context"

// Mock data para simular la respuesta de la API
const mockFinancialControlData = {
  total_metrics: 150,
  active_defaulters: 25,
  total_overdue_amount: "150000.00",
  risk_distribution: [
    { risk_level: "low", count: 5, total_amount: "5000.00", color: "bg-green-500" },
    { risk_level: "medium", count: 8, total_amount: "25000.00", color: "bg-yellow-500" },
    { risk_level: "high", count: 10, total_amount: "80000.00", color: "bg-orange-500" },
    { risk_level: "critical", count: 2, total_amount: "40000.00", color: "bg-red-500" }
  ],
  active_alerts: 8,
  new_defaulters_30_days: 5,
  default_rate: 16.67,
  recovery_potential: {
    high: 8,
    medium: 12,
    total_recoverable: 20
  }
}

const mockDefaultersList = [
  {
    id: 1,
    user: {
      id: 123,
      username: "cliente_moroso_1",
      email: "cliente1@example.com",
      first_name: "Juan",
      last_name: "Pérez"
    },
    total_overdue_amount: "5000.00",
    overdue_credits_count: 2,
    risk_level: "high",
    risk_score: 75.5,
    days_in_default: 45,
    overdue_percentage: 66.67,
    is_high_risk: true
  },
  {
    id: 2,
    user: {
      id: 124,
      username: "cliente_moroso_2",
      email: "cliente2@example.com",
      first_name: "María",
      last_name: "García"
    },
    total_overdue_amount: "3500.00",
    overdue_credits_count: 1,
    risk_level: "medium",
    risk_score: 45.2,
    days_in_default: 25,
    overdue_percentage: 50.0,
    is_high_risk: false
  },
  {
    id: 3,
    user: {
      id: 125,
      username: "cliente_moroso_3",
      email: "cliente3@example.com",
      first_name: "Carlos",
      last_name: "López"
    },
    total_overdue_amount: "12000.00",
    overdue_credits_count: 3,
    risk_level: "critical",
    risk_score: 92.1,
    days_in_default: 60,
    overdue_percentage: 100.0,
    is_high_risk: true
  }
]

const mockAlerts = [
  {
    id: 1,
    user: {
      username: "cliente_moroso_1",
      first_name: "Juan",
      last_name: "Pérez"
    },
    alert_type: "risk_increase",
    title: "Usuario de alto riesgo detectado",
    description: "El usuario ha incrementado su nivel de riesgo a crítico",
    priority: "urgent",
    status: "active",
    created_at: "2024-01-15T10:30:00Z"
  },
  {
    id: 2,
    user: {
      username: "cliente_moroso_2",
      first_name: "María",
      last_name: "García"
    },
    alert_type: "payment_overdue",
    title: "Pago vencido por más de 30 días",
    description: "El usuario tiene pagos vencidos por más de 30 días",
    priority: "high",
    status: "active",
    created_at: "2024-01-14T15:45:00Z"
  }
]

export function FinancialControlDashboard() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()

  const getRiskLevelColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getRiskLevelLabel = (riskLevel: string) => {
    switch (riskLevel) {
      case "low":
        return "BAJO"
      case "medium":
        return "MEDIO"
      case "high":
        return "ALTO"
      case "critical":
        return "CRÍTICO"
      default:
        return "DESCONOCIDO"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "bg-blue-100 text-blue-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "urgent":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <AlertTriangle className="size-3 sm:size-4" />
      case "high":
        return <AlertCircle className="size-3 sm:size-4" />
      case "medium":
        return <Clock className="size-3 sm:size-4" />
      case "low":
        return <CheckCircle className="size-3 sm:size-4" />
      default:
        return <AlertCircle className="size-3 sm:size-4" />
    }
  }

  const getUserInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* KPIs Principales */}
      <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Métricas"
          value={mockFinancialControlData.total_metrics.toLocaleString()}
          description="Métricas financieras calculadas"
          icon={Activity}
          trend={{ value: 12.5, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Morosos Activos"
          value={mockFinancialControlData.active_defaulters.toLocaleString()}
          description="Clientes con pagos vencidos"
          icon={AlertTriangle}
          trend={{ value: -5.2, isPositive: false, period: "mes anterior" }}
          variant="warning"
        />
        <MetricCard
          title="Monto en Mora"
          value={`$${parseFloat(mockFinancialControlData.total_overdue_amount).toLocaleString()}`}
          description="Total de montos vencidos"
          icon={DollarSign}
          trend={{ value: 8.7, isPositive: false, period: "mes anterior" }}
          variant="danger"
        />
        <MetricCard
          title="Tasa de Morosidad"
          value={`${mockFinancialControlData.default_rate}%`}
          description="Porcentaje de clientes morosos"
          icon={Percent}
          trend={{ value: -2.1, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
      </div>

      {/* Segunda fila de KPIs */}
      <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Alertas Activas"
          value={mockFinancialControlData.active_alerts.toLocaleString()}
          description="Alertas pendientes de atención"
          icon={AlertCircle}
          trend={{ value: 15.3, isPositive: false, period: "mes anterior" }}
          variant="warning"
        />
        <MetricCard
          title="Nuevos Morosos (30d)"
          value={mockFinancialControlData.new_defaulters_30_days.toLocaleString()}
          description="Nuevos morosos en 30 días"
          icon={UserCheck}
          trend={{ value: -10.5, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Potencial Recuperable"
          value={mockFinancialControlData.recovery_potential.total_recoverable.toLocaleString()}
          description="Clientes con potencial de recuperación"
          icon={Target}
          trend={{ value: 5.8, isPositive: true, period: "mes anterior" }}
          variant="success"
        />
        <MetricCard
          title="Alto Riesgo"
          value={mockDefaultersList.filter(d => d.is_high_risk).length.toLocaleString()}
          description="Clientes de alto riesgo"
          icon={Shield}
          trend={{ value: -3.2, isPositive: true, period: "mes anterior" }}
          variant="warning"
        />
      </div>

      {/* Distribución de Riesgo */}
      <Card className="border-border">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
          <CardTitle className="text-sm font-medium leading-tight flex items-center">
            <Shield className="size-3 sm:size-4 mr-2" />
            Distribución por Nivel de Riesgo
          </CardTitle>
          <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
            <Eye className="size-3 sm:size-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Ver Detalles</span>
            <span className="sm:hidden">Detalles</span>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3 sm:space-y-4">
          <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
            {mockFinancialControlData.risk_distribution.map((risk) => (
              <div key={risk.risk_level} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-medium capitalize truncate">{risk.risk_level}</span>
                  <Badge variant="outline" className={`text-xs ${getRiskLevelColor(risk.risk_level)}`}>
                    {getRiskLevelLabel(risk.risk_level)}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Clientes</span>
                    <span className="font-medium">{risk.count}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Monto</span>
                    <span className="font-medium">${parseFloat(risk.total_amount).toLocaleString()}</span>
                  </div>
                  <Progress 
                    value={(risk.count / mockFinancialControlData.active_defaulters) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lista de Morosos */}
      <Card className="border-border">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
          <CardTitle className="text-sm font-medium leading-tight flex items-center">
            <Users className="size-3 sm:size-4 mr-2" />
            Lista de Clientes Morosos
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
              <Filter className="size-3 sm:size-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Filtros</span>
            </Button>
            <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
              <Download className="size-3 sm:size-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Exportar</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="table-responsive">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs sm:text-sm">Cliente</TableHead>
                  <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Monto en Mora</TableHead>
                  <TableHead className="text-xs sm:text-sm hidden md:table-cell">Créditos</TableHead>
                  <TableHead className="text-xs sm:text-sm hidden lg:table-cell">Días en Mora</TableHead>
                  <TableHead className="text-xs sm:text-sm">Riesgo</TableHead>
                  <TableHead className="text-xs sm:text-sm hidden lg:table-cell">Puntuación</TableHead>
                  <TableHead className="text-xs sm:text-sm">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockDefaultersList.map((defaulter) => (
                  <TableRow key={defaulter.id}>
                    <TableCell>
                      <div className="flex items-center gap-2 sm:gap-3">
                        <Avatar className="h-6 w-6 sm:h-8 sm:w-8">
                          <AvatarFallback className="text-xs">
                            {getUserInitials(defaulter.user.first_name, defaulter.user.last_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="text-xs sm:text-sm font-medium truncate">
                            {defaulter.user.first_name} {defaulter.user.last_name}
                          </div>
                          <div className="text-xs text-muted-foreground truncate hidden sm:block">
                            {defaulter.user.email}
                          </div>
                          <div className="text-xs text-muted-foreground sm:hidden">
                            ${parseFloat(defaulter.total_overdue_amount).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="text-xs sm:text-sm font-medium">
                        ${parseFloat(defaulter.total_overdue_amount).toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {defaulter.overdue_percentage}% del total
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="text-xs sm:text-sm">{defaulter.overdue_credits_count}</div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="text-xs sm:text-sm">{defaulter.days_in_default} días</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs ${getRiskLevelColor(defaulter.risk_level)}`}>
                        {getRiskLevelLabel(defaulter.risk_level)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="text-xs sm:text-sm font-medium">{defaulter.risk_score}</div>
                        <Progress value={defaulter.risk_score} className="w-12 sm:w-16 h-2" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-6 w-6 sm:h-8 sm:w-8 p-0">
                        <MoreHorizontal className="size-3 sm:size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Alertas Activas */}
      <Card className="border-border">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
          <CardTitle className="text-sm font-medium leading-tight flex items-center">
            <AlertCircle className="size-3 sm:size-4 mr-2" />
            Alertas Activas
          </CardTitle>
          <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
            <span className="hidden sm:inline">Ver Todas</span>
            <span className="sm:hidden">Todas</span>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAlerts.map((alert) => (
              <div key={alert.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border rounded-lg space-y-2 sm:space-y-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={`p-1.5 sm:p-2 rounded-full ${getPriorityColor(alert.priority)}`}>
                    {getPriorityIcon(alert.priority)}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-medium truncate">{alert.title}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2">{alert.description}</div>
                    <div className="text-xs text-muted-foreground">
                      Cliente: {alert.user.first_name} {alert.user.last_name}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`text-xs ${getPriorityColor(alert.priority)}`}>
                    {alert.priority.toUpperCase()}
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-6 w-6 sm:h-8 sm:w-8 p-0">
                    <MoreHorizontal className="size-3 sm:size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Gráficos y Analytics */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
        <ChartContainer
          title="Tendencia de Morosidad"
          description="Evolución de la tasa de morosidad en el tiempo"
          chartType="line"
        >
          <div className="h-48 sm:h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de tendencia de morosidad
          </div>
        </ChartContainer>

        <ChartContainer
          title="Distribución de Riesgo"
          description="Distribución de clientes por nivel de riesgo"
          chartType="pie"
        >
          <div className="h-48 sm:h-64 flex items-center justify-center text-muted-foreground">
            Gráfico de distribución de riesgo
          </div>
        </ChartContainer>
      </div>
    </div>
  )
}
