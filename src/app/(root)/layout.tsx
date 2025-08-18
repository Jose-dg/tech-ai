import { AppLayout } from "@/components/layout/app-layout";

export default function DasboardLayout( { children } : { children : React.ReactNode} ) {
  return (
    // <main className='lg:px-14'> 
    <main> 
      <AppLayout>
        {children}
      </AppLayout>
    </main>  
  )
}

