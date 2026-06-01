import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { PortfolioCard } from "../components/PortfolioCard";
import { Search, Loader2 } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: { en: string; ar: string };
  category: "Identity" | "Logo" | "Social Media" | "Other";
  description: { en: string; ar: string };
  coverImage: string;
  gallery: string[];
  pdfUrl?: string;
  externalLink?: string;
  order: number;
}

interface PortfolioProps {
  portfolio: PortfolioItem[];
  onOpenDetails: (item: PortfolioItem) => void;
  loading?: boolean;
}

export const Portfolio: React.FC<PortfolioProps> = ({ portfolio, onOpenDetails, loading = false }) => {
  const { t } = useTranslation();
  const { language } = useLang();
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [filteredItems, setFilteredItems] = useState<PortfolioItem[]>(portfolio);

  const filterTabs = [
    { key: "All", label: t("portfolio.filterAll") },
    { key: "Identity", label: t("portfolio.filterIdentity") },
    { key: "Logo", label: t("portfolio.filterLogo") },
    { key: "Social Media", label: t("portfolio.filterSocial") },
  ];

  useEffect(() => {
    if (selectedFilter === "All") {
      setFilteredItems(portfolio);
    } else {
      setFilteredItems(portfolio.filter((item) => item.category === selectedFilter));
    }
  }, [selectedFilter, portfolio]);

  return (
    <div className="bg-transparent min-h-[85vh] pt-32 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Page Headings */}
        <div className="max-w-3xl mb-16 text-left rtl:text-right">
          <span className="text-xs uppercase tracking-widest font-mono font-semibold text-brand-blue bg-brand-blue/5 px-2.5 py-1 rounded">
            COMMISSION CATALOGUE
          </span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-neutral-950 dark:text-neutral-50 mt-4 uppercase">
            {t("portfolio.title")}
          </h1>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 mt-3 font-light leading-relaxed">
            {t("portfolio.subtitle")}
          </p>
        </div>

        {/* Categories Tab Selector Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-12 border-b border-neutral-100 dark:border-brand-blue/10 max-w-full">
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setSelectedFilter(tab.key)}
                className={`px-5 py-2 cursor-pointer text-xs uppercase font-mono font-semibold tracking-wider rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15"
                    : "bg-neutral-50 dark:bg-neutral-950/20 text-neutral-600 dark:text-neutral-400 hover:bg-brand-blue/5 hover:text-brand-blue"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Loader skeleton fallback */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin mb-4" />
            <span className="text-sm text-neutral-500 tracking-wider font-mono">Loading core commission catalogs...</span>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/10">
            <Search className="w-10 h-10 text-neutral-450 mx-auto mb-4" />
            <h4 className="font-semibold text-sm tracking-wide text-neutral-800 dark:text-neutral-200">
              {t("portfolio.noItems")}
            </h4>
          </div>
        ) : (
          /* Portfolio Response Masonry Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Portfolio;
