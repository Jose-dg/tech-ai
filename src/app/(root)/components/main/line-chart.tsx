"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useDateStore } from "../../../../../state"

const data = [
  { day: "Mon", current: 45, average: 42 },
  { day: "Tue", current: 38, average: 43 },
  { day: "Wed", current: 85, average: 41 },
  { day: "Thu", current: 50, average: 44 },
  { day: "Fri", current: 55, average: 40 },
  { day: "Sat", current: 48, average: 42 },
  { day: "Sun", current: 52, average: 45 },
]

export function LineChartView() {
  const { setActiveDateRange } = useDateStore();

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <CardTitle className="text-base font-medium">Minutos de Ejercicio</CardTitle>
          <p className="text-sm text-muted-foreground">Tus minutos de ejercicio están por encima del promedio.</p>
        </div>
        <Select defaultValue="90d" onValueChange={setActiveDateRange}>
          <SelectTrigger className="w-[160px] rounded-lg sm:ml-auto">
            <SelectValue placeholder="Últimos 3 meses" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">Todo (2024-hoy)</SelectItem>
            <SelectItem value="this-year">Este año</SelectItem>
            <SelectItem value="current-month">Mes actual</SelectItem>
            <SelectItem value="last-month">Mes anterior</SelectItem>
            <SelectItem value="90d">Últimos 3 meses</SelectItem>
            <SelectItem value="30d">Últimos 30 días</SelectItem>
            <SelectItem value="7d">Últimos 7 días</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <div className="h-[200px] w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ChartContainer
              config={{
                current: {
                  label: "Actual",
                  color: "hsl(0, 0%, 0%)",
                },
                average: {
                  label: "Promedio",
                  color: "hsl(0, 0%, 75%)",
                },
              }}
            >
              <LineChart data={data} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload?.length) {
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Actual</span>
                              <span className="font-bold text-muted-foreground">{payload[0].value} min</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Promedio</span>
                              <span className="font-bold text-muted-foreground">{payload[1].value} min</span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="hsl(0, 0%, 0%)"
                  strokeWidth={1.5}
                  dot={{
                    r: 2,
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 4,
                    strokeWidth: 0,
                  }}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke="hsl(0, 0%, 75%)"
                  strokeWidth={1.5}
                  dot={{
                    r: 2,
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 4,
                    strokeWidth: 0,
                  }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ChartContainer>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

