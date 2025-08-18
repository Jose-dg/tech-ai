"use client";

import React, { useEffect, useState } from "react";
import { LineChart, TrendingUp, DollarSign } from "lucide-react";
import MetricCard from "./metric-card";
import { useDateStore } from "../../../state";
import { format } from "date-fns";
import { getMainKPIs } from "../../../actions/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { FaMoneyBill } from "react-icons/fa6";

interface KPIData {
  total_credit_amount: number;
  credit_count: number;
  avg_credit_amount: number;
  avg_credit_days: number;
  abonos: number;
  expected_recaudo: number;
  cumplimiento_recaudo: number;
  morosos_count: number;
  morosidad_rate: number;
  prev_total_credit_amount: number;
  prev_abonos: number;
  prev_expected_recaudo: number;
  prev_cumplimiento_recaudo: number;
  prev_morosos_count: number;
  prev_morosidad_rate: number;
}

export default function KPIs() {
  const { dateRange } = useDateStore();
  const { from, to } = dateRange;
  const [kpiData, setKpiData] = useState<KPIData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKPIs = async () => {
      if (!from || !to) {
        // Si no hay fechas seleccionadas, usar fechas por defecto
        const defaultFrom = new Date("2025-07-01");
        const defaultTo = new Date("2025-07-25");
        
        try {
          setLoading(true);
          const data = await getMainKPIs({ from: defaultFrom, to: defaultTo });
          setKpiData(data);
          setError(null);
        } catch (err: any) {
          setError(err.message || "Error desconocido");
        } finally {
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        const data = await getMainKPIs({ from, to });
        setKpiData(data);
        setError(null);
      } catch (err: any) {
        setError(err.message || "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    fetchKPIs();
  }, [from, to]);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-5">
        <Card className="sm:col-span-2" x-chunk="dashboard-05-chunk-0">
          <CardHeader className="pb-3">
            <CardTitle>Cargando datos...</CardTitle>
            <CardDescription className="max-w-lg text-balance leading-relaxed">
              Obteniendo información de KPIs...
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (error || !kpiData) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-5">
        <Card className="sm:col-span-2" x-chunk="dashboard-05-chunk-0">
          <CardHeader className="pb-3">
            <CardTitle>Error al cargar datos</CardTitle>
            <CardDescription className="max-w-lg text-balance leading-relaxed">
              {error || "No se pudieron cargar los datos"}
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button onClick={() => window.location.reload()}>Reintentar</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // Cálculo de cambios porcentuales
  const creditAmountChange = kpiData.prev_total_credit_amount > 0 
    ? ((kpiData.total_credit_amount - kpiData.prev_total_credit_amount) / kpiData.prev_total_credit_amount) * 100 
    : 0;

  const abonosChange = kpiData.prev_abonos > 0 
    ? ((kpiData.abonos - kpiData.prev_abonos) / kpiData.prev_abonos) * 100 
    : 0;

  const expectedRecaudoChange = kpiData.prev_expected_recaudo > 0 
    ? ((kpiData.expected_recaudo - kpiData.prev_expected_recaudo) / kpiData.prev_expected_recaudo) * 100 
    : 0;

  // Cálculo de progreso para las barras
  const creditProgress = Math.min(Math.max((creditAmountChange + 100) / 2, 0), 100);
  const abonosProgress = Math.min(Math.max((abonosChange + 100) / 2, 0), 100);
  const recaudoProgress = Math.min(Math.max((expectedRecaudoChange + 100) / 2, 0), 100);

  const formattedDateRange = from && to 
    ? `${format(from, "dd-MM-yyyy")} - ${format(to, "dd-MM-yyyy")}` 
    : "Seleccionar rango de fechas";

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-5">
      <Card className="sm:col-span-2" x-chunk="dashboard-05-chunk-0">
        <CardHeader className="pb-3">
          <CardTitle>Dashboard de Créditos</CardTitle>
          <CardDescription className="max-w-lg text-balance leading-relaxed">
            Panel dinámico para la gestión y análisis de créditos financieros. 
            Período: {formattedDateRange}
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button>Crear Nuevo Crédito</Button>
        </CardFooter>
      </Card>

      <MetricCard
        title="Total Créditos"
        value={kpiData.total_credit_amount}
        icon={<LineChart className="w-6 h-6" />}
        percentageChange={creditAmountChange}
        progress={creditProgress}
        description={`${kpiData.credit_count} créditos activos`}
        prefix="$"
      />

      <MetricCard
        title="Abonos Recibidos"
        value={kpiData.abonos}
        icon={<DollarSign className="w-6 h-6" />}
        percentageChange={abonosChange}
        progress={abonosProgress}
        description={`Cumplimiento: ${kpiData.cumplimiento_recaudo.toFixed(1)}%`}
        prefix="$"
      />

      <MetricCard
        title="Recaudo Esperado"
        value={kpiData.expected_recaudo}
        icon={<FaMoneyBill className="w-6 h-6" />}
        percentageChange={expectedRecaudoChange}
        progress={recaudoProgress}
        description={`Promedio por crédito: $${kpiData.avg_credit_amount.toFixed(0)}`}
        prefix="$"
      />
    </div>
  );
}
