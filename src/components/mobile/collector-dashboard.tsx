"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { 
  DollarSign, 
  Calendar, 
  AlertTriangle, 
  Clock,
  RefreshCw,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatedTabs, TabContent } from "@/components/ui/animated-tabs";
import { InstallmentCard } from "./installment-card";
import { 
  useCollectorDashboard, 
  CollectorDashboardResponse 
} from "../../../actions/collector";
import { 
  useInstallments, 
  InstallmentCategory,
  InstallmentsResponse 
} from "../../../actions/collector";
import { useMobileLazyLoading } from "../../hooks/use-conditional-data-loading";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  title: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  color: "green" | "yellow" | "red" | "blue";
  trend?: "up" | "down";
  className?: string;
}

function SummaryCard({ title, value, icon: Icon, color, trend, className }: SummaryCardProps) {
  const getColorClasses = (color: string) => {
    switch (color) {
      case "green": return "bg-green-50 text-green-600 border-green-200";
      case "yellow": return "bg-yellow-50 text-yellow-600 border-yellow-200";
      case "red": return "bg-red-50 text-red-600 border-red-200";
      case "blue": return "bg-blue-50 text-blue-600 border-blue-200";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground truncate">
            {title}
          </CardTitle>
          <div className={cn("p-2 rounded-lg flex-shrink-0", getColorClasses(color))}>
            <Icon className="w-4 h-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-foreground truncate">
            {value.toLocaleString()}
          </span>
          {trend && (
            <div className={cn(
              "flex items-center gap-1 text-xs flex-shrink-0",
              trend === "up" ? "text-green-600" : "text-red-600"
            )}>
              {trend === "up" ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function InstallmentsList({ 
  category, 
  data, 
  isLoading, 
  error 
}: { 
  category: InstallmentCategory;
  data?: InstallmentsResponse;
  isLoading: boolean;
  error?: Error;
}) {
  const handleContact = (installment: any) => {
    // TODO: Implement contact functionality
    console.log("Contacting:", installment.user_name);
  };

  const handleMarkAsPaid = (installment: any) => {
    // TODO: Implement mark as paid functionality
    console.log("Marking as paid:", installment.id);
  };

  if (isLoading) {
    return (
      <div className="space-y-4 w-full">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-border/50 p-4 space-y-3 w-full">
            <div className="flex items-start justify-between w-full">
              <div className="flex-1 min-w-0">
                <Skeleton className="h-4 w-32 mb-2" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-6 w-16 flex-shrink-0" />
            </div>
            <div className="flex items-center justify-between w-full">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 w-full">
        <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Error al cargar datos
        </h3>
        <p className="text-muted-foreground mb-4">
          {error.message}
        </p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Reintentar
        </Button>
      </div>
    );
  }

  if (!data?.installments?.length) {
    return (
      <div className="text-center py-8 w-full">
        <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No hay cuotas pendientes
        </h3>
        <p className="text-muted-foreground">
          {category === "due-today" && "No hay cuotas que venzan hoy"}
          {category === "due-tomorrow" && "No hay cuotas que venzan mañana"}
          {category === "upcoming" && "No hay cuotas próximas"}
          {category === "overdue" && "No hay cuotas vencidas"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 w-full">
      {data.installments.map((installment) => (
        <InstallmentCard
          key={installment.id}
          installment={installment}
          onContact={handleContact}
          onMarkAsPaid={handleMarkAsPaid}
        />
      ))}
    </div>
  );
}

export default function CollectorDashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = React.useState<InstallmentCategory>("due-today");
  const { shouldLoad, isVisible, elementRef } = useMobileLazyLoading('collector-dashboard');
  
  // Fetch dashboard summary
  const { 
    data: dashboardData, 
    isLoading: dashboardLoading, 
    error: dashboardError 
  } = useCollectorDashboard(session?.accessToken, shouldLoad);

  // Fetch installments for current tab
  const { 
    data: installmentsData, 
    isLoading: installmentsLoading, 
    error: installmentsError 
  } = useInstallments(activeTab, session?.accessToken, shouldLoad);

  const tabs = [
    {
      id: "due-today" as InstallmentCategory,
      label: "Hoy",
      count: dashboardData?.summary.due_today,
      color: "yellow" as const,
    },
    {
      id: "due-tomorrow" as InstallmentCategory,
      label: "Mañana",
      count: dashboardData?.summary.due_tomorrow,
      color: "blue" as const,
    },
    {
      id: "upcoming" as InstallmentCategory,
      label: "Próximos",
      count: undefined, // We'll get this from the API
      color: "green" as const,
    },
    {
      id: "overdue" as InstallmentCategory,
      label: "Vencidos",
      count: dashboardData?.summary.overdue,
      color: "red" as const,
    },
  ];

  return (
    <div className="flex flex-col h-full bg-background w-full max-w-full overflow-x-hidden" data-collector-dashboard>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-xl border-b border-border/50 p-4 w-full">
        <div className="flex items-center justify-between mb-4 w-full">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold text-foreground truncate">Cobros</h1>
            <p className="text-sm text-muted-foreground truncate">
              Gestión de cuotas pendientes
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.reload()}
            disabled={dashboardLoading || installmentsLoading}
            className="flex-shrink-0"
          >
            <RefreshCw className={cn(
              "w-4 h-4 mr-2",
              (dashboardLoading || installmentsLoading) && "animate-spin"
            )} />
            Actualizar
          </Button>
        </div>

        {/* Summary Cards */}
        {!dashboardLoading && !dashboardError && dashboardData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 gap-3 mb-4 w-full"
          >
            <SummaryCard
              title="Vencen hoy"
              value={dashboardData.summary.due_today}
              icon={Calendar}
              color="yellow"
            />
            <SummaryCard
              title="Vencen mañana"
              value={dashboardData.summary.due_tomorrow}
              icon={Clock}
              color="blue"
            />
            <SummaryCard
              title="Vencidos"
              value={dashboardData.summary.overdue}
              icon={AlertTriangle}
              color="red"
            />
            <SummaryCard
              title="Total pendiente"
              value={dashboardData.summary.total_pending}
              icon={DollarSign}
              color="green"
            />
          </motion.div>
        )}

        {/* Loading skeleton for summary cards */}
        {dashboardLoading && (
          <div className="grid grid-cols-2 gap-3 mb-4 w-full">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="w-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-8 w-8 rounded-lg flex-shrink-0" />
                  </div>
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Animated Tabs */}
        <div className="w-full">
          <AnimatedTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={(tabId) => setActiveTab(tabId as InstallmentCategory)}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 w-full">
        <TabContent isActive={activeTab === "due-today"}>
          <InstallmentsList
            category="due-today"
            data={installmentsData}
            isLoading={installmentsLoading}
            error={installmentsError || undefined}
          />
        </TabContent>

        <TabContent isActive={activeTab === "due-tomorrow"}>
          <InstallmentsList
            category="due-tomorrow"
            data={installmentsData}
            isLoading={installmentsLoading}
            error={installmentsError || undefined}
          />
        </TabContent>

        <TabContent isActive={activeTab === "upcoming"}>
          <InstallmentsList
            category="upcoming"
            data={installmentsData}
            isLoading={installmentsLoading}
            error={installmentsError || undefined}
          />
        </TabContent>

        <TabContent isActive={activeTab === "overdue"}>
          <InstallmentsList
            category="overdue"
            data={installmentsData}
            isLoading={installmentsLoading}
            error={installmentsError || undefined}
          />
        </TabContent>
      </div>
    </div>
  );
} 