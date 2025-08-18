'use client'

import { useState } from "react"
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
  AlertTriangle,
  DollarSign,
  RefreshCw,
  Download,
  Calendar,
  Filter,
  CreditCard,
  CheckCircle,
  Clock,
  Eye
} from "lucide-react"

import { CreditsAnalysis } from "./components/credits-analysis"
import { ClientsTable } from "./components/clients-table"
import { PaymentsAnalysis } from "./components/payments-analysis"
import { DefaultAnalysis } from "./components/default-analysis"
import { DateRangePicker } from "../insights/components/date-range-picker"
import { FilterPanel } from "./components/filter-panel"
import { InsightsProvider, useInsights } from "../insights/context/insights-context"

function RiskContent() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const { isDateRangeSet } = useInsights()

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simular refresh
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const tabs = [
    {
      id: "overview",
      title: "Resumen General",
      description: "Vista general del análisis de créditos",
      icon: BarChart3
    },
    {
      id: "clients",
      title: "Tabla de Clientes",
      description: "Análisis detallado por cliente",
      icon: Users
    },
    {
      id: "payments",
      title: "Análisis de Pagos",
      description: "Tendencias y patrones de pagos",
      icon: CheckCircle
    },
    {
      id: "defaults",
      title: "Análisis de Morosidad",
      description: "Riesgos y clientes en mora",
      icon: AlertTriangle
    }
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Análisis de Créditos</h2>
          <p className="text-muted-foreground">
            Análisis completo de créditos, pagos y morosidad
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      <Separator />

      {/* Date Range Picker */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Período de análisis:</span>
        </div>
        <DateRangePicker />
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <FilterPanel onClose={() => setShowFilters(false)} />
      )}

      {/* Main Content */}
      {!isDateRangeSet ? (
        <Card className="flex items-center justify-center h-64">
          <CardContent className="text-center">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Selecciona un rango de fechas</h3>
            <p className="text-muted-foreground mb-4">
              Para ver el análisis de créditos, primero selecciona un período de fechas usando el selector de fechas.
            </p>
            <DateRangePicker />
          </CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className="flex items-center space-x-2">
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{tab.title}</h3>
                  <p className="text-sm text-muted-foreground">{tab.description}</p>
                </div>
                <Badge variant="secondary">
                  <Calendar className="h-3 w-3 mr-1" />
                  Última actualización: {new Date().toLocaleTimeString()}
                </Badge>
              </div>

              {tab.id === "overview" && <CreditsAnalysis />}
              {tab.id === "clients" && <ClientsTable />}
              {tab.id === "payments" && <PaymentsAnalysis />}
              {tab.id === "defaults" && <DefaultAnalysis />}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  )
}

export default function RiskPage() {
  return (
    <InsightsProvider>
      <RiskContent />
    </InsightsProvider>
  )
}
