import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import { ShieldCheck, Mail, Lock, Loader2, AlertCircle } from "lucide-react";

interface LoginProps {
  onNavigate: (path: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const { t } = useTranslation();
  const { login, isAuthenticated, loading } = useAuth();

  // Inputs
  const [email, setEmail] = useState("mo7amedg7azal@gmail.com");
  const [password, setPassword] = useState("ghazal2026");

  // Statuses
  const [authLoading, setAuthLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isAuthenticated && !loading) {
      onNavigate("/admin");
    }
  }, [isAuthenticated, loading, onNavigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please fill out all credentials.");
      return;
    }

    setErrorMessage("");
    setAuthLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save auth details inside context
        login(data.token, data.admin);
        onNavigate("/admin");
      } else {
        setErrorMessage(data.error || t("admin.login.error"));
      }
    } catch (err) {
      setErrorMessage("Connection failed. Check your network.");
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="bg-neutral-50 dark:bg-studio-dark min-h-screen pt-32 pb-24 flex items-center justify-center px-6 transition-colors duration-300">
      
      {/* Dynamic Background visual ornaments */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-brand-blue to-brand-hover opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
      </div>

      {/* Main card box container */}
      <div className="w-full max-w-md bg-white dark:bg-neutral-950/45 p-8 md:p-10 rounded-2xl border border-neutral-200 dark:border-brand-blue/15 shadow-2xl flex flex-col items-center">
        
        {/* Emblem */}
        <div className="p-3.5 bg-brand-blue/10 dark:bg-brand-blue/5 border border-brand-blue/20 rounded-full text-brand-blue mb-6">
          <ShieldCheck className="w-8 h-8" />
        </div>

        {/* Headings */}
        <h1 className="font-display font-black text-2xl md:text-3xl text-neutral-950 dark:text-neutral-50 text-center uppercase tracking-tight mb-2">
          {t("admin.login.title")}
        </h1>
        <p className="text-xs font-mono tracking-widest text-neutral-400 text-center uppercase mb-8">
          Authorized Studio Entry Only
        </p>

        {/* Form panel */}
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          
          {/* Output message checks */}
          {errorMessage && (
            <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-950/25 border border-red-200 dark:border-red-900/50 text-red-500 rounded-lg text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 animate-pulse" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Email field */}
          <div>
            <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
              {t("admin.login.email")}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-neutral-50 dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white transition-all font-mono"
                placeholder="mo7amedg7azal@gmail.com"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">
              {t("admin.login.password")}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-neutral-50 dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 focus:border-brand-blue rounded-lg outline-none text-sm text-neutral-900 dark:text-white transition-all font-mono"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          {/* Authentication submit action */}
          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-3.5 bg-brand-blue hover:bg-brand-hover text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transform active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer uppercase tracking-wider font-mono text-center"
          >
            {authLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying Authentication...</span>
              </>
            ) : (
              <span>{t("admin.login.submit")}</span>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};

export default Login;
