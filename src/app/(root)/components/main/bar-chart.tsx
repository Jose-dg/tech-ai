"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useDateStore } from "../../../../../state"
import { useMonthlyChartData } from "../../../../../actions/data"

const chartConfig = {
  credits: {
    label: "Créditos",
    color: "hsl(var(--chart-1))",
  },
  earnings: {
    label: "Ganancias",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function BarChartCustom() {
  const { dateRange, setActiveDateRange } = useDateStore();
  const { data, isLoading, isError } = useMonthlyChartData(6)

  const chartData = (data || []).map((item) => {
    const date = new Date(item.month + "-01")
    const month = date.toLocaleDateString("es-CO", { month: "long" })
    return {
      month: month.charAt(0).toUpperCase() + month.slice(1),
      credits: item.credits,
      earnings: item.earnings,
    }
  })

  return (
    <Card>
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <CardTitle>Créditos vs Ganancias</CardTitle>
          <CardDescription>Evolución mensual según el rango seleccionado</CardDescription>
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
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="credits"
              stackId="a"
              fill="var(--color-credits)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="earnings"
              stackId="a"
              fill="var(--color-earnings)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando créditos y ganancias mensuales
        </div>
      </CardFooter>
    </Card>
  )
}


// "use client"

// import { TrendingUp } from "lucide-react"
// import { Bar, BarChart, XAxis, YAxis } from "recharts"

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   ChartConfig,
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
// } from "@/components/ui/chart"
// import { useMonthlyChartData } from "../../../../../actions/get-data-bar"

// const chartConfig = {
//   credits: {
//     label: "Créditos",
//     color: "hsl(var(--chart-1))",
//   },
// } satisfies ChartConfig

// export function BarChartCustom() {
//   const { data, isLoading, isError } = useMonthlyChartData(6)

//   const transformedData = (data || []).map((item) => {
//     const date = new Date(item.month + "-01")
//     const month = date.toLocaleDateString("en-US", { month: "long" })
//     return {
//       month,
//       credits: item.credits,
//     }
//   })

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Bar Chart - Horizontal</CardTitle>
//         <CardDescription>Evolución de créditos por mes</CardDescription>
//       </CardHeader>
//       <CardContent>
//         <ChartContainer config={chartConfig}>
//           <BarChart
//             accessibilityLayer
//             data={transformedData}
//             layout="vertical"
//             margin={{ left: -20 }}
//           >
//             <XAxis type="number" dataKey="credits" hide />
//             <YAxis
//               dataKey="month"
//               type="category"
//               tickLine={false}
//               tickMargin={10}
//               axisLine={false}
//               tickFormatter={(value) => value.slice(0, 3)}
//             />
//             <ChartTooltip
//               cursor={false}
//               content={<ChartTooltipContent hideLabel />}
//             />
//             <Bar dataKey="credits" fill="var(--color-credits)" radius={5} />
//           </BarChart>
//         </ChartContainer>
//       </CardContent>
//       <CardFooter className="flex-col items-start gap-2 text-sm">
//         <div className="flex gap-2 font-medium leading-none">
//           Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
//         </div>
//         <div className="leading-none text-muted-foreground">
//           Mostrando créditos totales por mes en los últimos 6 meses
//         </div>
//       </CardFooter>
//     </Card>
//   )
// }


// "use client"

// import { TrendingUp } from "lucide-react"
// import { Bar, BarChart, XAxis, YAxis } from "recharts"

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   ChartConfig,
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
// } from "@/components/ui/chart"

// const chartData = [
//   { month: "January", desktop: 186 },
//   { month: "February", desktop: 305 },
//   { month: "March", desktop: 237 },
//   { month: "April", desktop: 73 },
//   { month: "May", desktop: 209 },
//   { month: "June", desktop: 214 },
// ]

// const chartConfig = {
//   desktop: {
//     label: "Desktop",
//     color: "hsl(var(--chart-1))",
//   },
// } satisfies ChartConfig

// export function BarChartCustom() {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Bar Chart - Horizontal</CardTitle>
//         <CardDescription>January - June 2024</CardDescription>
//       </CardHeader>
//       <CardContent>
//         <ChartContainer config={chartConfig}>
//           <BarChart
//             accessibilityLayer
//             data={chartData}
//             layout="vertical"
//             margin={{
//               left: -20,
//             }}
//           >
//             <XAxis type="number" dataKey="desktop" hide />
//             <YAxis
//               dataKey="month"
//               type="category"
//               tickLine={false}
//               tickMargin={10}
//               axisLine={false}
//               tickFormatter={(value) => value.slice(0, 3)}
//             />
//             <ChartTooltip
//               cursor={false}
//               content={<ChartTooltipContent hideLabel />}
//             />
//             <Bar dataKey="desktop" fill="var(--color-desktop)" radius={5} />
//           </BarChart>
//         </ChartContainer>
//       </CardContent>
//       <CardFooter className="flex-col items-start gap-2 text-sm">
//         <div className="flex gap-2 font-medium leading-none">
//           Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
//         </div>
//         <div className="leading-none text-muted-foreground">
//           Showing total visitors for the last 6 months
//         </div>
//       </CardFooter>
//     </Card>
//   )
// }
