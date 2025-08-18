interface User {
  id: number;
  username: string;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  avatar?: string | null; 
  label?: {
    name: string;
  };
  isStaff: boolean;
  isSuperuser: boolean;
  isActive: boolean;
}

interface Currency {
  currency: string;
  exchange_rate: string;
  id_currency: string;
}

interface PaymentMethod {
  name: string;
}

interface Payment {
  payment_method: PaymentMethod;
  amount: string;
  credit: number;
  transaction_date: string;
}

export interface Subcategory {
  name: string;
  category_name: string;
}

interface Transaction {
  uid: string;
  transaction_type: "income" | "expense"; // Tipo de transacción
  category?: {
    name: string;
    category_name?: string; // Puede venir del backend si hay una jerarquía
  };
  user?: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
  };
  agent?: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
  };
  status: "pending" | "confirmed" | "failed" | "reversed"; // Estado de la transacción
  source: "web" | "mobile" | "admin" | "import"; // Origen de la transacción
  date: string; // Fecha en formato ISO (ej: "2025-01-30T17:43:37-05:00")
  description?: string; // Descripción opcional
  amount?: number; // Monto de la transacción
}

export interface Installment {
  id: number;
  number: number | null;
  due_date: string | null;
  amount: string | null;
  paid: boolean;
  paid_on: string | null;
  principal_amount: string | null;
  interest_amount: string | null;
  late_fee: string | null;
}

// NUEVO: Interfaces para ajustes
export interface AdjustmentType {
  id: number;
  code: string;
  name: string;
  description?: string;
  is_positive: boolean;
}

export interface CreditAdjustment {
  id: number;
  type: number; // ID del tipo de ajuste
  adjustment_type: string; // Código del tipo (ej: "DESC", "INT", "MORA")
  adjustment_name: string; // Nombre del tipo (ej: "Descuento por Pago Anticipado")
  amount: string;
  added_on: string;
  reason?: string;
  created_at: string;
  is_positive: boolean;
  sign: string; // "+" para descuentos, "-" para cargos
}

export interface AdjustmentSummary {
  type_code: string;
  total_amount: number;
  count: number;
  is_positive: boolean;
}

export interface Credit {
  uid: string;
  user: User;
  state: string;
  subcategory: Subcategory;
  cost: string;
  price: string;
  pending_amount: string;
  installment_number: number;
  installment_value: string;
  total_abonos: string;
  first_date_payment: string;
  second_date_payment: string;
  created_at: string;
  credit_days: number;
  periodicity_days: number;
  periodicity: number;
  description?: string;
  currency: Currency;
  payments: Payment[];
  installments: Installment[];
  morosidad_level: string;
  is_in_default: boolean;
  is_due_today?: boolean;
  // NUEVO: Campos de ajustes
  adjustments?: CreditAdjustment[];
  total_adjustments?: number;
  total_discounts?: number;
  total_charges?: number;
  adjustments_summary?: Record<string, AdjustmentSummary>;
}


