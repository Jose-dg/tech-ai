'use client'

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Filter, X, Search } from "lucide-react"

interface FilterPanelProps {
  onClose: () => void
}

export function FilterPanel({ onClose }: FilterPanelProps) {
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    status: "all",
    seller: "all",
    minAmount: "",
    maxAmount: "",
    includeCompleted: true,
    includePending: true,
    includeOverdue: true
  })

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleClearFilters = () => {
    setFilters({
      search: "",
      category: "all",
      status: "all",
      seller: "all",
      minAmount: "",
      maxAmount: "",
      includeCompleted: true,
      includePending: true,
      includeOverdue: true
    })
  }

  const handleApplyFilters = () => {
    // Aquí se aplicarían los filtros
    console.log("Aplicando filtros:", filters)
    onClose()
  }

  return (
    <Card className="w-full border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center leading-tight">
          <Filter className="size-3 sm:size-4 mr-2" />
          Filtros Avanzados
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={onClose} className="h-7 w-7 sm:h-8 sm:w-8 p-0">
          <X className="size-3 sm:size-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4">
        {/* Búsqueda */}
        <div className="space-y-2">
          <Label htmlFor="search" className="text-xs sm:text-sm font-medium">Búsqueda</Label>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 size-3 sm:size-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Buscar por nombre, documento..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="pl-7 sm:pl-8 h-7 sm:h-8 text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Categoría y Estado en fila en desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-2">
            <Label htmlFor="category" className="text-xs sm:text-sm font-medium">Categoría</Label>
            <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
              <SelectTrigger className="h-7 sm:h-8 text-xs sm:text-sm">
                <SelectValue placeholder="Seleccionar categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
                <SelectItem value="business">Negocio</SelectItem>
                <SelectItem value="auto">Automóvil</SelectItem>
                <SelectItem value="housing">Vivienda</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-xs sm:text-sm font-medium">Estado</Label>
            <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
              <SelectTrigger className="h-7 sm:h-8 text-xs sm:text-sm">
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Activo</SelectItem>
                <SelectItem value="completed">Completado</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
                <SelectItem value="overdue">En mora</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Vendedor */}
        <div className="space-y-2">
          <Label htmlFor="seller" className="text-xs sm:text-sm font-medium">Vendedor</Label>
          <Select value={filters.seller} onValueChange={(value) => handleFilterChange("seller", value)}>
            <SelectTrigger className="h-7 sm:h-8 text-xs sm:text-sm">
              <SelectValue placeholder="Seleccionar vendedor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="john">John Doe</SelectItem>
              <SelectItem value="jane">Jane Smith</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rango de montos */}
        <div className="space-y-2">
          <Label className="text-xs sm:text-sm font-medium">Rango de Montos</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              placeholder="Mínimo"
              value={filters.minAmount}
              onChange={(e) => handleFilterChange("minAmount", e.target.value)}
              type="number"
              className="h-7 sm:h-8 text-xs sm:text-sm"
            />
            <Input
              placeholder="Máximo"
              value={filters.maxAmount}
              onChange={(e) => handleFilterChange("maxAmount", e.target.value)}
              type="number"
              className="h-7 sm:h-8 text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          <Label className="text-xs sm:text-sm font-medium">Incluir Estados</Label>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox
                id="includeCompleted"
                checked={filters.includeCompleted}
                onCheckedChange={(checked) => handleFilterChange("includeCompleted", checked)}
              />
              <Label htmlFor="includeCompleted" className="text-xs sm:text-sm">Completados</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="includePending"
                checked={filters.includePending}
                onCheckedChange={(checked) => handleFilterChange("includePending", checked)}
              />
              <Label htmlFor="includePending" className="text-xs sm:text-sm">Pendientes</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="includeOverdue"
                checked={filters.includeOverdue}
                onCheckedChange={(checked) => handleFilterChange("includeOverdue", checked)}
              />
              <Label htmlFor="includeOverdue" className="text-xs sm:text-sm">En mora</Label>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleClearFilters} className="h-7 sm:h-8 text-xs sm:text-sm">
            Limpiar Filtros
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="h-7 sm:h-8 text-xs sm:text-sm flex-1 sm:flex-none">
              Cancelar
            </Button>
            <Button onClick={handleApplyFilters} className="h-7 sm:h-8 text-xs sm:text-sm flex-1 sm:flex-none">
              Aplicar Filtros
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

