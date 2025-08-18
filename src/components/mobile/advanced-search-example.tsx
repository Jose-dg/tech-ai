"use client";

import * as React from "react";
import { useSession } from "next-auth/react";
import { 
  fetchFilteredCredits, 
  smartSearchCredits, 
  advancedFilterCredits,
  CreditFilterParams 
} from "../../../actions/credits";
import { Credit } from "../../../types/interface";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdvancedSearchExample() {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;

  const [searchResults, setSearchResults] = React.useState<Credit[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [searchType, setSearchType] = React.useState<"simple" | "smart" | "advanced">("smart");

  // Estados para filtros avanzados
  const [filters, setFilters] = React.useState<CreditFilterParams>({});
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleSimpleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    try {
      const results = await fetchFilteredCredits({
        filters: { search: searchQuery },
        accessToken,
      });
      setSearchResults(results);
    } catch (error) {
      console.error('Error in simple search:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSmartSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    try {
      const results = await smartSearchCredits({
        query: searchQuery,
        accessToken,
      });
      setSearchResults(results);
    } catch (error) {
      console.error('Error in smart search:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdvancedSearch = async () => {
    setIsLoading(true);
    try {
      const results = await fetchFilteredCredits({
        filters,
        accessToken,
      });
      setSearchResults(results);
    } catch (error) {
      console.error('Error in advanced search:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    switch (searchType) {
      case "simple":
        handleSimpleSearch();
        break;
      case "smart":
        handleSmartSearch();
        break;
      case "advanced":
        handleAdvancedSearch();
        break;
    }
  };

  const updateFilter = (key: keyof CreditFilterParams, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Búsqueda Avanzada de Créditos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Selector de tipo de búsqueda */}
          <div className="space-y-2">
            <Label>Tipo de Búsqueda</Label>
            <Select value={searchType} onValueChange={(value: any) => setSearchType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="simple">Búsqueda Simple</SelectItem>
                <SelectItem value="smart">Búsqueda Inteligente (Recomendada)</SelectItem>
                <SelectItem value="advanced">Filtros Avanzados</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Búsqueda Simple e Inteligente */}
          {(searchType === "simple" || searchType === "smart") && (
            <div className="space-y-2">
              <Label>Consulta de Búsqueda</Label>
              <div className="flex gap-2">
                <Input
                  placeholder={
                    searchType === "smart" 
                      ? "Buscar por nombre, etiqueta, etc... (ej: 'Maria Daniela')" 
                      : "Buscar..."
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleSearch} disabled={isLoading || !searchQuery.trim()}>
                  {isLoading ? "Buscando..." : "Buscar"}
                </Button>
              </div>
              {searchType === "smart" && (
                <p className="text-sm text-gray-500">
                  💡 <strong>Búsqueda Inteligente:</strong> Maneja automáticamente nombres con espacios 
                  y busca en múltiples campos simultáneamente.
                </p>
              )}
            </div>
          )}

          {/* Filtros Avanzados */}
          {searchType === "advanced" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Filtros de Usuario */}
                <div className="space-y-2">
                  <Label>Nombre</Label>
                  <Input
                    placeholder="Nombre del cliente"
                    value={filters.first_name || ""}
                    onChange={(e) => updateFilter("first_name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Apellido</Label>
                  <Input
                    placeholder="Apellido del cliente"
                    value={filters.last_name || ""}
                    onChange={(e) => updateFilter("last_name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Teléfono</Label>
                  <Input
                    placeholder="Número de teléfono"
                    value={filters.phone_number || ""}
                    onChange={(e) => updateFilter("phone_number", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Etiqueta</Label>
                  <Input
                    placeholder="Etiqueta del cliente"
                    value={filters.label || ""}
                    onChange={(e) => updateFilter("label", e.target.value)}
                  />
                </div>
              </div>

              {/* Filtros de Estado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Estado del Crédito</Label>
                  <Select 
                    value={filters.state || ""} 
                    onValueChange={(value) => updateFilter("state", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pendiente</SelectItem>
                      <SelectItem value="active">Activo</SelectItem>
                      <SelectItem value="completed">Completado</SelectItem>
                      <SelectItem value="cancelled">Cancelado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Nivel de Morosidad</Label>
                  <Select 
                    value={filters.morosidad_level || ""} 
                    onValueChange={(value) => updateFilter("morosidad_level", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar nivel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="on_time">A Tiempo</SelectItem>
                      <SelectItem value="mild_default">Mora Leve</SelectItem>
                      <SelectItem value="moderate_default">Mora Moderada</SelectItem>
                      <SelectItem value="severe_default">Mora Severa</SelectItem>
                      <SelectItem value="recurrent_default">Mora Recurrente</SelectItem>
                      <SelectItem value="critical_default">Mora Crítica</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Periodicidad (días)</Label>
                  <Select 
                    value={filters.periodicity_days?.toString() || ""} 
                    onValueChange={(value) => updateFilter("periodicity_days", parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar periodicidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Diario</SelectItem>
                      <SelectItem value="7">Semanal</SelectItem>
                      <SelectItem value="15">Quincenal</SelectItem>
                      <SelectItem value="30">Mensual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Checkbox para mora */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_in_default"
                  checked={filters.is_in_default || false}
                  onCheckedChange={(checked) => updateFilter("is_in_default", checked)}
                />
                <Label htmlFor="is_in_default">En Mora</Label>
              </div>

              <Button onClick={handleSearch} disabled={isLoading} className="w-full">
                {isLoading ? "Buscando..." : "Aplicar Filtros"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resultados */}
      <Card>
        <CardHeader>
          <CardTitle>Resultados ({searchResults.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {searchResults.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              {isLoading ? "Buscando..." : "No se encontraron resultados"}
            </p>
          ) : (
            <div className="space-y-4">
              {searchResults.map((credit) => (
                <div key={credit.uid} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">
                        {credit.user.first_name} {credit.user.last_name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {credit.user.label?.name || "Sin etiqueta"}
                      </p>
                      <p className="text-sm text-gray-600">
                        Estado: {credit.state} | Mora: {credit.morosidad_level}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${parseFloat(credit.price).toFixed(2)}</p>
                      <p className="text-sm text-gray-600">
                        Pendiente: ${parseFloat(credit.pending_amount).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
