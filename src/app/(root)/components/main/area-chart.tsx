"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDateStore } from "../../../../../state";
import { useChartData } from "../../../../../actions/data";

export function AreaChartCustom() {
  const { dateRange, setActiveDateRange } = useDateStore();
  const range = typeof dateRange.from === "string" ? Number(dateRange.from) : 90;
  const { data, isLoading, isError } = useChartData(range);

  const filteredData = React.useMemo(() => {
    if (!data) return [];
    if (dateRange.from && dateRange.to) {
      const fromDate = new Date(dateRange.from ?? "");
      const toDate = new Date(dateRange.to ?? "");

      if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
        return data;
      }

      return data.filter((item) => {
        const date = new Date(item.date);
        return date >= fromDate && date <= toDate;
      });
    }
    return data;
  }, [data, dateRange]);

  if (isLoading) {
    return <div className="text-center">Cargando gráfico...</div>;
  }

  if (isError) {
    return <div className="text-center text-red-500">Error al cargar el gráfico</div>;
  }

  return (
    <Card>
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <CardTitle>Fintech</CardTitle>
          <CardDescription>Datos agrupados por fecha según el rango seleccionado</CardDescription>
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
        <ChartContainer
          className="aspect-auto h-[250px] w-full"
          config={{
            credits: { label: "Créditos", color: "hsl(var(--chart-1))" },
            payments: { label: "Pagos", color: "hsl(var(--chart-2))" },
          }}
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillCredits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-credits)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-credits)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillPayments" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-payments)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-payments)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e3e3e3" />
            <XAxis
              dataKey="date"
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString("es-CO", {
                  month: "short",
                  day: "numeric",
                })
              }
              tickMargin={8}
              minTickGap={32}
            />
            <YAxis />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(value) =>
                    new Date(value).toLocaleDateString("es-CO", {
                      month: "short",
                      day: "numeric",
                    })
                  }
                  indicator="dot"
                />
              }
            />
            <Area
              type="monotone"
              dataKey="credits"
              stroke="var(--color-credits)"
              fill="url(#fillCredits)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="payments"
              stroke="var(--color-payments)"
              fill="url(#fillPayments)"
              stackId="1"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// "use client";

// import * as React from "react";
// import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { useDateStore } from "../../../../../state";
// import { useChartData } from "../../../../../actions/get-data";

// // El componente ahora obtiene directamente los datos del estado global
// export function AreaChartCustom() {
//   const { dateRange, setActiveDateRange } = useDateStore();
//   const range = typeof dateRange.from === "string" ? Number(dateRange.from) : 90;
//   const { data, isLoading, isError } = useChartData(range);

//   // Controlar los datos filtrados
//   const filteredData = React.useMemo(() => {
//     if (!data) return [];

//     if (dateRange.from && dateRange.to) {
//       return data.filter((item) => {
//         const date = new Date(item.date);
//         const fromDate = new Date(dateRange.from ?? "");
//         const toDate = new Date(dateRange.to ?? "");

//         // Verificamos que las fechas sean válidas antes de filtrar
//         if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
//           return true;
//         }

//         return date >= fromDate && date <= toDate;
//       });
//     }
//     return data;
//   }, [data, dateRange]);

//   if (isLoading) {
//     return <div className="text-center">Cargando gráfico...</div>;
//   }

//   if (isError) {
//     return <div className="text-center text-red-500">Error al cargar el gráfico</div>;
//   }

//   return (
//     <Card>
//       <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
//         <div className="grid flex-1 gap-1 text-center sm:text-left">
//           <CardTitle>Gráfica de Barras - Filtrada</CardTitle>
//           <CardDescription>Mostrando datos según rango seleccionado</CardDescription>
//         </div>
//         <Select
//           defaultValue="90d"
//           onValueChange={(value) => setActiveDateRange(value)}
//         >
//           <SelectTrigger className="w-[160px] rounded-lg sm:ml-auto">
//             <SelectValue placeholder="Últimos 3 meses" />
//           </SelectTrigger>
//           <SelectContent className="rounded-xl">
//             <SelectItem value="90d">Últimos 3 meses</SelectItem>
//             <SelectItem value="30d">Últimos 30 días</SelectItem>
//             <SelectItem value="7d">Últimos 7 días</SelectItem>
//           </SelectContent>
//         </Select>
//       </CardHeader>
//       <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
//         <BarChart width={500} height={300} data={filteredData}>
//           <CartesianGrid stroke="#e3e3e3" />
//           <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="credits" fill="#82ca9d" />
//           <Bar dataKey="payments" fill="#8884d8" />
//         </BarChart>
//       </CardContent>
//     </Card>
//   );
// }
