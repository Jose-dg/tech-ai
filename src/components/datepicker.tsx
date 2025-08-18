'use client';

import * as React from "react";
import { CalendarIcon } from "@radix-ui/react-icons";
import { format, addDays } from "date-fns"; // Import addDays for date manipulation
import { DateRange, SelectRangeEventHandler } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDateStore } from "../../state";

export function DatePickerWithRange({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  const { dateRange, setDateRange } = useDateStore();
  const { from, to } = dateRange;

  // Set default values for from and to
  const today = new Date();
  const tomorrow = addDays(today, 1);

  const handleDateSelect: SelectRangeEventHandler = (newDateRange) => {
    if (newDateRange && newDateRange.from !== undefined) {
      setDateRange({
        from: newDateRange.from,
        to: newDateRange.to ?? null,
      });
    }
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            size="sm"
            className={cn(
              "w-[300px] justify-start text-left font-normal",
              !from && !to && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {from && to ? (
              <>
                {format(from, "LLL dd, y")} - {format(to, "LLL dd, y")}
              </>
            ) : (
              // <span>Pick a date range</span>
              <span>Today</span>
            )}
          </Button>
        </PopoverTrigger>
        {/* <PopoverContent className="w-auto p-0" align="start"> */}
        
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={from ?? today}
            selected={{ from: from ?? today, to: to ?? tomorrow }}
            onSelect={handleDateSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

// "use client";

// import * as React from "react";
// import { CalendarIcon } from "@radix-ui/react-icons";
// import { format } from "date-fns";
// import { DateRange, SelectRangeEventHandler } from "react-day-picker";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { useDateStore } from "@/state";

// export function DatePickerWithRange({
//   className,
// }: React.HTMLAttributes<HTMLDivElement>) {
//   const { dateRange, setDateRange } = useDateStore();
//   const { from, to } = dateRange;

//   const handleDateSelect: SelectRangeEventHandler = (newDateRange) => {
//     if (newDateRange && newDateRange.from !== undefined) {
//       setDateRange({
//         from: newDateRange.from,
//         to: newDateRange.to !== undefined ? newDateRange.to : undefined,
//       });
//     }
//   };

//   return (
//     <div className={cn("grid gap-2", className)}>
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button
//             id="date"
//             variant={"outline"}
//             className={cn(
//               "w-[300px] justify-start text-left font-normal",
//               !from && !to && "text-muted-foreground"
//             )}
//           >
//             <CalendarIcon className="mr-2 h-4 w-4" />
//             {from && to ? (
//               <>
//                 {format(from, "LLL dd, y")} - {format(to, "LLL dd, y")}
//               </>
//             ) : (
//               <span>Pick a date range</span>
//             )}
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto p-0" align="start">
//           <Calendar
//             initialFocus
//             mode="range"
//             defaultMonth={from ?? new Date()}
//             selected={{ from, to }}
//             onSelect={handleDateSelect}
//             numberOfMonths={2}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }