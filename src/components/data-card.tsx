'use client';

import React from 'react';
import { VariantProps, cva } from 'class-variance-authority';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { cn, formatPercentage } from '@/lib/utils';
import { CountUp } from './count-up';

const boxVariant = cva(
  "rounded-md p-3",
  {
    variants: {
      variant: {
        default: "bg-blue-500/20",
        success: "bg-emerald-500/20",
        danger: "bg-rose-500/20",
        warning: "bg-yellow-500/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const iconVariant = cva(
  "w-6 h-6",
  {
    variants: {
      variant: {
        default: "text-blue-500",
        success: "text-emerald-500",
        danger: "text-rose-500",
        warning: "text-yellow-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

type BoxVariants = VariantProps<typeof boxVariant>;

interface DataCardProps extends BoxVariants {
  icon: React.ReactNode;
  title: string;
  value?: number;
  dateRange: string;
  percentageChange?: number;
}

export default function DataCard({
  icon,
  title,
  value = 0,
  variant,
  dateRange,
  percentageChange = 0,
}: DataCardProps) {
  const params = useSearchParams();
  const to = params.get("to");

  // Clonar el ícono y aplicar el color basado en el `variant`
  const StyledIcon = React.cloneElement(icon as React.ReactElement, {
    className: cn((icon as React.ReactElement).props.className, iconVariant({ variant }))
  });

  return (
    <Card className="border-none drop-shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between gap-x-4">
        <div className="space-y-2">
          <CardTitle className="text-2xl line-clamp-1">{title}</CardTitle>
          {/* <CardDescription>{dateRange}</CardDescription> */}
          {/* <CardDescription></CardDescription> */}
        </div>
        <div className={cn("shrink-0", boxVariant({ variant }))}>
          {StyledIcon}  {/* Renderizamos el ícono con el estilo adecuado */}
        </div>
      </CardHeader>
      <CardContent>
        <h1 className="font-bold text-2xl mb-2 line-clamp-1 break-all">
          <CountUp start={0} end={value} decimals={2} decimalPlaces={2} />
        </h1>
        <p
          className={cn(
            "text-muted-foreground text-sm line-clamp-1",
            percentageChange > 0 && "text-emerald-500",
            percentageChange < 0 && "text-rose-500"
          )}
        >
          {formatPercentage(percentageChange)} from last period
        </p>
      </CardContent>
    </Card>
  );
}

