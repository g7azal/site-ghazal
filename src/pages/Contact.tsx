import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../context/LangContext";
import { MessageCircle, Instagram, Facebook, Mail, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

interface Socials {
  whatsapp: string;
  instagram: string;
  facebook: string;
  email: string;
}

interface ContactProps {
  socials?: Socials;
}

export const Contact: React.FC<ContactProps> = ({ socials }) => {
  const { t } = useTranslation();
  const { isRtl } = useLang();

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Status handlers
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  const customSocials = socials || {
    whatsapp: "https://wa.me/201012345678",
    instagram: "https://instagram.com/ghazal_works",
    facebook: "https://facebook.com/ghazalworksstudio",
    email: "mo7amedg7azal@gmail.com",
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation checks
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText("Please fill out all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorText("Please provide a valid email format.");
      return;
    }

    setErrorText("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setErrorText(result.error || t("contact.error"));
      }
    } catch (err) {
      setErrorText(t("contact.error"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-transparent min-h-[85vh] pt-32 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Page Headings */}
        <div className="max-w-3xl mb-16 text-left rtl:text-right">
          <span className="text-xs uppercase tracking-widest font-mono font-semibold text-brand-blue bg-brand-blue/5 px-2.5 py-1 rounded">
            TRANSMIT BRIEFS
          </span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-neutral-950 dark:text-neutral-50 mt-4 uppercase">
            {t("contact.title")}
          </h1>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 mt-3 font-light leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel contact form spans 7 cols */}
          <div className="lg:col-span-7 bg-neutral-50/50 dark:bg-neutral-950/20 rounded-2xl border border-neutral-150 dark:border-brand-blue/10 p-6 md:p-10 box-glow">
            
            {success ? (
              <div className="py-8 text-center flex flex-col items-center animate-fadeIn">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white mb-2">
                  Message Dispatched!
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm">
                  {t("contact.success")}
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-6 px-6 py-2 border border-neutral-300 dark:border-neutral-800 rounded-lg hover:border-brand-blue hover:text-brand-blue text-xs font-mono font-semibold cursor-pointer text-neutral-800 dark:text-neutral-200"
                >
                  Write Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Form-level error alerts */}
                {errorText && (
                  <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-950/25 text-red-500 text-sm rounded-lg border border-red-200 dark:border-red-900/40">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                {/* Name field */}
                <div>
                  <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                    {t("contact.name")}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue dark:focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white transition-all"
                    placeholder="e.g., Mohamed Ali"
                  />
                </div>

                {/* Email address field */}
                <div>
                  <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                    {t("contact.email")}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue dark:focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white transition-all"
                    placeholder="e.g., brand@domain.com"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                    {t("contact.message")}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue dark:focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white transition-all resize-none"
                    placeholder="Introduce your brand project brief here..."
                  ></textarea>
                </div>

                {/* Submit action button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer tracking-wider uppercase"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t("contact.submitting")}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t("contact.submit")}</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

          {/* Right panel social directories spans 5 cols */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-neutral-50/50 dark:bg-neutral-950/20 rounded-2xl border border-neutral-150 dark:border-brand-blue/10 p-8 box-glow">
              <h3 className="font-display font-extrabold text-xl dark:text-white uppercase mb-6">
                Social Directories
              </h3>
              
              <div className="flex flex-col gap-4">
                
                {/* Whatsapp Link */}
                <a
                  href={customSocials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-studio-dark hover:border-brand-blue group transition-all duration-300"
                >
                  <span className="p-3 bg-green-500/10 text-green-500 rounded-lg group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div className="text-left rtl:text-right">
                    <span className="block text-xs uppercase font-mono text-neutral-450 tracking-wider">WhatsApp Contact</span>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">Chat instantly wa.me</span>
                  </div>
                </a>

                {/* Instagram Profile */}
                <a
                  href={customSocials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-studio-dark hover:border-brand-blue group transition-all duration-300"
                >
                  <span className="p-3 bg-pink-500/10 text-pink-500 rounded-lg group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <div className="text-left rtl:text-right">
                    <span className="block text-xs uppercase font-mono text-neutral-450 tracking-wider">Instagram Portfolio</span>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">@ghazal_works</span>
                  </div>
                </a>

                {/* Facebook Profile */}
                <a
                  href={customSocials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-studio-dark hover:border-brand-blue group transition-all duration-300"
                >
                  <span className="p-3 bg-blue-500/10 text-blue-500 rounded-lg group-hover:scale-110 transition-transform">
                    <Facebook className="w-5 h-5" />
                  </span>
                  <div className="text-left rtl:text-right">
                    <span className="block text-xs uppercase font-mono text-neutral-450 tracking-wider">Facebook Studio</span>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">ghazalworksstudio</span>
                  </div>
                </a>

                {/* Direct Mail */}
                <a
                  href={`mailto:${customSocials.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-studio-dark hover:border-brand-blue group transition-all duration-300"
                >
                  <span className="p-3 bg-brand-blue/10 text-brand-blue rounded-lg group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="text-left rtl:text-right">
                    <span className="block text-xs uppercase font-mono text-neutral-450 tracking-wider">Primary Email Address</span>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white font-mono">{customSocials.email}</span>
                  </div>
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
