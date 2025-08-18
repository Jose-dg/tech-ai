export default function HeaderBox() {
   return (
      <>
      </>
   )
}

// 'use client'

// import { usePathname } from "next/navigation";
// import TabsPicker from "./tabs-picker";

// export default function HeaderBox( { type = "title", title, subtext, user }: HeaderBoxProps) {
//    const pathname = usePathname();

//    return (
//       <div className="flex flex-col gap-1">
//          <h1 className="text-24 lg:text-30 semibold text-gray-900">
//             {title}
//             {type == 'greeting' && (
//                <span className="text-bankGradient">
//                   &nbsp;{user}
//                </span>
//             )}
//             <p className="text-14 lg:text-16 font-normal text-white">{subtext}</p>
//          </h1>
//          {pathname === '/' ? <TabsPicker/> : ''}

//       </div>
//    )
// }