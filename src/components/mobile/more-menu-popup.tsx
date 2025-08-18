import { useEffect, useState } from "react";
import { Settings, LogOut, User, HelpCircle, Shield, X, Bell, Globe, Keyboard, Lock, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/use-logout";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

interface MoreMenuPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const menuData = {
  nav: [
    { name: "Perfil", icon: User, id: "profile" },
    { name: "Notificaciones", icon: Bell, id: "notifications" },
    { name: "Configuración", icon: Settings, id: "settings" },
    { name: "Privacidad", icon: Lock, id: "privacy" },
    { name: "Idioma", icon: Globe, id: "language" },
    { name: "Accesibilidad", icon: Keyboard, id: "accessibility" },
    { name: "Ayuda", icon: HelpCircle, id: "help" },
  ],
};

export default function MoreMenuPopup({ open, onOpenChange }: MoreMenuPopupProps) {
  const { handleLogout, isLoggingOut } = useLogout();
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("profile");

  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      // Prevenir scroll del body
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, onOpenChange]);

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Usuario</h3>
                <p className="text-sm text-muted-foreground">Gestionar perfil</p>
              </div>
            </div>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Editar perfil
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Cambiar foto
              </Button>
            </div>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">Notificaciones</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Configurar alertas
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Historial de notificaciones
              </Button>
            </div>
          </div>
        );
      case "settings":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">Configuración</h3>
            <div className="space-y-2">
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-3"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4" />
                )}
                {theme === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Preferencias generales
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Configuración de cuenta
              </Button>
            </div>
          </div>
        );
      case "privacy":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">Privacidad</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Configuración de privacidad
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Datos personales
              </Button>
            </div>
          </div>
        );
      case "language":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">Idioma</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Español
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                English
              </Button>
            </div>
          </div>
        );
      case "accessibility":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">Accesibilidad</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Tamaño de texto
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Contraste
              </Button>
            </div>
          </div>
        );
      case "help":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">Ayuda</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Centro de ayuda
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Contactar soporte
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-[60] animate-in fade-in-0"
        onClick={() => onOpenChange(false)}
      />
      
      {/* Popup */}
      <div className="fixed inset-0 z-[70] flex items-end justify-center p-2 sm:p-4 sm:items-center">
        <div className="w-full max-w-4xl bg-background rounded-t-xl sm:rounded-xl shadow-lg border animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 overflow-hidden max-h-[90vh] sm:max-h-[80vh]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-muted/20">
            <h2 className="text-lg font-semibold">Más opciones</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Content with Sidebar - Responsive */}
          <div className="flex flex-col sm:flex-row h-[60vh] sm:h-[500px]">
            {/* Sidebar - Mobile: Horizontal scroll, Desktop: Vertical */}
            <div className="sm:w-64 border-b sm:border-b-0 sm:border-r bg-muted/20 p-2 sm:p-4 overflow-x-auto sm:overflow-x-visible">
              <nav className="flex sm:flex-col space-x-2 sm:space-x-0 sm:space-y-1">
                {menuData.nav.map((item) => (
                  <Button
                    key={item.id}
                    variant={activeSection === item.id ? "secondary" : "ghost"}
                    className={cn(
                      "flex-shrink-0 sm:flex-shrink w-full justify-start gap-2 sm:gap-3 h-10 sm:h-10 text-xs sm:text-sm",
                      activeSection === item.id && "bg-background"
                    )}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <item.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{item.name}</span>
                    <span className="sm:hidden">{item.name.split(' ')[0]}</span>
                  </Button>
                ))}
                
                {/* Logout section */}
                <div className="flex-shrink-0 sm:flex-shrink sm:pt-4 sm:mt-4 sm:border-t">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 sm:gap-3 h-10 text-destructive hover:text-destructive hover:bg-destructive/10 text-xs sm:text-sm"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">{isLoggingOut ? "Saliendo..." : "Cerrar sesión"}</span>
                    <span className="sm:hidden">{isLoggingOut ? "..." : "Salir"}</span>
                  </Button>
                </div>
              </nav>
            </div>
            
            {/* Main Content */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 