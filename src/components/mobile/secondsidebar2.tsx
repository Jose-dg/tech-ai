"use client";

import * as React from "react";
import { useRef } from "react";
import { useSession } from "next-auth/react";
import { useInfiniteCredits, smartSearchCredits } from "../../../actions/credits";
import { useMobileLazyLoading } from "../../hooks/use-conditional-data-loading";
import { RefreshCw, Phone, User, CreditCard, DollarSign, Calendar, AlertCircle, Plus, Minus, Receipt } from "lucide-react";

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Credit } from "../../../types/interface";
import { usePaymentsStore } from "../../../state";
import MobileHeader from "./navuser-mobile";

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
  // Usar lazy loading solo si es necesario, o forzar la carga
  const { shouldLoad, isVisible, elementRef } = useMobileLazyLoading('mobile-dashboard');
  
  // Forzar la carga si tenemos token (para debugging)
  const forceLoad = !!accessToken;

  console.log('🔍 SecondSidebar2: Estado inicial:', {
    hasSession: !!session,
    hasAccessToken: !!accessToken,
    shouldLoad,
    isVisible,
    forceLoad
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
    isLoading,
    isError,
    error,
  } = useInfiniteCredits(undefined, undefined, undefined, accessToken, forceLoad);

  console.log('🔍 SecondSidebar2: Estado del hook useInfiniteCredits:', {
    hasData: !!data,
    dataPages: data?.pages?.length || 0,
    isLoading,
    isError,
    error: error?.message,
    hasNextPage,
    isFetchingNextPage
  });

  const credits: Credit[] = React.useMemo(
    () => {
      console.log('🔍 SecondSidebar2: Procesando datos en useMemo:', {
        hasData: !!data,
        hasPages: !!data?.pages,
        pagesLength: data?.pages?.length || 0
      });

      if (!data?.pages) {
        console.log('🔍 SecondSidebar2: No hay datos o páginas, retornando array vacío');
        return [];
      }
      
      const processedCredits = data.pages.flatMap((page: any) => {
        console.log('🔍 SecondSidebar2: Procesando página:', {
          hasPage: !!page,
          hasResults: !!page?.results,
          resultsLength: page?.results?.length || 0
        });

        // Verificar que la página tenga resultados válidos
        if (!page || !page.results || !Array.isArray(page.results)) {
          console.warn('🔍 SecondSidebar2: Página sin resultados válidos:', page);
          return [];
        }
        return page.results;
      });

      console.log('🔍 SecondSidebar2: Créditos procesados:', {
        totalCredits: processedCredits.length,
        firstCredit: processedCredits[0] ? {
          id: processedCredits[0].uid,
          user: processedCredits[0].user?.first_name,
          state: processedCredits[0].state
        } : null
      });

      return processedCredits;
    },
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
      
      // Intentar usar el elemento específico primero
      let scrollElement = sidebarContentRef.current;
      let scrollTop, scrollHeight, clientHeight;
      
      if (scrollElement && scrollElement.scrollHeight > scrollElement.clientHeight) {
        // El elemento tiene scroll propio
        scrollTop = scrollElement.scrollTop;
        scrollHeight = scrollElement.scrollHeight;
        clientHeight = scrollElement.clientHeight;
        console.log('Using sidebarContentRef scroll');
      } else {
        // Usar window scroll como fallback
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

    // Agregar listener al elemento específico si tiene scroll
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

  const { 
    expandedPaymentId, 
    expandedDetailsId,
    expandedAdjustmentsId,
    setExpandedPayment, 
    setExpandedDetails,
    setExpandedAdjustments 
  } = usePaymentsStore();
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const debouncedSearchQuery = useDebounce(searchQuery, 400);
  const [filteredData, setFilteredData] = React.useState<Credit[] | null>(null);
  const [isSearching, setIsSearching] = React.useState<boolean>(false);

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

  const formatCurrency = (amount: string | number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(amount.toString()));
  };

  const getStatusColor = (morosidadLevel: string) => {
    switch (morosidadLevel) {
      case "on_time":
        return "bg-green-100 text-green-800";
      case "mild_default":
        return "bg-yellow-100 text-yellow-800";
      case "moderate_default":
        return "bg-orange-100 text-orange-800";
      case "severe_default":
        return "bg-red-100 text-red-800";
      case "recurrent_default":
        return "bg-red-100 text-red-800";
      case "critical_default":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (morosidadLevel: string) => {
    switch (morosidadLevel) {
      case "on_time":
        return "AL DÍA";
      case "mild_default":
        return "LEVE";
      case "moderate_default":
        return "MODERADO";
      case "severe_default":
        return "SEVERO";
      case "recurrent_default":
        return "RECURRENTE";
      case "critical_default":
        return "CRÍTICO";
      default:
        return "DESCONOCIDO";
    }
  };

  const getLabelColor = (labelName: string) => {
    switch (labelName) {
      case "Cliente VIP":
        return "bg-purple-100 text-purple-800";
      case "Cliente Premium":
        return "bg-blue-100 text-blue-800";
      case "Cliente Regular":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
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
    const newExpanded = expandedDetailsId === creditId ? null : creditId;
    setExpandedDetails(newExpanded);
  };

  const handleExpandAdjustments = (creditId: string) => {
    const newExpanded = expandedAdjustmentsId === creditId ? null : creditId;
    setExpandedAdjustments(newExpanded);
  };

  const displayedCredits = React.useMemo(() => {
    return filteredData ?? credits;
  }, [filteredData, credits]);

  // Manejar estados de carga y error
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 min-h-[200px] w-full">
        <div className="flex flex-col items-center space-y-6">
          {/* Puntos saltarines */}
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center p-8 min-h-[200px] w-full">
        <div className="flex flex-col items-center space-y-4">
          <AlertCircle className="w-12 h-12 text-red-500" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Error al cargar créditos
          </h3>
          <p className="text-gray-600 text-center max-w-md">
            {error?.message || 'Ocurrió un error al cargar los datos. Intenta de nuevo.'}
          </p>
          <Button onClick={() => refetch()} variant="outline" className="mt-4">
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  if (!accessToken) {
    return (
      <div className="flex flex-col items-center justify-center p-8 min-h-[200px] w-full">
        <div className="flex flex-col items-center space-y-4">
          <User className="w-12 h-12 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Inicia sesión
          </h3>
          <p className="text-gray-600 text-center">
            Necesitas iniciar sesión para ver los créditos.
          </p>
        </div>
      </div>
    );
  }

  if (credits.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 min-h-[200px] w-full">
        <div className="flex flex-col items-center space-y-4">
          <CreditCard className="w-12 h-12 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No hay créditos
          </h3>
          <p className="text-gray-600 text-center">
            No se encontraron créditos en el período seleccionado.
          </p>
        </div>
      </div>
    );
  }

  return (
    <SidebarContent ref={sidebarContentRef} className="bg-gray-50 w-full max-w-full overflow-x-hidden" data-mobile-dashboard>
      {/* <MobileHeader /> */}
      <SidebarGroup>
        <SidebarGroupContent className="flex flex-col gap-3 sm:gap-4 p-1 sm:p-4 w-full max-w-full">
          {displayedCredits.map((credit) => (
            <Card 
              key={credit.uid}
              ref={(el) => {
                if (el) creditRefs.current[credit.uid] = el;
              }}
              className="hover:shadow-md transition-shadow w-full max-w-full"
            >
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 w-full">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0">
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-sm">
                        {getInitials(credit.user.first_name, credit.user.last_name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <CardTitle className="text-base sm:text-lg font-semibold truncate">
                        {credit.user.first_name} {credit.user.last_name}
                      </CardTitle>
                      <CardDescription className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
                        <Badge variant="secondary" className={`text-xs ${getLabelColor(credit.user.label?.name || "Cliente Regular")}`}>
                          {credit.user.label?.name || "Crédito Personal"}
                        </Badge>
                        {credit.state === "completed" && (
                          <Badge variant="outline" className="bg-green-100 text-green-800 text-xs">
                            COMPLETADO
                          </Badge>
                        )}
                        {isPaymentDueToday(credit) && (
                          <Badge variant="outline" className="bg-red-100 text-red-800 text-xs">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            <span className="hidden xs:inline">VENCE HOY</span>
                            <span className="xs:hidden">HOY</span>
                          </Badge>
                        )}
                        <div className="flex flex-wrap gap-1 sm:flex-col sm:gap-1 sm:items-end">
                          {credit.is_in_default && parseFloat(credit.pending_amount) > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              EN MORA
                            </Badge>
                          )}
                          {parseFloat(credit.pending_amount) > 0 && (
                            <Badge variant="outline" className={`text-xs ${getStatusColor(credit.morosidad_level)}`}>
                              {getStatusLabel(credit.morosidad_level)}
                            </Badge>
                          )}
                        </div>
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3 sm:space-y-4 w-full">
                {/* Información básica del crédito */}
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 min-w-0">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="font-medium">Frecuencia:</span>
                      <div className="text-gray-900 truncate">
                        {periodicityLabels[credit.periodicity] || `Cada ${credit.periodicity_days} días`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 min-w-0">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="font-medium">Fecha:</span>
                      <div className="text-gray-900 truncate">
                        {new Date(credit.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Información financiera */}
                <div className="border-t pt-3 sm:pt-4">
                  <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-4">
                    <div className="text-center p-2 sm:p-3 bg-blue-50 rounded-lg min-w-0">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">Valor</span>
                      </div>
                      <div className="text-xs sm:text-lg font-bold text-blue-600 truncate">
                        {formatCurrency(credit.price)}
                      </div>
                    </div>
                    
                    <div className="text-center p-2 sm:p-3 bg-red-50 rounded-lg min-w-0">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-red-600 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">Pendiente</span>
                      </div>
                      <div className="text-xs sm:text-lg font-bold text-red-600 truncate">
                        {formatCurrency(credit.pending_amount)}
                      </div>
                    </div>

                    <div className="text-center p-2 sm:p-3 bg-green-50 rounded-lg min-w-0">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">Abonos</span>
                      </div>
                      <div className="text-xs sm:text-lg font-bold text-green-600 truncate">
                        {formatCurrency(credit.total_abonos)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <div className="flex gap-2 flex-1 min-w-0">
                    {credit.payments.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleExpand(credit.uid)}
                        className="flex-1 text-xs px-2 min-w-0"
                      >
                        <span className="hidden xs:inline truncate">{credit.payments.length} pagos</span>
                        <span className="xs:hidden truncate">{credit.payments.length} pag.</span>
                      </Button>
                    )}
                    
                    {credit.installments && credit.installments.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleExpandDetails(credit.uid)}
                        className="flex-1 text-xs px-2 min-w-0"
                      >
                        <span className="hidden xs:inline truncate">Ver cuotas ({credit.installments.length})</span>
                        <span className="xs:hidden truncate">Cuotas ({credit.installments.length})</span>
                      </Button>
                    )}
                    
                    {credit.adjustments && credit.adjustments.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleExpandAdjustments(credit.uid)}
                        className="flex-1 text-xs px-2 min-w-0"
                      >
                        <span className="hidden xs:inline truncate">Ajustes ({credit.adjustments.length})</span>
                        <span className="xs:hidden truncate">Ajustes ({credit.adjustments.length})</span>
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex gap-2 flex-shrink-0">
                    <Button variant="outline" size="sm" className="text-xs px-2 min-w-0">
                      <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
                      <span className="hidden xs:inline">Llamar</span>
                    </Button>
                  </div>
                </div>

                {/* Secciones expandibles */}
                {expandedPaymentId === credit.uid && (
                  <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg space-y-2 w-full">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Historial de Pagos</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto w-full">
                      {credit.payments.map((payment, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-2 sm:p-3 bg-white rounded border w-full"
                        >
                          <div className="flex flex-col min-w-0 flex-1">
                            <span className="text-sm font-medium truncate">
                              {payment.payment_method.name}
                            </span>
                            <span className="text-xs text-gray-500">
                              {new Date(payment.transaction_date).toLocaleDateString()}
                            </span>
                          </div>
                          <span className="font-semibold text-green-600 text-sm sm:text-base flex-shrink-0">
                            {formatCurrency(payment.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t font-semibold text-sm">
                      <span>Total pagado:</span>
                      <span className="text-green-600">
                        {formatCurrency(credit.total_abonos)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Sección de cuotas expandible */}
                {expandedDetailsId === credit.uid && (
                  <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg w-full">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Plan de Cuotas</h4>
                    {credit.installments && credit.installments.length > 0 ? (
                      <div className="space-y-2 max-h-48 overflow-y-auto w-full">
                        {credit.installments
                          .sort((a, b) => (a.number || 0) - (b.number || 0))
                          .map((installment, index) => (
                            <div
                              key={installment.id}
                              className={`p-2 sm:p-3 rounded-lg border w-full ${
                                installment.paid
                                  ? "bg-green-50 border-green-200"
                                  : installment.due_date &&
                                    new Date(installment.due_date) < new Date()
                                    ? "bg-red-50 border-red-200"
                                    : "bg-white border-gray-200"
                              }`}
                            >
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                                <span className="font-semibold text-sm">
                                  Cuota #{installment.number || index + 1}
                                </span>
                                <span className="font-bold text-sm sm:text-base">
                                  {formatCurrency(installment.amount || 0)}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                                <div>
                                  <span className="font-medium">Vence:</span>{" "}
                                  {installment.due_date
                                    ? new Date(installment.due_date).toLocaleDateString()
                                    : "Sin fecha"}
                                </div>
                                {installment.paid && installment.paid_on && (
                                  <div>
                                    <span className="font-medium">Pagada:</span>{" "}
                                    {new Date(installment.paid_on).toLocaleDateString()}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500 text-center py-4">
                        No hay cuotas programadas para este crédito
                      </div>
                    )}
                  </div>
                )}

                {/* Sección de ajustes expandible */}
                {expandedAdjustmentsId === credit.uid && (
                  <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg w-full">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Ajustes y Cargos</h4>
                    {credit.adjustments && credit.adjustments.length > 0 ? (
                      <div className="space-y-3 w-full">
                        {/* Resumen de ajustes */}
                        {(credit.total_discounts || credit.total_charges) && (
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            {credit.total_discounts && credit.total_discounts > 0 && (
                              <div className="text-center p-2 bg-green-50 rounded-lg border border-green-200 min-w-0">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <Plus className="h-3 w-3 text-green-600 flex-shrink-0" />
                                  <span className="text-xs font-medium text-gray-700 truncate">Descuentos</span>
                                </div>
                                <div className="text-sm font-bold text-green-600 truncate">
                                  {formatCurrency(credit.total_discounts)}
                                </div>
                              </div>
                            )}
                            {credit.total_charges && credit.total_charges > 0 && (
                              <div className="text-center p-2 bg-red-50 rounded-lg border border-red-200 min-w-0">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <Minus className="h-3 w-3 text-red-600 flex-shrink-0" />
                                  <span className="text-xs font-medium text-gray-700 truncate">Cargos</span>
                                </div>
                                <div className="text-sm font-bold text-red-600 truncate">
                                  {formatCurrency(credit.total_charges)}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                        
                        {/* Lista de ajustes */}
                        <div className="space-y-2 max-h-48 overflow-y-auto w-full">
                          {credit.adjustments
                            .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                            .map((adjustment) => (
                              <div
                                key={adjustment.id}
                                className={`p-3 rounded-lg border w-full ${
                                  adjustment.is_positive
                                    ? "bg-green-50 border-green-200"
                                    : "bg-red-50 border-red-200"
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Receipt className={`h-4 w-4 flex-shrink-0 ${
                                        adjustment.is_positive ? "text-green-600" : "text-red-600"
                                      }`} />
                                      <span className="font-semibold text-sm truncate">
                                        {adjustment.adjustment_name}
                                      </span>
                                    </div>
                                    <span className="text-xs text-gray-500">
                                      {adjustment.adjustment_type} • {new Date(adjustment.added_on).toLocaleDateString()}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1 flex-shrink-0">
                                    <span className={`text-sm font-bold ${
                                      adjustment.is_positive ? "text-green-600" : "text-red-600"
                                    }`}>
                                      {adjustment.sign} {formatCurrency(adjustment.amount)}
                                    </span>
                                  </div>
                                </div>
                                
                                {adjustment.reason && (
                                  <div className="text-xs text-gray-600 mt-2 p-2 bg-white rounded border">
                                    <span className="font-medium">Motivo:</span> {adjustment.reason}
                                  </div>
                                )}
                              </div>
                            ))}
                        </div>
                        
                        {/* Total de ajustes */}
                        {credit.total_adjustments && (
                          <div className="flex justify-between items-center pt-2 border-t font-semibold text-sm">
                            <span>Total ajustes:</span>
                            <span className={`${
                              credit.total_adjustments >= 0 ? "text-green-600" : "text-red-600"
                            }`}>
                              {credit.total_adjustments >= 0 ? "+" : ""}{formatCurrency(credit.total_adjustments)}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500 text-center py-4">
                        No hay ajustes registrados para este crédito
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          
          {/* Indicador de carga para scroll infinito */}
          {isFetchingNextPage && (
            <div className="flex justify-center items-center py-8 w-full">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Cargando más créditos...</span>
              </div>
            </div>
          )}
          
          {/* Indicador de fin de datos */}
          {!hasNextPage && credits.length > 0 && (
            <div className="flex justify-center items-center py-8 w-full">
              <div className="text-sm text-gray-600">
                No hay más créditos para mostrar
              </div>
            </div>
          )}
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}
