import React from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { Maximize2 } from "lucide-react";

interface PortfolioData {
  id: string;
  title: { en: string; ar: string };
  category: "Identity" | "Logo" | "Social Media" | "Other";
  description: { en: string; ar: string };
  coverImage: string;
  gallery: string[];
  pdfUrl?: string;
  externalLink?: string;
}

interface PortfolioCardProps {
  item: PortfolioData;
  onOpenDetails: (item: PortfolioData) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, onOpenDetails }) => {
  const { t } = useTranslation();
  const { language } = useLang();

  const title = language === "ar" ? item.title.ar : item.title.en;

  // Map category code to translation labels
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "Identity":
        return t("portfolio.filterIdentity");
      case "Logo":
        return t("portfolio.filterLogo");
      case "Social Media":
        return t("portfolio.filterSocial");
      default:
        return cat;
    }
  };

  return (
    <div
      id={`portfolio-card-${item.id}`}
      onClick={() => onOpenDetails(item)}
      className="group relative cursor-pointer overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/60 transition-all duration-500 box-glow"
    >
      {/* Aspect Ratio Box with Zoom-in Imagery */}
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={item.coverImage}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Luxury Hover Overlay */}
      <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6 z-10">
        
        {/* Top bar with expand button */}
        <div className="flex items-center justify-end">
          <span className="p-2.5 bg-white/10 backdrop-blur-md rounded-full text-white hover:scale-110 hover:bg-brand-blue hover:text-white transition-all transform">
            <Maximize2 className="w-4 h-4" />
          </span>
        </div>

        {/* Bottom bar with titles */}
        <div className="text-left rtl:text-right">
          <span className="inline-block px-2.5 py-1 text-[10px] font-mono font-medium uppercase tracking-widest text-brand-blue bg-brand-blue/15 rounded mb-3">
            {getCategoryLabel(item.category)}
          </span>
          <h4 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-tight">
            {title}
          </h4>
        </div>

      </div>

      {/* Plain/Fallback Bottom Details for accessibility/non-touch interfaces */}
      <div className="p-5 md:p-6 bg-white dark:bg-studio-dark/40 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between pointer-events-none md:hidden transition-colors">
        <div>
          <span className="text-[10px] font-mono text-brand-blue uppercase tracking-widest mb-1 block">
            {getCategoryLabel(item.category)}
          </span>
          <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
            {title}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;
