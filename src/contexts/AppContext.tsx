import { createContext, useContext, useState, useEffect } from "react";
import type { AppContextType, AppProviderProps } from "./type";

const COUNTRY_STORAGE_KEY = "selectedCountry";
const DEFAULT_COUNTRY = "QA";

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: AppProviderProps) => {
  const [country, setCountryState] = useState<string>(() => {
    const stored = localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (!stored || stored === "UAE") {
      return DEFAULT_COUNTRY;
    }
    return stored;
  });

  const setCountry = (newCountry: string) => {
    setCountryState(newCountry);
    localStorage.setItem(COUNTRY_STORAGE_KEY, newCountry);
  };

  // Sync with localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (!stored || stored === "UAE") {
      setCountryState(DEFAULT_COUNTRY);
      localStorage.setItem(COUNTRY_STORAGE_KEY, DEFAULT_COUNTRY);
      return;
    }
    setCountryState(stored);
  }, []);

  const value: AppContextType = {
    country,
    setCountry,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
