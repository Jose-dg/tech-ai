'use client'

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Users, 
  Search, 
  Filter,
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown
} from "lucide-react"

import { useCreditsAnalysis } from "../../../../../../actions/credits"
import { useInsights } from "../../insights/context/insights-context"

export function ClientsTable() {
  const { data: session } = useSession()
  const { dateRange } = useInsights()
  const { data, isLoading, error, refetch } = useCreditsAnalysis(session?.accessToken, dateRange, {
    limit: 50,
    includePayments: true,
    includeDefaults: true
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [riskFilter, setRiskFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("total_requested")

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600">Error al cargar datos: {error.message}</p>
          <button 
            onClick={() => refetch()}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Filtrar y ordenar clientes
  let filteredClients = data.clients_table.filter(client => {
    const matchesSearch = 
      client.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesRisk = riskFilter === "all" || client.risk_level === riskFilter
    
    return matchesSearch && matchesRisk
  })

  // Ordenar clientes
  filteredClients.sort((a, b) => {
    switch (sortBy) {
      case "total_credits":
        return b.total_credits - a.total_credits
      case "total_requested":
        return b.total_requested - a.total_requested
      case "total_paid":
        return b.total_paid - a.total_paid
      case "total_pending":
        return b.total_pending - a.total_pending
      case "payment_percentage":
        return b.payment_percentage - a.payment_percentage
      case "avg_credit_amount":
        return b.avg_credit_amount - a.avg_credit_amount
      case "avg_days_overdue":
        return b.avg_days_overdue - a.avg_days_overdue
      default:
        return b.total_requested - a.total_requested
    }
  })

  const getRiskBadgeVariant = (riskLevel: string) => {
    switch (riskLevel) {
      case "LOW":
        return "default"
      case "MEDIUM":
        return "secondary"
      case "HIGH":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getPaymentStatusIcon = (client: any) => {
    if (client.credits_in_default > 0) {
      return <AlertTriangle className="h-4 w-4 text-red-500" />
    }
    if (client.credits_without_payment > 0) {
      return <Clock className="h-4 w-4 text-orange-500" />
    }
    return <CheckCircle className="h-4 w-4 text-green-500" />
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      {/* Filtros y Búsqueda */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Tabla de Clientes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, usuario o email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por riesgo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los niveles</SelectItem>
                <SelectItem value="LOW">Riesgo Bajo</SelectItem>
                <SelectItem value="MEDIUM">Riesgo Medio</SelectItem>
                <SelectItem value="HIGH">Riesgo Alto</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="total_requested">Monto Solicitado</SelectItem>
                <SelectItem value="total_paid">Monto Pagado</SelectItem>
                <SelectItem value="payment_percentage">% de Pago</SelectItem>
                <SelectItem value="total_credits">Total Créditos</SelectItem>
                <SelectItem value="avg_days_overdue">Días en Mora</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabla de Clientes */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Créditos</TableHead>
                  <TableHead>Monto Solicitado</TableHead>
                  <TableHead>Monto Pagado</TableHead>
                  <TableHead>Monto Pendiente</TableHead>
                  <TableHead>% de Pago</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Riesgo</TableHead>
                  <TableHead>Última Actividad</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.client_id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`/avatars/${client.username}.jpg`} />
                          <AvatarFallback>
                            {client.full_name.split(' ').map(n => n[0]).join('').toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{client.full_name}</div>
                          <div className="text-sm text-muted-foreground">@{client.username}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-center">
                        <div className="font-medium">{client.total_credits}</div>
                        <div className="text-xs text-muted-foreground">
                          {client.credits_in_default > 0 && (
                            <span className="text-red-500">{client.credits_in_default} en mora</span>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">${client.total_requested.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">
                        Prom: ${client.avg_credit_amount.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-green-600">
                        ${client.total_paid.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {client.total_payments_made} pagos
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-orange-600">
                        ${client.total_pending.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div className="font-medium">{client.payment_percentage.toFixed(1)}%</div>
                        {client.payment_percentage >= 80 ? (
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getPaymentStatusIcon(client)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getRiskBadgeVariant(client.risk_level)}>
                        {client.risk_level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDate(client.last_credit_date)}
                      </div>
                      {client.avg_days_overdue > 0 && (
                        <div className="text-xs text-red-500">
                          {client.avg_days_overdue.toFixed(1)} días en mora
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Resumen */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{filteredClients.length}</div>
              <div className="text-sm text-muted-foreground">Clientes Mostrados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {filteredClients.filter(c => c.risk_level === "LOW").length}
              </div>
              <div className="text-sm text-muted-foreground">Riesgo Bajo</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {filteredClients.filter(c => c.risk_level === "MEDIUM").length}
              </div>
              <div className="text-sm text-muted-foreground">Riesgo Medio</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {filteredClients.filter(c => c.risk_level === "HIGH").length}
              </div>
              <div className="text-sm text-muted-foreground">Riesgo Alto</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
