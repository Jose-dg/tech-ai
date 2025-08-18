'use client';

// import { useUser } from "@clerk/nextjs";
// import { DatePickerWithRange } from "./datepicker";
import TabsPicker from "./tabs-picker";
import { usePathname } from "next/navigation";

export default function WelcomeMsg() {
   // const { user, isLoaded } = useUser();
   const pathname = usePathname();

   return (
   <div className="space-y-2 mb-4 lg:px-19">
      <h2 className="text-2xl lg:text-4xl text-white font-medium">
         {/* Welcome Back{isLoaded ? ", ":" "} {user?.firstName} 👋🏻 */}
         Welcome Back 👋🏻

      </h2>
      <p className="text-sm lg:text-base text-[#89b6fd]">
         This is your Financial Overview Report
      </p>
      {/* <DatePickerWithRange/> */}
      {pathname === '/' ? <TabsPicker/> : ''}
   </div>
  )
}



