import React from "react";
import { useTranslation } from "react-i18next";
import { ServiceCard } from "../components/ServiceCard";
import { Loader2, Wrench } from "lucide-react";

interface ServiceItem {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  price?: string;
}

interface ServicesProps {
  services: ServiceItem[];
  loading?: boolean;
}

export const Services: React.FC<ServicesProps> = ({ services, loading = false }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-transparent min-h-[85vh] pt-32 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Page Headings */}
        <div className="max-w-3xl mb-16 text-left rtl:text-right">
          <span className="text-xs uppercase tracking-widest font-mono font-semibold text-brand-blue bg-brand-blue/5 px-2.5 py-1 rounded">
            Our Offerings
          </span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-neutral-950 dark:text-neutral-50 mt-4 uppercase">
            {t("services.title")}
          </h1>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 mt-3 font-light leading-relaxed">
            {t("services.heading")}
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin mb-4" />
            <span className="text-sm text-neutral-500 tracking-wider font-mono">Formulating services frameworks...</span>
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/10">
            <Wrench className="w-10 h-10 text-neutral-450 mx-auto mb-4" />
            <h4 className="font-semibold text-sm tracking-wide text-neutral-800 dark:text-neutral-200">
              No services catalogs available right now.
            </h4>
          </div>
        ) : (
          /* Services Bento Grid list */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, idx) => (
              <ServiceCard key={srv.id} service={srv} index={idx} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Services;
