'use client';

import { useEffect, useState } from 'react';
import { LineChart } from 'lucide-react';

// import { getRangeSales } from '@/actions/get-range-sales';
import { Kpi } from '@/components/ui/kpi';
// import { useDateStore } from '@/state';
// import { getTodaySales } from '@/actions/get-today-day';

export default function SalesKPI() {
   // const { dateRange } = useDateStore();
   // const { from, to } = dateRange;

   const [daySales, setDaySales] = useState<number | null>(null);
   const [salesCount, setSalesCount] = useState<number | null>(null);

   // useEffect(() => {
   //    const fetchData = async () => {
   //       let daySalesData;

   //       if (from && to) {
   //          daySalesData = await getRangeSales({ from, to });
   //       } else {
   //          daySalesData = await getTodaySales();
   //       }

   //       if (daySalesData) {
   //          setDaySales(daySalesData.total_sales);
   //          setSalesCount(daySalesData.total_orders);
   //       }
   //    };

   //    fetchData();
   // }, [from, to]);

   const salesContent = daySales ?? 0;
   const countSales = salesCount ?? 0;

   const target = 5000000;
   let progressPercentage = salesContent ? (salesContent / target * 100) : 0;

   if (salesContent > target) {
      progressPercentage = 100;
   }

   return (
      <>
         <Kpi title="Sales" icon={LineChart} amount={salesContent} count={countSales} text="orders in range." progressPercentage={progressPercentage} showDecimals={false}/>
      </>
   );
} 