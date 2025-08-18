
'use client'

import "./insights-responsive.css"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Shield, 
  Settings, 
  DollarSign,
  RefreshCw,
  Download,
  Calendar,
  Filter,
  AlertTriangle,
  TrendingDown,
  Activity,
  Target,
  PieChart,
  LineChart,
  CreditCard,
  Building2,
  AlertCircle,
  CheckCircle,
  Clock,
  UserCheck,
  Crown,
  Percent,
  Zap
} from "lucide-react"

import { ExecutiveDashboard } from "./components/executive-dashboard"
import { CreditAnalytics } from "./components/credit-analytics"
import { RiskDashboard } from "./components/risk-dashboard"
import { UserInsights } from "./components/user-insights"
import { OperationalDashboard } from "./components/operational-dashboard"
import { RevenueDashboard } from "./components/revenue-dashboard"
import { FinancialControlDashboard } from "./components/financial-control-dashboard"
import { DateRangePicker } from "./components/date-range-picker"
import { FilterPanel } from "./components/filter-panel"
import { InsightsProvider, useInsights } from "./context/insights-context"
import { useBreadcrumb } from "@/hooks/use-breadcrumb"

function InsightsContent() {
  const [activeTab, setActiveTab] = useState("executive")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const { isDateRangeSet } = useInsights()
  const { setItems } = useBreadcrumb()

  // Configurar breadcrumb para esta página
  useEffect(() => {
    setItems([
      { label: "Dashboard", href: "/dashboard" },
      { label: "Financial Control & Insights", isCurrent: true }
    ]);

    // Limpiar breadcrumb al desmontar
    return () => {
      setItems([
        { label: "Building Your Application", href: "#" },
        { label: "Data Fetching", isCurrent: true }
      ]);
    };
  }, [setItems]);

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simular refresh
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const tabs = [
    {
      id: "executive",
      title: "Dashboard Ejecutivo",
      icon: BarChart3,
      description: "KPIs principales para la alta dirección",
      color: "text-blue-600"
    },
    {
      id: "credits",
      title: "Analytics de Créditos",
      icon: CreditCard,
      description: "Análisis detallado de créditos y tendencias",
      color: "text-green-600"
    },
    {
      id: "risk",
      title: "Gestión de Riesgos",
      icon: Shield,
      description: "Métricas de riesgo y morosidad",
      color: "text-red-600"
    },
    {
      id: "users",
      title: "Insights de Usuarios",
      icon: Users,
      description: "Análisis de comportamiento de usuarios",
      color: "text-purple-600"
    },
    {
      id: "operational",
      title: "Dashboard Operacional",
      icon: Settings,
      description: "Métricas de eficiencia operacional",
      color: "text-orange-600"
    },
    {
      id: "revenue",
      title: "Dashboard de Ingresos",
      icon: DollarSign,
      description: "Análisis de ingresos y rentabilidad",
      color: "text-emerald-600"
    },
    {
      id: "financial-control",
      title: "Financial Control",
      icon: AlertTriangle,
      description: "Sistema de control financiero y morosos",
      color: "text-amber-600"
    }
  ]

  return (
    <div className="flex-1 space-y-4 p-2 sm:p-4 md:p-6 lg:p-8 pt-4 sm:pt-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <div className="space-y-1 min-w-0 flex-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight flex items-center gap-2">
            <Building2 className="size-5 sm:size-6 text-primary flex-shrink-0" />
            <span className="truncate">Financial Control System & Insights</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
            Sistema avanzado de control financiero, seguimiento de morosidad y análisis predictivo
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="h-8 text-xs sm:text-sm flex-1 sm:flex-none"
          >
            <Filter className="size-3 sm:size-4 mr-1 sm:mr-2" />
            <span className="hidden xs:inline">Filtros</span>
          </Button>
          <DateRangePicker />
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="h-8 text-xs sm:text-sm"
          >
            <RefreshCw className={`size-3 sm:size-4 mr-1 sm:mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">Actualizar</span>
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs sm:text-sm">
            <Download className="size-3 sm:size-4 mr-1 sm:mr-2" />
            <span className="hidden xs:inline">Exportar</span>
          </Button>
        </div>
      </div>

      <Separator />

      {/* Filters Panel */}
      {showFilters && (
        <FilterPanel onClose={() => setShowFilters(false)} />
      )}

      {/* Main Content */}
      {!isDateRangeSet ? (
        <Card className="flex items-center justify-center h-48 sm:h-64 border-border">
          <CardContent className="text-center space-y-3 sm:space-y-4 p-4 sm:p-6">
            <Calendar className="h-8 w-8 sm:h-12 sm:w-12 mx-auto text-muted-foreground" />
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-semibold leading-tight">Selecciona un rango de fechas</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-tight px-2 sm:px-0">
                Para acceder al Financial Control System & Insights, primero selecciona un período de fechas usando el selector de fechas.
              </p>
            </div>
            <DateRangePicker />
          </CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-3 sm:space-y-4">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 h-9 sm:h-10 overflow-x-auto">
            {tabs.map((tab) => (
              <TabsTrigger 
                key={tab.id} 
                value={tab.id} 
                className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3"
              >
                <tab.icon className={`size-3 sm:size-4 ${tab.color} flex-shrink-0`} />
                <span className="truncate leading-tight">{tab.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                <div className="space-y-1 min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-semibold leading-tight flex items-center gap-2">
                    <tab.icon className={`size-4 sm:size-5 ${tab.color} flex-shrink-0`} />
                    <span className="truncate">{tab.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-tight">{tab.description}</p>
                </div>
                <Badge variant="secondary" className="text-xs w-fit">
                  <Calendar className="h-3 w-3 mr-1" />
                  <span className="hidden sm:inline">Última actualización:</span>
                  <span className="sm:hidden">Actualizado:</span>
                  {new Date().toLocaleTimeString()}
                </Badge>
              </div>

              {tab.id === "executive" && <ExecutiveDashboard />}
              {tab.id === "credits" && <CreditAnalytics />}
              {tab.id === "risk" && <RiskDashboard />}
              {tab.id === "users" && <UserInsights />}
              {tab.id === "operational" && <OperationalDashboard />}
              {tab.id === "revenue" && <RevenueDashboard />}
              {tab.id === "financial-control" && <FinancialControlDashboard />}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  )
}

export default function InsightsPage() {
  return (
    <InsightsProvider>
      <InsightsContent />
    </InsightsProvider>
  )
}
