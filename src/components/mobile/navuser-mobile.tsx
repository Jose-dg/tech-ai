import { Bell, Clock, Menu, Search, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useLogout } from "@/hooks/use-logout";

interface MobileHeaderProps {
  title?: string;
  notifications?: number;
  onMenuClick?: () => void;
  onNotificationClick?: () => void;
  onSearchClick?: () => void;
  className?: string;
}

export default function MobileHeader({
  title = "Grupo Culturama",
  notifications = 3,
  onMenuClick,
  onNotificationClick,
  onSearchClick,
  className
}: MobileHeaderProps) {
  const { data: session } = useSession();
  const { handleLogout, isLoggingOut } = useLogout();
  
  return (
    <div className={cn("flex w-full flex-col md:hidden bg-background/95 backdrop-blur-xl", className)}>
      <div className="px-4 pt-1.5 pb-0 border-b border-border/50">
        {/* Top Row - Actions */}
        <div className="flex justify-between items-center w-full">
          {/* Left side - Menu */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuClick}
            className="h-9 w-9 p-0 rounded-xl hover:bg-accent/80 transition-colors duration-200"
          >
            <Menu className="h-5 w-5 text-foreground/70" />
          </Button>

          {/* Right side - Actions */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onSearchClick}
              className="h-9 w-9 p-0 rounded-xl hover:bg-accent/80 transition-colors duration-200"
            >
              <Search className="h-4 w-4 text-muted-foreground" />
            </Button>

            {/* Time/Clock */}
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 rounded-xl hover:bg-accent/80 transition-colors duration-200"
            >
              <Clock className="h-4 w-4 text-muted-foreground" />
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onNotificationClick}
              className="relative h-9 w-9 p-0 rounded-xl hover:bg-accent/80 transition-colors duration-200"
            >
              <Bell className="h-4 w-4 text-muted-foreground" />
              {notifications > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs font-semibold flex items-center justify-center rounded-full border-2 border-background"
                >
                  {notifications > 9 ? '9+' : notifications}
                </Badge>
              )}
            </Button>

            {/* More Options */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-9 w-9 p-0 rounded-xl hover:bg-accent/80 transition-colors duration-200"
                >
                  <MoreVertical className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="end" 
                className="w-48 rounded-xl shadow-lg border-border/50 bg-background/95 backdrop-blur-xl"
              >
                <DropdownMenuItem className="rounded-lg cursor-pointer">
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg cursor-pointer">
                  Help & Support
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="rounded-lg cursor-pointer"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? 'Saliendo...' : 'Salir'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Title Row */}
        {/* <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-foreground leading-tight">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {new Date().toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          

          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full border border-green-200">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-700">Online</span>
          </div>
        </div> */}
      </div>

      
      {/* <div className="px-4 py-2 bg-accent/20 border-b border-border/30">
        <div className="flex items-center gap-2 overflow-x-auto">
          <Button variant="secondary" size="sm" className="rounded-full text-xs whitespace-nowrap">
            Dashboard
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full text-xs whitespace-nowrap">
            Projects
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full text-xs whitespace-nowrap">
            Team
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full text-xs whitespace-nowrap">
            Analytics
          </Button>
        </div>
      </div> */}
    </div>
  );
}