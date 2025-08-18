'use client';

import * as React from "react";
import { 
  Phone, 
  MapPin, 
  CreditCard, 
  DollarSign, 
  User,
  Search,
  Filter,
  Mail
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Mock data para contactos
const mockContacts = [
  {
    id: 1,
    name: "María González",
    phone: "+57 300 123 4567",
    email: "maria.gonzalez@email.com",
    address: "Calle 123 #45-67, Bogotá, Colombia",
    label: "Cliente Premium",
    activeCredits: 2,
    currentAmount: 15000000,
    totalCredits: 3,
    status: "active" as const,
    avatar: "MG"
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    phone: "+57 310 987 6543",
    email: "carlos.rodriguez@email.com",
    address: "Carrera 78 #12-34, Medellín, Colombia",
    label: "Cliente Regular",
    activeCredits: 1,
    currentAmount: 8500000,
    totalCredits: 2,
    status: "active" as const,
    avatar: "CR"
  },
  {
    id: 3,
    name: "Ana Martínez",
    phone: "+57 315 456 7890",
    email: "ana.martinez@email.com",
    address: "Avenida 5 #23-45, Cali, Colombia",
    label: "Cliente VIP",
    activeCredits: 3,
    currentAmount: 25000000,
    totalCredits: 5,
    status: "active" as const,
    avatar: "AM"
  },
  {
    id: 4,
    name: "Luis Pérez",
    phone: "+57 320 111 2222",
    email: "luis.perez@email.com",
    address: "Calle 89 #67-89, Barranquilla, Colombia",
    label: "Cliente Regular",
    activeCredits: 0,
    currentAmount: 0,
    totalCredits: 1,
    status: "inactive" as const,
    avatar: "LP"
  },
  {
    id: 5,
    name: "Sofia Herrera",
    phone: "+57 325 333 4444",
    email: "sofia.herrera@email.com",
    address: "Carrera 45 #12-78, Bucaramanga, Colombia",
    label: "Cliente Premium",
    activeCredits: 1,
    currentAmount: 12000000,
    totalCredits: 2,
    status: "active" as const,
    avatar: "SH"
  }
];

export default function Contacts() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filterStatus, setFilterStatus] = React.useState<"all" | "active" | "inactive">("all");

  const filteredContacts = mockContacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.phone.includes(searchQuery) ||
                         contact.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || contact.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800";
  };

  const getLabelColor = (label: string) => {
    switch (label) {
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

  return (
    <div className="flex flex-col h-full bg-gray-50">
      
      <div className="sticky top-0 z-10 bg-white border-b p-4 space-y-3">

        
        {/* Filtros de estado */}
        <div className="flex gap-2">
          <Button
            variant={filterStatus === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus("all")}
          >
            Todos ({mockContacts.length})
          </Button>
          <Button
            variant={filterStatus === "active" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus("active")}
          >
            Activos ({mockContacts.filter(c => c.status === "active").length})
          </Button>
          <Button
            variant={filterStatus === "inactive" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus("inactive")}
          >
            Inactivos ({mockContacts.filter(c => c.status === "inactive").length})
          </Button>
        </div>
      </div>

      {/* Lista de contactos */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredContacts.length === 0 ? (
          <div className="text-center py-12">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No se encontraron contactos
            </h3>
            <p className="text-gray-600">
              Intenta con otros términos de búsqueda
            </p>
          </div>
        ) : (
          filteredContacts.map((contact) => (
            <Card key={contact.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {contact.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg font-semibold">
                        {contact.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <Badge variant="secondary" className={getLabelColor(contact.label)}>
                          {contact.label}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(contact.status)}>
                          {contact.status === "active" ? "Activo" : "Inactivo"}
                        </Badge>
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                {/* Información de contacto */}
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="h-4 w-4" />
                    <span>{contact.email}</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-600">
                    <MapPin className="h-4 w-4 mt-0.5" />
                    <span className="line-clamp-2">{contact.address}</span>
                  </div>
                </div>

                {/* Información de créditos */}
                <div className="border-t pt-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <CreditCard className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-700">Créditos Activos</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        {contact.activeCredits}
                      </div>
                      <div className="text-xs text-gray-500">
                        de {contact.totalCredits} total
                      </div>
                    </div>
                    
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">Monto Vigente</span>
                      </div>
                      <div className="text-lg font-bold text-green-600">
                        {formatCurrency(contact.currentAmount)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {contact.activeCredits > 0 ? "Pendiente" : "Sin deuda"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Ver Detalles
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Llamar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
} 