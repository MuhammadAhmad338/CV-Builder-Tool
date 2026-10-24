"use client"
import { CVData, initialCV } from "@/lib/cv-types";
import { createContext, useContext, useEffect, useState } from "react";


type Value = { data: CVData; setData: React.Dispatch<React.SetStateAction<CVData>>; reset: () => void; hydrated: boolean };

const CVContext = createContext<Value | null>(null);


export function CVProvider({ children }: { children: React.ReactNode }) {

  const [data, setData] = useState(initialCV);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try { const saved = localStorage.getItem("cvbuilder-tool-cv") || localStorage.getItem("resumely-cv") || localStorage.getItem("vita-cv"); if (saved) setData(JSON.parse(saved)); } catch { } setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (hydrated)
      localStorage.setItem("cvbuilder-tool-cv", JSON.stringify(data));
  },
    [data, hydrated]);

  return <CVContext.Provider value={{ data, setData, hydrated, reset: () => setData(initialCV) }}>{children}</CVContext.Provider>;
}

export function useCV() {
  const value = useContext(CVContext);
  if (!value) throw new Error("useCV must be used inside CVProvider");
  return value;
}
