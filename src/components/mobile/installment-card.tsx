"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { 
  Calendar, 
  DollarSign, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Phone,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Installment } from "../../../actions/collector";

interface InstallmentCardProps {
  installment: Installment;
  onContact?: (installment: Installment) => void;
  onMarkAsPaid?: (installment: Installment) => void;
  className?: string;
}

const getStatusColor = (status: string, daysOverdue: number) => {
  if (status === "paid") return "bg-green-100 text-green-800 border-green-200";
  if (daysOverdue > 0) return "bg-red-100 text-red-800 border-red-200";
  if (daysOverdue === 0) return "bg-yellow-100 text-yellow-800 border-yellow-200";
  return "bg-blue-100 text-blue-800 border-blue-200";
};

const getStatusIcon = (status: string, daysOverdue: number) => {
  if (status === "paid") return CheckCircle;
  if (daysOverdue > 0) return AlertTriangle;
  return Clock;
};

const formatCurrency = (amount: string) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(parseFloat(amount));
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export function InstallmentCard({ 
  installment, 
  onContact, 
  onMarkAsPaid,
  className 
}: InstallmentCardProps) {
  const StatusIcon = getStatusIcon(installment.status, installment.days_overdue_calc);
  const isOverdue = installment.days_overdue_calc > 0;
  const isDueToday = installment.days_overdue_calc === 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "bg-white rounded-xl border border-border/50 p-4 space-y-3 w-full max-w-full",
        "hover:shadow-md transition-all duration-200",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between w-full">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-sm truncate">
            {installment.user_name}
          </h3>
          <p className="text-xs text-muted-foreground truncate">
            Cuota #{installment.number}
          </p>
        </div>
        
        <Badge 
          variant="outline" 
          className={cn(
            "text-xs font-medium flex-shrink-0",
            getStatusColor(installment.status, installment.days_overdue_calc)
          )}
        >
          <StatusIcon className="w-3 h-3 mr-1 flex-shrink-0" />
          <span className="truncate">
            {installment.status === "paid" && "Pagado"}
            {installment.status === "pending" && isOverdue && "Vencido"}
            {installment.status === "pending" && isDueToday && "Vence hoy"}
            {installment.status === "pending" && !isOverdue && !isDueToday && "Pendiente"}
          </span>
        </Badge>
      </div>

      {/* Amount and Date */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2 min-w-0">
          <DollarSign className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <span className="font-semibold text-foreground truncate">
            {formatCurrency(installment.total_amount_due)}
          </span>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
          <Calendar className="w-3 h-3" />
          <span className="truncate">{formatDate(installment.due_date)}</span>
        </div>
      </div>

      {/* Overdue Info */}
      {isOverdue && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 w-full">
          <div className="flex items-center gap-2 text-red-700">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm font-medium truncate">
              {installment.days_overdue_calc} día{installment.days_overdue_calc > 1 ? 's' : ''} de retraso
            </span>
          </div>
          {parseFloat(installment.late_fee_calc) > 0 && (
            <p className="text-xs text-red-600 mt-1 truncate">
              Mora: {formatCurrency(installment.late_fee_calc)}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      {installment.status === "pending" && (
        <div className="flex gap-2 pt-2 w-full">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onContact?.(installment)}
            className="flex-1 text-xs min-w-0"
          >
            <Phone className="w-3 h-3 mr-1 flex-shrink-0" />
            <span className="truncate">Contactar</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onMarkAsPaid?.(installment)}
            className="flex-1 text-xs min-w-0"
          >
            <CheckCircle className="w-3 h-3 mr-1 flex-shrink-0" />
            <span className="truncate">Marcar pagado</span>
          </Button>
        </div>
      )}
    </motion.div>
  );
} 