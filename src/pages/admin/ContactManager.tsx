import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Save, Loader2, Link, MessageSquare, Instagram, Facebook, Mail, CheckCircle, AlertCircle } from "lucide-react";

interface ContactInfoData {
  whatsapp: string;
  instagram: string;
  facebook: string;
  email: string;
}

interface ContactManagerProps {
  token: string | null;
  contactInfo: ContactInfoData;
  onRefreshContactInfo: () => void;
}

export const ContactManager: React.FC<ContactManagerProps> = ({
  token,
  contactInfo,
  onRefreshContactInfo,
}) => {
  const { t } = useTranslation();

  // Inputs
  const [whatsapp, setWhatsapp] = useState(contactInfo.whatsapp);
  const [instagram, setInstagram] = useState(contactInfo.instagram);
  const [facebook, setFacebook] = useState(contactInfo.facebook);
  const [email, setEmail] = useState(contactInfo.email);

  // Status indicators
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    setWhatsapp(contactInfo.whatsapp);
    setInstagram(contactInfo.instagram);
    setFacebook(contactInfo.facebook);
    setEmail(contactInfo.email);
  }, [contactInfo]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorText("");

    if (!email.trim() || !whatsapp.trim()) {
      setErrorText("WhatsApp and primary email are required channels.");
      setSaving(false);
      return;
    }

    try {
      const res = await fetch("/api/contact-info/info", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          whatsapp,
          instagram,
          facebook,
          email,
        }),
      });

      if (res.ok) {
        setSuccess(true);
        onRefreshContactInfo();
      } else {
        const data = await res.json();
        setErrorText(data.error || "Failed to update contact connections.");
      }
    } catch {
      setErrorText("Meticulous sync operations failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
      
      {/* Title Header */}
      <div>
        <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
          {t("admin.contact.title")}
        </h2>
        <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
          Configure Direct Social Directories
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        
        {/* Alerts statuses */}
        {success && (
          <div className="flex items-center gap-2.5 p-4 bg-green-500/10 text-green-500 rounded-lg border border-green-500/20 text-sm">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>{t("admin.contact.success")}</span>
          </div>
        )}

        {errorText && (
          <div className="flex items-center gap-2.5 p-4 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        {/* Channels grid */}
        <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl space-y-6">
          <h3 className="text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
            Active Contact Channels
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Whatsapp Link field */}
            <div>
              <label className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
                <MessageSquare className="w-4 h-4 text-green-500" />
                <span>{t("admin.contact.whatsapp")}</span>
              </label>
              <input
                type="text"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
                placeholder="https://wa.me/201012345678"
              />
            </div>

            {/* Instagram Profile Link field */}
            <div>
              <label className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>{t("admin.contact.instagram")}</span>
              </label>
              <input
                type="url"
                required
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
                placeholder="https://instagram.com/instagram_handle"
              />
            </div>

            {/* Facebook Profile Link field */}
            <div>
              <label className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
                <Facebook className="w-4 h-4 text-blue-500" />
                <span>{t("admin.contact.facebook")}</span>
              </label>
              <input
                type="url"
                required
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
                placeholder="https://facebook.com/facebook_handle"
              />
            </div>

            {/* Primary Email Address field */}
            <div>
              <label className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
                <Mail className="w-4 h-4 text-brand-blue" />
                <span>{t("admin.contact.email")}</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
                placeholder="mo7amedg7azal@gmail.com"
              />
            </div>

          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Updating connections...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{t("admin.contact.save")}</span>
            </>
          )}
        </button>

      </form>
    </div>
  );
};

export default ContactManager;
