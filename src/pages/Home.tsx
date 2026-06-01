import React from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { ArrowLeft, ArrowRight, Layers, FileText, Compass, Sparkles } from "lucide-react";
import { ServiceCard } from "../components/ServiceCard";
import { PortfolioCard } from "../components/PortfolioCard";

interface HomeProps {
  settings: {
    tagline: { en: string; ar: string };
    heroTitle: { en: string; ar: string };
    heroSubtext: { en: string; ar: string };
    logoUrl?: string;
  };
  services: any[];
  portfolio: any[];
  onNavigate: (path: string) => void;
  onOpenPortfolioDetails: (item: any) => void;
}

export const Home: React.FC<HomeProps> = ({
  settings,
  services,
  portfolio,
  onNavigate,
  onOpenPortfolioDetails,
}) => {
  const { t } = useTranslation();
  const { language, isRtl } = useLang();

  const heroTitle = language === "ar" ? settings.heroTitle.ar : settings.heroTitle.en;
  const heroSubtext = language === "ar" ? settings.heroSubtext.ar : settings.heroSubtext.en;
  const tagline = language === "ar" ? settings.tagline.ar : settings.tagline.en;

  // Selected featured items (limit to 3 for clean visual rhythm)
  const featuredPortfolio = portfolio.slice(0, 3);
  const featuredServices = services.slice(0, 3);

  return (
    <div className="bg-transparent text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      
      {/* 1. HERO BANNER - Split Elegant Dark display */}
      <section className="relative min-h-[90vh] grid grid-cols-1 lg:grid-cols-12 border-b border-neutral-150 dark:border-brand-blue/15 pt-28 overflow-hidden z-10 bg-gradient-to-b from-transparent to-neutral-50/20 dark:to-[#0A0A0A]/30">
        
        {/* LTR Content Column */}
        <div className="col-span-1 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-neutral-150 dark:border-brand-blue/15 p-8 md:p-16 lg:p-20 flex flex-col justify-center text-left">
          <div className="mb-6 inline-block self-start px-3.5 py-1.5 bg-brand-blue/5 dark:bg-brand-blue/10 border border-brand-blue/15 dark:border-brand-blue/20 text-brand-blue text-[10px] font-mono tracking-widest uppercase rounded">
            {settings.tagline.en || "ELITE GRAPHIC DESIGN COUTURE"}
          </div>
          
          <h1 className="font-display font-black text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tighter mb-8 uppercase text-neutral-950 dark:text-white">
            {settings.heroTitle.en === "Ghazal Works Studio" ? (
              <>
                We Shape <br /><span className="text-brand-blue">Identities</span> That <br />Command Attention
              </>
            ) : (
              settings.heroTitle.en
            )}
          </h1>

          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed mb-10 font-sans font-light">
            {settings.heroSubtext.en}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate("/portfolio")}
              className="bg-brand-blue hover:bg-brand-hover text-white px-8 py-4 font-bold uppercase text-xs tracking-wider flex items-center gap-3 transition-colors cursor-pointer rounded shadow-lg shadow-brand-blue/10"
            >
              <span>{t("hero.ctaPortfolio")}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={() => onNavigate("/contact")}
              className="border border-neutral-300 dark:border-neutral-800 hover:border-neutral-800 dark:hover:border-white px-8 py-4 font-bold uppercase text-xs tracking-wider text-neutral-800 dark:text-white transition-colors cursor-pointer rounded"
            >
              {t("hero.ctaContact")}
            </button>
          </div>
        </div>

        {/* RTL Content Column */}
        <div className="col-span-1 lg:col-span-5 p-8 md:p-16 lg:p-20 flex flex-col justify-center items-start lg:items-end text-left lg:text-right" dir="rtl">
          <span className="text-brand-blue font-mono text-xs tracking-wider mb-4 font-semibold uppercase bg-brand-blue/5 dark:bg-brand-blue/10 px-2.5 py-1 rounded">
            {settings.tagline.ar || "غزال وركس ستوديو"}
          </span>

          <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-neutral-950 dark:text-white" style={{ fontFamily: "var(--font-arabic), Cairo, sans-serif" }}>
            {settings.heroTitle.ar === "استوديو غزال للأعمال الفنية" ? (
              <>
                نحن نشكل الهويات <br />البصرية التي تفرض <br /><span className="text-brand-blue">حضورها</span>
              </>
            ) : (
              settings.heroTitle.ar
            )}
          </h2>

          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed mb-6 font-light">
            {settings.heroSubtext.ar}
          </p>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW PANEL */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-widest font-mono font-semibold text-brand-blue bg-brand-blue/5 px-2 py-1 rounded">
            Our Expertise
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-neutral-950 dark:text-neutral-50 mt-4 uppercase">
            {t("services.heading")}
          </h2>
        </div>

        {/* Dynamic Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredServices.map((srv, idx) => (
            <ServiceCard key={srv.id} service={srv} index={idx} />
          ))}
        </div>
      </section>

      {/* 3. FEATURED PORTFOLIO DISPLAY */}
      <section className="py-20 md:py-28 bg-transparent border-t border-b border-neutral-150 dark:border-brand-blue/15">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header with "View All" CTA */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6 text-center md:text-left rtl:md:text-right">
            <div>
              <span className="text-xs uppercase tracking-widest font-mono font-semibold text-brand-blue bg-brand-blue/5 px-2 py-1 rounded">
                Portfolio Showcase
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-neutral-950 dark:text-neutral-50 mt-4 uppercase">
                {t("portfolio.title")}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2 font-light">
                {t("portfolio.subtitle")}
              </p>
            </div>
            
            <button
              onClick={() => onNavigate("/portfolio")}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-800 hover:border-brand-blue hover:text-brand-blue transition-all cursor-pointer font-semibold text-sm text-neutral-800 dark:text-neutral-200"
            >
              <span>{t("portfolio.filterAll")}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Selected Work Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPortfolio.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onOpenDetails={onOpenPortfolioDetails}
              />
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
