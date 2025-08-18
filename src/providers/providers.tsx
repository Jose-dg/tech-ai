'use client';

import { SessionProvider } from "next-auth/react";
import { QueryProvider } from "./query-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider 
      refetchInterval={0} 
      refetchOnWindowFocus={false}
    >
      <QueryProvider>
        {children}
      </QueryProvider>
    </SessionProvider>
  );
}