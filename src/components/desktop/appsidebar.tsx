
// export default function AppSidebar({
//     credits,
//     isLoading,
//     user,
//     ...props
//   }: React.ComponentProps<typeof Sidebar> & {
//     credits: Credit[];
//     isLoading: boolean;
//     user: {
//       name: string;
//       email: string;
//       avatar: string;
//     };
//   }) {
//     const { activeTimeFilter, setActiveTimeFilter } = useDateStore();
//     const { setOpen } = useSidebar();
//     const [searchQuery, setSearchQuery] = React.useState("");
//     const [selectedCredit, setSelectedCredit] = React.useState<string | null>(
//       null
//     );
  
//     React.useEffect(() => {
//       if (!activeTimeFilter) {
//         const defaultFilter = timeFilters[0];
//         setActiveTimeFilter(defaultFilter);
//       }
//     }, [activeTimeFilter, setActiveTimeFilter]);
  
//     const filteredCredits = React.useMemo(() => {
//       if (!credits) return [];
  
//       return credits.filter((credit) => {
//         const matchesSearch =
//           searchQuery.toLowerCase() === "" ||
//           credit.user.first_name
//             .toLowerCase()
//             .includes(searchQuery.toLowerCase()) ||
//           credit.user.last_name
//             .toLowerCase()
//             .includes(searchQuery.toLowerCase()) ||
//           credit.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           credit.user.label?.name
//             ?.toLowerCase()
//             .includes(searchQuery.toLowerCase());
  
//         if (!activeTimeFilter?.dateRange) return matchesSearch;
  
//         const creditDate = new Date(credit.created_at);
//         return (
//           creditDate >= activeTimeFilter.dateRange.from &&
//           creditDate <= activeTimeFilter.dateRange.to &&
//           matchesSearch
//         );
//       });
//     }, [credits, searchQuery, activeTimeFilter]);
  
//     const CreditCardItem = ({
//       credit,
//       isSelected,
//     }: {
//       credit: Credit;
//       isSelected: boolean;
//     }) => {
//       return (
//         <div
//           className={cn(
//             "flex flex-col gap-1 border-b p-4 last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer transition-colors",
//             isSelected && "bg-sidebar-accent text-sidebar-accent-foreground"
//           )}
//           onClick={(e) => {
//             e.preventDefault();
//             setSelectedCredit(credit.uid);
//           }}
//         >
//           <div className="flex w-full justify-between gap-2">
//             <span>
//               {credit.user.first_name} {credit.user.last_name}
//             </span>
//             <span>{new Date(credit.created_at).toLocaleDateString()}</span>
//           </div>
//           <span className="font-medium">
//             {credit.user.label ? credit.user.label.name : "Crédito Personal"}
//           </span>
//           <span className="line-clamp-2 w-[260px] whitespace-break-spaces text-xs text-muted-foreground">
//             Crédito de ${parseFloat(credit.price).toFixed(2)} con el saldo
//             pendiente es de ${parseFloat(credit.pending_amount).toFixed(2)}.
//           </span>
  
//           <div className="flex items-center justify-between pl-4 mt-1">
//             <div className="flex items-center gap-2">
//               <DollarSign className="h-4 w-4 text-muted-foreground" />
//               <div className="flex flex-col">
//                 <span className="text-sm font-medium">
//                   ${parseFloat(credit.price).toFixed(2)}
//                 </span>
//               </div>
//             </div>
//             {/* <button
//               className="text-xs text-primary hover:underline"
//               onClick={(e) => {
//                 e.stopPropagation(); // Evita seleccionar la tarjeta completa
//                 onRegisterPayment(credit);
//               }}
//             >
//               Registrar abono
//             </button> */}
//           </div>
//         </div>
//       );
//     };
  
//     return (
//       <Sidebar
//         collapsible="icon"
//         className="overflow-hidden [&>[data-sidebar=sidebar]]:flex-row"
//         {...props}
//       >
//         <Sidebar
//           collapsible="none"
//           className="!w-[calc(var(--sidebar-width-icon)_+_1px)] border-r"
//         >
//           <SidebarHeader>
//             <SidebarMenu>
//               <SidebarMenuItem>
//                 <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
//                   <a href="#">
//                     <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
//                       <Command className="size-4" />
//                     </div>
//                     <div className="grid flex-1 text-left text-sm leading-tight">
//                       <span className="truncate font-semibold">Filtros</span>
//                       <span className="truncate text-xs">Temporales</span>
//                     </div>
//                   </a>
//                 </SidebarMenuButton>
//               </SidebarMenuItem>
//             </SidebarMenu>
//           </SidebarHeader>
//           <SidebarContent>
//             <SidebarGroup>
//               <SidebarGroupContent className="px-1.5 md:px-0">
//                 <SidebarMenu>
//                   {timeFilters.map((filter) => (
//                     <SidebarMenuItem key={filter.value}>
//                       <SidebarMenuButton
//                         tooltip={{
//                           children: filter.title,
//                           hidden: false,
//                         }}
//                         onClick={() => {
//                           setActiveTimeFilter(filter);
//                           setOpen(true);
//                         }}
//                         isActive={activeTimeFilter?.value === filter.value}
//                         className="px-2.5 md:px-2"
//                       >
//                         <filter.icon />
//                         <span>{filter.title}</span>
//                       </SidebarMenuButton>
//                     </SidebarMenuItem>
//                   ))}
//                 </SidebarMenu>
//               </SidebarGroupContent>
//             </SidebarGroup>
//           </SidebarContent>
//           <SidebarFooter>
//             {/* <NavUser user={data.user} /> */}
//             <NavUser user={user} />
//           </SidebarFooter>
//         </Sidebar>
  
//         <Sidebar collapsible="none" className="hidden flex-1 md:flex">
//           <SidebarHeader className="gap-3.5 border-b p-4">
//             <div className="flex w-full items-center justify-between">
//               <div className="text-base font-medium text-foreground truncate">
//                 {activeTimeFilter?.displayTitle}
//               </div>
//               <Label className="flex items-center gap-2 text-sm">
//                 <span>Mora</span>
//                 <Switch className="shadow-none" />
//               </Label>
//             </div>
//             <SidebarInput
//               placeholder="Buscar crédito..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </SidebarHeader>
//           <SidebarContent>
//             <SidebarGroup className="px-0">
//               <SidebarGroupContent>
//                 <div className="flex flex-col divide-y">
//                   {filteredCredits.map((credit) => (
//                     <CreditCardItem
//                       key={credit.uid}
//                       credit={credit}
//                       isSelected={selectedCredit === credit.uid}
//                     />
//                   ))}
//                 </div>
//               </SidebarGroupContent>
//             </SidebarGroup>
//           </SidebarContent>
//         </Sidebar>
//       </Sidebar>
//     );
//   }
  
  