'use client'

import React, { useState } from 'react'
import { Search, Loader2, Database, Wifi, CheckCircle, AlertCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useHybridSearch, defaultLocalSearch } from '@/hooks/use-hybrid-search'

interface HybridSearchProps {
  queryKey: string[]
  searchFunction: (query: string, accessToken?: string) => Promise<any[]>
  localSearchFunction?: (query: string, data: any[]) => any[]
  placeholder?: string
  className?: string
  onResultsChange?: (results: any[]) => void
  debounceMs?: number
  minQueryLength?: number
}

export function HybridSearch({
  queryKey,
  searchFunction,
  localSearchFunction = defaultLocalSearch,
  placeholder = "Buscar...",
  className,
  onResultsChange,
  debounceMs = 300,
  minQueryLength = 2
}: HybridSearchProps) {
  const [inputValue, setInputValue] = useState('')
  
  const {
    allResults,
    isSearchingLocal,
    isSearchingServer,
    isLoading,
    isError,
    searchSource,
    hasLocalData,
    search,
    clearSearch
  } = useHybridSearch({
    queryKey,
    searchFunction,
    localSearchFunction,
    debounceMs,
    enabled: true
  })

  // Notificar cambios en resultados
  React.useEffect(() => {
    onResultsChange?.(allResults)
  }, [allResults, onResultsChange])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    search(value)
  }

  const handleClear = () => {
    setInputValue('')
    clearSearch()
  }

  // Determinar el estado visual
  const getStatusInfo = () => {
    if (isError) {
      return {
        icon: AlertCircle,
        color: 'text-red-500',
        text: 'Error en la búsqueda',
        bgColor: 'bg-red-50'
      }
    }

    if (isSearchingServer) {
      return {
        icon: Wifi,
        color: 'text-blue-500',
        text: 'Buscando en servidor...',
        bgColor: 'bg-blue-50'
      }
    }

    if (isSearchingLocal) {
      return {
        icon: Loader2,
        color: 'text-yellow-500',
        text: 'Buscando localmente...',
        bgColor: 'bg-yellow-50'
      }
    }

    if (searchSource === 'local' && hasLocalData) {
      return {
        icon: Database,
        color: 'text-green-500',
        text: `Resultados locales (${allResults.length})`,
        bgColor: 'bg-green-50'
      }
    }

    if (searchSource === 'both') {
      return {
        icon: CheckCircle,
        color: 'text-blue-500',
        text: `Resultados actualizados (${allResults.length})`,
        bgColor: 'bg-blue-50'
      }
    }

    if (searchSource === 'server') {
      return {
        icon: Wifi,
        color: 'text-gray-500',
        text: 'Sin resultados',
        bgColor: 'bg-gray-50'
      }
    }

    return null
  }

  const statusInfo = getStatusInfo()

  return (
    <div className={cn("space-y-2", className)}>
      {/* Campo de búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          value={inputValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="pl-10 pr-10"
          disabled={isLoading}
        />
        {inputValue && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
          >
            ×
          </Button>
        )}
      </div>

      {/* Indicador de estado */}
      {statusInfo && inputValue.length >= minQueryLength && (
        <div className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-md text-sm",
          statusInfo.bgColor,
          statusInfo.color
        )}>
          <statusInfo.icon className="h-4 w-4" />
          <span>{statusInfo.text}</span>
          
          {/* Spinner adicional para búsqueda del servidor */}
          {isSearchingServer && (
            <Loader2 className="h-4 w-4 animate-spin ml-auto" />
          )}
        </div>
      )}

      {/* Información adicional */}
      {inputValue.length > 0 && inputValue.length < minQueryLength && (
        <div className="text-xs text-gray-500 px-3">
          Escribe al menos {minQueryLength} caracteres para buscar
        </div>
      )}

      {/* Debug info (solo en desarrollo) */}
      {process.env.NODE_ENV === 'development' && inputValue && (
        <div className="text-xs text-gray-400 px-3 space-y-1">
          <div>Fuente: {searchSource}</div>
          <div>Resultados: {allResults.length}</div>
          <div>Cache local: {hasLocalData ? 'Sí' : 'No'}</div>
        </div>
      )}
    </div>
  )
}

// Hook simplificado para usar solo la búsqueda
export function useHybridSearchResults(
  queryKey: string[],
  searchFunction: (query: string, accessToken?: string) => Promise<any[]>,
  options?: {
    localSearchFunction?: (query: string, data: any[]) => any[]
    debounceMs?: number
  }
) {
  const {
    allResults,
    isSearchingLocal,
    isSearchingServer,
    isLoading,
    isError,
    searchSource,
    hasLocalData,
    search,
    clearSearch
  } = useHybridSearch({
    queryKey,
    searchFunction,
    localSearchFunction: options?.localSearchFunction || defaultLocalSearch,
    debounceMs: options?.debounceMs || 300,
    enabled: true
  })

  return {
    results: allResults,
    isLoading,
    isError,
    searchSource,
    hasLocalData,
    search,
    clearSearch,
    isSearchingLocal,
    isSearchingServer
  }
} 