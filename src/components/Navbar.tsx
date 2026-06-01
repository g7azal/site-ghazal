import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { Menu, X, ShieldAlert, Layers } from "lucide-react";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  logoUrl?: string;
  heroTitle?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, logoUrl, heroTitle }) => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const { isRtl } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { key: "home", path: "/" },
    { key: "portfolio", path: "/portfolio" },
    { key: "services", path: "/services" },
    { key: "about", path: "/about" },
    { key: "contact", path: "/contact" },
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-studio-dark/95 backdrop-blur-md border-b border-neutral-200/50 dark:border-brand-blue/10 py-3 shadow-lg shadow-neutral-100/10 dark:shadow-none"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <button
          onClick={() => handleNavClick("/")}
          className="flex items-center gap-2 text-left cursor-pointer group"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="Ghazal Works Studio"
              className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight bg-gradient-to-r from-neutral-950 to-neutral-800 dark:from-white dark:to-neutral-300 bg-clip-text text-transparent transition-all group-hover:text-brand-blue">
                {heroTitle || "GHAZAL / WORKS"}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-pulse"></span>
            </div>
          )}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? currentPath === "/"
                : currentPath.startsWith(item.path);

            return (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.path)}
                className={`relative py-1 text-sm tracking-wider uppercase font-medium cursor-pointer transition-colors duration-300 hover:text-brand-blue ${
                  isActive
                    ? "text-brand-blue font-semibold scale-105"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                {t(`nav.${item.key}`)}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-brand-blue rounded-full"></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Toggles and CTA */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <LangToggle />

          {isAuthenticated ? (
            <button
              onClick={() => handleNavClick("/admin")}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-brand-blue hover:bg-brand-hover text-white text-xs font-mono rounded cursor-pointer transition-all duration-300"
            >
              <Layers className="w-3.5 h-3.5" />
              {t("nav.adminDash")}
            </button>
          ) : (
            <button
              onClick={() => handleNavClick("/admin")}
              className="px-4 py-1.5 border border-neutral-300 dark:border-neutral-800 hover:border-brand-blue text-neutral-800 dark:text-neutral-200 hover:text-brand-blue text-xs font-mono rounded cursor-pointer transition-all duration-300"
            >
              {t("nav.admin")}
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <LangToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 text-neutral-800 dark:text-neutral-200 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-studio-dark border-b border-neutral-200 dark:border-brand-blue/15 py-6 px-6 animate-fadeIn transition-all duration-300">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(item.path);

              return (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.path)}
                  className={`text-left text-base tracking-wider uppercase font-semibold cursor-pointer ${
                    isActive ? "text-brand-blue pl-2 border-l-2 border-brand-blue" : "text-neutral-700 dark:text-neutral-300"
                  }`}
                >
                  {t(`nav.${item.key}`)}
                </button>
              );
            })}

            <hr className="border-neutral-200 dark:border-neutral-800" />

            <button
              onClick={() => handleNavClick("/admin")}
              className="flex items-center justify-center gap-1.5 py-2.5 w-full bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded"
            >
              <ShieldAlert className="w-4 h-4" />
              {isAuthenticated ? t("nav.adminDash") : t("nav.admin")}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
