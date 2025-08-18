'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { DateRange } from 'react-day-picker'

interface InsightsContextType {
  dateRange: DateRange | undefined
  setDateRange: (range: DateRange | undefined) => void
  isDateRangeSet: boolean
}

const InsightsContext = createContext<InsightsContextType | undefined>(undefined)

export function InsightsProvider({ children }: { children: ReactNode }) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)

  const isDateRangeSet = !!dateRange?.from && !!dateRange?.to

  return (
    <InsightsContext.Provider value={{
      dateRange,
      setDateRange,
      isDateRangeSet
    }}>
      {children}
    </InsightsContext.Provider>
  )
}

export function useInsights() {
  const context = useContext(InsightsContext)
  if (context === undefined) {
    throw new Error('useInsights must be used within an InsightsProvider')
  }
  return context
}

