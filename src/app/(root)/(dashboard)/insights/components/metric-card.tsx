'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  description?: string
  icon?: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
    period: string
  }
  variant?: "default" | "success" | "warning" | "danger"
  className?: string
}

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  variant = "default",
  className
}: MetricCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/50"
      case "warning":
        return "border-yellow-200 bg-yellow-50/50 dark:border-yellow-800 dark:bg-yellow-950/50"
      case "danger":
        return "border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-950/50"
      default:
        return "border-border bg-card"
    }
  }

  const getTrendIcon = () => {
    if (!trend) return null
    
    if (trend.value > 0) {
      return <TrendingUp className="size-3 sm:size-4 text-green-600" />
    } else if (trend.value < 0) {
      return <TrendingDown className="size-3 sm:size-4 text-red-600" />
    } else {
      return <Minus className="size-3 sm:size-4 text-muted-foreground" />
    }
  }

  const getTrendColor = () => {
    if (!trend) return ""
    
    if (trend.value > 0) {
      return "text-green-600"
    } else if (trend.value < 0) {
      return "text-red-600"
    } else {
      return "text-muted-foreground"
    }
  }

  return (
    <Card className={cn("transition-all duration-200 hover:shadow-sm border-border", getVariantStyles(), className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground leading-tight truncate">
          {title}
        </CardTitle>
        {Icon && <Icon className="size-3 sm:size-4 text-muted-foreground flex-shrink-0" />}
      </CardHeader>
      <CardContent className="space-y-1">
        <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight truncate">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground leading-tight line-clamp-2">
            {description}
          </p>
        )}
        {trend && (
          <div className="flex items-center gap-1 pt-1">
            {getTrendIcon()}
            <span className={cn("text-xs font-medium leading-tight", getTrendColor())}>
              {trend.isPositive ? "+" : ""}{trend.value}%
            </span>
            <span className="text-xs text-muted-foreground leading-tight hidden sm:inline">
              vs {trend.period}
            </span>
            <span className="text-xs text-muted-foreground leading-tight sm:hidden">
              vs anterior
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

