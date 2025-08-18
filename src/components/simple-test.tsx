"use client";

import * as React from "react";
import { useSession } from "next-auth/react";
import { smartSearchCredits } from "../../actions/credits";

export default function SimpleTest() {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;

  const [testQuery, setTestQuery] = React.useState("test");
  const [results, setResults] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const runTest = async () => {
    if (!accessToken) {
      setError("No hay token de acceso disponible");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      console.log("🧪 Ejecutando prueba con query:", testQuery);
      console.log("🔑 Token disponible:", !!accessToken);

      const searchResults = await smartSearchCredits({
        query: testQuery,
        accessToken,
      });

      console.log("✅ Resultados obtenidos:", searchResults);
      setResults(searchResults);

    } catch (error: any) {
      console.error("❌ Error en la prueba:", error);
      setError(error.message || "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4">🧪 Prueba Simple del API</h1>
        
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <p><strong>Token disponible:</strong> {accessToken ? "✅ Sí" : "❌ No"}</p>
          <p><strong>Estado:</strong> {isLoading ? "🔄 Cargando..." : "⏸️ Listo"}</p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Query de prueba:
          </label>
          <input
            type="text"
            value={testQuery}
            onChange={(e) => setTestQuery(e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="Escribe una consulta de prueba"
          />
        </div>

        <button
          onClick={runTest}
          disabled={isLoading || !accessToken}
          className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400 mb-4"
        >
          {isLoading ? "🔄 Probando..." : "🚀 Ejecutar Prueba"}
        </button>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}

        {results.length > 0 && (
          <div className="mb-4">
            <h2 className="text-lg font-semibold mb-2">
              ✅ Resultados ({results.length})
            </h2>
            <div className="space-y-2">
              {results.map((credit, index) => (
                <div key={index} className="p-3 border rounded bg-gray-50">
                  <p><strong>ID:</strong> {credit.uid}</p>
                  <p><strong>Usuario:</strong> {credit.user?.first_name} {credit.user?.last_name}</p>
                  <p><strong>Estado:</strong> {credit.state}</p>
                  <p><strong>Monto:</strong> ${credit.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!accessToken && (
          <div className="p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
            <strong>⚠️ Advertencia:</strong> No hay token de acceso disponible. 
            Inicia sesión para poder ejecutar la prueba.
          </div>
        )}
      </div>
    </div>
  );
}
