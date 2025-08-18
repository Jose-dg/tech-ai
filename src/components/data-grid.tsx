// 'use client'

// import { FaArrowDown, FaArrowTrendUp, FaPiggyBank } from "react-icons/fa6";
// import { FaRegCalendarCheck } from "react-icons/fa";
// import { BsDatabaseFillAdd } from "react-icons/bs";
// import DataCard from "./data-card";
// import { useEffect, useState } from "react";
// import { getFinanceSummary } from "@/actions/get-summary";
// import { useDateStore } from "../../state";
// import { format } from "date-fns";

// export default function DataGrid() {
//   const [financeData, setFinanceData] = useState({
//     current: { income: 0, expense: 0, remaining: 0, loans: 0, new_loans: 0, earnings: 0, receivables: 0 },
//     change: { income_change: 0, expense_change: 0, remaining_change: 0, loans_change: 0, new_loans_change: 0, earnings_change: 0, receivables_change: 0 },
//   });

//   const [loading, setLoading] = useState(true);
//   const { dateRange } = useDateStore();
//   const { from, to } = dateRange;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
        
//         setLoading(true);

//         if (from && to) {
//           const startDate = from.toISOString().split('T')[0];
//           const endDate = to.toISOString().split('T')[0];
//           const periodicityDays = 30; 

//           const data = await getFinanceSummary(startDate, endDate, periodicityDays);
//           setFinanceData(data);
//         }
//       } catch (error) {
//         console.error('Error fetching finance data:', error);
//       }
//     };

//     fetchData();
//   }, [dateRange]); 

//   if (!financeData) return <p>Loading...</p>;

//   const { current, change } = financeData;

//   const formattedDateRange = from && to ? `${format(from, "dd-MM-yyyy")} - ${format(to, "dd-MM-yyyy")}` : "Select a date range";

//   return (
//     <div className="grid grid-cols-1 px-2 lg:grid-cols-5 gap-8 pb-2 mb-8">
//       <DataCard
//         title="Créditos"
//         value={current.loans}
//         percentageChange={change.loans_change}
//         icon={<BsDatabaseFillAdd className="w-6 h-6" />}
//         variant={change.loans_change < 0 ? 'danger' : 'success'}
//         dateRange={formattedDateRange}
//       />
//       <DataCard
//         title="Beneficios"
//         value={current.earnings}
//         percentageChange={change.earnings_change}
//         icon={<FaPiggyBank className="w-6 h-6" />}
//         variant={change.remaining_change < 0 ? 'danger' : 'success'}
//         dateRange={formattedDateRange}
//       />
//       <DataCard
//         title="Remaining"
//         value={current.remaining}
//         percentageChange={change.remaining_change}
//         icon={<FaPiggyBank className="w-6 h-6" />}
//         variant={change.remaining_change < 0 ? 'danger' : 'success'}
//         dateRange={formattedDateRange}
//       />
//       <DataCard
//         title="Cartera"
//         value= {current.receivables}
//         percentageChange={-27} // Placeholder value
//         icon={<FaRegCalendarCheck className="w-6 h-6" />}
//         variant="danger"
//         dateRange={formattedDateRange}
//       /> 
//       <DataCard
//         title="Ingresos"
//         value={current.income}
//         percentageChange={change.income_change}
//         icon={<FaArrowTrendUp className="w-6 h-6" />}
//         variant={change.income_change < 0 ? 'danger' : 'success'}
//         dateRange={formattedDateRange}
//       />
//       <DataCard
//         title="Gastos"
//         value={current.expense}
//         percentageChange={change.expense_change}
//         icon={<FaArrowDown className="w-6 h-6" />}
//         variant={change.expense_change > 0 ? 'danger' : 'success'}
//         dateRange={formattedDateRange}
//       />

//       <DataCard
//         title="First time Loans"
//         value={current.new_loans}
//         percentageChange={change.new_loans_change}
//         icon={<FaArrowTrendUp className="w-6 h-6" />}
//         variant={change.new_loans_change < 0 ? 'danger' : 'success'}
//         dateRange="12-12-2023 - 10-12-2024"
//       />

//     </div>
//   );
// }

