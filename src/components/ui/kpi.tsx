import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "./progress";
import { cn } from '@/lib/utils';
import { CountUp } from "../count-up";

interface KpiProps {
   title: string;
   icon: React.ComponentType<{ className?: string }>; 
   amount: number;
   count: number | null;
   text: string;
   progressPercentage: number;
   showDecimals?: boolean; 
}

export const Kpi: React.FC<KpiProps> = ({
   title,
   icon: Icon, 
   amount,
   count,
   text,
   progressPercentage,
   showDecimals = false,
}) => {

   const amountClassName = cn('text-6xl font-bold', 'sm:text-3xl font-bold'); 

   return (
      <Card>
         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
         </CardHeader>
         <CardContent>
            <div className={amountClassName}>
               <CountUp start={0} end={amount} decimals={showDecimals ? 2 : 0} decimalPlaces={2} />
            </div>
            <div className="flex items-center space-x-1"> 
               <div className="text-xs text-muted-foreground">{count}</div>
               <div className="text-xs text-muted-foreground"> {text}</div>
            </div>
            <div className="py-4 pb-1">
               <Progress value={progressPercentage} aria-label={`${progressPercentage}% increase`} />
            </div>
         </CardContent>
      </Card>
   );
} 