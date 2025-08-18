"use client";

import { useState } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Input } from "@/components/ui/input";

import { FaArrowRight } from "react-icons/fa6"

function DataCard({ row }: { row: any }) {
  return (
    <div className="p-3 mb-3 bg-white shadow-md rounded-lg">
      {/* Nombre del cliente y valor/valor final */}
      <div className="flex justify-between items-center mb-1">
        <div>
          <h3 className="text-xl font-semibold truncate">{row.getValue("name")}</h3>
          <p className="text-xs text-gray-500 mb-1">{row.getValue("created_at")}</p>
        </div>
        <div className="text-sm font-semibold flex items-center space-x-1">
          <span>{row.getValue("cost")}</span>
          <FaArrowRight className="w-4 h-4 text-gray-500" />
          <span>{row.getValue("price")}</span>
        </div>
      </div>
          
      {/* Estado, Tipo de Crédito, Número de Cuotas */}
      <div className="flex justify-between items-center mb-1 text-gray-700">
        <div className="flex flex-col items-center">
          <span className="font-sm text-gray-600">{row.getValue("state")}</span>
          <span className="font-sm text-gray-600">{row.getValue("pending_amount")}</span>
        </div>
        <span className="font-normal text-gray-600">{row.getValue("credit_type")}</span>
        
        {/* <p>
          Cuotas: <span className="font-normal text-gray-600">{row.getValue("installment_number")}</span>
        </p> */}
      </div>
      
      {/* Descripción */}
      <p className="mt-2 text-sm text-gray-600">{row.getValue("description")}</p>
    </div>
  );
}


// function DataCard({ row }: { row: any }) {
//   return (
//     <div className="p-4 mb-4 bg-white shadow rounded-md">
//       <div className="grid grid-cols-4 gap-4 items-center mb-2">
//         <h3 className="text-lg font-bold col-span-2 truncate">{row.getValue("name")}</h3>
//         <div className="col-start-4 text-right">
//           <span className="text-sm font-medium">{row.getValue("cost")}</span>
//           <ArrowRightIcon className="inline-block w-4 h-4 mx-1" />
//           <span className="text-sm font-medium">{row.getValue("price")}</span>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-4 gap-4 mb-2">
//         <p className="text-xs text-gray-500 col-span-2">{row.getValue("created_at")}</p>
//       </div>
      
//       <div className="h-4"></div>
      
//       <div className="grid grid-cols-4 gap-4">
//         <p className="text-xs font-medium col-span-2">
//           Estado: <span className="font-normal">{row.getValue("state")}</span>
//         </p>
//         <p className="text-xs font-medium">
//           <span className="font-normal">{row.getValue("credit_type")}</span>
//         </p>
//         <p className="text-xs font-medium">
//           Abonos: <span className="font-normal">{row.getValue("installment_number")}</span>
//         </p>
//       </div>
      
//       <p className="mt-2 text-sm text-gray-600">{row.getValue("description")}</p>
//     </div>
//   )
// }


// function DataCard({ row }: { row: any }) {
//   return (
//     <div className="p-4 mb-4 bg-white shadow rounded-md">
//       <h3 className="text-lg font-bold">{row.getValue("name")}</h3>
//       <p><strong>Fecha:</strong> {row.getValue("created_at")}</p>
//       <p><strong>Stado:</strong> {row.getValue("state")}</p>
//       <p><strong>Tipo:</strong> {row.getValue("credit_type")}</p>
//       <p><strong>Valor:</strong> {row.getValue("cost")}</p>
//       <p><strong>Pagado:</strong> {row.getValue("total_abonos")}</p>
//       <p><strong>Pendinte:</strong> {row.getValue("pending_amount")}</p>
//       <p><strong>Abonos:</strong> {row.getValue("installment_number")}</p>
//       <p><strong>Descripción:</strong> {row.getValue("description")}</p>
//     </div>
//   );
// }

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey: string;
  searchKey2: string;
  searchKey3: string;
}

export function DataTable<TData, TValue>({
  columns,
  data = [],
  searchKey,
  searchKey2,
  searchKey3,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
  });

  return (
    <div>
      <div className="flex flex-col items-center py-0 space-y-2">
        <Input
          placeholder="Buscar por nombre"
          value={(table.getColumn(searchKey)?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn(searchKey)?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <Input
          placeholder="Buscar por producto"
          value={
            (table.getColumn(searchKey2)?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn(searchKey2)?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <Input
          placeholder="Buscar por identificador"
          value={
            (table.getColumn(searchKey3)?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn(searchKey3)?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
      </div>

      {/* Vista de tabla para pantallas grandes */}
      <div className="hidden md:block rounded-md border mt-2">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Vista de tarjetas para pantallas pequeñas */}
      <div className="block md:hidden">
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <DataCard key={row.id} row={row} />
          ))
        ) : (
          <div className="p-4">No results.</div>
        )}
      </div>
    </div>
  );
}


// "use client";

// import { useState } from "react"
// import {
//   ColumnDef,
//   ColumnFiltersState,
//   flexRender,
//   getCoreRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   useReactTable,
// } from "@tanstack/react-table"

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"

// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[]
//   data: TData[],
//   searchKey: string;
//   searchKey2: string;
//   searchKey3: string;
// }

// export function DataTable<TData, TValue>({
//   columns,
//   data = [],
//   searchKey,
//   searchKey2,
//   searchKey3
// }: DataTableProps<TData, TValue>) {

//   const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     // getPaginationRowModel: getPaginationRowModel(),
//     onColumnFiltersChange: setColumnFilters,
//     getFilteredRowModel: getFilteredRowModel(),
//     state: {
//       columnFilters,
//     }
//   });

//   return (
//     <div>
//       <div className="flex items-center py-2 space-x-2">
        
//         <Input
//           placeholder="Search by name"
//           value={(table.getColumn(searchKey)?.getFilterValue() as string) ?? ""}
//           onChange={(event) =>
//             table.getColumn(searchKey)?.setFilterValue(event.target.value)
//           }
//           className="max-w-sm"
//         />
//         <Input
//           placeholder="Search by product"
//           value={(table.getColumn(searchKey2)?.getFilterValue() as string) ?? ""}
//           onChange={(event) =>
//             table.getColumn(searchKey2)?.setFilterValue(event.target.value)
//           }
//           className="max-w-sm"
//         />
//         <Input
//           placeholder="Search by enterprise"
//           value={(table.getColumn(searchKey3)?.getFilterValue() as string) ?? ""}
//           onChange={(event) =>
//             table.getColumn(searchKey3)?.setFilterValue(event.target.value)
//           }
//           className="max-w-sm"
//         />
//       </div>
//       <div className="rounded-md border">
//         <Table>
//           <TableHeader>
//             {table.getHeaderGroups().map((headerGroup) => (
//               <TableRow key={headerGroup.id}>
//                 {headerGroup.headers.map((header) => {
//                   return (
//                     <TableHead key={header.id}>
//                       {header.isPlaceholder
//                         ? null
//                         : flexRender(
//                             header.column.columnDef.header,
//                             header.getContext()
//                           )}
//                     </TableHead>
//                   )
//                 })}
//               </TableRow>
//             ))}
//           </TableHeader>
//           <TableBody>
//             {table.getRowModel().rows?.length ? (
//               table.getRowModel().rows.map((row) => (
//                 <TableRow
//                   key={row.id}
//                   data-state={row.getIsSelected() && "selected"}
//                 >
//                   {row.getVisibleCells().map((cell) => (
//                     <TableCell key={cell.id}>
//                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={columns.length} className="h-24 text-center">
//                   Loading...
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </div>

//     </div>
//   )
// }
