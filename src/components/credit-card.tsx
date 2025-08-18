// interface CreditCardProps {
//    credit: Credit;
//    isSelected: boolean;
//    onSelect: () => void;
//  }
 
//  const CreditCard: React.FC<CreditCardProps> = ({ credit, isSelected, onSelect }) => {
//    const isOverdue = new Date(credit.first_date_payment) < new Date();
   
//    return (
//      <div
//        className={cn(
//          "flex flex-col gap-2 border-b p-4 hover:bg-accent cursor-pointer",
//          isSelected && "bg-accent"
//        )}
//        onClick={onSelect}
//      >
//        <div className="flex items-center justify-between">
//          <div className="flex items-center gap-2">
//            <div
//              className={cn(
//                "h-2 w-2 rounded-full",
//                isOverdue ? "bg-destructive" : "bg-primary"
//              )}
//            />
//            <span className="font-medium truncate max-w-[180px]">
//              {credit.user.first_name} {credit.user.last_name}
//            </span>
//          </div>
//          <span className="text-xs text-muted-foreground">
//            {format(new Date(credit.created_at), "dd/MM/yyyy")}
//          </span>
//        </div>
       
//        <div className="flex flex-col gap-1">
//          <div className="flex items-center justify-between">
//            <span className="text-sm">Total:</span>
//            <span className="font-medium">${parseFloat(credit.price).toFixed(2)}</span>
//          </div>
//          <div className="flex items-center justify-between">
//            <span className="text-sm">Pendiente:</span>
//            <span className="font-medium">${parseFloat(credit.pending_amount).toFixed(2)}</span>
//          </div>
//        </div>
 
//        <div className="flex items-center justify-between">
//          <span className="text-xs text-muted-foreground">
//            {credit.installment_number} cuota(s)
//          </span>
//          <Badge variant={credit.state === "pending" ? "secondary" : "default"}>
//            {credit.state}
//          </Badge>
//        </div>
//      </div>
//    );
//  };
 