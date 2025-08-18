import { Calendar, CreditCard, Wallet } from "lucide-react"
import List01 from "./list-01"
import List02 from "./list-02"
import List03 from "./list-03"

export default function Content() {
  return (
    <div className="space-y-4 w-full max-w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-4 lg:p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23] min-w-0">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
            <Wallet className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50 flex-shrink-0" />
            <span className="truncate">Accounts</span>
          </h2>
          <div className="flex-1 min-w-0">
            <List01 className="h-full" />
          </div>
        </div>
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-4 lg:p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23] min-w-0">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
            <CreditCard className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50 flex-shrink-0" />
            <span className="truncate">Recent Transactions</span>
          </h2>
          <div className="flex-1 min-w-0">
            <List02 className="h-full" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-4 lg:p-6 flex flex-col items-start justify-start border border-gray-200 dark:border-[#1F1F23] min-w-0">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50 flex-shrink-0" />
          <span className="truncate">Upcoming Events</span>
        </h2>
        <div className="w-full min-w-0">
          <List03 />
        </div>
      </div>
    </div>
  )
}

