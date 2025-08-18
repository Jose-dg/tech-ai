import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StylePreferences {
  sidebarStyle: "default" | "compact" | "modern" | "minimal";
  theme: "light" | "dark" | "auto";
  fontSize: "small" | "medium" | "large";
}

interface StyleStore {
  preferences: StylePreferences;
  setSidebarStyle: (style: StylePreferences["sidebarStyle"]) => void;
  setTheme: (theme: StylePreferences["theme"]) => void;
  setFontSize: (size: StylePreferences["fontSize"]) => void;
  resetPreferences: () => void;
}

export const useStyleStore = create<StyleStore>()(
  persist(
    (set) => ({
      preferences: {
        sidebarStyle: "default",
        theme: "light",
        fontSize: "medium",
      },
      setSidebarStyle: (style) =>
        set((state) => ({
          preferences: { ...state.preferences, sidebarStyle: style },
        })),
      setTheme: (theme) =>
        set((state) => ({
          preferences: { ...state.preferences, theme },
        })),
      setFontSize: (fontSize) =>
        set((state) => ({
          preferences: { ...state.preferences, fontSize },
        })),
      resetPreferences: () =>
        set({
          preferences: {
            sidebarStyle: "default",
            theme: "light",
            fontSize: "medium",
          },
        }),
    }),
    {
      name: "style-preferences",
    }
  )
); 