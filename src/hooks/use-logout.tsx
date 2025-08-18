import { useState } from "react";
import { signOut } from "next-auth/react";

export function useLogout() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    
    setIsLoggingOut(true);
    try {
      // Limpiar React Query cache
      const queryClient = (window as any).__REACT_QUERY_CLIENT__;
      if (queryClient) {
        queryClient.clear();
      }
      
      // Limpiar localStorage
      localStorage.removeItem('user-session');
      localStorage.removeItem('finance-app-cache');
      sessionStorage.clear();
      
      // Limpiar cookies relacionadas con la sesión
      document.cookie.split(";").forEach(function(c) { 
        document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
      });
      
      await signOut({ 
        callbackUrl: '/sign-in',
        redirect: true 
      });
    } catch (error) {
      console.error('Error during logout:', error);
      setIsLoggingOut(false);
    }
  };

  return {
    handleLogout,
    isLoggingOut
  };
} 