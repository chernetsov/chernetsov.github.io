'use client';

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';

export const themes = ['graphite', 'frost', 'dark'] as const;
export type Theme = (typeof themes)[number];

export const themeLabels: Record<Theme, string> = {
  graphite: 'Graphite',
  frost: 'Frost',
  dark: 'Dark',
};

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Runs inline in <head> before first paint so the page never flashes the wrong theme.
export const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(['graphite','frost','dark'].indexOf(t)<0)t='graphite';var e=document.documentElement;e.dataset.theme=t;e.classList.toggle('dark',t==='dark');}catch(e){}})();`;

const apply = (theme: Theme) => {
  const el = document.documentElement;
  el.dataset.theme = theme;
  el.classList.toggle('dark', theme === 'dark');
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>('graphite');

  useEffect(() => {
    const current = document.documentElement.dataset.theme as Theme | undefined;
    if (current && themes.includes(current)) setThemeState(current);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    localStorage.setItem('theme', next);
    apply(next);
    setThemeState(next);
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme(themes[(themes.indexOf(theme) + 1) % themes.length]);
  }, [theme, setTheme]);

  return <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
