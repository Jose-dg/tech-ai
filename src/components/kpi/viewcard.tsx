'use client';

import React from 'react';
import { VariantProps, cva } from 'class-variance-authority';

import { cn, formatPercentage } from '@/lib/utils';

import { DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CountUp } from '../count-up';

const boxVariant = cva(
  "rounded-md p-3",
  {
    variants: {
      variant: {
        default: "bg-primary/20",
        success: "bg-emerald-500/20",
        danger: "bg-rose-500/20",
        warning: "bg-yellow-500/20",
        negative: "bg-destructive/20"
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const iconVariant = cva(
  "w-4 h-4",
  {
    variants: {
      variant: {
        default: "text-primary",
        success: "text-emerald-500",
        danger: "text-rose-500",
        warning: "text-yellow-500",
        negative: "text-destructive"
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

type BoxVariants = VariantProps<typeof boxVariant>;

interface RevenueCardProps extends BoxVariants {
  value?: number;
  percentageChange?: number;
}

export default function RevenueCard({
  value = 45231.89,
  variant = "default",
  percentageChange = 20.1,
}: RevenueCardProps) {
  // Determinar la variante basada en el porcentaje de cambio
  const dynamicVariant = percentageChange >= 0 ? "default" : "negative";
  
  return (
    <Card className="border-none drop-shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Total de Ingresos
        </CardTitle>
        <DollarSign className={cn(iconVariant({ variant: dynamicVariant }))} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          <CountUp 
            start={0} 
            end={value} 
            decimals={2} 
            decimalPlaces={2} 
            prefix="$" 
          />
        </div>
        <p className={cn(
          "text-xs text-muted-foreground",
          percentageChange > 0 && "text-primary",
          percentageChange < 0 && "text-destructive"
        )}>
          {formatPercentage(percentageChange)} del mes pasado
        </p>
      </CardContent>
    </Card>
  );
}