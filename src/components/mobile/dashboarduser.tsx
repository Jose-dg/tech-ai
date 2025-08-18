export default function DashboardUser() {
   return (
      <>
      </>
   )
}

// import React, { useState } from 'react';
// import {
//    CreditCard,
//    TrendingUp,
//    User,
//    Bell,
//    Filter,
//    Search,
//    ChevronDown,
//    ChevronUp,
//    Calendar,
//    DollarSign,
//    AlertTriangle,
//    CheckCircle,
//    Clock,
//    BarChart3,
//    PieChart,
//    ArrowUpRight,
//    ArrowDownRight
// } from 'lucide-react';

// const FintechDashboard = () => {
//    const [activeTab, setActiveTab] = useState('credits');
//    const [expandedCredit, setExpandedCredit] = useState(null);
//    const [showFilters, setShowFilters] = useState(false);

//    // Datos de ejemplo del cliente
//    const clientData = {
//       name: "María Fernanda Rodríguez",
//       userId: "MF-2024-001",
//       label: "Cliente Premium",
//       financialHealth: "Excelente",
//       score: 825,
//       country: "Colombia",
//       city: "Medellín",
//       document: "CC 43.123.456",
//       phone: "+57 300 123 4567",
//       canRequestCredit: true,
//       canRequestInvestment: true,
//       infoVerified: true,
//       monthlyIncome: 8500000,
//       monthlyExpenses: 4200000,
//       savings: 15000000,
//       investments: 25000000,
//       totalDebt: 12000000,
//       debtToIncomeRatio: 0.28
//    };

//    const activeCredits = [
//       {
//          id: 1,
//          subcategory: "Crédito de Vehículo",
//          status: "activo",
//          startDate: "2024-01-15",
//          cost: 35000000,
//          price: 42000000,
//          interest: 18.5,
//          periodicity: "Mensual",
//          installments: 48,
//          pendingAmount: 28000000,
//          morosityLevel: "bajo"
//       },
//       {
//          id: 2,
//          subcategory: "Crédito Personal",
//          status: "en_mora",
//          startDate: "2023-08-10",
//          cost: 5000000,
//          price: 6200000,
//          interest: 24.0,
//          periodicity: "Quincenal",
//          installments: 24,
//          pendingAmount: 2800000,
//          morosityLevel: "medio"
//       }
//    ];

//    const investments = [
//       {
//          id: 1,
//          objective: "Ahorro para casa",
//          amount: 15000000,
//          timeHorizon: 365,
//          riskTolerance: "Moderado",
//          status: "activo",
//          currentReturn: 8.5,
//          remainingDays: 280
//       }
//    ];

//    const transactions = [
//       { id: 1, date: "2024-06-24", type: "income", amount: 8500000, category: "Salario", status: "confirmed" },
//       { id: 2, date: "2024-06-23", type: "expense", amount: -150000, category: "Cuota crédito", status: "confirmed" },
//       { id: 3, date: "2024-06-22", type: "expense", amount: -85000, category: "Mercado", status: "confirmed" },
//       { id: 4, date: "2024-06-21", type: "income", amount: 320000, category: "Freelance", status: "pending" }
//    ];

//    const getHealthColor = (health) => {
//       const colors = {
//          'Excelente': 'bg-emerald-100 text-emerald-800 border-emerald-200',
//          'Buena': 'bg-blue-100 text-blue-800 border-blue-200',
//          'Regular': 'bg-yellow-100 text-yellow-800 border-yellow-200',
//          'Deficiente': 'bg-red-100 text-red-800 border-red-200'
//       };
//       return colors[health] || colors['Regular'];
//    };

//    const getMorosityColor = (level) => {
//       const colors = {
//          'bajo': 'bg-green-100 text-green-800',
//          'medio': 'bg-yellow-100 text-yellow-800',
//          'alto': 'bg-red-100 text-red-800'
//       };
//       return colors[level] || colors['bajo'];
//    };

//    const formatCurrency = (amount) => {
//       return new Intl.NumberFormat('es-CO', {
//          style: 'currency',
//          currency: 'COP',
//          minimumFractionDigits: 0
//       }).format(amount);
//    };

