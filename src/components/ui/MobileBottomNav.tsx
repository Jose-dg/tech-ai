import { Inbox, Menu, Plus, Send, Store } from "lucide-react";

export default function MobileBottomNav() {
   return (
     <div className="fixed bottom-0 left-0 right-0 border-t bg-background md:hidden">
       <div className="flex h-16 items-center justify-around px-4">
         <button className="flex flex-col items-center gap-1">
           <Inbox className="h-5 w-5" />
           <span className="text-xs">Inbox</span>
         </button>
         <button className="flex flex-col items-center gap-1">
           <Send className="h-5 w-5" />
           <span className="text-xs">Sent</span>
         </button>
         <button className="flex flex-col items-center gap-1 rounded-full bg-primary p-4">
           <Plus className="h-6 w-6 text-primary-foreground" />
         </button>
         <button className="flex flex-col items-center gap-1">
           <Store className="h-5 w-5" />
           <span className="text-xs">Drafts</span>
         </button>
         <button className="flex flex-col items-center gap-1">
           <Menu className="h-5 w-5" />
           <span className="text-xs">More</span>
         </button>
       </div>
     </div>
   );
 }