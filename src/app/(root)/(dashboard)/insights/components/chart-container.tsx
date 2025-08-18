'use client'

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { BarChart3, LineChart, PieChart, RefreshCw, Download, Maximize2, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChartContainerProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  chartType?: "line" | "bar" | "pie"
  onRefresh?: () => void
  onExport?: () => void
  showControls?: boolean
  isLoading?: boolean
}

export function ChartContainer({
  title,
  description,
  children,
  className,
  chartType = "line",
  onRefresh,
  onExport,
  showControls = true,
  isLoading = false
}: ChartContainerProps) {
  const [timeRange, setTimeRange] = useState("30d")

  const getChartIcon = () => {
    switch (chartType) {
      case "bar":
        return <BarChart3 className="size-3 sm:size-4" />
      case "line":
        return <LineChart className="size-3 sm:size-4" />
      case "pie":
        return <PieChart className="size-3 sm:size-4" />
      default:
        return <LineChart className="size-3 sm:size-4" />
    }
  }

  return (
    <Card className={cn("border-border", className)}>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
        <div className="space-y-1 min-w-0 flex-1">
          <CardTitle className="text-sm font-medium leading-tight flex items-center">
            {getChartIcon()}
            <span className="ml-2 truncate">{title}</span>
          </CardTitle>
          {description && (
            <CardDescription className="text-xs text-muted-foreground leading-tight line-clamp-2">
              {description}
            </CardDescription>
          )}
        </div>
        {showControls && (
          <div className="flex items-center gap-1 sm:gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[80px] sm:w-[100px] h-7 sm:h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 días</SelectItem>
                <SelectItem value="30d">30 días</SelectItem>
                <SelectItem value="90d">90 días</SelectItem>
                <SelectItem value="1y">1 año</SelectItem>
              </SelectContent>
            </Select>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-7 w-7 sm:h-8 sm:w-8 p-0">
                  <MoreHorizontal className="size-3 sm:size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 sm:w-48">
                <DropdownMenuItem onClick={onRefresh} className="text-xs sm:text-sm">
                  <RefreshCw className="size-3 sm:size-4 mr-2" />
                  Actualizar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onExport} className="text-xs sm:text-sm">
                  <Download className="size-3 sm:size-4 mr-2" />
                  Exportar
                </DropdownMenuItem>
                <DropdownMenuItem className="text-xs sm:text-sm">
                  <Maximize2 className="size-3 sm:size-4 mr-2" />
                  Expandir
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-2">
        {isLoading ? (
          <div className="flex items-center justify-center h-48 sm:h-64">
            <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  )
}

