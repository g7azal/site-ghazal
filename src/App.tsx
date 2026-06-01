import React, { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "./context/LangContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Page Views
import { Home } from "./pages/Home";
import { Portfolio } from "./pages/Portfolio";
import { Services } from "./pages/Services";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/admin/Login";
import { Dashboard } from "./pages/admin/Dashboard";

// Modal element
import { PortfolioModal } from "./components/PortfolioModal";
import { Loader2 } from "lucide-react";

export const App: React.FC = () => {
  const { i18n } = useTranslation();
  const { language } = useLang();

  // Root Client-side Router Path State
  // Default parsing from URL hash/state (simplistic & robust)
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const hash = window.location.hash.replace("#", "");
    if (["/portfolio", "/services", "/about", "/contact", "/login", "/admin"].includes(hash)) {
      return hash;
    }
    return "/";
  });

  // Global states fetched from CMS Backend
  const [settings, setSettings] = useState({
    tagline: { en: "ELITE GRAPHIC DESIGN COUTURE", ar: "تصاميم فريدة تعبر عن هويتك" },
    heroTitle: { en: "Ghazal Works Studio", ar: "استوديو غزال للأعمال الفنية" },
    heroSubtext: {
      en: "An elite graphic design studio specializing in luxury brand transformations, identity layout briefs, and responsive vector systems.",
      ar: "استوديو تصميم متميز مختص ببناء الهويات البصرية الفاخرة للأعمال والشعار الفني والعلامات التجارية.",
    },
    logoUrl: "",
  });

  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [about, setAbout] = useState({
    photoUrl: "",
    bio: {
      en: "Mohamed Ghazal is a pioneering visual planner and identity engineer crafting editorial, high-end brands with meticulous digital detail.",
      ar: "محمد غزال مصمم بصري يبني هويات فنية فاخرة ومصقولة للعلامات التجارية والمؤسسات بخطوط هندسية رقمية متميزة.",
    },
    skills: ["Brand Strategy", "Vector Layouts", "Logo Typography", "Arabic Lettering"],
  });

  const [contactInfo, setContactInfo] = useState({
    whatsapp: "https://wa.me/201012345678",
    instagram: "https://instagram.com/ghazal_works",
    facebook: "https://facebook.com/ghazalworksstudio",
    email: "mo7amedg7azal@gmail.com",
  });

  const [loadingData, setLoadingData] = useState(true);
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState<any | null>(null);

  // Sync state changes with URL hash for persistent browser reloads
  useEffect(() => {
    window.location.hash = currentPath;
  }, [currentPath]);

  // Hook-up helper to propagate adjustments
  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fetchAllCmsData = useCallback(async () => {
    try {
      // 1. Fetch settings
      const settingsRes = await fetch("/api/settings");
      if (settingsRes.ok) {
        const settingsData = await settingsRes.json();
        if (settingsData) setSettings(settingsData);
      }

      // 2. Fetch portfolio lists
      const portfolioRes = await fetch("/api/portfolio");
      if (portfolioRes.ok) {
        const portfolioData = await portfolioRes.json();
        if (portfolioData) setPortfolio(portfolioData);
      }

      // 3. Fetch services cards
      const servicesRes = await fetch("/api/services");
      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        if (servicesData) setServices(servicesData);
      }

      // 4. Fetch Biography Details
      const aboutRes = await fetch("/api/about");
      if (aboutRes.ok) {
        const aboutData = await aboutRes.json();
        if (aboutData) setAbout(aboutData);
      }

      // 5. Fetch linkages metrics
      const contactInfoRes = await fetch("/api/contact-info");
      if (contactInfoRes.ok) {
        const contactInfoData = await contactInfoRes.json();
        if (contactInfoData) setContactInfo(contactInfoData);
      }
    } catch (e) {
      console.warn("Failed syncing API channels. Running fallback static presets.", e);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetchAllCmsData();
  }, [fetchAllCmsData]);

  // Renders correct active page component based on internal state
  const renderPageLayout = () => {
    switch (currentPath) {
      case "/portfolio":
        return (
          <Portfolio
            portfolio={portfolio}
            onOpenDetails={setSelectedPortfolioItem}
            loading={loadingData}
          />
        );
      case "/services":
        return <Services services={services} loading={loadingData} />;
      case "/about":
        return <About about={about} loading={loadingData} />;
      case "/contact":
        return <Contact socials={contactInfo} />;
      case "/login":
        return <Login onNavigate={handleNavigate} />;
      case "/admin":
        return (
          <Dashboard
            onNavigate={handleNavigate}
            settings={settings}
            about={about}
            services={services}
            portfolio={portfolio}
            contactInfo={contactInfo}
            onRefreshAllData={fetchAllCmsData}
          />
        );
      case "/":
      default:
        // Render Home Landing overview default
        return (
          <Home
            settings={settings}
            services={services}
            portfolio={portfolio}
            onNavigate={handleNavigate}
            onOpenPortfolioDetails={setSelectedPortfolioItem}
          />
        );
    }
  };

  // Hide general visual layout controls while in active cms control board
  const isAdminView = currentPath === "/admin";

  if (loadingData && currentPath !== "/login" && currentPath !== "/admin") {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-studio-dark text-neutral-400">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-brand-blue mx-auto mb-4" />
          <span className="text-sm font-mono tracking-widest text-neutral-500 uppercase">Synchronizing Creative Space...</span>
        </div>
      </div>
    );
  }

  const logoTitleText = language === "ar" ? settings.heroTitle.ar : settings.heroTitle.en;

  return (
    <div className="min-h-screen bg-white dark:bg-studio-dark text-neutral-900 dark:text-neutral-100 flex flex-col justify-between font-sans transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Dynamic Grid Background Effect */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none z-0" 
        style={{ 
          backgroundImage: "radial-gradient(#0066FF 1px, transparent 1px)", 
          backgroundSize: "40px 40px" 
        }}
      ></div>

      {/* Subtle Glow Accent Lights */}
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-[#0066FF] rounded-full blur-[150px] opacity-[0.08] pointer-events-none z-0"></div>
      <div className="absolute top-1/4 -right-24 w-[300px] h-[300px] bg-[#0066FF] rounded-full blur-[120px] opacity-[0.06] pointer-events-none z-0"></div>
      
      {/* 1. Navbar */}
      {!isAdminView && (
        <Navbar
          currentPath={currentPath}
          onNavigate={handleNavigate}
          logoUrl={settings.logoUrl}
          heroTitle={logoTitleText}
        />
      )}

      {/* 2. Transition Body Container */}
      <div className="flex-grow">
        {renderPageLayout()}
      </div>

      {/* 3. Footer */}
      {!isAdminView && <Footer currentPath={currentPath} onNavigate={handleNavigate} logoUrl={settings.logoUrl} />}

      {/* 4. Detail Carousel Modal popup */}
      {selectedPortfolioItem && (
        <PortfolioModal
          item={selectedPortfolioItem}
          onClose={() => setSelectedPortfolioItem(null)}
        />
      )}

    </div>
  );
};

export default App;
