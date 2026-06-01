import React from "react";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleTheme}
      className="p-2 rounded-full cursor-pointer transition-colors duration-300 hover:bg-brand-blue/10 text-neutral-800 dark:text-neutral-200"
      aria-label="Toggle Color Theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-yellow-400 hover:scale-110 transition-transform" />
      ) : (
        <Moon className="w-5 h-5 text-brand-blue hover:scale-110 transition-transform" />
      )}
    </button>
  );
};

export default ThemeToggle;
