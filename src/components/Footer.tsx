import React from "react";
import { useTranslation } from "react-i18next";
import { Mail, MessageCircle, Instagram, Facebook, ArrowUp } from "lucide-react";

interface FooterProps {
  onNavigate: (path: string) => void;
  socials?: {
    whatsapp: string;
    instagram: string;
    facebook: string;
    email: string;
  };
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, socials }) => {
  const { t } = useTranslation();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const customSocials = socials || {
    whatsapp: "https://wa.me/201012345678",
    instagram: "https://instagram.com/ghazal_works",
    facebook: "https://facebook.com/ghazalworksstudio",
    email: "mo7amedg7azal@gmail.com",
  };

  return (
    <footer className="relative bg-transparent border-t border-neutral-200/40 dark:border-brand-blue/15 py-12 md:py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-center justify-between">
        
        {/* Branding & Mission */}
        <div className="text-center md:text-left rtl:md:text-right">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
            <span className="font-display text-lg font-extrabold tracking-tight text-neutral-900 dark:text-white uppercase">
              Ghazal Works Studio
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue"></span>
          </div>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto md:mx-0">
            Timeless visual intelligence. Specializing in luxurious logo creations, layout systems, and high-convert social designs.
          </p>
        </div>

        {/* Dynamic Social Links */}
        <div className="flex flex-col items-center">
          <span className="text-xs tracking-wider uppercase font-mono text-neutral-400 mb-4 block">
            {t("contact.social")}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={customSocials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-800 rounded-full hover:border-brand-blue hover:text-brand-blue transition-all duration-300 transform hover:-translate-y-1 text-neutral-700 dark:text-neutral-300"
              title="WhatsApp Message Link"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href={customSocials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-800 rounded-full hover:border-brand-blue hover:text-brand-blue transition-all duration-300 transform hover:-translate-y-1 text-neutral-700 dark:text-neutral-300"
              title="Instagram Page"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={customSocials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-800 rounded-full hover:border-brand-blue hover:text-brand-blue transition-all duration-300 transform hover:-translate-y-1 text-neutral-700 dark:text-neutral-300"
              title="Facebook Profile Page"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${customSocials.email}`}
              className="p-3 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-800 rounded-full hover:border-brand-blue hover:text-brand-blue transition-all duration-300 transform hover:-translate-y-1 text-neutral-700 dark:text-neutral-300"
              title="Secondary Mailto"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Back to top & Details */}
        <div className="text-center md:text-right rtl:md:text-left flex flex-col items-center md:items-end gap-3">
          <button
            onClick={handleBackToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 text-xs font-mono rounded cursor-pointer hover:border-brand-blue hover:text-brand-blue transition-all duration-300 text-neutral-700 dark:text-neutral-300"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          
          <div className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
            &copy; {currentYear} Ghazal Works Studio. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
