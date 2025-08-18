'use client';

import { useEffect, useState } from 'react';
import { CreditCard } from 'lucide-react';


import { Kpi } from '@/components/ui/kpi';
// import getCreditsStats from '../../actions/get-credits-stats';


export default function CreditsKPI() {
   const [totalCredits, setTotalCredits] = useState<number | null>(null);
   const [totalAmount, setTotalAmount] = useState<number | null>(null);
   const [activeCredits, setActiveCredits] = useState<number | null>(null);
   const [defaultedCredits, setDefaultedCredits] = useState<number | null>(null);

   // useEffect(() => {
   //    const fetchData = async () => {
   //       const statsData = await getCreditsStats();

   //       if (statsData) {
   //          setTotalCredits(statsData.total_credits);
   //          setTotalAmount(statsData.total_amount);
   //          setActiveCredits(statsData.active_credits);
   //          setDefaultedCredits(statsData.defaulted_credits);
   //       }
   //    };

   //    fetchData();
   // }, []);

   const creditsContent = totalCredits ?? 0;
   const amountContent = totalAmount ?? 0;
   const activeContent = activeCredits ?? 0;
   const defaultedContent = defaultedCredits ?? 0;

   // Calcular porcentaje de créditos activos vs total
   const activePercentage = creditsContent > 0 ? (activeContent / creditsContent * 100) : 0;
   
   // Calcular porcentaje de créditos en mora vs total
   const defaultedPercentage = creditsContent > 0 ? (defaultedContent / creditsContent * 100) : 0;

   return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <Kpi 
            title="Total Credits" 
            icon={CreditCard} 
            amount={creditsContent} 
            count={activeContent} 
            text="active credits." 
            progressPercentage={activePercentage} 
            showDecimals={false}
         />
         <Kpi 
            title="Total Amount" 
            icon={CreditCard} 
            amount={amountContent} 
            count={defaultedContent} 
            text="in default." 
            progressPercentage={defaultedPercentage} 
            showDecimals={true}
         />
      </div>
   );
} 