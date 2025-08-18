"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
  count?: number;
  color?: "green" | "yellow" | "red" | "blue";
}

interface AnimatedTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

const getColorClasses = (color?: string, isActive?: boolean) => {
  if (!color) return "";
  
  const baseClasses = "transition-colors duration-200";
  
  switch (color) {
    case "green":
      return cn(
        baseClasses,
        isActive 
          ? "text-green-700 bg-green-100 border-green-200" 
          : "text-green-600 hover:bg-green-50"
      );
    case "yellow":
      return cn(
        baseClasses,
        isActive 
          ? "text-yellow-700 bg-yellow-100 border-yellow-200" 
          : "text-yellow-600 hover:bg-yellow-50"
      );
    case "red":
      return cn(
        baseClasses,
        isActive 
          ? "text-red-700 bg-red-100 border-red-200" 
          : "text-red-600 hover:bg-red-50"
      );
    case "blue":
      return cn(
        baseClasses,
        isActive 
          ? "text-blue-700 bg-blue-100 border-blue-200" 
          : "text-blue-600 hover:bg-blue-50"
      );
    default:
      return cn(
        baseClasses,
        isActive 
          ? "text-primary bg-primary/10 border-primary/20" 
          : "text-muted-foreground hover:bg-muted"
      );
  }
};

export function AnimatedTabs({ 
  tabs, 
  activeTab, 
  onTabChange, 
  className 
}: AnimatedTabsProps) {
  const activeTabData = tabs.find(tab => tab.id === activeTab);
  
  return (
    <div className={cn("w-full max-w-full overflow-x-hidden", className)}>
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-muted/20 rounded-lg p-1 mb-4 w-full overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 flex-shrink-0",
                "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2",
                getColorClasses(tab.color, isActive),
                isActive && "shadow-sm"
              )}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="truncate">{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={cn(
                    "inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full flex-shrink-0",
                    isActive 
                      ? "bg-white text-foreground shadow-sm" 
                      : "bg-muted text-muted-foreground"
                  )}>
                    {tab.count}
                  </span>
                )}
              </span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-background border border-border rounded-md shadow-sm"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
      
      {/* Active Tab Indicator */}
      {activeTabData && (
        <motion.div
          layoutId="activeTabIndicator"
          className={cn(
            "h-0.5 rounded-full",
            activeTabData.color === "green" && "bg-green-600",
            activeTabData.color === "yellow" && "bg-yellow-600",
            activeTabData.color === "red" && "bg-red-600",
            activeTabData.color === "blue" && "bg-blue-600",
            !activeTabData.color && "bg-primary"
          )}
          initial={false}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
        />
      )}
    </div>
  );
}

interface TabContentProps {
  children: React.ReactNode;
  isActive: boolean;
  className?: string;
}

export function TabContent({ children, isActive, className }: TabContentProps) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key="content"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
          className={cn("w-full max-w-full", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
} 