import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = "arcana-theme";

const getInitialTheme = (): { theme: Theme; explicit: boolean } => {
  if (typeof window === "undefined") {
    return { theme: "light", explicit: false };
  }

  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  if (storedTheme === "light" || storedTheme === "dark") {
    return { theme: storedTheme, explicit: true };
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return { theme: prefersDark ? "dark" : "light", explicit: false };
};

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const initialTheme = useMemo(() => getInitialTheme(), []);
  const [theme, setThemeState] = useState<Theme>(initialTheme.theme);
  const [hasExplicitTheme, setHasExplicitTheme] = useState<boolean>(initialTheme.explicit);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const root = window.document.documentElement;
    const nextTheme: Theme = theme === "dark" ? "dark" : "light";

    root.classList.remove("light", "dark");
    root.classList.add(nextTheme);
    root.style.colorScheme = nextTheme;

    if (hasExplicitTheme) {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [theme, hasExplicitTheme]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (!hasExplicitTheme) {
        setThemeState(event.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    const syncTheme = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) {
        return;
      }

      if (event.newValue === "light" || event.newValue === "dark") {
        setHasExplicitTheme(true);
        setThemeState(event.newValue);
      } else if (event.newValue === null) {
        setHasExplicitTheme(false);
        setThemeState(mediaQuery.matches ? "dark" : "light");
      }
    };

    window.addEventListener("storage", syncTheme);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      window.removeEventListener("storage", syncTheme);
    };
  }, [hasExplicitTheme]);

  const setTheme = (nextTheme: Theme) => {
    setHasExplicitTheme(true);
    setThemeState(nextTheme);
  };
  const toggleTheme = () => {
    setHasExplicitTheme(true);
    setThemeState((current) => (current === "light" ? "dark" : "light"));
  };

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

export { ThemeProvider, useTheme };
