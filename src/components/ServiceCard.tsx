import React from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { Layers, Award, Share2, ArrowUpRight, ShieldCheck } from "lucide-react";

interface ServiceData {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  price?: string;
}

interface ServiceCardProps {
  service: ServiceData;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const { t } = useTranslation();
  const { language } = useLang();

  // Get active translation keys
  const title = language === "ar" ? service.title.ar : service.title.en;
  const description = language === "ar" ? service.description.ar : service.description.en;

  // Dynamically assign luxury icons depending on titles
  const getIcon = (titleStr: string) => {
    const checkText = titleStr.toLowerCase();
    if (checkText.includes("identity") || checkText.includes("هوية")) {
      return <Layers className="w-8 h-8 text-brand-blue" />;
    } else if (checkText.includes("logo") || checkText.includes("شعار")) {
      return <Award className="w-8 h-8 text-brand-blue" />;
    } else if (checkText.includes("social") || checkText.includes("تواصل")) {
      return <Share2 className="w-8 h-8 text-brand-blue" />;
    }
    return <ShieldCheck className="w-8 h-8 text-brand-blue" />;
  };

  return (
    <div
      id={`service-card-${service.id}`}
      className="relative p-8 bg-white dark:bg-studio-dark/50 border border-neutral-200/80 dark:border-brand-blue/10 box-glow rounded-xl overflow-hidden group transition-all duration-500 hover:-translate-y-1.5 box-glow-hover"
    >
      {/* Absolute decorative accent dots */}
      <span className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-blue/5 to-transparent rounded-full pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></span>

      {/* Numerical Mono Index Label */}
      <div className="flex items-center justify-between mb-8">
        <span className="font-mono text-xs font-semibold tracking-widest text-brand-blue bg-brand-blue/5 px-2.5 py-1 rounded">
          0{index + 1}
        </span>
        <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
      </div>

      {/* Icon Frame */}
      <div className="mb-6 inline-block p-3 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/40 group-hover:border-brand-blue/20 transition-colors">
        {getIcon(service.title.en || "")}
      </div>

      {/* Service Titles */}
      <h3 className="font-display font-bold text-xl md:text-2xl text-neutral-950 dark:text-neutral-50 mb-4 transition-colors group-hover:text-brand-blue">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400 mb-8 min-h-[70px]">
        {description}
      </p>

      {/* Price Sub-card */}
      {service.price && (
        <div className="pt-5 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between">
          <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">
            {t("services.starting")}
          </span>
          <span className="text-base font-mono font-bold text-brand-blue">
            {service.price}
          </span>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
