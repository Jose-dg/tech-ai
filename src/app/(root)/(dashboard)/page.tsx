'use client'

import * as React from "react";
import {
  Inbox,
  Home,
  Settings,
  Plus,
  Search,
  Calendar,
  Clock,
} from "lucide-react";

import { signIn, useSession } from "next-auth/react";
import { useDeviceDetection } from "../../../hooks/use-device-detection";

// Mobile Components
import MoreMenuPopup from "@/components/mobile/more-menu-popup";
import SettingsView from "@/components/mobile/settings-view";
import SideDashboard from "@/components/mobile/sidedashboard";
import SearchID from "@/components/mobile/searchID";
import NewPayment from "@/components/mobile/new-payment";
import CollectorDashboard from "@/components/mobile/collector-dashboard";

// Loading Component
function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-[200px]">
      <div className="flex flex-col items-center space-y-6">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}

// Login Component
function LoginPrompt() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center space-y-4">
        <h2 className="text-muted-foreground">
          Por favor inicia sesión para continuar.
        </h2>
        <button
          onClick={() => signIn()}
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition"
        >
          Iniciar sesión
        </button>
      </div>
    </div>
  );
}

// Mobile Navigation Component
function MobileBottomNav({
  currentView,
  onViewChange,
}: {
  currentView: "list" | "search" | "add" | "contacts" | "collections" | "settings";
  onViewChange: (
    view: "list" | "search" | "add" | "contacts" | "collections" | "settings"
  ) => void;
}) {
  const [moreMenuOpen, setMoreMenuOpen] = React.useState(false);

  const handleMenuClick = () => {
    setMoreMenuOpen(true);
  };

  const navItems = [
    {
      id: "list",
      iconActive: Inbox,
      iconInactive: Home,
      label: "Créditos",
      view: "list" as const,
    },
    {
      id: "search",
      iconActive: Search,
      iconInactive: Search,
      label: "Buscar",
      view: "search" as const,
    },
    {
      id: "add",
      iconActive: Plus,
      iconInactive: Plus,
      label: "Nuevo",
      view: "add" as const,
      isSpecial: true,
    },
    {
      id: "collections",
      iconActive: Clock,
      iconInactive: Calendar,
      label: "Cobros",
      view: "collections" as const,
    },
    {
      id: "settings",
      iconActive: Settings,
      iconInactive: Settings,
      label: "Configuración",
      view: "settings" as const,
    },
  ];

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-50">
        <div className="absolute inset-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/50"></div>
        
        <div className="relative px-0 pt-0 pb-safe">
          <div className="flex items-center justify-around h-14">
            {navItems.map((item) => {
              const IconActive = item.iconActive;
              const IconInactive = item.iconInactive;
              const isActive = currentView === item.view;
              
              return (
                <button
                  key={item.id}
                  className={`relative flex flex-col items-center justify-center min-w-0 flex-1 group transition-all duration-300 ease-out ${
                    item.isSpecial ? 'mx-2' : ''
                  }`}
                  onClick={() => {
                    if (item.id === "menu") {
                      handleMenuClick();
                    } else {
                      onViewChange(item.view);
                    }
                  }}
                >
                  {item.isSpecial ? (
                    <div className="relative flex flex-col items-center justify-center py-1">
                      <div className="relative p-1 transition-all duration-300 group-active:scale-95">
                        <IconActive className={`w-6 h-6 transition-colors duration-300 ${
                          isActive ? 'text-primary' : 'text-gray-600'
                        }`} />
                      </div>
                      <span className={`text-xs mt-1 font-medium transition-all duration-300 ${
                        isActive ? 'text-primary' : 'text-gray-600'
                      }`}>
                      </span>
                      {isActive && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full"></div>
                      )}
                    </div>
                  ) : (
                    <div className="relative flex flex-col items-center justify-center py-1">
                      <div className="relative p-1 transition-all duration-300 group-active:scale-95">
                        {isActive ? (
                          <IconActive className="w-5 h-5 text-primary transition-colors duration-300" />
                        ) : (
                          <IconInactive className="w-5 h-5 text-gray-400 transition-colors duration-300" />
                        )}
                      </div>
                      
                      {isActive && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <MoreMenuPopup 
        open={moreMenuOpen} 
        onOpenChange={setMoreMenuOpen} 
      />
    </>
  );
}

// Mobile Layout Component
function MobileLayout() {
  const [mobileView, setMobileView] = React.useState<
    "list" | "search" | "add" | "contacts" | "collections" | "settings"
  >("list");

  return (
    <div className="flex w-full flex-col h-screen overflow-hidden">
      {/* Main content area with proper overflow handling */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-16">
        <div className="w-full max-w-full">
          {mobileView === "list" && <SideDashboard />}
          {mobileView === "search" && <SearchID/>}
          {mobileView === "collections" && <CollectorDashboard />}
          {mobileView === "settings" && <SettingsView />}
          {mobileView === "add" && <NewPayment />}
        </div>
      </div>
      
      {/* Bottom navigation */}
      <div className="flex-shrink-0">
        <MobileBottomNav
          currentView={mobileView}
          onViewChange={setMobileView}
        />
      </div>
    </div>
  );
}

// Desktop Layout Component
function DesktopLayout() {
  return (
    <div className="grid auto-rows-min gap-4 md:grid-cols-3">
      <div className="bg-muted/50 aspect-video rounded-xl" />
      <div className="bg-muted/50 aspect-video rounded-xl" />
      <div className="bg-muted/50 aspect-video rounded-xl" />
    </div>
  );
}

// Main Dashboard Component
export default function DashboardPage() {
  const { data: session, status } = useSession();
  const { isDesktop, isMobile } = useDeviceDetection();

  // Loading state
  if (status === "loading") {
    return <LoadingSpinner />;
  }

  // Authentication check
  if (!session || !session.user) {
    return <LoginPrompt />;
  }

  // Render appropriate layout based on device
  if (isDesktop) {
    return <DesktopLayout />;
  }

  return <MobileLayout />;
}
