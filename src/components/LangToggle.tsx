import React from "react";
import { useLang } from "../context/LangContext";

export const LangToggle: React.FC = () => {
  const { language, changeLanguage } = useLang();

  const handleToggle = () => {
    changeLanguage(language === "ar" ? "en" : "ar");
  };

  return (
    <button
      id="lang-toggle-btn"
      onClick={handleToggle}
      className="px-3 py-1 cursor-pointer rounded-md border border-neutral-300 dark:border-neutral-800 text-xs font-mono tracking-wider transition-all duration-300 hover:border-brand-blue hover:text-brand-blue text-neutral-800 dark:text-neutral-200"
    >
      {language === "ar" ? "EN" : "عربي"}
    </button>
  );
};

export default LangToggle;