//    return (
//       <div className="min-h-screen bg-gray-50">
//          {/* Header Sticky */}
//          <div className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-200">
//             <div className="max-w-7xl mx-auto px-4 py-4">
//                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                   <div className="flex items-center gap-4">
//                      <div className="flex items-center gap-3">
//                         <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
//                            <User className="w-6 h-6 text-white" />
//                         </div>
//                         <div>
//                            <h1 className="text-xl font-bold text-gray-900">{clientData.name}</h1>
//                            <div className="flex items-center gap-2 text-sm text-gray-600">
//                               <span>{clientData.userId}</span>
//                               {clientData.label && (
//                                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
//                                     {clientData.label}
//                                  </span>
//                               )}
//                               {clientData.infoVerified && (
//                                  <CheckCircle className="w-4 h-4 text-green-500" />
//                               )}
//                            </div>
//                         </div>
//                      </div>
//                   </div>

//                   <div className="flex flex-col lg:flex-row items-center gap-4">
//                      <div className={`px-4 py-2 rounded-lg border font-medium ${getHealthColor(clientData.financialHealth)}`}>
//                         Salud Financiera: {clientData.financialHealth} ({clientData.score})
//                      </div>

//                      <div className="flex gap-2">
//                         <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
//                            <CreditCard className="w-4 h-4" />
//                            Solicitar Crédito
//                         </button>
//                         <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
//                            <TrendingUp className="w-4 h-4" />
//                            Solicitar Inversión
//                         </button>
//                      </div>
//                   </div>
//                </div>

//                {/* Info Badge */}
//                <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-600">
//                   <span className="bg-gray-100 px-3 py-1 rounded-full">{clientData.country}, {clientData.city}</span>
//                   <span className="bg-gray-100 px-3 py-1 rounded-full">{clientData.document}</span>
//                   <span className="bg-gray-100 px-3 py-1 rounded-full">{clientData.phone}</span>
//                </div>
//             </div>
//          </div>

//          <div className="max-w-7xl mx-auto px-4 py-6">
//             {/* Navigation Tabs */}
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
//                <div className="flex border-b border-gray-200">
//                   <button
//                      onClick={() => setActiveTab('credits')}
//                      className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${activeTab === 'credits'
//                            ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50'
//                            : 'text-gray-600 hover:text-gray-800'
//                         }`}
//                   >
//                      <CreditCard className="w-5 h-5 mx-auto mb-1" />
//                      Créditos
//                   </button>
//                   <button
//                      onClick={() => setActiveTab('investments')}
//                      className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${activeTab === 'investments'
//                            ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
//                            : 'text-gray-600 hover:text-gray-800'
//                         }`}
//                   >
//                      <TrendingUp className="w-5 h-5 mx-auto mb-1" />
//                      Inversiones
//                   </button>
//                   <button
//                      onClick={() => setActiveTab('summary')}
//                      className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${activeTab === 'summary'
//                            ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
//                            : 'text-gray-600 hover:text-gray-800'
//                         }`}
//                   >
//                      <BarChart3 className="w-5 h-5 mx-auto mb-1" />
//                      Resumen
//                   </button>
//                   <button
//                      onClick={() => setActiveTab('transactions')}
//                      className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${activeTab === 'transactions'
//                            ? 'text-orange-600 border-b-2 border-orange-600 bg-orange-50'
//                            : 'text-gray-600 hover:text-gray-800'
//                         }`}
//                   >
//                      <DollarSign className="w-5 h-5 mx-auto mb-1" />
//                      Transacciones
//                   </button>
//                </div>
//             </div>

//             {/* Panel de Créditos */}
//             {activeTab === 'credits' && (
//                <div className="space-y-6">
//                   {/* Créditos Activos */}
//                   <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//                      <div className="p-6 border-b border-gray-200">
//                         <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                            <CreditCard className="w-6 h-6 text-emerald-600" />
//                            Créditos Activos
//                         </h2>
//                      </div>
//                      <div className="p-6 space-y-4">
//                         {activeCredits.map((credit) => (
//                            <div key={credit.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
//                               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                                  <div className="flex-1">
//                                     <div className="flex items-center gap-3 mb-2">
//                                        <h3 className="font-semibold text-gray-900">{credit.subcategory}</h3>
//                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMorosityColor(credit.morosityLevel)}`}>
//                                           Morosidad {credit.morosityLevel}
//                                        </span>
//                                     </div>
//                                     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
//                                        <div>
//                                           <span className="text-gray-500">Valor entregado:</span>
//                                           <p className="font-medium">{formatCurrency(credit.cost)}</p>
//                                        </div>
//                                        <div>
//                                           <span className="text-gray-500">Total a pagar:</span>
//                                           <p className="font-medium">{formatCurrency(credit.price)}</p>
//                                        </div>
//                                        <div>
//                                           <span className="text-gray-500">Pendiente:</span>
//                                           <p className="font-medium text-orange-600">{formatCurrency(credit.pendingAmount)}</p>
//                                        </div>
//                                        <div>
//                                           <span className="text-gray-500">Interés:</span>
//                                           <p className="font-medium">{credit.interest}% {credit.periodicity}</p>
//                                        </div>
//                                     </div>
//                                  </div>
//                                  <button
//                                     onClick={() => setExpandedCredit(expandedCredit === credit.id ? null : credit.id)}
//                                     className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-100 transition-colors flex items-center gap-2"
//                                  >
//                                     Ver detalles
//                                     {expandedCredit === credit.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//                                  </button>
//                               </div>

