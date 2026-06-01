import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Save, Loader2, Image, Trash2, CheckCircle, AlertCircle } from "lucide-react";

interface SettingsData {
  tagline: { en: string; ar: string };
  heroTitle: { en: string; ar: string };
  heroSubtext: { en: string; ar: string };
  logoUrl?: string;
}

interface SiteSettingsProps {
  token: string | null;
  settings: SettingsData;
  onRefreshSettings: () => void;
}

export const SiteSettings: React.FC<SiteSettingsProps> = ({ token, settings, onRefreshSettings }) => {
  const { t } = useTranslation();

  // Inputs
  const [taglineEn, setTaglineEn] = useState(settings.tagline.en);
  const [taglineAr, setTaglineAr] = useState(settings.tagline.ar);
  const [heroTitleEn, setHeroTitleEn] = useState(settings.heroTitle.en);
  const [heroTitleAr, setHeroTitleAr] = useState(settings.heroTitle.ar);
  const [heroSubEn, setHeroSubEn] = useState(settings.heroSubtext.en);
  const [heroSubAr, setHeroSubAr] = useState(settings.heroSubtext.ar);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string>(settings.logoUrl || "");

  // Indicators
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    setTaglineEn(settings.tagline.en);
    setTaglineAr(settings.tagline.ar);
    setHeroTitleEn(settings.heroTitle.en);
    setHeroTitleAr(settings.heroTitle.ar);
    setHeroSubEn(settings.heroSubtext.en);
    setHeroSubAr(settings.heroSubtext.ar);
    setLogoPreviewUrl(settings.logoUrl || "");
  }, [settings]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setLogoFile(file);
      setLogoPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemoveLogo = async () => {
    setLogoFile(null);
    setLogoPreviewUrl("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorText("");

    try {
      const formData = new FormData();
      formData.append(
        "tagline",
        JSON.stringify({ en: taglineEn, ar: taglineAr })
      );
      formData.append(
        "heroTitle",
        JSON.stringify({ en: heroTitleEn, ar: heroTitleAr })
      );
      formData.append(
        "heroSubtext",
        JSON.stringify({ en: heroSubEn, ar: heroSubAr })
      );

      if (logoFile) {
        formData.append("logo", logoFile);
      } else if (!logoPreviewUrl) {
        formData.append("removeLogo", "true");
      }

      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        setSuccess(true);
        onRefreshSettings();
        // Clear local file
        setLogoFile(null);
      } else {
        const errData = await res.json();
        setErrorText(errData.error || t("admin.settings.error"));
      }
    } catch {
      setErrorText("Failed to update site settings. Connection timeout.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
      
      {/* Title */}
      <div>
        <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
          {t("admin.settings.title")}
        </h2>
        <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
          Dynamic Content Customizer
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        
        {/* Status checks */}
        {success && (
          <div className="flex items-center gap-2.5 p-4 bg-green-500/10 text-green-500 rounded-lg border border-green-500/20 text-sm">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>{t("admin.settings.success")}</span>
          </div>
        )}

        {errorText && (
          <div className="flex items-center gap-2.5 p-4 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        {/* Section: LOGO UPLOADER */}
        <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl">
          <h3 className="text-sm font-mono uppercase tracking-wider font-semibold text-neutral-500 mb-4">
            {t("admin.settings.logo")}
          </h3>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            
            {/* Logo Preview box */}
            <div className="w-24 h-24 rounded-lg bg-neutral-100 dark:bg-studio-dark/80 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center overflow-hidden p-3 relative group">
              {logoPreviewUrl ? (
                <img
                  src={logoPreviewUrl}
                  alt="Studio Logo preview"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <Image className="w-7 h-7 text-neutral-400" />
              )}
            </div>

            {/* Upload interactions */}
            <div className="flex-1 space-y-3 text-center sm:text-left rtl:sm:text-right">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <label className="px-4 py-2 bg-brand-blue hover:bg-brand-hover text-white text-xs font-semibold rounded cursor-pointer transition-colors">
                  <span>Upload Logo Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                
                {logoPreviewUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="px-4 py-2 border border-rose-500 text-rose-500 hover:bg-rose-500/10 text-xs font-semibold rounded cursor-pointer transition-colors"
                  >
                    Remove Logo
                  </button>
                )}
              </div>
              <p className="text-xs text-neutral-400">{t("admin.settings.logoHelp")}</p>
            </div>

          </div>
        </div>

        {/* Section BILINGUAL HEADLINES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Tagline Inputs */}
          <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
              Section Taglines
            </h3>
            
            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.settings.taglineEn")}</label>
              <input
                type="text"
                value={taglineEn}
                onChange={(e) => setTaglineEn(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.settings.taglineAr")}</label>
              <input
                type="text"
                value={taglineAr}
                onChange={(e) => setTaglineAr(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
              />
            </div>
          </div>

          {/* Hero Titles Inputs */}
          <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
              Hero Headlines
            </h3>
            
            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.settings.heroTitleEn")}</label>
              <input
                type="text"
                value={heroTitleEn}
                onChange={(e) => setHeroTitleEn(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.settings.heroTitleAr")}</label>
              <input
                type="text"
                value={heroTitleAr}
                onChange={(e) => setHeroTitleAr(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
              />
            </div>
          </div>

        </div>

        {/* Section: Subtext paragraph */}
        <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
            Hero Biography Descriptions
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.settings.heroSubEn")}</label>
              <textarea
                rows={4}
                value={heroSubEn}
                onChange={(e) => setHeroSubEn(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.settings.heroSubAr")}</label>
              <textarea
                rows={4}
                value={heroSubAr}
                onChange={(e) => setHeroSubAr(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Transmitting adjustments...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{t("admin.settings.save")}</span>
            </>
          )}
        </button>

      </form>
    </div>
  );
};

export default SiteSettings;
