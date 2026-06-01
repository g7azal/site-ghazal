import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Save, Loader2, Image, Trash2, CheckCircle, AlertCircle } from "lucide-react";

interface AboutData {
  photoUrl: string;
  bio: { en: string; ar: string };
  skills: string[];
}

interface AboutManagerProps {
  token: string | null;
  about: AboutData;
  onRefreshAbout: () => void;
}

export const AboutManager: React.FC<AboutManagerProps> = ({ token, about, onRefreshAbout }) => {
  const { t } = useTranslation();

  // Inputs
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState(about.photoUrl || "");
  const [bioEn, setBioEn] = useState(about.bio.en);
  const [bioAr, setBioAr] = useState(about.bio.ar);
  const [skillsText, setSkillsText] = useState((about.skills || []).join(", "));

  // Status indicators
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    setPhotoPreview(about.photoUrl || "");
    setBioEn(about.bio.en);
    setBioAr(about.bio.ar);
    setSkillsText((about.skills || []).join(", "));
  }, [about]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorText("");

    if (!bioEn.trim() || !bioAr.trim()) {
      setErrorText("Biography details are required.");
      setSaving(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("bio", JSON.stringify({ en: bioEn, ar: bioAr }));

      // Split and clean skills tags
      const cleanSkills = skillsText
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
      formData.append("skills", JSON.stringify(cleanSkills));

      if (photoFile) {
        formData.append("photo", photoFile);
      }

      const res = await fetch("/api/about", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        setSuccess(true);
        onRefreshAbout();
        setPhotoFile(null); // Clear local uploaded file
      } else {
        const data = await res.json();
        setErrorText(data.error || "Failed to update profile biography.");
      }
    } catch {
      setErrorText("Biographical upload failed. Check files size are under 10MB.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
      
      {/* Title Header */}
      <div>
        <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
          {t("admin.about.title")}
        </h2>
        <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
          Designer Bio Profile Manager
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        
        {/* Status codes */}
        {success && (
          <div className="flex items-center gap-2.5 p-4 bg-green-500/10 text-green-500 rounded-lg border border-green-500/20 text-sm">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>{t("admin.about.success")}</span>
          </div>
        )}

        {errorText && (
          <div className="flex items-center gap-2.5 p-4 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        {/* Section Portrait image upload */}
        <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl">
          <h3 className="text-sm font-mono uppercase tracking-wider font-semibold text-neutral-500 mb-4">
            {t("admin.about.photo")}
          </h3>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            
            {/* Profile Picture Frame preview */}
            <div className="w-24 h-32 rounded-lg bg-neutral-100 dark:bg-studio-dark/80 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center overflow-hidden relative group">
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Designer portrait"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <Image className="w-7 h-7 text-neutral-400" />
              )}
            </div>

            {/* Inputs triggers */}
            <div className="flex-1 space-y-3 text-center sm:text-left rtl:sm:text-right">
              <label className="px-4 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-xs font-semibold rounded cursor-pointer transition-colors inline-block">
                <span>Select New Headshot</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <p className="text-xs text-neutral-450">Supports JPG, PNG, or WebP. Optimal format aspect ratio (4:5).</p>
            </div>

          </div>
        </div>

        {/* Section: Written biographies */}
        <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl space-y-5">
          <h3 className="text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
            Biographies (Bilingual)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.about.bioEn")}</label>
              <textarea
                rows={6}
                required
                value={bioEn}
                onChange={(e) => setBioEn(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-550 dark:text-neutral-400 mb-1.5">{t("admin.about.bioAr")}</label>
              <textarea
                rows={6}
                required
                value={bioAr}
                onChange={(e) => setBioAr(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none text-right"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Section Skills listings */}
        <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
            Technical Skillsets
          </h3>

          <div>
            <label className="block text-xs font-semibold text-neutral-550 dark:text-neutral-400 mb-2">{t("admin.about.skills")}</label>
            <input
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
              placeholder="e.g. Visual Branding, Typographic Pairing, Art Direction"
            />
            <p className="text-xs text-neutral-400 mt-2">{t("admin.about.skillsHelp")}</p>
          </div>
        </div>

        {/* Save button actions */}
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Updating sitemap...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{t("admin.about.save")}</span>
            </>
          )}
        </button>

      </form>
    </div>
  );
};

export default AboutManager;
