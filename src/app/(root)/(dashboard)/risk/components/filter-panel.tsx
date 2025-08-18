'use client'

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { 
  Filter,
  X,
  Search,
  DollarSign,
  Users,
  Calendar,
  Target
} from "lucide-react"

interface FilterPanelProps {
  onClose: () => void
}

export function FilterPanel({ onClose }: FilterPanelProps) {
  const [filters, setFilters] = useState({
    minAmount: "",
    maxAmount: "",
    riskLevel: "all",
    paymentStatus: "all",
    minCredits: "",
    maxCredits: "",
    includePayments: true,
    includeDefaults: true,
    sortBy: "total_requested",
    limit: "20"
  })

  const handleFilterChange = (key: string, value: string | boolean) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleReset = () => {
    setFilters({
      minAmount: "",
      maxAmount: "",
      riskLevel: "all",
      paymentStatus: "all",
      minCredits: "",
      maxCredits: "",
      includePayments: true,
      includeDefaults: true,
      sortBy: "total_requested",
      limit: "20"
    })
  }

  const handleApply = () => {
    // Aquí se aplicarían los filtros
    console.log("Aplicando filtros:", filters)
    onClose()
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filtros Avanzados
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Filtros de Monto */}
        <div className="space-y-4">
          <div className="flex items-center">
            <DollarSign className="h-4 w-4 mr-2" />
            <Label className="font-medium">Filtros de Monto</Label>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minAmount">Monto Mínimo</Label>
              <Input
                id="minAmount"
                placeholder="0"
                value={filters.minAmount}
                onChange={(e) => handleFilterChange("minAmount", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxAmount">Monto Máximo</Label>
              <Input
                id="maxAmount"
                placeholder="Sin límite"
                value={filters.maxAmount}
                onChange={(e) => handleFilterChange("maxAmount", e.target.value)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Filtros de Cliente */}
        <div className="space-y-4">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            <Label className="font-medium">Filtros de Cliente</Label>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="riskLevel">Nivel de Riesgo</Label>
              <Select value={filters.riskLevel} onValueChange={(value) => handleFilterChange("riskLevel", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar nivel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los niveles</SelectItem>
                  <SelectItem value="LOW">Riesgo Bajo</SelectItem>
                  <SelectItem value="MEDIUM">Riesgo Medio</SelectItem>
                  <SelectItem value="HIGH">Riesgo Alto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentStatus">Estado de Pago</Label>
              <Select value={filters.paymentStatus} onValueChange={(value) => handleFilterChange("paymentStatus", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los estados</SelectItem>
                  <SelectItem value="paid">Completamente pagado</SelectItem>
                  <SelectItem value="partial">Parcialmente pagado</SelectItem>
                  <SelectItem value="default">En mora</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* Filtros de Créditos */}
        <div className="space-y-4">
          <div className="flex items-center">
            <Target className="h-4 w-4 mr-2" />
            <Label className="font-medium">Filtros de Créditos</Label>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minCredits">Mínimo de Créditos</Label>
              <Input
                id="minCredits"
                placeholder="0"
                value={filters.minCredits}
                onChange={(e) => handleFilterChange("minCredits", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxCredits">Máximo de Créditos</Label>
              <Input
                id="maxCredits"
                placeholder="Sin límite"
                value={filters.maxCredits}
                onChange={(e) => handleFilterChange("maxCredits", e.target.value)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Opciones de Análisis */}
        <div className="space-y-4">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <Label className="font-medium">Opciones de Análisis</Label>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Incluir Análisis de Pagos</Label>
                <p className="text-sm text-muted-foreground">
                  Mostrar información detallada de pagos realizados
                </p>
              </div>
              <Switch
                checked={filters.includePayments}
                onCheckedChange={(checked) => handleFilterChange("includePayments", checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Incluir Análisis de Morosidad</Label>
                <p className="text-sm text-muted-foreground">
                  Mostrar información de créditos en mora
                </p>
              </div>
              <Switch
                checked={filters.includeDefaults}
                onCheckedChange={(checked) => handleFilterChange("includeDefaults", checked)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Ordenamiento y Límites */}
        <div className="space-y-4">
          <Label className="font-medium">Ordenamiento y Límites</Label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sortBy">Ordenar por</Label>
              <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange("sortBy", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar campo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="total_requested">Monto Solicitado</SelectItem>
                  <SelectItem value="total_paid">Monto Pagado</SelectItem>
                  <SelectItem value="payment_percentage">% de Pago</SelectItem>
                  <SelectItem value="total_credits">Total Créditos</SelectItem>
                  <SelectItem value="avg_days_overdue">Días en Mora</SelectItem>
                  <SelectItem value="risk_level">Nivel de Riesgo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="limit">Límite de Resultados</Label>
              <Select value={filters.limit} onValueChange={(value) => handleFilterChange("limit", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar límite" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 resultados</SelectItem>
                  <SelectItem value="20">20 resultados</SelectItem>
                  <SelectItem value="50">50 resultados</SelectItem>
                  <SelectItem value="100">100 resultados</SelectItem>
                  <SelectItem value="all">Sin límite</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex items-center justify-end space-x-2 pt-4">
          <Button variant="outline" onClick={handleReset}>
            Restablecer
          </Button>
          <Button onClick={handleApply}>
            Aplicar Filtros
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
