// import React from 'react';
// import { format } from "date-fns";


// import { cn } from "@/lib/utils";
// import { DollarSign, Clock } from "lucide-react";
// import { useDateStore } from '../../state';
// import { Label } from './ui/label';
// import { Input } from './ui/input';
// import { Badge } from './ui/badge';
// import { Skeleton } from './ui/skeleton';
// import { useCredits } from '../../actions/get-credits';


// function SecondSidebar() {
//   const { activeTimeFilter } = useDateStore();
//   const [searchQuery, setSearchQuery] = React.useState("");
//   const [selectedCredit, setSelectedCredit] = React.useState<string | null>(null);
//   const { data: creditsResponse, isLoading, isError, error } = useCredits();

//   const credits = creditsResponse?.results || [];

//   const filteredCredits = React.useMemo(() => {
//     return credits.filter((credit) => {
//       const matchesSearch =
//         searchQuery.toLowerCase() === "" ||
//         credit.user.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         credit.user.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         credit.description.toLowerCase().includes(searchQuery.toLowerCase());

//       if (!activeTimeFilter?.dateRange) return matchesSearch;

//       const creditDate = new Date(credit.created_at);
//       return (
//         creditDate >= activeTimeFilter.dateRange.from &&
//         creditDate <= activeTimeFilter.dateRange.to &&
//         matchesSearch
//       );
//     });
//   }, [credits, searchQuery, activeTimeFilter]);

//   return (
//     <div className="h-full flex flex-col bg-background">
//       <SidebarHeader 
//         title={activeTimeFilter?.displayTitle}
//         searchQuery={searchQuery}
//         onSearchChange={setSearchQuery}
//       />
//       <div className="flex-1 overflow-y-auto">
//         {isLoading ? (
//           <LoadingState />
//         ) : isError ? (
//           <ErrorState message={error?.message} />
//         ) : filteredCredits.length === 0 ? (
//           <EmptyState searchQuery={searchQuery} />
//         ) : (
//           filteredCredits.map((credit) => (
//             <CreditCard
//               key={credit.uid}
//               credit={credit}
//               isSelected={selectedCredit === credit.uid}
//               onSelect={() => setSelectedCredit(credit.uid)}
//             />
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// interface SidebarHeaderProps {
//   title?: string;
//   searchQuery: string;
//   onSearchChange: (value: string) => void;
// }

// const SidebarHeader: React.FC<SidebarHeaderProps> = ({
//   title,
//   searchQuery,
//   onSearchChange
// }) => (
//   <div className="border-b p-4">
//     <div className="flex w-full items-center justify-between">
//       <h2 className="text-base font-medium text-foreground truncate">
//         {title || 'Todos los créditos'}
//       </h2>
//       <Label className="flex items-center gap-2 text-sm">
//         <span>Mora</span>
//         <Switch className="shadow-none" />
//       </Label>
//     </div>
//     <Input
//       className="mt-2"
//       placeholder="Buscar crédito..."
//       value={searchQuery}
//       onChange={(e) => onSearchChange(e.target.value)}
//     />
//   </div>
// );

// interface CreditCardProps {
//   credit: Credit;
//   isSelected: boolean;
//   onSelect: () => void;
// }

// const CreditCard: React.FC<CreditCardProps> = ({ credit, isSelected, onSelect }) => {
//   const isOverdue = new Date(credit.first_date_payment) < new Date();
//   const progressPercentage = ((parseFloat(credit.total_abonos) / parseFloat(credit.price)) * 100).toFixed(0);

//   return (
//     <div
//       className={cn(
//         "flex flex-col gap-2 border-b p-4 hover:bg-accent/50 cursor-pointer transition-colors",
//         isSelected && "bg-accent"
//       )}
//       onClick={onSelect}
//     >
//       {/* Header Section */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-2">
//           <div
//             className={cn(
//               "h-2 w-2 rounded-full transition-colors",
//               isOverdue ? "bg-destructive" : "bg-primary"
//             )}
//           />
//           <div className="flex flex-col">
//             <span className="font-medium truncate max-w-[180px]">
//               {credit.user.first_name} {credit.user.last_name}
//             </span>
//             {credit.user.label && (
//               <span className="text-xs text-muted-foreground truncate">
//                 {credit.user.label}
//               </span>
//             )}
//           </div>
//         </div>
//         <div className="flex flex-col items-end">
//           <Badge 
//             variant={credit.state === "pending" ? "secondary" : "default"}
//             className="capitalize"
//           >
//             {credit.state}
//           </Badge>
//           <span className="text-xs text-muted-foreground mt-1">
//             {format(new Date(credit.created_at), "dd/MM/yy")}
//           </span>
//         </div>
//       </div>

//       {/* Financial Information */}
//       <div className="grid gap-2 mt-1">
//         <div className="flex items-center justify-between p-2 rounded-md bg-accent/20">
//           <div className="flex items-center gap-2">
//             <DollarSign className="h-4 w-4 text-muted-foreground" />
//             <div className="flex flex-col">
//               <span className="text-sm">Total / Cuota</span>
//               <span className="font-medium">
//                 ${parseFloat(credit.price).toFixed(2)} / ${parseFloat(credit.installment_value).toFixed(2)}
//               </span>
//             </div>
//           </div>
//           <div className="text-right">
//             <span className="text-xs text-muted-foreground block">Pendiente</span>
//             <span className="font-medium">${parseFloat(credit.pending_amount).toFixed(2)}</span>
//           </div>
//         </div>

//         <div className="flex items-center justify-between p-2 rounded-md bg-accent/20">
//           <div className="flex items-center gap-2">
//             <Clock className="h-4 w-4 text-muted-foreground" />
//             <div className="flex flex-col">
//               <span className="text-xs text-muted-foreground">Progreso</span>
//               <span className="font-medium">{progressPercentage}%</span>
//             </div>
//           </div>
//           <div className="text-right">
//             <span className="text-xs text-muted-foreground block">Días</span>
//             <span className="font-medium">{credit.credit_days}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const LoadingState = () => (
//   <div className="p-4 space-y-4">
//     {[...Array(5)].map((_, i) => (
//       <div key={i} className="space-y-3">
//         <Skeleton className="h-4 w-3/4" />
//         <Skeleton className="h-4 w-1/2" />
//         <Skeleton className="h-4 w-1/4" />
//       </div>
//     ))}
//   </div>
// );

// const ErrorState = ({ message }: { message?: string }) => (
//   <div className="flex flex-col items-center justify-center h-[200px] p-4 text-center">
//     <span className="text-destructive font-medium mb-2">Error al cargar los créditos</span>
//     <span className="text-sm text-muted-foreground">{message || 'Por favor, intenta de nuevo más tarde'}</span>
//   </div>
// );

// const EmptyState = ({ searchQuery }: { searchQuery: string }) => (
//   <div className="flex flex-col items-center justify-center h-[200px] p-4 text-center">
//     {searchQuery ? (
//       <>
//         <span className="font-medium mb-2">No se encontraron resultados</span>
//         <span className="text-sm text-muted-foreground">
//           No hay créditos que coincidan con "{searchQuery}"
//         </span>
//       </>
//     ) : (
//       <>
//         <span className="font-medium mb-2">No hay créditos</span>
//         <span className="text-sm text-muted-foreground">
//           No se encontraron créditos en este período
//         </span>
//       </>
//     )}
//   </div>
// );

// export default SecondSidebar;