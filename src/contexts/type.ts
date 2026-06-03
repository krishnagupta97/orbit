import type { ReactNode } from "react";

export interface AppContextType {
  country: string;
  setCountry: (country: string) => void;
}

export interface AppProviderProps {
  children: ReactNode;
}
