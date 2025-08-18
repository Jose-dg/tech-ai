import { useSession } from "next-auth/react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList } from "@/components/ui/breadcrumb";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import KPIs from "@/components/kpi/kpis";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { AreaChartCustom } from "./area-chart";
import { BarChartCustom } from "./bar-chart";
import { PaymentsTable } from "./transactions";
import { LineChartView } from "./line-chart";
import { useDateStore } from "../../../../../state";
import { useChartData } from "../../../../../actions/data";
import { useDesktopDataLoading } from "../../../../hooks/use-conditional-data-loading";
import { useState, useEffect } from "react";

export default function MainContent() {
  const { data: session, status } = useSession();
  const { dateRange } = useDateStore();
  const { shouldLoad, deviceInfo } = useDesktopDataLoading();
  
  const range = dateRange.from && dateRange.to ? "90d" : "90d";

  // Solo ejecutar consultas si es desktop y debe cargar datos
  const { data, isLoading, isError } = useChartData(
    parseInt(range), 
    undefined, 
    undefined, 
    shouldLoad // Solo cargar si es desktop
  );

  console.log("Datos de la sesión: ", session);
  console.log("Es desktop:", deviceInfo.isDesktop);
  console.log("Debe cargar datos:", shouldLoad);
  console.log("Datos del gráfico: ", data);

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 flex shrink-0 items-center border-b bg-background p-3">
        <div className="flex items-center gap-2">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-8 w-8 rounded-full">
                <Bell className="h-4 w-4" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-600" />
                <span className="sr-only">Notificaciones</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Nueva transacción recibida</DropdownMenuItem>
              <DropdownMenuItem>Alerta de seguridad</DropdownMenuItem>
              <DropdownMenuItem>Actualización del sistema</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-4 md:p-6 space-y-6">
          {/* KPIs siempre se cargan */}
          <KPIs/>
          
          {/* Gráficos solo en desktop */}
          {deviceInfo.isDesktop && shouldLoad && (
            <>
              <div className="flex space-x-4">
                <div className="w-[70%] hidden md:block">
                  <AreaChartCustom />
                </div>
                <div className="w-[30%] hidden md:block">
                  <BarChartCustom/>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="w-[45%] hidden md:block">
                  <PaymentsTable />
                </div>
                <div className="w-[55%] hidden md:block">
                  <LineChartView />
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
