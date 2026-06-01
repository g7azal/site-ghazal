import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Save, Loader2, CheckCircle, AlertCircle, Wrench } from "lucide-react";

interface ServiceItem {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  price?: string;
}

interface ServicesManagerProps {
  token: string | null;
  services: ServiceItem[];
  onRefreshServices: () => void;
}

export const ServicesManager: React.FC<ServicesManagerProps> = ({
  token,
  services,
  onRefreshServices,
}) => {
  const { t } = useTranslation();

  // Pick index representing active service edited
  const [activeIdx, setActiveIdx] = useState(0);

  // Form Inputs mapped to active selection
  const [titleEn, setTitleEn] = useState("");
  const [titleAr, setTitleAr] = useState("");
  const [descEn, setDescEn] = useState("");
  const [descAr, setDescAr] = useState("");
  const [price, setPrice] = useState("");

  // Status Handlers
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    if (services[activeIdx]) {
      const activeObj = services[activeIdx];
      setTitleEn(activeObj.title.en);
      setTitleAr(activeObj.title.ar);
      setDescEn(activeObj.description.en);
      setDescAr(activeObj.description.ar);
      setPrice(activeObj.price || "");
      setSuccess(false);
      setErrorText("");
    }
  }, [activeIdx, services]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorText("");

    const targetService = services[activeIdx];
    if (!targetService) return;

    try {
      const res = await fetch(`/api/services/${targetService.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: { en: titleEn, ar: titleAr },
          description: { en: descEn, ar: descAr },
          price: price,
        }),
      });

      if (res.ok) {
        setSuccess(true);
        onRefreshServices();
      } else {
        const data = await res.json();
        setErrorText(data.error || "Failed to update service card.");
      }
    } catch {
      setErrorText("Meticulous network synchronization timed out.");
    } finally {
      setSaving(false);
    }
  };

  if (services.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-neutral-400">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-brand-blue" />
        <span>Loading services matrices...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
      
      {/* Title Header */}
      <div>
        <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
          {t("admin.services.title")}
        </h2>
        <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
          Dynamic Pricing & Details Editor
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl">
        
        {/* Left tabs selection column spans 4 cols */}
        <div className="lg:col-span-4 space-y-2 pb-4">
          <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider pl-1.5 pb-2 block">
            Select Offering Card
          </span>
          {services.map((srv, idx) => (
            <button
              key={srv.id}
              onClick={() => setActiveIdx(idx)}
              className={`w-full flex items-center justify-between p-4 rounded-xl text-left rtl:text-right border font-bold text-sm cursor-pointer transition-all duration-300 ${
                activeIdx === idx
                  ? "bg-brand-blue/5 border-brand-blue text-brand-blue shadow-lg shadow-brand-blue/5"
                  : "bg-neutral-50/50 dark:bg-neutral-950/10 border-neutral-150 dark:border-neutral-850 hover:border-brand-blue/40 text-neutral-800 dark:text-neutral-200"
              }`}
            >
              <div className="truncate">
                <span className="block font-mono text-[10px] text-neutral-450 uppercase mb-1">Service 0{idx + 1}</span>
                <span className="truncate">{srv.title.en}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Right editor details sheet spans 8 cols */}
        <div className="lg:col-span-8 bg-neutral-50/55 dark:bg-neutral-950/25 p-6 md:p-10 border border-neutral-200 dark:border-brand-blue/10 rounded-xl">
          
          <div className="flex items-center gap-2 mb-6 text-brand-blue font-semibold">
            <Wrench className="w-5 h-5" />
            <span className="font-display text-base tracking-wide capitalize">
              Edit: {titleEn}
            </span>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            
            {/* Messages feedback */}
            {success && (
              <div className="flex items-center gap-2.5 p-4 bg-green-500/10 text-green-500 rounded-lg border border-green-500/20 text-sm">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>{t("admin.services.success")}</span>
              </div>
            )}

            {errorText && (
              <div className="flex items-center gap-2.5 p-4 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorText}</span>
              </div>
            )}

            {/* Price section */}
            <div>
              <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
                {t("admin.services.price")}
              </label>
              <input
                type="text"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
                placeholder="e.g., $1,200+"
              />
            </div>

            {/* Titles translation fields override */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">Title Name (EN)</label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">Title Name (AR)</label>
                <input
                  type="text"
                  required
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Descriptions translation fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">Service Description (EN)</label>
                <textarea
                  rows={4}
                  required
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">Service Description (AR)</label>
                <textarea
                  rows={4}
                  required
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none"
                ></textarea>
              </div>
            </div>

            {/* Save Buttons */}
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving details...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>{t("admin.services.save")}</span>
                </>
              )}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default ServicesManager;
