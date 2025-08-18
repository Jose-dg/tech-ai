"use client";

import * as React from "react";
import { useRef } from "react";
import { useSession } from "next-auth/react";
import { useInfiniteCredits, fetchFilteredCredits } from "../../../actions/credits";
import { RefreshCw, ChevronDown, ChevronUp, Calendar, DollarSign, User, Clock, AlertCircle } from "lucide-react";

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";

import { Credit } from "../../../types/interface";
import { usePaymentsStore } from "../../../state";
import MobileHeader from "./navuser-mobile";
import { smartSearchCredits } from "../../../actions/credits";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState(value);
  React.useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function SecondSidebar2() {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;

  const startDate = "2024-01-01";
  const endDate = "2025-12-31";

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useInfiniteCredits(startDate, endDate, undefined, accessToken);

  const credits: Credit[] = React.useMemo(
    () => data?.pages.flatMap((page: any) => page.results) ?? [],
    [data]
  );

  const sidebarContentRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = React.useState(false);

  // Scroll infinito mejorado
  React.useEffect(() => {
    const handleScroll = () => {
      console.log('Scroll event triggered');
      console.log('hasNextPage:', hasNextPage);
      console.log('isFetchingNextPage:', isFetchingNextPage);
      console.log('isScrolling:', isScrolling);

      if (!hasNextPage || isFetchingNextPage || isScrolling) {
        console.log('Early return - conditions not met');
        return;
      }

      let scrollElement = sidebarContentRef.current;
      let scrollTop, scrollHeight, clientHeight;

      if (scrollElement && scrollElement.scrollHeight > scrollElement.clientHeight) {
        scrollTop = scrollElement.scrollTop;
        scrollHeight = scrollElement.scrollHeight;
        clientHeight = scrollElement.clientHeight;
        console.log('Using sidebarContentRef scroll');
      } else {
        scrollTop = window.scrollY;
        scrollHeight = document.documentElement.scrollHeight;
        clientHeight = window.innerHeight;
        console.log('Using window scroll as fallback');
      }

      const threshold = 200;
      const scrollPosition = scrollTop + clientHeight;
      const triggerPosition = scrollHeight - threshold;

      console.log('Scroll metrics:', {
        scrollTop,
        scrollHeight,
        clientHeight,
        scrollPosition,
        triggerPosition,
        shouldTrigger: scrollPosition >= triggerPosition
      });

      if (scrollPosition >= triggerPosition) {
        console.log('Triggering fetchNextPage');
        setIsScrolling(true);
        fetchNextPage().finally(() => {
          setTimeout(() => setIsScrolling(false), 500);
        });
      }
    };

    const node = sidebarContentRef.current;
    if (node && node.scrollHeight > node.clientHeight) {
      console.log('Adding scroll listener to sidebarContentRef');
      node.addEventListener("scroll", handleScroll, { passive: true });
    } else {
      console.log('Adding scroll listener to window');
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      if (node && node.scrollHeight > node.clientHeight) {
        console.log('Removing scroll listener from sidebarContentRef');
        node.removeEventListener("scroll", handleScroll);
      } else {
        console.log('Removing scroll listener from window');
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, isScrolling]);

  const handleRefresh = () => {
    refetch();
  };

  const { expandedPaymentId, setExpandedPayment } = usePaymentsStore();
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const debouncedSearchQuery = useDebounce(searchQuery, 400);
  const [filteredData, setFilteredData] = React.useState<Credit[] | null>(null);
  const [isSearching, setIsSearching] = React.useState<boolean>(false);
  const [expandedDetailsId, setExpandedDetailsId] = React.useState<string | null>(null);

  const creditRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const periodicityColors: Record<number, string> = {
    1: "bg-emerald-500",
    7: "bg-violet-500",
    15: "bg-amber-500",
    30: "bg-slate-500",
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
      if (!debouncedSearchQuery.trim()) {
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
        setFilteredData(filtered);
      } catch (error) {
        console.error('Error searching credits:', error);
        setFilteredData([]);
      } finally {
        setIsSearching(false);
      }
    };

    fetchFiltered();
  }, [debouncedSearchQuery, accessToken]);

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

  const displayedCredits = React.useMemo(() => {
    return filteredData ?? credits;
  }, [filteredData, credits]);

  if (credits.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        <div className="text-center">
          <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Espera unos minutos, mientras los datos actualizan...</p>
        </div>
      </div>
    );
  }

  return (
    <SidebarContent ref={sidebarContentRef} className="bg-slate-50/50">
      <MobileHeader />
      <SidebarGroup>
        <SidebarGroupContent className="space-y-3 p-4">
          {displayedCredits.map((credit) => (
            <div
              key={credit.uid}
              ref={(el) => {
                if (el) creditRefs.current[credit.uid] = el;
              }}
              className="bg-white rounded-lg border border-slate-200/60 p-3 hover:shadow-md hover:border-slate-300/60 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <User className="h-3.5 w-3.5 text-slate-600" />
                    <h3 className="font-semibold text-slate-900 text-sm">
                      {credit.user.first_name} {credit.user.last_name}
                    </h3>
                    {isPaymentDueToday(credit) && (
                      <div className="flex items-center gap-1 px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded-full">
                        <AlertCircle className="h-2.5 w-2.5" />
                        <span className="text-xs font-medium">Hoy</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 pl-5">
                    {credit.user.label?.name ?? "Crédito Personal"}
                  </p>
                </div>
                
                <div className="flex flex-col gap-1 items-end">
                  {credit.state === "completed" && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full text-emerald-700 bg-emerald-100">
                      Completado
                    </span>
                  )}
                  {credit.is_in_default && parseFloat(credit.pending_amount) > 0 && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                      En Mora
                    </span>
                  )}
                  {parseFloat(credit.pending_amount) > 0 && (
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        {
                          on_time: "bg-emerald-100 text-emerald-700",
                          mild_default: "bg-yellow-100 text-yellow-800",
                          moderate_default: "bg-orange-100 text-orange-700",
                          severe_default: "bg-red-100 text-red-700",
                          recurrent_default: "bg-red-100 text-red-800",
                          critical_default: "bg-red-200 text-red-900",
                        }[credit.morosidad_level] ?? "bg-slate-100 text-slate-600"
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

              {/* Compact Info Grid */}
              <div className="grid grid-cols-2 gap-2 mb-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3 w-3 text-slate-500" />
                  <span className="text-slate-600">
                    {new Date(credit.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-slate-500" />
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full font-medium text-white ${
                      periodicityColors[credit.periodicity] || "bg-slate-500"
                    }`}
                  >
                    {periodicityLabels[credit.periodicity] ||
                      `Cada ${credit.periodicity_days} días`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-3 w-3 text-slate-500" />
                  <span className="text-slate-600">
                    ${parseFloat(credit.price).toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                  <span className="text-slate-600">
                    ${parseFloat(credit.pending_amount).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Expandable Sections */}
              <div className="space-y-1">
                {/* Payments Section */}
                {credit.payments.length > 0 && (
                  <div className="border-t border-slate-100 pt-2">
                    <button
                      onClick={() => handleExpand(credit.uid)}
                      className="flex items-center justify-between w-full text-left hover:bg-slate-50 p-1.5 rounded-md transition-colors"
                    >
                      <span className="text-xs font-medium text-slate-700">
                        {credit.payments.length - 1} pagos realizados
                      </span>
                      {expandedPaymentId === credit.uid ? (
                        <ChevronUp className="h-3.5 w-3.5 text-slate-500" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                      )}
                    </button>
                    
                    {expandedPaymentId === credit.uid && (
                      <div className="mt-2 space-y-1.5 pl-3 border-l-2 border-slate-200">
                        {credit.payments.map((payment, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 bg-slate-50 rounded-md"
                          >
                            <div className="flex-1">
                              <p className="text-xs font-medium text-slate-700">
                                {payment.payment_method.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {new Date(payment.transaction_date).toLocaleDateString()}
                              </p>
                            </div>
                            <span className="text-xs font-semibold text-slate-900">
                              ${parseFloat(payment.amount).toFixed(2)}
                            </span>
                          </div>
                        ))}
                        <div className="flex items-center justify-between pt-1.5 border-t border-slate-200">
                          <span className="text-xs text-slate-600">Total pagado:</span>
                          <span className="text-xs font-semibold text-slate-900">
                            ${parseFloat(credit.total_abonos).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Installments Section */}
                {credit.installments && credit.installments.length > 0 && (
                  <div className="border-t border-slate-100 pt-2">
                    <button
                      onClick={() => handleExpandDetails(credit.uid)}
                      className="flex items-center justify-between w-full text-left hover:bg-slate-50 p-1.5 rounded-md transition-colors"
                    >
                      <span className="text-xs font-medium text-slate-700">
                        Ver cuotas ({credit.installments.length})
                      </span>
                      {expandedDetailsId === credit.uid ? (
                        <ChevronUp className="h-3.5 w-3.5 text-slate-500" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                      )}
                    </button>

                    {expandedDetailsId === credit.uid && (
                      <div className="mt-2 pl-3 border-l-2 border-slate-200">
                        {credit.installments && credit.installments.length > 0 ? (
                          <div className="space-y-1.5 max-h-40 overflow-y-auto">
                            {credit.installments
                              .sort((a, b) => (a.number || 0) - (b.number || 0))
                              .map((installment, index) => (
                                <div
                                  key={installment.id}
                                  className={`p-2 rounded-md border-l-4 ${
                                    installment.paid
                                      ? "bg-emerald-50 border-l-emerald-400"
                                      : installment.due_date &&
                                        new Date(installment.due_date) < new Date()
                                      ? "bg-red-50 border-l-red-400"
                                      : "bg-slate-50 border-l-slate-300"
                                  }`}
                                >
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-medium text-slate-700">
                                      Cuota #{installment.number || index + 1}
                                    </span>
                                    <span className="text-xs font-semibold text-slate-900">
                                      ${installment.amount ? parseFloat(installment.amount).toFixed(2) : "0.00"}
                                    </span>
                                  </div>
                                  
                                  <div className="space-y-0.5">
                                    <p className="text-xs text-slate-600">
                                      <span className="font-medium">Vence:</span>{" "}
                                      {installment.due_date
                                        ? new Date(installment.due_date).toLocaleDateString()
                                        : "Sin fecha"}
                                    </p>
                                    {installment.paid && installment.paid_on && (
                                      <p className="text-xs text-emerald-600">
                                        <span className="font-medium">Pagada el:</span>{" "}
                                        {new Date(installment.paid_on).toLocaleDateString()}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500 py-1">
                            No hay cuotas programadas para este crédito
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Loading Indicator */}
          {isFetchingNextPage && (
            <div className="flex items-center justify-center py-8">
              <div className="flex items-center gap-3 text-slate-500">
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span className="text-sm">Cargando más créditos...</span>
              </div>
            </div>
          )}

          {/* End of Data Indicator */}
          {!hasNextPage && credits.length > 0 && (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <div className="w-12 h-px bg-slate-200 mx-auto mb-2"></div>
                <p className="text-sm text-slate-500">No hay más créditos para mostrar</p>
              </div>
            </div>
          )}
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}