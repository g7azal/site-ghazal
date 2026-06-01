import React from "react";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  FolderKanban,
  Wrench,
  UserRound,
  Share2,
  Mail,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface AdminSidebarProps {
  activeSection: string;
  onChangeSection: (section: string) => void;
  onLogout: () => void;
  unreadCount?: number;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeSection,
  onChangeSection,
  onLogout,
  unreadCount = 0,
}) => {
  const { t } = useTranslation();

  const menuItems = [
    { id: "overview", icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard Overview" },
    { id: "settings", icon: <Settings className="w-5 h-5" />, label: t("admin.dash.siteSettings") },
    { id: "portfolio", icon: <FolderKanban className="w-5 h-5" />, label: t("admin.dash.portfolio") },
    { id: "services", icon: <Wrench className="w-5 h-5" />, label: t("admin.dash.services") },
    { id: "about", icon: <UserRound className="w-5 h-5" />, label: t("admin.dash.about") },
    { id: "contact", icon: <Share2 className="w-5 h-5" />, label: t("admin.dash.contactInfo") },
    {
      id: "messages",
      icon: <Mail className="w-5 h-5" />,
      label: t("admin.dash.messages"),
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
  ];

  return (
    <aside className="w-full md:w-64 bg-white dark:bg-studio-dark border-r rtl:border-r-0 rtl:border-l border-neutral-200 dark:border-brand-blue/10 min-h-auto md:min-h-screen flex flex-col justify-between py-6 transition-colors duration-300">
      
      {/* Upper Brand Section */}
      <div className="px-6 pb-6 border-b border-neutral-100 dark:border-neutral-900/40">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-brand-blue animate-pulse"></div>
          <span className="font-display text-sm font-extrabold tracking-widest uppercase dark:text-white">
            GHAZAL / DASHBOARD
          </span>
        </div>
        <p className="text-[10px] font-mono tracking-widest text-neutral-400 mt-1 uppercase">
          Studio CMS Client v1.0
        </p>
      </div>

      {/* Main Sections Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 flex flex-col justify-start">
        <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider pl-2.5 pb-2 block">
          {t("admin.dash.sections")}
        </span>
        
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeSection(item.id)}
              className={`flex items-center justify-between gap-3 px-3 py-2.5 w-full rounded-md text-sm font-medium cursor-pointer transition-all duration-300 ${
                isActive
                  ? "bg-brand-blue hover:bg-brand-hover text-white shadow-md shadow-brand-blue/10"
                  : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900/60 hover:text-brand-blue"
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span className="truncate">{item.label}</span>
              </div>
              
              {/* Message notifications pill */}
              {item.badge !== undefined && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold leading-none ${
                  isActive ? "bg-white text-brand-blue" : "bg-brand-blue/15 text-brand-blue"
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout Footer section */}
      <div className="px-4 pt-6 border-t border-neutral-100 dark:border-neutral-900/40">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-md text-sm font-medium cursor-pointer text-rose-500 hover:bg-rose-500/10 hover:text-rose-600 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span>{t("admin.dash.logout")}</span>
        </button>
      </div>

    </aside>
  );
};

export default AdminSidebar;
