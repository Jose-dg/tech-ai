"use client";

import * as React from "react";
import {
  ArchiveX,
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  Command,
  CreditCard,
  File,
  Inbox,
  LogOut,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

import NavUser from "@/components/navbar";

const data = {
  user: {
    name: "Diem",
    email: "info@diem.com.co",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      // title: "Inbox",
      title: "Functions",
      // url: "#",
      url: "#/functions",
      icon: Inbox,
      isActive: true,
    },
    {
      // title: "Drafts",
      title: "Marketing",
      // url: "#",
      url: "/marketing",
      icon: File,
      isActive: false,
    },
    {
      title: "Sent",
      // url: "#",
      url: "/order",
      icon: Send,
      isActive: false,
    },
    // {
    //   title: "Junk",
    //   url: "#",
    //   icon: ArchiveX,
    //   isActive: false,
    // },
    // {
    //   title: "Trash",
    //   url: "#",
    //   icon: Trash2,
    //   isActive: false,
    // },
  ],
};

export default function ComponentSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  const [activeItem, setActiveItem] = React.useState(data.navMain[0]);
  // const { setOpen } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden [&>[data-sidebar=sidebar]]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar
        collapsible="none"
        className="!w-[calc(var(--sidebar-width-icon)_+_1px)] border-r"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="/">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <Command className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">Diem</span>
                    <span className="truncate text-xs">Enterprise</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                <SidebarMenu>
                  {data.navMain.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        tooltip={{
                          children: item.title,
                          hidden: false,
                        }}
                        onClick={() => {
                          setActiveItem(item);
                          // const mail = data.mails.sort(
                          //   () => Math.random() - 0.5
                          // );
                          // setMails(
                          //   mail.slice(
                          //     0,
                          //     Math.max(5, Math.floor(Math.random() * 10) + 1)
                          //   )
                          // );
                          // setOpen(true);
                        }}
                        isActive={activeItem.title === item.title}
                        className="px-2.5 md:px-2"
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
      </Sidebar>
    </Sidebar>
  );
}



// "use client";

// import * as React from "react";
// import {
//   ArchiveX,
//   BadgeCheck,
//   Bell,
//   ChevronsUpDown,
//   Command,
//   CreditCard,
//   File,
//   Inbox,
//   LogOut,
//   Send,
//   Sparkles,
//   Trash2,
// } from "lucide-react";

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarHeader,
//   SidebarInput,
//   SidebarInset,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarProvider,
//   SidebarTrigger,
//   useSidebar,
// } from "@/components/ui/sidebar";

// import NavUser from "@/components/navbar";

// const data = {
//   user: {
//     name: "Diem",
//     email: "info@diem.com.co",
//     avatar: "/avatars/shadcn.jpg",
//   },
//   navMain: [
//     {
//       // title: "Inbox",
//       title: "Functions",
//       // url: "#",
//       url: "#/functions",
//       icon: Inbox,
//       isActive: true,
//     },
//     {
//       // title: "Drafts",
//       title: "Marketing",
//       // url: "#",
//       url: "/marketing",
//       icon: File,
//       isActive: false,
//     },
//     {
//       title: "Sent",
//       // url: "#",
//       url: "/order",
//       icon: Send,
//       isActive: false,
//     },
//     // {
//     //   title: "Junk",
//     //   url: "#",
//     //   icon: ArchiveX,
//     //   isActive: false,
//     // },
//     // {
//     //   title: "Trash",
//     //   url: "#",
//     //   icon: Trash2,
//     //   isActive: false,
//     // },
//   ],
// };

// export default function ComponentSidebar({
//   ...props
// }: React.ComponentProps<typeof Sidebar>) {
//   // Note: I'm using state to show active item.
//   // IRL you should use the url/router.
//   const [activeItem, setActiveItem] = React.useState(data.navMain[0]);
//   // const { setOpen } = useSidebar();

//   return (
//     <Sidebar
//       collapsible="icon"
//       className="overflow-hidden [&>[data-sidebar=sidebar]]:flex-row"
//       {...props}
//     >
//       {/* This is the first sidebar */}
//       {/* We disable collapsible and adjust width to icon. */}
//       {/* This will make the sidebar appear as icons. */}
//       <Sidebar
//         collapsible="none"
//         className="!w-[calc(var(--sidebar-width-icon)_+_1px)] border-r"
//       >
//         <SidebarHeader>
//           <SidebarMenu>
//             <SidebarMenuItem>
//               <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
//                 <a href="/">
//                   <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
//                     <Command className="size-4" />
//                   </div>
//                   <div className="grid flex-1 text-left text-sm leading-tight">
//                     <span className="truncate font-semibold">Diem</span>
//                     <span className="truncate text-xs">Enterprise</span>
//                   </div>
//                 </a>
//               </SidebarMenuButton>
//             </SidebarMenuItem>
//           </SidebarMenu>
//         </SidebarHeader>
//         <SidebarContent>
//           <SidebarGroup>
//             <SidebarGroupContent className="px-1.5 md:px-0">
//               <SidebarMenu>
//                 <SidebarMenu>
//                   {data.navMain.map((item) => (
//                     <SidebarMenuItem key={item.title}>
//                       <SidebarMenuButton
//                         tooltip={{
//                           children: item.title,
//                           hidden: false,
//                         }}
//                         onClick={() => {
//                           setActiveItem(item);
//                           // const mail = data.mails.sort(
//                           //   () => Math.random() - 0.5
//                           // );
//                           // setMails(
//                           //   mail.slice(
//                           //     0,
//                           //     Math.max(5, Math.floor(Math.random() * 10) + 1)
//                           //   )
//                           // );
//                           // setOpen(true);
//                         }}
//                         isActive={activeItem.title === item.title}
//                         className="px-2.5 md:px-2"
//                       >
//                         <item.icon />
//                         <span>{item.title}</span>
//                       </SidebarMenuButton>
//                     </SidebarMenuItem>
//                   ))}
//                 </SidebarMenu>
//               </SidebarMenu>
//             </SidebarGroupContent>
//           </SidebarGroup>
//         </SidebarContent>
//         <SidebarFooter>
//           <NavUser user={data.user} />
//         </SidebarFooter>
//       </Sidebar>
//     </Sidebar>
//   );
// }
