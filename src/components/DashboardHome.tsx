import React, { useState } from "react";
import {
  Zap,
  Users,
  Clock,
  CheckCircle,
  TrendingUp,
  AlertCircle,
  PlusCircle,
  Cpu,
  Calculator,
  Bell,
  Check,
  ChevronRight
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

interface DashboardHomeProps {
  onNavigate: (view: string) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ onNavigate }) => {
  const {
    language,
    customers,
    stock,
    expenses,
    notifications,
    markNotificationRead,
    clearNotifications
  } = useApp();

  const [showNotifDrawer, setShowNotifDrawer] = useState(false);

  const t = translations[language];

  // Logic Calculations
  const pendingCount = customers.filter(c => c.status !== "Completed" && c.status !== "Delivered").length;
  const completedCount = customers.filter(c => c.status === "Completed").length;
  
  // Calculate daily income (sum of customers with delivered / paid status or created today)
  const todayStr = new Date().toISOString().split("T")[0];
  const dailyIncome = customers
    .filter(c => c.dates.created.startsWith(todayStr) || (c.dates.delivered && c.dates.delivered.startsWith(todayStr)))
    .reduce((sum, c) => sum + (c.hasPaid ? c.totalCost : c.serviceCharges), 0);

  // Calculate monthly income
  const monthlyIncome = customers
    .reduce((sum, c) => sum + c.totalCost, 0);

  // Filter low stock count
  const lowStockCount = stock.filter(item => item.count <= item.minLimit).length;
  const unreadNotifs = notifications.filter(n => !n.read);

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-y-auto pb-10 relative">
      {/* Header and Notifications bar */}
      <div className="flex justify-between items-center bg-[#1e293b] px-5 py-4 border-b border-[#334155] sticky top-0 z-40">
        <div>
          <h2 className={`font-bold text-[#fbbf24] text-lg ${language === "ur" ? "font-urdu text-xl mt-1" : ""}`}>
            {t.dashboard}
          </h2>
          <span className="text-slate-450 text-[10px] uppercase font-mono tracking-wider">{t.appTagline}</span>
        </div>

        <button
          onClick={() => setShowNotifDrawer(prev => !prev)}
          className="relative inline-flex p-2.5 bg-[#0f172a] border border-[#334155] rounded-xl hover:bg-slate-800 cursor-pointer text-slate-350 hover:text-[#fbbf24] transition-all"
        >
          <Bell className="w-4 h-4" />
          {unreadNotifs.length > 0 && (
            <span className="absolute -top-[2px] -right-[2px] w-4 h-4 bg-[#fbbf24] rounded-full text-[9px] text-slate-950 font-bold flex items-center justify-center animate-bounce">
              {unreadNotifs.length}
            </span>
          )}
        </button>
      </div>

      {/* Main dashboard body */}
      <div className="p-4 space-y-4">
        
        {/* Low Stock Warning Banner */}
        {lowStockCount > 0 && (
          <div 
            onClick={() => onNavigate("inventory")}
            className="flex items-center gap-3 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 p-3 rounded-2xl cursor-pointer hover:border-amber-400/50 transition-all select-none"
          >
            <div className="p-1.5 bg-amber-500/20 text-[#fbbf24] rounded-lg animate-pulse shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className={`text-amber-400 text-xs font-bold ${language === "ur" ? "font-urdu" : "font-sans"}`}>
                {language === "ur" ? "پرزہ جات کا اسٹاک کم ہے!" : "REPAIR PARTS ALERT!"}
              </h4>
              <p className={`text-slate-350 text-[11px] mt-0.5 ${language === "ur" ? "font-urdu" : "font-sans"}`}>
                {language === "ur" ? `${lowStockCount} اسپیر پارٹس کا اسٹاک کم سے کم حد تک پہنچ گیا ہے۔` : `${lowStockCount} essential repair materials are critically low! Tap to details.`}
              </p>
            </div>
          </div>
        )}

        {/* 2x2 Grid Stats Display */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Total Customers */}
          <div className="bg-[#1e293b] border border-[#334155] p-3.5 rounded-2xl relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 text-slate-900 translate-x-3 translate-y-3">
              <Users className="w-20 h-20 opacity-5" />
            </div>
            <p className={`text-slate-405 text-[11px] font-medium leading-none ${language === "ur" ? "font-urdu text-xs" : "font-sans"}`}>
              {t.totalCustomers}
            </p>
            <h3 className="text-2xl font-bold text-white mt-1.5 font-mono">{customers.length}</h3>
          </div>

          {/* Pending Repairs */}
          <div className="bg-[#1e293b] border border-[#334155] p-3.5 rounded-2xl relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 text-amber-500/5 translate-x-3 translate-y-3">
              <Clock className="w-20 h-20 opacity-5" />
            </div>
            <p className={`text-slate-405 text-[11px] font-medium leading-none ${language === "ur" ? "font-urdu text-xs" : "font-sans"}`}>
              {t.pendingRepairs}
            </p>
            <h3 className="text-2xl font-bold text-amber-400 mt-1.5 font-mono">{pendingCount}</h3>
          </div>

          {/* Ready Repairs */}
          <div className="bg-[#1e293b] border border-[#334155] p-3.5 rounded-2xl relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 text-green-500/5 translate-x-3 translate-y-3">
              <CheckCircle className="w-20 h-20 opacity-5" />
            </div>
            <p className={`text-slate-405 text-[11px] font-medium leading-none ${language === "ur" ? "font-urdu text-xs" : "font-sans"}`}>
              {t.completedRepairs}
            </p>
            <h3 className="text-2xl font-bold text-emerald-405 mt-1.5 font-mono">{completedCount}</h3>
          </div>

          {/* Daily Income */}
          <div className="bg-[#1e293b] border border-[#334155] p-3.5 rounded-2xl relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 text-blue-500/5 translate-x-3 translate-y-3">
              <TrendingUp className="w-20 h-20 opacity-5" />
            </div>
            <p className={`text-slate-405 text-[11px] font-medium leading-none ${language === "ur" ? "font-urdu text-xs" : "font-sans"}`}>
              {t.dailyIncome}
            </p>
            <h3 className="text-xl font-bold text-emerald-400 mt-1.5 font-mono">
              <span className="text-xs mr-1 text-slate-400">PKR</span>
              {dailyIncome.toLocaleString()}
            </h3>
          </div>
        </div>

        {/* Quick actions box */}
        <div className="bg-[#1e293b] border border-[#334155] p-4 rounded-2xl shadow-md">
          <h4 className={`text-slate-350 text-xs font-semibold uppercase tracking-wider mb-3 font-mono`}>
            {language === "ur" ? "فوری کام" : "⚡ FAST WORKFLOWS"}
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => onNavigate("customers")}
              className="flex flex-col items-center justify-center p-3 bg-[#0f172a] hover:bg-slate-800 border border-[#334155] rounded-xl cursor-pointer text-center group active:scale-[0.97] transition-colors"
            >
              <div className="w-9 h-9 bg-yellow-400/10 border border-yellow-450/20 flex items-center justify-center rounded-lg text-[#fbbf24] group-hover:scale-105 transition-all mb-2">
                <PlusCircle className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-medium text-slate-300 ${language === "ur" ? "font-urdu leading-tight text-[11px]" : ""}`}>
                {t.addCustomerQuick}
              </span>
            </button>

            <button
              onClick={() => onNavigate("inventory")}
              className="flex flex-col items-center justify-center p-3 bg-[#0f172a] hover:bg-slate-800 border border-[#334155] rounded-xl cursor-pointer text-center group active:scale-[0.97] transition-colors"
            >
              <div className="w-9 h-9 bg-blue-500/10 border border-blue-500/20 flex items-center justify-center rounded-lg text-blue-400 group-hover:scale-105 transition-all mb-2">
                <Cpu className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-medium text-slate-300 ${language === "ur" ? "font-urdu leading-tight text-[11px]" : ""}`}>
                {t.addStockQuick}
              </span>
            </button>

            <button
              onClick={() => onNavigate("solarCalc")}
              className="flex flex-col items-center justify-center p-3 bg-[#0f172a] hover:bg-slate-800 border border-[#334155] rounded-xl cursor-pointer text-center group active:scale-[0.97] transition-colors"
            >
              <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-550/20 flex items-center justify-center rounded-lg text-[#22c55e] group-hover:scale-105 transition-all mb-2">
                <Calculator className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-medium text-slate-300 ${language === "ur" ? "font-urdu leading-tight text-[11px]" : ""}`}>
                {t.solarCalcQuick}
              </span>
            </button>
          </div>
        </div>

        {/* Active Work status details table */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden shadow-md">
          <div className="px-4 py-3 border-b border-[#334155] flex justify-between items-center bg-slate-900/35">
            <h3 className={`text-xs font-bold uppercase tracking-wider font-mono text-slate-200 ${language === "ur" ? "font-urdu text-sm" : ""}`}>
              {t.recentRepairs}
            </h3>
            <button
              onClick={() => onNavigate("repairs")}
              className="text-[10px] text-[#fbbf24] hover:underline flex items-center gap-0.5 cursor-pointer font-mono"
            >
              <span>{language === "ur" ? "پورا کھولیں" : "View All"}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="divide-y divide-[#334155]">
            {customers.slice(0, 4).map(cust => (
              <div 
                key={cust.id} 
                onClick={() => onNavigate("repairs")}
                className="p-3.5 hover:bg-slate-800/40 cursor-pointer flex justify-between items-center transition-all select-none group"
              >
                <div>
                  <h5 className="font-semibold text-sm group-hover:text-[#fbbf24] transition-all text-white">
                    {cust.name}
                  </h5>
                  <div className="flex gap-2 items-center mt-1 text-[11px] text-slate-400 font-mono">
                    <span className="bg-[#0f172a] border border-[#334155] px-1.5 py-0.5 rounded-md text-[10px] text-blue-400">
                      {cust.deviceType}
                    </span>
                    <span>•</span>
                    <span>Deliv: {cust.deliveryDate}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    cust.status === "Pending" ? "bg-[#78350f] text-[#fef3c7] border border-amber-600/30" :
                    cust.status === "Checking" ? "bg-[#78350f] text-[#fef3c7] border border-amber-600/30" :
                    cust.status === "Repairing" ? "bg-[#1e3a8a] text-[#dbeafe] border border-blue-500/30" :
                    cust.status === "Completed" ? "bg-[#064e3b] text-[#d1fae5] border border-emerald-500/30" :
                    "bg-slate-700 text-slate-100 border border-slate-600/30"
                  } ${language === "ur" ? "font-urdu text-[11px]" : ""}`}>
                    {t[cust.status]}
                  </span>
                  <div className="text-xs font-bold text-slate-300 font-mono mt-1">
                    Rs. {cust.totalCost}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Notifications Right/Bottom Drawer System */}
      {showNotifDrawer && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-80 h-full bg-[#1e293b] border-l border-[#334155] shadow-xl flex flex-col animate-fade-in animate-duration-200">
            <div className="px-4 py-[18px] border-b border-[#334155] flex justify-between items-center bg-slate-900/35">
              <span className="font-mono text-xs text-slate-350 uppercase tracking-wider">{t.notifications}</span>
              <button
                onClick={clearNotifications}
                className="text-[10px] text-red-400 hover:text-red-350 cursor-pointer font-mono font-bold"
              >
                {language === "ur" ? "سب صاف کریں" : "Clear All"}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#334155] p-2 space-y-2">
              {notifications.length === 0 ? (
                <div className="text-center text-slate-400 py-10 text-xs">
                  {language === "ur" ? "کوئی نئی اطلاع نہیں ہے" : "No updates or warnings found."}
                </div>
              ) : (
                notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationRead(notif.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer ${
                      notif.read 
                        ? "bg-[#0f172a]/30 border-transparent text-slate-450" 
                        : "bg-[#0f172a] border-[#fbbf24]/30 shadow-sm text-white"
                    }`}
                  >
                    <div className="flex gap-2 items-start">
                      <Zap className={`w-4 h-4 mt-0.5 shrink-0 ${notif.read ? "text-slate-600" : "text-[#fbbf24]"}`} />
                      <div>
                        <p className={`text-xs ${language === "ur" ? "font-urdu text-[12px] leading-relaxed" : "leading-relaxed"}`}>
                          {language === "ur" ? notif.urduMessage : notif.message}
                        </p>
                        <span className="text-[9px] font-mono text-slate-400 mt-1 block">{notif.date}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={() => setShowNotifDrawer(false)}
              className="m-4 py-3 bg-[#0f172a] hover:bg-slate-800 text-slate-300 font-mono text-xs rounded-xl border border-[#334155] cursor-pointer"
            >
              {language === "ur" ? "بند کریں" : "Close Drawer"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
