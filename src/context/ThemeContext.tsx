import { createContext, useCallback, useEffect, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = 'suyash-portfolio-theme';

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEY, 'light');
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setTheme = useCallback((_next: Theme) => {
    document.documentElement.classList.remove('dark');
  }, []);

  const toggleTheme = useCallback(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: 'light', toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
