import { ThemeProvider as RestyleThemeProvider } from "@shopify/restyle";
import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import { useAppSelector } from "#root/store/store";
import { type ResolvedColorScheme, resolveColorScheme } from "./resolve-color-scheme";
import { darkTheme, lightTheme, type Theme } from "./theme";

interface ThemeContextType {
  theme: Theme;
  colorScheme: "light" | "dark" | "system";
  /** The scheme actually drawn: "system" already resolved against the phone. */
  resolvedColorScheme: ResolvedColorScheme;
  setColorScheme: (scheme: "light" | "dark" | "system") => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const appTheme = useAppSelector((state) => state.app.theme);
  const [colorScheme, setColorScheme] = useState<"light" | "dark" | "system">("system");

  const resolvedColorScheme = resolveColorScheme(colorScheme, systemColorScheme);
  const theme = (resolvedColorScheme === "dark" ? darkTheme : lightTheme) as Theme;

  const toggleTheme = () => {
    setColorScheme((current) => {
      if (current === "light") return "dark";
      if (current === "dark") return "system";
      return "light";
    });
  };

  // Sync with app state
  useEffect(() => {
    setColorScheme(appTheme);
  }, [appTheme]);

  const contextValue: ThemeContextType = {
    theme,
    colorScheme,
    resolvedColorScheme,
    setColorScheme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <RestyleThemeProvider theme={theme}>{children}</RestyleThemeProvider>
    </ThemeContext.Provider>
  );
};
