'use client'

import {
  isServer,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { useSession } from 'next-auth/react';

// Configurar el persister para localStorage
const persister = createSyncStoragePersister({
  storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  key: 'finance-app-cache', // Clave única para la app
  serialize: JSON.stringify,
  deserialize: JSON.parse,
})

function makeQueryClient(accessToken?: string) {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Cache extendido: 30 minutos antes de considerar datos obsoletos
        staleTime: 30 * 60 * 1000, // 30 minutos
        // Cache persistente: 24 horas en localStorage
        gcTime: 24 * 60 * 60 * 1000, // 24 horas
        // No recargar automáticamente al montar
        refetchOnMount: false,
        // No recargar al cambiar ventana
        refetchOnWindowFocus: false,
        // No recargar al reconectar
        refetchOnReconnect: false,
        // Reintentos
        retry: 2,
        // Función de consulta personalizada
        queryFn: async({ queryKey }) => {
          const [url] = queryKey;
          const response = await fetch(url as string, {
            headers: accessToken 
              ? { Authorization: `Bearer ${accessToken}`} : undefined
          })

          if(!response.ok) {
            throw new Error('Error en la consulta')
          }
          return response.json();
        }
      },
      mutations: {
        // Reintentos para mutaciones
        retry: 1,
      },
    },
  })
}

let browserQueryClient: QueryClient | undefined = undefined

function getQueryClient(accessToken?: string) {
  if (typeof window === 'undefined') {
    return makeQueryClient(accessToken);
  }

  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient(accessToken);
    // Exponer el QueryClient en window para acceso global
    ;(window as any).__REACT_QUERY_CLIENT__ = browserQueryClient;
  }
  return browserQueryClient;
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  
  const { data: session } = useSession();
  const accessToken = session?.accessToken;

  const queryClient = getQueryClient(accessToken);

  // En el servidor, usar QueryClientProvider normal
  if (isServer) {
    return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    )
  }

  // En el cliente, usar PersistQueryClientProvider
  return (
    <PersistQueryClientProvider 
      client={queryClient} 
      persistOptions={{ 
        persister,
        // Restaurar cache al iniciar
        maxAge: 24 * 60 * 60 * 1000, // 24 horas
        // Comprimir datos para ahorrar espacio
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => {
            // Solo persistir queries exitosas
            return query.state.status === 'success'
          },
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  )
}
