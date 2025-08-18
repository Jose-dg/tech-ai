'use client'

import { Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useInsights } from "../context/insights-context"

interface DateRangePickerProps {
  onDateChange?: (range: DateRange | undefined) => void
  className?: string
}

export function DateRangePicker({ onDateChange, className }: DateRangePickerProps) {
  const { dateRange, setDateRange } = useInsights()

  const handleDateChange = (newDate: DateRange | undefined) => {
    setDateRange(newDate)
    onDateChange?.(newDate)
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[200px] sm:w-[260px] justify-start text-left font-normal h-8 text-xs sm:text-sm",
              !dateRange && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            {dateRange?.from ? (
              dateRange.to ? (
                <>
                  <span className="hidden sm:inline">
                    {format(dateRange.from, "LLL dd, y", { locale: es })} -{" "}
                    {format(dateRange.to, "LLL dd, y", { locale: es })}
                  </span>
                  <span className="sm:hidden">
                    {format(dateRange.from, "dd/MM", { locale: es })} -{" "}
                    {format(dateRange.to, "dd/MM", { locale: es })}
                  </span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">
                    {format(dateRange.from, "LLL dd, y", { locale: es })}
                  </span>
                  <span className="sm:hidden">
                    {format(dateRange.from, "dd/MM", { locale: es })}
                  </span>
                </>
              )
            ) : (
              <span className="truncate">Seleccionar fechas</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={dateRange?.from}
            selected={dateRange}
            onSelect={handleDateChange}
            numberOfMonths={2}
            locale={es}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
