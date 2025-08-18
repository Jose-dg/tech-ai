"use client";

import * as React from "react";
import { useRef } from "react";
import { useSession } from "next-auth/react";
import { smartSearchCredits } from "../../../actions/credits";
import { useMobileLazyLoading } from "../../hooks/use-conditional-data-loading";
import { RefreshCw, BarChart3, TrendingUp, PieChart } from "lucide-react";
import { CreditAnalysisView } from "../credit-analysis/credit-analysis-view";
import { AnalysisQueryParams } from "../../types/credit-analysis";

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { Credit } from "../../../types/interface";
import { usePaymentsStore } from "../../../state";
import SalesKPI from "@/components/ui/sales-kpi";
import CreditsKPI from "./credits-kpi";


function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState(value);
  React.useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function SearchID() {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;
  const { shouldLoad, isVisible, elementRef } = useMobileLazyLoading('search-component');

  const startDate = "2024-01-01";
  const endDate = "2025-12-31";
  
  // Parámetros para el análisis de créditos
  const analysisParams: AnalysisQueryParams = {
    start_date: startDate,
    end_date: endDate,
    limit: 20,
    include_payments: true,
    include_defaults: true
  };

  const sidebarContentRef = useRef<HTMLDivElement>(null);
  const { expandedPaymentId, setExpandedPayment } = usePaymentsStore();
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const debouncedSearchQuery = useDebounce(searchQuery, 400);
  const [filteredData, setFilteredData] = React.useState<Credit[] | null>(null);
  const [isSearching, setIsSearching] = React.useState<boolean>(false);
  const [expandedDetailsId, setExpandedDetailsId] = React.useState<string | null>(null);
  const [currentView, setCurrentView] = React.useState<"search" | "sales" | "credits" | "analysis">("search");

  const creditRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const periodicityColors: Record<number, string> = {
    1: "bg-green-500",
    7: "bg-violet-500",
    15: "bg-orange-500",
    30: "bg-gray-500",
  };

  const periodicityLabels: Record<number, string> = {
    1: "Diario",
    7: "Semanal",
    15: "Quincenal",
    30: "Mensual",
  };

  const isPaymentDueToday = (credit: Credit): boolean => {
    const today = new Date().toISOString().split("T")[0];
    return credit.installments?.some(
      (installment) =>
        installment.due_date &&
        installment.due_date.split("T")[0] === today &&
        !installment.paid
    );
  };

  React.useEffect(() => {
    const fetchFiltered = async () => {
      if (!debouncedSearchQuery.trim() || !shouldLoad) {
        setFilteredData(null);
        return;
      }

      setIsSearching(true);
      try {
        // Usar la nueva función smartSearchCredits que cumple con la especificación del API
        const filtered = await smartSearchCredits({
          query: debouncedSearchQuery,
          accessToken,
        });
        
        // Ordenar por fecha: más recientes primero
        const sortedFiltered = filtered.sort((a, b) => {
          const dateA = new Date(a.created_at);
          const dateB = new Date(b.created_at);
          return dateB.getTime() - dateA.getTime(); // Orden descendente (más reciente primero)
        });
        setFilteredData(sortedFiltered);
      } catch (error) {
        console.error('Error searching credits:', error);
        setFilteredData([]);
      } finally {
        setIsSearching(false);
      }
    };

    fetchFiltered();
  }, [debouncedSearchQuery, accessToken, shouldLoad]);

  const handleExpand = (creditId: string) => {
    const newExpanded = expandedPaymentId === creditId ? null : creditId;
    setExpandedPayment(newExpanded);

    if (newExpanded) {
      setTimeout(() => {
        creditRefs.current[creditId]?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
    }
  };

  const handleExpandDetails = (creditId: string) => {
    setExpandedDetailsId(expandedDetailsId === creditId ? null : creditId);
  };

  const handleRefresh = () => {
    if (debouncedSearchQuery.trim()) {
      const fetchFiltered = async () => {
        setIsSearching(true);
        try {
          // Usar la nueva función smartSearchCredits
          const filtered = await smartSearchCredits({
            query: debouncedSearchQuery,
            accessToken,
          });
          
          // Ordenar por fecha: más recientes primero
          const sortedFiltered = filtered.sort((a, b) => {
            const dateA = new Date(a.created_at);
            const dateB = new Date(b.created_at);
            return dateB.getTime() - dateA.getTime(); // Orden descendente (más reciente primero)
          });
          setFilteredData(sortedFiltered);
        } catch (error) {
          console.error('Error refreshing credits:', error);
          setFilteredData([]);
        } finally {
          setIsSearching(false);
        }
      };
      fetchFiltered();
    }
  };

  return (
    <SidebarContent ref={sidebarContentRef} data-search-component className="w-full max-w-full overflow-x-hidden">
      <SidebarGroup>
        <div className="sticky top-0 z-10 bg-white shadow-sm w-full">
          <div className="flex items-center gap-2 mb-4 px-4 w-full">
            <Input
              placeholder="Buscar créditos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 min-w-0"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isSearching || !searchQuery.trim()}
              className="shrink-0"
            >
              <RefreshCw className={`h-4 w-4 ${isSearching ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
        <SidebarGroupContent className="flex flex-col gap-1 w-full max-w-full">
          {currentView === "sales" && (
            <div className="p-4 w-full">
              <SalesKPI />
            </div>
          )}
          
          {currentView === "credits" && (
            <div className="p-4 w-full">
              <CreditsKPI />
            </div>
          )}
          
          {currentView === "analysis" && (
            <div className="p-4 w-full">
              <CreditAnalysisView 
                params={analysisParams}
                accessToken={accessToken}
                enabled={shouldLoad}
              />
            </div>
          )}
          
          {currentView === "search" && (
            <>
              {!searchQuery.trim() ? (
                <div className="text-center py-12 w-full">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RefreshCw className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Busca créditos
                  </h3>
                  <p className="text-gray-600">
                    Ingresa un término de búsqueda para encontrar créditos específicos
                  </p>
                </div>
              ) : filteredData && filteredData.length === 0 ? (
                <div className="text-center py-12 w-full">
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RefreshCw className="w-12 h-12 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No se encontraron resultados
                  </h3>
                  <p className="text-gray-600">
                    Verifica que el término de búsqueda sea correcto
                  </p>
                </div>
              ) : filteredData ? (
            filteredData.map((credit) => (
              <div
                key={credit.uid}
                ref={(el) => {
                  if (el) creditRefs.current[credit.uid] = el;
                }}
                className="border-b p-4 text-sm last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-lg shadow-sm bg-white space-y-1 w-full max-w-full"
              >
                {/* Encabezado */}
                <div className="flex justify-between items-start w-full">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-base flex items-center gap-1">
                      <span className="truncate">{credit.user.first_name} {credit.user.last_name}</span>
                      {isPaymentDueToday(credit) && (
                        <span className="text-xs font-semibold text-yellow-700 bg-yellow-200 px-2 py-1 rounded-full flex-shrink-0">
                          ⚠️ Hoy
                        </span>
                      )}
                    </h3>
                    <div className="items-start flex space-x-2">
                      {credit.state === "completed" && (
                        <button className="text-xs font-semibold px-2 py-0.5 rounded-full text-white bg-green-500 flex-shrink-0">
                          Completed
                        </button>
                      )}
                      <p className="text-xs text-muted-foreground truncate">
                        {credit.user.label?.name ?? "Crédito Personal"}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 items-end min-h-[2rem] flex-shrink-0">
                    {/* TODO: BACKEND FIX - Cuando el backend actualice correctamente is_in_default, 
                         cambiar esta lógica para usar solo credit.is_in_default en lugar de 
                         verificar también credit.pending_amount === "0" */}
                    {credit.is_in_default && parseFloat(credit.pending_amount) > 0 && (
                      <span className="text-xs bg-red-600 text-white font-bold px-2 py-0.5 rounded-full">
                        En Mora
                      </span>
                    )}
                    {/* TODO: BACKEND FIX - Ocultar nivel de morosidad cuando pendiente es 0, 
                         hasta que el backend actualice correctamente los estados */}
                    {parseFloat(credit.pending_amount) > 0 && (
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full text-white ${{
                            on_time: "bg-green-600",
                            mild_default: "bg-yellow-400 text-black",
                            moderate_default: "bg-orange-400",
                            severe_default: "bg-orange-600",
                            recurrent_default: "bg-red-500",
                            critical_default: "bg-red-800",
                          }[credit.morosidad_level] ?? "bg-muted"
                          }`}
                      >
                        {credit.morosidad_level === "on_time"
                          ? "A tiempo"
                          : credit.morosidad_level
                            .split("_")[0]
                            .charAt(0)
                            .toUpperCase() +
                          credit.morosidad_level.split("_")[0].slice(1)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Frecuencia */}
                <div className="flex items-center gap-2 w-full">
                  <span className="text-xs font-semibold text-muted-foreground flex-shrink-0">
                    Frecuencia de pago:
                  </span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full font-medium text-white truncate ${periodicityColors[credit.periodicity] || "bg-muted"
                      }`}
                  >
                    {periodicityLabels[credit.periodicity] ||
                      `Cada ${credit.periodicity_days} días`}
                  </span>
                </div>

                {/* Fechas y montos */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-muted-foreground text-sm w-full">
                  <p className="truncate">
                    <strong>Fecha del crédito:</strong>{" "}
                    {new Date(credit.created_at).toLocaleDateString()}
                  </p>
                  <p className="truncate">
                    <strong>Valor total:</strong> $
                    {parseFloat(credit.price).toFixed(2)}
                  </p>
                  <p className="truncate">
                    <strong>Abonos:</strong> $
                    {parseFloat(credit.total_abonos).toFixed(2)}
                  </p>
                  <p className="truncate">
                    <strong>Pendiente:</strong> $
                    {parseFloat(credit.pending_amount).toFixed(2)}
                  </p>
                </div>

                {/* Sección de botones expandibles */}
                <div className="flex flex-col gap-2 mt-2 w-full">
                  {/* Botón pagos */}
                  {credit.payments.length > 0 && (
                    <button
                      onClick={() => handleExpand(credit.uid)}
                      className="text-xs text-primary hover:underline text-left"
                    >
                      {credit.payments.length - 1} pagos realizados
                    </button>
                  )}
                  {expandedPaymentId === credit.uid && (
                    <div className="mt-2 space-y-2 pl-4 border-l-2 border-muted w-full">
                      {credit.payments.map((payment, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-3 items-center text-sm gap-2 w-full"
                        >
                          <div className="flex flex-col col-span-2 min-w-0">
                            <span className="text-muted-foreground truncate">
                              <strong>Método:</strong>{" "}
                              {payment.payment_method.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(
                                payment.transaction_date
                              ).toLocaleDateString()}
                            </span>
                          </div>
                          <span className="font-medium text-left flex-shrink-0">
                            ${parseFloat(payment.amount).toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm pt-2 border-t w-full">
                        <span>Total pagado:</span>
                        <span className="font-medium">
                          ${parseFloat(credit.total_abonos).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  {credit.installments && credit.installments.length > 0 && (
                    <button
                      onClick={() => handleExpandDetails(credit.uid)}
                      className="text-xs text-primary hover:underline text-left"
                    >
                      Ver cuotas ({credit.installments.length})
                    </button>
                  )}

                  {/* Sección de cuotas expandible */}
                  {expandedDetailsId === credit.uid && (
                    <div className="mt-2 pl-4 border-l-2 border-muted space-y-2 w-full">
                      {credit.installments && credit.installments.length > 0 ? (
                        <>
                          <div className="text-xs font-semibold text-muted-foreground mb-2">
                            Plan de Cuotas
                          </div>
                          <div className="space-y-2 max-h-40 overflow-y-auto w-full">
                            {credit.installments
                              .sort((a, b) => (a.number || 0) - (b.number || 0))
                              .map((installment, index) => (
                                <div
                                  key={installment.id}
                                  className={`p-2 rounded-md border text-xs w-full ${installment.paid
                                      ? "bg-green-50 border-green-200"
                                      : installment.due_date &&
                                        new Date(installment.due_date) <
                                        new Date()
                                        ? "bg-red-50 border-red-200"
                                        : "bg-gray-50 border-gray-200"
                                    }`}
                                >
                                  <div className="flex justify-between items-start mb-1">
                                    <span className="font-semibold">
                                      Cuota #{installment.number || index + 1}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                                    <div>
                                      <span className="font-medium">Vence:</span>{" "}
                                      {installment.due_date
                                        ? new Date(
                                          installment.due_date
                                        ).toLocaleDateString()
                                        : "Sin fecha"}
                                    </div>
                                    <div>
                                      <span className="font-medium">Monto:</span>{" "}
                                      $
                                      {installment.amount
                                        ? parseFloat(installment.amount).toFixed(
                                          2
                                        )
                                        : "0.00"}
                                    </div>

                                    {installment.paid && installment.paid_on && (
                                      <div className="col-span-2">
                                        <span className="font-medium">
                                          Pagada el:
                                        </span>{" "}
                                        {new Date(
                                          installment.paid_on
                                        ).toLocaleDateString()}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                          </div>
                        </>
                      ) : (
                        <div className="text-xs text-muted-foreground">
                          No hay cuotas programadas para este crédito
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : null}
            </>
          )}
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}
