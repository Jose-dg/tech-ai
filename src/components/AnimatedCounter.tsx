'use client'

import CountUp from 'react-countup';

export default function AnimaatedCounter ( { amount }: { amount: number }) {
   return (
      <CountUp
         decimals={2}
         decimal=","
         prefix="$"
         end={amount}
      />
   )
}