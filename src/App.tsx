/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { PhoneSimulator } from "./components/PhoneSimulator";
import { SplashView } from "./components/SplashView";
import { LoginView } from "./components/LoginView";
import { DashboardHome } from "./components/DashboardHome";
import { CustomerManager } from "./components/CustomerManager";
import { StockInventory } from "./components/StockInventory";
import { BillingSystem } from "./components/BillingSystem";
import { SolarCalculator } from "./components/SolarCalculator";
import { AdminPanel } from "./components/AdminPanel";
import { FeedbackMedia } from "./components/FeedbackMedia";
import { ExpenseManager } from "./components/ExpenseManager";

import {
  Home,
  Users,
  Cpu,
  Calculator,
  Grid,
  Receipt,
  LogOut,
  Sparkles,
  Award,
  BookOpen,
  DollarSign,
  Video,
  Settings,
  Globe,
  Sun,
  Moon
} from "lucide-react";

import { translations } from "./translations";

function AppContent() {
  const { language, setLanguage, darkMode, setDarkMode, currentUser, logoutUser } = useApp();
  const t = translations[language];

  const [activeTab, setActiveTab] = useState<"splash" | "login" | "dashboard" | "customers" | "inventory" | "solarCalc" | "billing" | "expenses" | "admin" | "media">("splash");
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  // Auto handle login transition
  React.useEffect(() => {
    if (activeTab === "splash") return;
    if (!currentUser) {
      setActiveTab("login");
    } else if (activeTab === "login") {
      setActiveTab("dashboard");
    }
  }, [currentUser, activeTab]);

  const handleSplashDismiss = () => {
    if (currentUser) {
      setActiveTab("dashboard");
    } else {
      setActiveTab("login");
    }
  };

  const handleNavigateFromDashboard = (dest: string) => {
    if (dest === "customers") setActiveTab("customers");
    if (dest === "inventory") setActiveTab("inventory");
    if (dest === "solarCalc") setActiveTab("solarCalc");
  };

  const selectTab = (tab: "dashboard" | "customers" | "inventory" | "solarCalc") => {
    setActiveTab(tab);
    setShowMoreMenu(false);
  };

  const openMoreMenuItem = (tab: "billing" | "expenses" | "admin" | "media") => {
    setActiveTab(tab);
    setShowMoreMenu(false);
  };

  // Render view engine based on active applet stage
  const renderActiveScreen = () => {
    switch (activeTab) {
      case "splash":
        return <SplashView onDismiss={handleSplashDismiss} />;
      case "login":
        return <LoginView />;
      case "dashboard":
        return <DashboardHome onNavigate={handleNavigateFromDashboard} />;
      case "customers":
        return <CustomerManager />;
      case "inventory":
        return <StockInventory />;
      case "solarCalc":
        return <SolarCalculator />;
      case "billing":
        return <BillingSystem />;
      case "expenses":
        return <ExpenseManager />;
      case "admin":
        return <AdminPanel />;
      case "media":
        return <FeedbackMedia />;
      default:
        return <SplashView onDismiss={handleSplashDismiss} />;
    }
  };

  const isUtilityScreen = activeTab === "splash" || activeTab === "login";

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0f172a] relative overflow-hidden">
      
      {/* Upper header controls inside phone (Only if logged in) */}
      {!isUtilityScreen && currentUser && (
        <div className="bg-[#1e3a8a] px-4 py-3 flex justify-between items-center text-[10px] font-mono border-b-3 border-[#fbbf24] select-none shrink-0 z-30 shadow-md">
          <div className="flex items-center gap-1.5 text-yellow-300 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#fbbf24]" />
            <span className="capitalize">{currentUser.username} ({t[currentUser.role]})</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Language switch */}
            <button
              onClick={() => setLanguage(language === "en" ? "ur" : "en")}
              className="text-white hover:text-[#fbbf24] px-2 py-0.5 border border-[#334155] bg-[#1e293b] rounded-md cursor-pointer font-bold leading-normal outline-none text-[9px] transition-colors"
            >
              {t.languageToggle}
            </button>

            {/* Logout icon */}
            <button
              onClick={logoutUser}
              className="p-1 text-slate-300 hover:text-red-400 cursor-pointer outline-none active:scale-95"
              title="logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Primary Display Center Container */}
      <div className="flex-1 overflow-hidden relative">
        {renderActiveScreen()}
      </div>

      {/* Bottom Dock Shelves Navigation (Only render if authorized) */}
      {!isUtilityScreen && currentUser && (
        <div className="bg-[#1e293b] border-t-3 border-[#fbbf24] px-2 py-1.5 flex justify-around items-center select-none z-40 relative shrink-0 shadow-[0_-4px_10px_rgba(0,0,0,0.3)]">
          
          {/* Home Dashboard */}
          <button
            onClick={() => selectTab("dashboard")}
            className={`flex flex-col items-center p-1.5 cursor-pointer transition-all ${
              activeTab === "dashboard" ? "text-[#fbbf24] scale-105 font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            <Home className="w-4 h-4" />
            <span className={`text-[8px] font-medium mt-1 font-mono uppercase shrink-0 ${language === "ur" ? "font-urdu text-[11px] leading-none" : ""}`}>
              {language === "ur" ? "پینل" : "Home"}
            </span>
          </button>

          {/* Customers */}
          <button
            onClick={() => selectTab("customers")}
            className={`flex flex-col items-center p-1.5 cursor-pointer transition-all ${
              activeTab === "customers" ? "text-[#fbbf24] scale-105 font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            <span className={`text-[8px] font-medium mt-1 font-mono uppercase shrink-0 ${language === "ur" ? "font-urdu text-[11px] leading-none" : ""}`}>
              {language === "ur" ? "گاہک" : "Clients"}
            </span>
          </button>

          {/* Stock inventory */}
          <button
            onClick={() => selectTab("inventory")}
            className={`flex flex-col items-center p-1.5 cursor-pointer transition-all ${
              activeTab === "inventory" ? "text-[#fbbf24] scale-105 font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span className={`text-[8px] font-medium mt-1 font-mono uppercase shrink-0 ${language === "ur" ? "font-urdu text-[11px] leading-none" : ""}`}>
              {language === "ur" ? "اسٹاک" : "Parts"}
            </span>
          </button>

          {/* Solar calculator */}
          <button
            onClick={() => selectTab("solarCalc")}
            className={`flex flex-col items-center p-1.5 cursor-pointer transition-all ${
              activeTab === "solarCalc" ? "text-[#fbbf24] scale-105 font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span className={`text-[8px] font-medium mt-1 font-mono uppercase shrink-0 ${language === "ur" ? "font-urdu text-[11px] leading-none" : ""}`}>
              {language === "ur" ? "سولر" : "Watts"}
            </span>
          </button>

          {/* More Expandable slide menu toggler */}
          <button
            onClick={() => setShowMoreMenu(p => !p)}
            className={`flex flex-col items-center p-1.5 cursor-pointer transition-all ${
              showMoreMenu ? "text-[#fbbf24] scale-110 rotate-90" : "text-slate-400 hover:text-white"
            }`}
          >
            <Grid className="w-4 h-4" />
            <span className={`text-[8px] font-medium mt-1 font-mono uppercase shrink-0 ${language === "ur" ? "font-urdu text-[11px] leading-none" : ""}`}>
              {language === "ur" ? "مزید" : "Menu"}
            </span>
          </button>

        </div>
      )}

      {/* Floating sliding sheet representing expandable more navigation options */}
      {showMoreMenu && !isUtilityScreen && currentUser && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-end select-none">
          <div className="w-full bg-[#1e293b] rounded-t-3xl border-t-3 border-[#fbbf24] p-5 space-y-4 shadow-2xl">
            
            <div className="flex justify-between items-center pb-2 border-b border-[#334155]">
              <span className="font-mono text-xs text-slate-350 uppercase tracking-widest">More Applications</span>
              <button
                onClick={() => setShowMoreMenu(false)}
                className="text-xs text-[#fbbf24] hover:text-white cursor-pointer font-mono"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pb-4">
              {/* Billing */}
              <button
                onClick={() => openMoreMenuItem("billing")}
                className={`flex gap-3 items-center p-3 rounded-xl border transition-all text-left cursor-pointer ${
                  activeTab === "billing" 
                    ? "bg-[#1e3a8a] border-[#fbbf24]/50 text-[#fbbf24]" 
                    : "bg-[#0f172a] border-[#334155] text-slate-300 hover:text-white hover:border-[#fbbf24]/35"
                }`}
              >
                <div className="p-2 bg-yellow-400/10 rounded-lg text-[#fbbf24] shrink-0">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <h5 className={`text-xs font-semibold ${language === "ur" ? "font-urdu text-[13px] leading-tight" : ""}`}>{t.billing}</h5>
                  <span className="text-[9px] font-mono text-slate-400">Checkout counter</span>
                </div>
              </button>

              {/* Expenses */}
              <button
                onClick={() => openMoreMenuItem("expenses")}
                className={`flex gap-3 items-center p-3 rounded-xl border transition-all text-left cursor-pointer ${
                  activeTab === "expenses" 
                    ? "bg-[#1e3a8a] border-[#fbbf24]/50 text-[#fbbf24]" 
                    : "bg-[#0f172a] border-[#334155] text-slate-300 hover:text-white hover:border-[#fbbf24]/35"
                }`}
              >
                <div className="p-2 bg-red-500/10 rounded-lg text-red-400 shrink-0">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <h5 className={`text-xs font-semibold ${language === "ur" ? "font-urdu text-[13px] leading-tight" : ""}`}>{t.expenses}</h5>
                  <span className="text-[9px] font-mono text-slate-400">Business ledger</span>
                </div>
              </button>

              {/* Tutorials & portfolio */}
              <button
                onClick={() => openMoreMenuItem("media")}
                className={`flex gap-3 items-center p-3 rounded-xl border transition-all text-left cursor-pointer ${
                  activeTab === "media" 
                    ? "bg-[#1e3a8a] border-[#fbbf24]/50 text-[#fbbf24]" 
                    : "bg-[#0f172a] border-[#334155] text-slate-300 hover:text-white hover:border-[#fbbf24]/35"
                }`}
              >
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 shrink-0">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h5 className={`text-xs font-semibold ${language === "ur" ? "font-urdu text-[13px] leading-tight" : ""}`}>{language === "ur" ? "مرکزی میڈیا" : "Classes"}</h5>
                  <span className="text-[9px] font-mono text-slate-400">Training guides</span>
                </div>
              </button>

              {/* Admin configuration settings */}
              {currentUser.role === "admin" && (
                <button
                  onClick={() => openMoreMenuItem("admin")}
                  className={`flex gap-3 items-center p-3 rounded-xl border transition-all text-left cursor-pointer ${
                    activeTab === "admin" 
                      ? "bg-[#1e3a8a] border-[#fbbf24]/50 text-[#fbbf24]" 
                      : "bg-[#0f172a] border-[#334155] text-slate-300 hover:text-white hover:border-[#fbbf24]/35"
                  }`}
                >
                  <div className="p-2 bg-[#22c55e]/10 rounded-lg text-[#22c55e] shrink-0">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className={`text-xs font-semibold ${language === "ur" ? "font-urdu text-[13px] leading-tight" : ""}`}>{t.adminPanel}</h5>
                    <span className="text-[9px] font-mono text-slate-400">Rosters & setup</span>
                  </div>
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PhoneSimulator>
        <AppContent />
      </PhoneSimulator>
    </AppProvider>
  );
}
