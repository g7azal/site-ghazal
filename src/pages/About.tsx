import React from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { Award, Briefcase, BadgeCheck, Loader2 } from "lucide-react";

interface AboutData {
  photoUrl: string;
  bio: { en: string; ar: string };
  skills: string[];
}

interface AboutProps {
  about: AboutData;
  loading?: boolean;
}

export const About: React.FC<AboutProps> = ({ about, loading = false }) => {
  const { t } = useTranslation();
  const { language } = useLang();

  const bio = language === "ar" ? about.bio.ar : about.bio.en;

  return (
    <div className="bg-transparent min-h-[85vh] pt-32 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin mb-4" />
            <span className="text-sm text-neutral-500 tracking-wider font-mono">Fetching editorial biography...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual designer headshot frame spans 5 cols */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm w-full">
                
                {/* Floating graphic backdrop glow */}
                <span className="absolute -inset-1.5 bg-gradient-to-r from-brand-blue to-brand-hover rounded-2xl blur opacity-20 pointer-events-none group-hover:opacity-35 transition duration-500"></span>

                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-brand-blue/10">
                  <img
                    src={about.photoUrl || "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?q=80&w=600&auto=format&fit=crop"}
                    alt="Mohamed Ghazal / Lead Core Designer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Decorative corner tag */}
                  <div className="absolute bottom-4 left-4 rtl:right-4 rtl:left-auto bg-white/90 dark:bg-studio-dark/95 backdrop-blur px-3 py-1.5 rounded border border-neutral-200 dark:border-neutral-800 text-[10px] font-mono tracking-widest uppercase font-semibold text-brand-blue">
                    Studio Director
                  </div>
                </div>

              </div>
            </div>

            {/* Content segment panels spans 7 cols */}
            <div className="lg:col-span-7 flex flex-col justify-start text-left rtl:text-right">
              
              {/* Badge */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-mono font-semibold uppercase tracking-wider text-brand-blue bg-brand-blue/10 rounded">
                  {t("about.title")}
                </span>
              </div>

              {/* Title heading */}
              <h1 className="font-display font-black text-3xl md:text-5xl text-neutral-950 dark:text-neutral-50 mb-6 uppercase tracking-tight">
                {t("about.subtitle")}
              </h1>

              {/* Biography Details */}
              <p className="font-sans font-light text-base md:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300 mb-8 whitespace-pre-line border-t border-neutral-100 dark:border-neutral-900/50 pt-6">
                {bio}
              </p>

              {/* Skills Tags directories list */}
              {about.skills && about.skills.length > 0 && (
                <div className="border-t border-neutral-100 dark:border-neutral-900/50 pt-8">
                  <span className="text-xs uppercase font-mono tracking-wider font-semibold text-neutral-450 dark:text-neutral-500 mb-4 block">
                    {t("about.skills")}
                  </span>
                  
                  {/* Grid tags list */}
                  <div className="flex flex-wrap gap-2.5">
                    {about.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/20 text-xs font-mono font-bold text-neutral-700 dark:text-neutral-300 hover:border-brand-blue transition-colors duration-300"
                      >
                        <BadgeCheck className="w-3.5 h-3.5 text-brand-blue" />
                        <span>{skill.trim()}</span>
                      </span>
                    ))}
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default About;
