'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'

interface SearchResult {
  id: string
  title: string
  description?: string
  [key: string]: any
}

interface UseHybridSearchOptions {
  queryKey: string[]
  searchFunction: (query: string, accessToken?: string) => Promise<SearchResult[]>
  localSearchFunction?: (query: string, data: SearchResult[]) => SearchResult[]
  debounceMs?: number
  enabled?: boolean
}

interface UseHybridSearchReturn {
  // Datos
  localResults: SearchResult[]
  serverResults: SearchResult[] | undefined
  allResults: SearchResult[]
  
  // Estados
  isSearchingLocal: boolean
  isSearchingServer: boolean
  isLoading: boolean
  isError: boolean
  
  // Información
  searchSource: 'local' | 'server' | 'both' | 'none'
  hasLocalData: boolean
  
  // Funciones
  search: (query: string) => void
  clearSearch: () => void
}

export function useHybridSearch({
  queryKey,
  searchFunction,
  localSearchFunction,
  debounceMs = 300,
  enabled = true
}: UseHybridSearchOptions): UseHybridSearchReturn {
  const { data: session } = useSession()
  const accessToken = session?.accessToken
  
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [localResults, setLocalResults] = useState<SearchResult[]>([])
  const [searchSource, setSearchSource] = useState<'local' | 'server' | 'both' | 'none'>('none')

  // Debounce para la búsqueda del servidor
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [searchQuery, debounceMs])

  // Búsqueda local instantánea
  const performLocalSearch = useCallback((query: string) => {
    if (!query.trim() || !localSearchFunction) {
      setLocalResults([])
      setSearchSource('none')
      return
    }

    // Obtener datos del cache de React Query
    const queryClient = window.__REACT_QUERY_CLIENT__
    if (!queryClient) {
      setLocalResults([])
      return
    }

    // Buscar en todas las queries del cache
    const allQueries = queryClient.getQueryCache().getAll()
    const allData: SearchResult[] = []
    
    allQueries.forEach(query => {
      if (query.state.data && Array.isArray(query.state.data)) {
        allData.push(...query.state.data)
      } else if (query.state.data && typeof query.state.data === 'object' && 'results' in query.state.data && Array.isArray(query.state.data.results)) {
        allData.push(...query.state.data.results)
      }
    })

    // Realizar búsqueda local
    const results = localSearchFunction(query, allData)
    setLocalResults(results)
    setSearchSource(results.length > 0 ? 'local' : 'none')
  }, [localSearchFunction])

  // Búsqueda local instantánea cuando cambia la query
  useEffect(() => {
    performLocalSearch(searchQuery)
  }, [searchQuery, performLocalSearch])

  // Búsqueda en servidor (con debounce)
  const {
    data: serverResults,
    isLoading: isSearchingServer,
    isError,
    error
  } = useQuery({
    queryKey: [...queryKey, 'search', debouncedQuery],
    queryFn: () => searchFunction(debouncedQuery, accessToken),
    enabled: enabled && !!debouncedQuery.trim() && debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000, // 5 minutos para búsquedas
    gcTime: 10 * 60 * 1000, // 10 minutos en cache
  })

  // Combinar resultados
  const allResults = useMemo(() => {
    if (serverResults && serverResults.length > 0) {
      setSearchSource('both')
      // Combinar resultados locales y del servidor, eliminando duplicados
      const combined = [...localResults, ...serverResults]
      const unique = combined.filter((item, index, self) => 
        index === self.findIndex(t => t.id === item.id)
      )
      return unique
    }
    
    if (localResults.length > 0) {
      setSearchSource('local')
      return localResults
    }
    
    if (serverResults && serverResults.length === 0) {
      setSearchSource('server')
      return []
    }
    
    return []
  }, [localResults, serverResults])

  // Estados computados
  const isSearchingLocal = searchQuery.length > 0 && localResults.length === 0
  const isLoading = isSearchingLocal || isSearchingServer
  const hasLocalData = localResults.length > 0

  // Funciones
  const search = (query: string) => {
    setSearchQuery(query)
  }

  const clearSearch = () => {
    setSearchQuery('')
    setLocalResults([])
    setSearchSource('none')
  }

  return {
    // Datos
    localResults,
    serverResults,
    allResults,
    
    // Estados
    isSearchingLocal,
    isSearchingServer,
    isLoading,
    isError,
    
    // Información
    searchSource,
    hasLocalData,
    
    // Funciones
    search,
    clearSearch,
  }
}

// Función de búsqueda local por defecto
export function defaultLocalSearch(query: string, data: any[]): any[] {
  if (!query.trim()) return []
  
  const searchTerm = query.toLowerCase()
  
  return data.filter(item => {
    // Buscar en campos comunes
    const searchableFields = [
      item.title,
      item.name,
      item.first_name,
      item.last_name,
      item.description,
      item.email,
      item.username,
    ].filter(Boolean)
    
    return searchableFields.some(field => 
      field.toLowerCase().includes(searchTerm)
    )
  })
} 