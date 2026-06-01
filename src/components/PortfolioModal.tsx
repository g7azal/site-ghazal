import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { X, ExternalLink, FileText, ChevronLeft, ChevronRight, HardDrive } from "lucide-react";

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

interface PortfolioModalProps {
  item: PortfolioData | null;
  onClose: () => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ item, onClose }) => {
  const { t } = useTranslation();
  const { language, isRtl } = useLang();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!item) return null;

  const title = language === "ar" ? item.title.ar : item.title.en;
  const description = language === "ar" ? item.description.ar : item.description.en;

  const gallery = item.gallery && item.gallery.length > 0 ? item.gallery : [item.coverImage];

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % gallery.length);
  };

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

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
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Immersive backdrop */}
      <div
        className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="flex min-h-full items-center justify-center p-4 md:p-6 lg:p-8 text-center">
        <div className="relative w-full max-w-6xl transform overflow-hidden rounded-2xl bg-white dark:bg-studio-dark text-left rtl:text-right align-middle shadow-2xl transition-all border border-neutral-200 dark:border-brand-blue/15 animate-fadeIn">
          
          {/* Close Header action */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rtl:left-4 rtl:right-auto p-2 bg-neutral-100 dark:bg-neutral-900 rounded-full cursor-pointer hover:bg-brand-blue hover:text-white transition-colors z-45 text-neutral-800 dark:text-neutral-200"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Grid Layout splits into Interactive media slider + detailed layout content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Visual assets panel: spans 7 cols */}
            <div className="lg:col-span-7 bg-neutral-50 dark:bg-neutral-950/90 p-6 md:p-8 flex flex-col justify-center items-center border-b lg:border-b-0 lg:border-r rtl:lg:border-r-0 rtl:lg:border-l border-neutral-200 dark:border-brand-blue/10 min-h-[350px] md:min-h-[480px]">
              
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white dark:bg-neutral-900 flex items-center justify-center border border-neutral-150 dark:border-neutral-850">
                <img
                  src={gallery[activeImageIdx]}
                  alt={`Project frame ${activeImageIdx + 1}`}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />

                {/* Left/Right controls (only show if multishot) */}
                {gallery.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer bg-white/70 dark:bg-neutral-900/80 text-neutral-800 dark:text-neutral-200 hover:bg-brand-blue hover:text-white transition-colors border border-neutral-200 dark:border-neutral-800/80"
                      aria-label="Previous Project image"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer bg-white/70 dark:bg-neutral-900/80 text-neutral-800 dark:text-neutral-200 hover:bg-brand-blue hover:text-white transition-colors border border-neutral-200 dark:border-neutral-800/80"
                      aria-label="Next Project image"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails indicator bar */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-1.5 mt-5 overflow-x-auto max-w-full py-1">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeImageIdx ? "w-8 bg-brand-blue" : "w-1.5 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-450"
                      }`}
                    ></button>
                  ))}
                </div>
              )}
            </div>

            {/* Content panel: spans 5 cols */}
            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between">
              <div>
                {/* Category tag */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10 rounded">
                    {getCategoryLabel(item.category)}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-950 dark:text-neutral-50 mb-6 tracking-tight leading-tight">
                  {title}
                </h3>

                {/* Detailed description */}
                <div className="prose dark:prose-invert max-w-none text-sm md:text-base text-neutral-500 dark:text-neutral-450 leading-relaxed mb-8 break-words whitespace-pre-line border-t border-neutral-100 dark:border-neutral-900/60 pt-6">
                  {description}
                </div>
              </div>

              {/* PDF & URL details action frames */}
              <div className="space-y-4 pt-6 border-t border-neutral-200/50 dark:border-brand-blue/10 mt-auto">
                
                {/* Embedded PDF container */}
                {item.pdfUrl && (
                  <div className="rounded-lg border border-neutral-200 dark:border-brand-blue/10 bg-neutral-50 dark:bg-neutral-950/20 p-4">
                    <div className="flex items-center justify-between mb-3 leading-none">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase font-mono text-neutral-400 dark:text-neutral-500">
                        <FileText className="w-4 h-4 text-brand-blue animate-pulse" />
                        <span>Presentable PDF Specbook</span>
                      </div>
                    </div>
                    {/* Compact Interactive PDF preview trigger */}
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-studio-dark hover:border-brand-blue hover:text-brand-blue transition-all cursor-pointer text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                    >
                      <span className="truncate">{item.pdfUrl.split("/").pop()}</span>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 ml-1.5" />
                    </a>
                    
                    {/* Active Embedded PDF iFrame viewer if viewport permits */}
                    <div className="mt-3 hidden sm:block h-36 rounded overflow-hidden border border-neutral-300 dark:border-neutral-800/60">
                      <iframe
                        src={`${item.pdfUrl}#toolbar=0`}
                        title="Brand Presentation Brief"
                        className="w-full h-full"
                        loading="lazy"
                      ></iframe>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  {item.externalLink && (
                    <a
                      href={item.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded-lg shadow-md hover:shadow-brand-blue/20 transition-all transform cursor-pointer"
                    >
                      <span>{t("portfolio.externalLink")}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-neutral-200 dark:border-neutral-800 hover:border-brand-blue text-neutral-800 dark:text-neutral-200 hover:text-brand-blue text-sm font-semibold rounded-lg transition-all cursor-pointer"
                    >
                      <HardDrive className="w-4 h-4" />
                      <span>{t("portfolio.viewPdf")}</span>
                    </a>
                  )}
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default PortfolioModal;