//                               {expandedCredit === credit.id && (
//                                  <div className="mt-4 pt-4 border-t border-gray-200">
//                                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                                        <div>
//                                           <h4 className="font-medium text-gray-900 mb-3">Cuotas Pendientes</h4>
//                                           <div className="space-y-2">
//                                              {[1, 2, 3].map((cuota) => (
//                                                 <div key={cuota} className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
//                                                    <div>
//                                                       <span className="font-medium">Cuota #{cuota}</span>
//                                                       <p className="text-sm text-gray-600">Vence: 2024-07-{10 + cuota}</p>
//                                                    </div>
//                                                    <span className="font-medium text-orange-600">{formatCurrency(875000)}</span>
//                                                 </div>
//                                              ))}
//                                           </div>
//                                        </div>
//                                        <div>
//                                           <h4 className="font-medium text-gray-900 mb-3">Últimos Pagos</h4>
//                                           <div className="space-y-2">
//                                              {[1, 2, 3].map((pago) => (
//                                                 <div key={pago} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
//                                                    <div>
//                                                       <span className="font-medium">Cuota #{pago + 10}</span>
//                                                       <p className="text-sm text-gray-600">Pagado: 2024-0{6 - pago}-15</p>
//                                                    </div>
//                                                    <span className="font-medium text-green-600">{formatCurrency(875000)}</span>
//                                                 </div>
//                                              ))}
//                                           </div>
//                                        </div>
//                                     </div>
//                                  </div>
//                               )}
//                            </div>
//                         ))}
//                      </div>
//                   </div>
//                </div>
//             )}

//             {/* Panel de Inversiones */}
//             {activeTab === 'investments' && (
//                <div className="space-y-6">
//                   <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//                      <div className="p-6 border-b border-gray-200">
//                         <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                            <TrendingUp className="w-6 h-6 text-blue-600" />
//                            Mis Inversiones
//                         </h2>
//                      </div>
//                      <div className="p-6">
//                         {investments.map((investment) => (
//                            <div key={investment.id} className="border border-gray-200 rounded-lg p-6">
//                               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                                  <div className="flex-1">
//                                     <h3 className="font-semibold text-gray-900 mb-2">{investment.objective}</h3>
//                                     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
//                                        <div>
//                                           <span className="text-gray-500">Monto invertido:</span>
//                                           <p className="font-medium">{formatCurrency(investment.amount)}</p>
//                                        </div>
//                                        <div>
//                                           <span className="text-gray-500">Retorno actual:</span>
//                                           <p className="font-medium text-blue-600">{investment.currentReturn}%</p>
//                                        </div>
//                                        <div>
//                                           <span className="text-gray-500">Días restantes:</span>
//                                           <p className="font-medium">{investment.remainingDays}</p>
//                                        </div>
//                                        <div>
//                                           <span className="text-gray-500">Riesgo:</span>
//                                           <p className="font-medium">{investment.riskTolerance}</p>
//                                        </div>
//                                     </div>
//                                  </div>
//                                  <div className="flex gap-2">
//                                     <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
//                                        Ampliar Inversión
//                                     </button>
//                                     <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
//                                        Solicitar Retiro
//                                     </button>
//                                  </div>
//                               </div>
//                            </div>
//                         ))}
//                      </div>
//                   </div>
//                </div>
//             )}

