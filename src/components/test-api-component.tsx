"use client";

import * as React from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

export default function TestAPIComponent() {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;

  const [testResults, setTestResults] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://fintech-7wkz.onrender.com';
  const ENDPOINT = `${API_BASE_URL}/dashboard/credits/filter/`;

  const runTest = async (testName: string, filters: any) => {
    setIsLoading(true);
    setError(null);
    
    try {
      console.log(`🧪 Ejecutando prueba: ${testName}`);
      console.log(`📤 Enviando a ${ENDPOINT}:`, filters);
      
      const response = await axios.post(ENDPOINT, filters, {
        headers: {
          'Content-Type': 'application/json',
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
        },
        timeout: 10000
      });

      const result = {
        testName,
        success: true,
        status: response.status,
        data: response.data,
        resultsCount: response.data.results?.length || 0,
        timestamp: new Date().toISOString()
      };

      console.log(`✅ Éxito:`, result);
      setTestResults(prev => [...prev, result]);

    } catch (error: any) {
      const errorResult = {
        testName,
        success: false,
        error: {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data
        },
        timestamp: new Date().toISOString()
      };

      console.error(`❌ Error en ${testName}:`, errorResult);
      setTestResults(prev => [...prev, errorResult]);
      setError(`Error en ${testName}: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const runAllTests = async () => {
    setTestResults([]);
    setError(null);

    const tests = [
      {
        name: "Búsqueda simple",
        filters: { search: "test" }
      },
      {
        name: "Búsqueda con espacios",
        filters: { search: "Maria Daniela" }
      },
      {
        name: "Filtro por nombre",
        filters: { first_name: "Maria" }
      },
      {
        name: "Filtro por etiqueta",
        filters: { label: "Restaurante" }
      },
      {
        name: "Filtro por estado",
        filters: { state: "active" }
      },
      {
        name: "Filtros múltiples",
        filters: {
          search: "Maria",
          state: "active",
          is_in_default: false
        }
      },
      {
        name: "Búsqueda vacía",
        filters: {}
      }
    ];

    for (const test of tests) {
      await runTest(test.name, test.filters);
      // Pausa entre tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  const clearResults = () => {
    setTestResults([]);
    setError(null);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4">🧪 Prueba del API de Filtrado de Créditos</h1>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Información del Endpoint</h2>
          <p><strong>URL:</strong> {ENDPOINT}</p>
          <p><strong>Token disponible:</strong> {accessToken ? "✅ Sí" : "❌ No"}</p>
          <p><strong>Estado:</strong> {isLoading ? "🔄 Ejecutando..." : "⏸️ Listo"}</p>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={runAllTests}
            disabled={isLoading || !accessToken}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {isLoading ? "🔄 Ejecutando..." : "🚀 Ejecutar Todas las Pruebas"}
          </button>
          
          <button
            onClick={clearResults}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            🗑️ Limpiar Resultados
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}

        {testResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">📊 Resultados de las Pruebas</h2>
            
            {testResults.map((result, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  result.success 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">
                    {result.success ? "✅" : "❌"} {result.testName}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {new Date(result.timestamp).toLocaleTimeString()}
                  </span>
                </div>

                {result.success ? (
                  <div>
                    <p><strong>Status:</strong> {result.status}</p>
                    <p><strong>Resultados encontrados:</strong> {result.resultsCount}</p>
                    
                    {result.data.results && result.data.results.length > 0 && (
                      <div className="mt-2">
                        <p><strong>Primer resultado:</strong></p>
                        <div className="ml-4 text-sm">
                          <p>ID: {result.data.results[0].uid}</p>
                          <p>Usuario: {result.data.results[0].user?.first_name} {result.data.results[0].user?.last_name}</p>
                          <p>Estado: {result.data.results[0].state}</p>
                          <p>Monto: ${result.data.results[0].price}</p>
                        </div>
                      </div>
                    )}

                    <details className="mt-2">
                      <summary className="cursor-pointer text-sm text-blue-600">
                        Ver respuesta completa
                      </summary>
                      <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto max-h-40">
                        {JSON.stringify(result.data, null, 2)}
                      </pre>
                    </details>
                  </div>
                ) : (
                  <div>
                    <p><strong>Error:</strong> {result.error.message}</p>
                    <p><strong>Status:</strong> {result.error.status} {result.error.statusText}</p>
                    
                    <details className="mt-2">
                      <summary className="cursor-pointer text-sm text-red-600">
                        Ver detalles del error
                      </summary>
                      <pre className="mt-2 text-xs bg-red-100 p-2 rounded overflow-auto max-h-40">
                        {JSON.stringify(result.error, null, 2)}
                      </pre>
                    </details>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!accessToken && (
          <div className="mt-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
            <strong>⚠️ Advertencia:</strong> No hay token de acceso disponible. 
            Inicia sesión para poder ejecutar las pruebas.
          </div>
        )}
      </div>
    </div>
  );
}
