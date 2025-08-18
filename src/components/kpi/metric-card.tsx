'use client';

import React from 'react';
import { cn, formatPercentage } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface MetricCardProps {
  title: string;
  value: number;
  icon: React.ReactElement;  
  percentageChange: number;
  progress?: number;
  prefix?: string;
  suffix?: string;
  description?: string;
}

export default function MetricCard({
  title,
  value,
  icon,
  percentageChange = 0,
  progress = 0,
  prefix = '$',
  suffix = '',
  description = 'del mes pasado'
}: MetricCardProps) {

   const safeValue = typeof value === 'number' ? value : 0;
  
  const formattedValue = new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeValue);

  const IconComponent = React.cloneElement(icon, {
    className: cn(
      icon.props.className || '',
      'text-muted-foreground'
    )
  });

  return (
    <Card className="border-none drop-shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        {IconComponent}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {prefix}{formattedValue}{suffix}
        </div>
        

        <p className={cn(
          "text-xs",
          percentageChange > 0 ? "text-muted-foreground" : "text-muted-foreground",
        )}>
          {percentageChange > 0 ? '+' : ''}{formatPercentage(percentageChange)} {description}
        </p>
        {/* <p className={cn(
          "text-xs",
          percentageChange > 0 ? "text-muted-foreground" : "text-destructive",
        )}>
          {percentageChange > 0 ? '+' : ''}{formatPercentage(percentageChange)} {description}
        </p> */}

        {/* <div className={cn(
          "w-full h-1 rounded-full",
          percentageChange > 0 ? "bg-primary/20" : "bg-destructive/20"
        )}>
          <div
            className={cn(
              "h-full rounded-full transition-all",
              percentageChange > 0 ? "bg-primary" : "bg-destructive"
            )}
            style={{ width: `${progress}%` }}
          />
        </div> */}

      </CardContent>
    </Card>
  );
}