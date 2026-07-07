import React, { createContext, useContext, useMemo, useState } from 'react';

type ThemeColors = {
  background: string;
  text: string;
  card: string;
  border: string;
  button: string;
  buttonText: string;
};

type ThemeContextType = {
  isDarkTheme: boolean;
  toggleTheme: () => void;
  themeColors: ThemeColors;
};

const lightColors: ThemeColors = {
  background: '#f7f7f7',
  text: '#1f2937',
  card: '#ffffff',
  border: '#e5e7eb',
  button: '#2f6fed',
  buttonText: '#ffffff',
};

const darkColors: ThemeColors = {
  background: '#111827',
  text: '#f9fafb',
  card: '#1f2937',
  border: '#374151',
  button: '#f59e0b',
  buttonText: '#111827',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const toggleTheme = () => {
    setIsDarkTheme((prev) => !prev);
  };

  const themeColors = useMemo(() => (isDarkTheme ? darkColors : lightColors), [isDarkTheme]);

  const value = useMemo(
    () => ({
      isDarkTheme,
      toggleTheme,
      themeColors,
    }),
    [isDarkTheme, themeColors],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
