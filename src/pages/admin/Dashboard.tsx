import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { AdminSidebar } from "../../components/AdminSidebar";
import { SiteSettings } from "./SiteSettings";
import { PortfolioManager } from "./PortfolioManager";
import { ServicesManager } from "./ServicesManager";
import { AboutManager } from "./AboutManager";
import { ContactManager } from "./ContactManager";
import { MessagesInbox } from "./MessagesInbox";
import {
  FolderKanban,
  Wrench,
  Mail,
  Cog,
  ArrowRight,
  ShieldAlert,
  Loader2,
  TrendingUp,
} from "lucide-react";

interface DashboardProps {
  onNavigate: (path: string) => void;
  settings: any;
  about: any;
  services: any[];
  portfolio: any[];
  contactInfo: any;
  onRefreshAllData: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  settings,
  about,
  services,
  portfolio,
  contactInfo,
  onRefreshAllData,
}) => {
  const { token, isAuthenticated, logout, loading: authLoading } = useAuth();
  
  // Section Navigation choosing
  const [activeTab, setActiveTab] = useState("overview");

  // Local inbox records fetched purely in CMS context
  const [messages, setMessages] = useState<any[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Auto route security check block
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      onNavigate("/login");
    }
  }, [isAuthenticated, authLoading, onNavigate]);

  const fetchInquiries = async () => {
    if (!token) return;
    setLoadingMessages(true);
    try {
      const res = await fetch("/api/messages", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (e) {
      console.error("Failed to query inquiries inbox backend link:", e);
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && token) {
      fetchInquiries();
    }
  }, [isAuthenticated, token]);

  const handleLogout = () => {
    logout();
    onNavigate("/login");
  };

  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-studio-dark text-neutral-400">
        <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
        <span className="ml-3 font-mono text-sm">Authenticating Admin profile...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-red-50 dark:bg-red-950/15 text-center text-red-500">
        <ShieldAlert className="w-12 h-12 mb-4 animate-bounce" />
        <h2 className="font-display font-bold text-xl uppercase tracking-wider mb-2">Unauthorized Canvas Access</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm mb-6">You must successfully log in to access these CMS directories.</p>
        <button onClick={() => onNavigate("/login")} className="px-5 py-2.5 bg-brand-blue text-white font-semibold text-sm rounded shadow-lg shadow-brand-blue/20 cursor-pointer">
          Go To Login
        </button>
      </div>
    );
  }

  // Renders correct sub section based on active sidebar tab
  const renderSubManagerContent = () => {
    switch (activeTab) {
      case "settings":
        return (
          <SiteSettings
            token={token}
            settings={settings}
            onRefreshSettings={onRefreshAllData}
          />
        );
      case "portfolio":
        return (
          <PortfolioManager
            token={token}
            portfolio={portfolio}
            onRefreshPortfolio={onRefreshAllData}
          />
        );
      case "services":
        return (
          <ServicesManager
            token={token}
            services={services}
            onRefreshServices={onRefreshAllData}
          />
        );
      case "about":
        return (
          <AboutManager
            token={token}
            about={about}
            onRefreshAbout={onRefreshAllData}
          />
        );
      case "contact":
        return (
          <ContactManager
            token={token}
            contactInfo={contactInfo}
            onRefreshContactInfo={onRefreshAllData}
          />
        );
      case "messages":
        return (
          <MessagesInbox
            token={token}
            messages={messages}
            onRefreshMessages={fetchInquiries}
          />
        );
      case "overview":
      default:
        return (
          /* Render simple dynamic cards dashboard overview */
          <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
            <div>
              <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
                Dashboard Overview
              </h2>
              <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
                Studio Management Command Deck
              </p>
            </div>

            {/* Quick KPI stats bento cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
              
              {/* Total Works count */}
              <div className="p-6 bg-neutral-50/55 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl box-glow flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-neutral-400 block mb-1">Portfolio Works</span>
                  <span className="text-3xl font-display font-extrabold text-neutral-900 dark:text-white">{portfolio.length}</span>
                </div>
                <span className="p-3 bg-brand-blue/10 text-brand-blue rounded-lg">
                  <FolderKanban className="w-6 h-6" />
                </span>
              </div>

              {/* Total Services count */}
              <div className="p-6 bg-neutral-50/55 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl box-glow flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-neutral-400 block mb-1">Total Services</span>
                  <span className="text-3xl font-display font-extrabold text-neutral-900 dark:text-white">{services.length}</span>
                </div>
                <span className="p-3 bg-green-500/10 text-green-500 rounded-lg">
                  <Wrench className="w-6 h-6" />
                </span>
              </div>

              {/* Unread brief inquiries count */}
              <div className="p-6 bg-neutral-50/55 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/10 rounded-xl box-glow flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-neutral-400 block mb-1">New Inquiries</span>
                  <span className="text-3xl font-display font-extrabold text-neutral-900 dark:text-white">{unreadMessagesCount}</span>
                </div>
                <span className={`p-3 rounded-lg ${unreadMessagesCount > 0 ? "bg-amber-500/10 text-amber-500 animate-pulse" : "bg-neutral-100 dark:bg-neutral-900 text-neutral-400"}`}>
                  <Mail className="w-6 h-6" />
                </span>
              </div>

            </div>

            {/* Quick Links panels */}
            <div className="p-6 bg-neutral-50/50 dark:bg-neutral-950/15 border border-neutral-250 dark:border-brand-blue/10 rounded-xl max-w-5xl">
              <h3 className="text-xs uppercase font-mono tracking-widest font-bold text-neutral-450 dark:text-neutral-500 mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-900 leading-none">
                Direct Content Actions
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <button
                  onClick={() => setActiveTab("portfolio")}
                  className="flex items-center justify-between p-4 rounded-lg bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-850 hover:border-brand-blue hover:text-brand-blue cursor-pointer transition-all text-sm font-semibold"
                >
                  <span>Edit Commission Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setActiveTab("settings")}
                  className="flex items-center justify-between p-4 rounded-lg bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-850 hover:border-brand-blue hover:text-brand-blue cursor-pointer transition-all text-sm font-semibold"
                >
                  <span>Edit Branding & Headers</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            </div>

          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-studio-dark/50 flex flex-col md:flex-row transition-colors duration-300">
      
      {/* Sidebar Panel */}
      <AdminSidebar
        activeSection={activeTab}
        onChangeSection={setActiveTab}
        onLogout={handleLogout}
        unreadCount={unreadMessagesCount}
      />

      {/* Primary content Canvas editor */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto max-w-full">
        {renderSubManagerContent()}
      </main>

    </div>
  );
};

export default Dashboard;
