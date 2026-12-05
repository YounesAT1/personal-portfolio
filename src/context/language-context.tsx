"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { LANG_DATA } from "@/data";

type Language = "en" | "fr";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  data: (typeof LANG_DATA)[Language];
};

const LanguageContext = createContext<LanguageContextType | null>(null);

let sessionLanguage: Language = "en";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot(): Language {
  try {
    const stored = localStorage.getItem("language");
    return stored === "fr" ? "fr" : "en";
  } catch {
    return sessionLanguage;
  }
}

function getServerSnapshot(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(lang: Language) {
    sessionLanguage = lang;
    try {
      localStorage.setItem("language", lang);
    } catch {
      // Keep the selection for the current page when storage is unavailable.
    }
    window.dispatchEvent(new StorageEvent("storage"));
  }

  const data = LANG_DATA[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, data }}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {language === "en" ? "Skip to content" : "Aller au contenu"}
      </a>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
