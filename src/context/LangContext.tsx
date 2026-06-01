import React, { createContext, useContext } from "react";
import { useTranslation } from "react-i18next";

interface LangContextType {
  language: string;
  isRtl: boolean;
  changeLanguage: (lng: "en" | "ar") => void;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: "en" | "ar") => {
    i18n.changeLanguage(lng);
  };

  return (
    <LangContext.Provider
      value={{
        language: i18n.language,
        isRtl: i18n.language === "ar",
        changeLanguage,
      }}
    >
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return context;
};
