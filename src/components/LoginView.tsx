import React, { useState } from "react";
import { Zap, ShieldCheck, User, Lock, AlertTriangle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

export const LoginView: React.FC = () => {
  const { language, loginUser, setLanguage } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeRole, setActiveRole] = useState<"admin" | "staff">("admin");

  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError(language === "ur" ? "تمام خانے پُر کریں!" : "Please fill in all fields.");
      return;
    }

    // Support flexible validation
    if (activeRole === "admin" && password.toLowerCase() === "admin") {
      loginUser(username || "Farooq Warsak", "admin");
    } else if (activeRole === "staff" && password.toLowerCase() === "staff") {
      loginUser(username || "Naveed Staff", "staff");
    } else {
      setError(t.incorrectCreds);
    }
  };

  const handleQuickFill = (role: "admin" | "staff") => {
    if (role === "admin") {
      setUsername("Farooq Warsak");
      setPassword("admin");
      setActiveRole("admin");
    } else {
      setUsername("Naveed Khan");
      setPassword("staff");
      setActiveRole("staff");
    }
    setError("");
  };

  return (
    <div className="flex flex-col min-h-[580px] h-full bg-[#0f172a] text-white p-6 justify-center relative select-none">
      {/* Visual Header */}
      <div className="text-center mb-8">
        <div className="inline-flex p-3 bg-[#fbbf24]/10 border border-[#fbbf24]/20 rounded-2xl mb-3">
          <Zap className="w-8 h-8 text-[#fbbf24] animate-pulse" />
        </div>
        <h2 className={`text-2xl font-bold text-[#fbbf24] ${language === "ur" ? "font-urdu text-3xl" : "tracking-tight"}`}>
          {t.appName}
        </h2>
        <p className="text-slate-400 text-xs mt-1">{t.appTagline}</p>
      </div>

      {/* Role Selector */}
      <div className="grid grid-cols-2 bg-[#1e293b] p-1.5 rounded-xl border border-[#334155] mb-6 font-mono text-xs">
        <button
          onClick={() => { setActiveRole("admin"); setError(""); }}
          className={`flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
            activeRole === "admin"
              ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-b-2 border-[#fbbf24]/30 shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{t.admin}</span>
        </button>
        <button
          onClick={() => { setActiveRole("staff"); setError(""); }}
          className={`flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
            activeRole === "staff"
              ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-b-2 border-[#fbbf24]/30 shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <User className="w-4 h-4" />
          <span>{t.staff}</span>
        </button>
      </div>

      {/* Login Main Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 bg-red-400/10 border border-red-500/20 text-red-200 p-2.5 rounded-lg text-xs leading-5">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span className={language === "ur" ? "font-urdu" : ""}>{error}</span>
          </div>
        )}

        {/* Username */}
        <div className="space-y-1">
          <label className={`text-slate-400 text-[11px] ${language === "ur" ? "font-urdu" : "font-mono"}`}>
            {t.username}
          </label>
          <div className="relative flex items-center">
            <User className="absolute left-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none transition-all placeholder:text-slate-650"
              placeholder={activeRole === "admin" ? "e.g., Farooq Warsak" : "e.g., Naveed Khan"}
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className={`text-slate-400 text-[11px] ${language === "ur" ? "font-urdu" : "font-mono"}`}>
            {t.password}
          </label>
          <div className="relative flex items-center">
            <Lock className="absolute left-3 w-4 h-4 text-slate-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none transition-all placeholder:text-slate-700"
              placeholder="••••••••"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 mt-6 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 font-bold rounded-xl shadow-lg hover:shadow-yellow-450/15 active:scale-[0.98] transition-all cursor-pointer text-sm"
        >
          {t.login}
        </button>
      </form>

      {/* Autocomplete Quick trial Section */}
      <div className="mt-8 pt-6 border-t border-[#334155] text-center">
        <p className={`text-slate-500 text-[10px] uppercase tracking-wider font-mono mb-2`}>
          {language === "ur" ? "ڈیمو کے لیے ایک کلک لاگ ان کریں" : "⚡ Developer Instant Login Options"}
        </p>

        <div className="flex gap-2 justify-center">
          <button
            onClick={() => handleQuickFill("admin")}
            className="px-3 py-1.5 bg-[#0f172a] hover:bg-slate-800 border border-[#334155] text-xs rounded-lg text-[#fbbf24] flex items-center gap-1.5 transition-all outline-none cursor-pointer font-mono"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Demo</span>
          </button>
          <button
            onClick={() => handleQuickFill("staff")}
            className="px-3 py-1.5 bg-[#0f172a] hover:bg-slate-800 border border-[#334155] text-xs rounded-lg text-blue-400 flex items-center gap-1.5 transition-all outline-none cursor-pointer font-mono"
          >
            <User className="w-3.5 h-3.5" />
            <span>Staff Demo</span>
          </button>
        </div>
      </div>

      {/* Language Quick Access Switcher */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setLanguage(language === "en" ? "ur" : "en")}
          className="text-xs px-2.5 py-1 bg-[#fbbf24]/10 border border-[#fbbf24]/20 rounded-full hover:bg-[#fbbf24]/20 text-[#fbbf24] select-none cursor-pointer font-medium"
        >
          {t.languageToggle}
        </button>
      </div>
    </div>
  );
};
