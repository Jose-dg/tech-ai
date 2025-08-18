"use client"

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  LogOut, 
  Moon, 
  Sun, 
  User, 
  Bell, 
  Shield, 
  HelpCircle,
  ChevronRight,
  Globe
} from "lucide-react";
import { useTheme } from "next-themes";
import { useLogout } from "@/hooks/use-logout";
import { useSession } from "next-auth/react";

export default function SettingsView() {
  const { theme, setTheme } = useTheme();
  const { handleLogout, isLoggingOut } = useLogout();
  const { data: session } = useSession();

  const settingsSections = [
    {
      title: "Apariencia",
      icon: Settings,
      items: [
        {
          label: "Modo oscuro",
          description: "Cambiar entre tema claro y oscuro",
          type: "toggle" as const,
          value: theme === "dark",
          onChange: () => setTheme(theme === "light" ? "dark" : "light"),
          icon: theme === "light" ? Sun : Moon,
        },
      ],
    },
    {
      title: "Cuenta",
      icon: User,
      items: [
        {
          label: "Perfil",
          description: "Editar información personal",
          type: "link" as const,
          icon: User,
        },
        {
          label: "Notificaciones",
          description: "Configurar alertas y notificaciones",
          type: "link" as const,
          icon: Bell,
        },
        {
          label: "Privacidad",
          description: "Configuración de privacidad y seguridad",
          type: "link" as const,
          icon: Shield,
        },
      ],
    },
    {
      title: "Soporte",
      icon: HelpCircle,
      items: [
        {
          label: "Ayuda",
          description: "Centro de ayuda y documentación",
          type: "link" as const,
          icon: HelpCircle,
        },
        {
          label: "Idioma",
          description: "Cambiar idioma de la aplicación",
          type: "link" as const,
          icon: Globe,
        },
      ],
    },
  ];

  return (
    <div className="p-4 space-y-6 w-full max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <h1 className="text-2xl font-bold truncate">Configuración</h1>
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
          <Settings className="w-4 h-4 text-primary" />
        </div>
      </div>

      {/* User Info */}
      <Card className="w-full">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3 w-full">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">
                {session?.user?.name || "Usuario"}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                {session?.user?.email || "usuario@ejemplo.com"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Sections */}
      <div className="space-y-4 w-full">
        {settingsSections.map((section, sectionIndex) => (
          <Card key={sectionIndex} className="w-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <section.icon className="w-5 h-5 flex-shrink-0" />
                <span className="truncate">{section.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-1 w-full">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="w-full">
                    <div className="flex items-center justify-between py-3 w-full">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <item.icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <Label className="text-sm font-medium truncate">
                            {item.label}
                          </Label>
                          <p className="text-xs text-muted-foreground truncate">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center flex-shrink-0">
                        {item.type === "toggle" ? (
                          <Switch
                            checked={item.value}
                            onCheckedChange={item.onChange}
                          />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    {itemIndex < section.items.length - 1 && (
                      <Separator />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Logout Section */}
      <Card className="border-destructive/20 w-full">
        <CardContent className="p-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-12 text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            <div className="flex-1 text-left min-w-0">
              <div className="font-medium truncate">
                {isLoggingOut ? "Cerrando sesión..." : "Cerrar sesión"}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                Salir de la aplicación
              </div>
            </div>
          </Button>
        </CardContent>
      </Card>

      {/* App Version */}
      <div className="text-center text-xs text-muted-foreground w-full">
        Versión 1.0.0
      </div>
    </div>
  );
}