//             {/* Panel Resumen Financiero */}
//             {activeTab === 'summary' && (
//                <div className="space-y-6">
//                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                         <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
//                            <PieChart className="w-5 h-5 text-purple-600" />
//                            Resumen Financiero
//                         </h3>
//                         <div className="space-y-4">
//                            <div className="flex justify-between items-center">
//                               <span className="text-gray-600">Ingresos mensuales:</span>
//                               <span className="font-medium text-green-600">{formatCurrency(clientData.monthlyIncome)}</span>
//                            </div>
//                            <div className="flex justify-between items-center">
//                               <span className="text-gray-600">Gastos mensuales:</span>
//                               <span className="font-medium text-red-600">{formatCurrency(clientData.monthlyExpenses)}</span>
//                            </div>
//                            <div className="flex justify-between items-center">
//                               <span className="text-gray-600">Ahorros:</span>
//                               <span className="font-medium text-blue-600">{formatCurrency(clientData.savings)}</span>
//                            </div>
//                            <div className="flex justify-between items-center">
//                               <span className="text-gray-600">Inversiones:</span>
//                               <span className="font-medium text-purple-600">{formatCurrency(clientData.investments)}</span>
//                            </div>
//                            <div className="flex justify-between items-center">
//                               <span className="text-gray-600">Deuda total:</span>
//                               <span className="font-medium text-orange-600">{formatCurrency(clientData.totalDebt)}</span>
//                            </div>
//                            <hr />
//                            <div className="flex justify-between items-center">
//                               <span className="text-gray-600">Ratio deuda/ingreso:</span>
//                               <span className={`font-medium ${clientData.debtToIncomeRatio < 0.3 ? 'text-green-600' : 'text-yellow-600'}`}>
//                                  {(clientData.debtToIncomeRatio * 100).toFixed(1)}%
//                               </span>
//                            </div>
//                         </div>
//                      </div>

//                      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                         <h3 className="text-lg font-bold text-gray-900 mb-4">Elegibilidad</h3>
//                         <div className="space-y-3">
//                            <div className="flex items-center gap-3">
//                               {clientData.canRequestCredit ? (
//                                  <CheckCircle className="w-5 h-5 text-green-500" />
//                               ) : (
//                                  <AlertTriangle className="w-5 h-5 text-red-500" />
//                               )}
//                               <span className={clientData.canRequestCredit ? 'text-green-700' : 'text-red-700'}>
//                                  {clientData.canRequestCredit ? 'Elegible para créditos' : 'No elegible para créditos'}
//                               </span>
//                            </div>
//                            <div className="flex items-center gap-3">
//                               {clientData.canRequestInvestment ? (
//                                  <CheckCircle className="w-5 h-5 text-green-500" />
//                               ) : (
//                                  <AlertTriangle className="w-5 h-5 text-red-500" />
//                               )}
//                               <span className={clientData.canRequestInvestment ? 'text-green-700' : 'text-red-700'}>
//                                  {clientData.canRequestInvestment ? 'Elegible para inversiones' : 'No elegible para inversiones'}
//                               </span>
//                            </div>
//                         </div>
//                      </div>
//                   </div>
//                </div>
//             )}

//             {/* Panel de Transacciones */}
//             {activeTab === 'transactions' && (
//                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//                   <div className="p-6 border-b border-gray-200">
//                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                         <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                            <DollarSign className="w-6 h-6 text-orange-600" />
//                            Transacciones Recientes
//                         </h2>
//                         <div className="flex gap-2">
//                            <button
//                               onClick={() => setShowFilters(!showFilters)}
//                               className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
//                            >
//                               <Filter className="w-4 h-4" />
//                               Filtros
//                            </button>
//                            <div className="relative">
//                               <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                               <input
//                                  type="text"
//                                  placeholder="Buscar transacciones..."
//                                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                               />
//                            </div>
//                         </div>
//                      </div>
//                   </div>
//                   <div className="p-6">
//                      <div className="space-y-3">
//                         {transactions.map((transaction) => (
//                            <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
//                               <div className="flex items-center gap-4">
//                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
//                                     }`}>
//                                     {transaction.type === 'income' ? (
//                                        <ArrowUpRight className="w-5 h-5 text-green-600" />
//                                     ) : (
//                                        <ArrowDownRight className="w-5 h-5 text-red-600" />
//                                     )}
//                                  </div>
//                                  <div>
//                                     <p className="font-medium text-gray-900">{transaction.category}</p>
//                                     <p className="text-sm text-gray-600">{transaction.date}</p>
//                                  </div>
//                               </div>
//                               <div className="text-right">
//                                  <p className={`font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
//                                     {formatCurrency(Math.abs(transaction.amount))}
//                                  </p>
//                                  <div className="flex items-center gap-1">
//                                     {transaction.status === 'confirmed' ? (
//                                        <CheckCircle className="w-4 h-4 text-green-500" />
//                                     ) : (
//                                        <Clock className="w-4 h-4 text-yellow-500" />
//                                     )}
//                                     <span className="text-xs text-gray-500 capitalize">{transaction.status}</span>
//                                  </div>
//                               </div>
//                            </div>
//                         ))}
//                      </div>
//                   </div>
//                </div>
//             )}
//          </div>
//       </div>
//    );
// };

// export default FintechDashboard;