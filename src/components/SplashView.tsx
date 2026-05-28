import React, { useEffect } from "react";
import { Zap, Sun } from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

interface SplashViewProps {
  onDismiss: () => void;
}

export const SplashView: React.FC<SplashViewProps> = ({ onDismiss }) => {
  const { language } = useApp();
  const t = translations[language];

  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[580px] h-full bg-[#0f172a] text-white p-6 select-none relative overflow-hidden">
      {/* Background aesthetic circuits */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(30,58,138,0.15),transparent_60%] pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-32 h-32 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-32 h-32 rounded-full bg-yellow-500/5 blur-3xl pointer-events-none" />

      {/* Floating Spark elements */}
      <div className="relative flex items-center justify-center w-36 h-36">
        <div className="absolute inset-0 rounded-full bg-yellow-405/10 border border-[#fbbf24]/20 blur-sm glow-solar animate-pulse" />
        <div className="absolute w-28 h-28 rounded-full border border-dashed border-blue-550/40 animate-spin" style={{ animationDuration: "10s" }} />
        <div className="absolute w-24 h-24 rounded-full border border-[#fbbf24]/45 animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }} />
        
        {/* Core Icon Assembly */}
        <div className="relative z-10 flex items-center justify-center bg-gradient-to-tr from-[#1e3a8a] to-slate-900 w-20 h-20 rounded-2xl border-2 border-[#fbbf24] shadow-lg shadow-yellow-400/20">
          <Zap className="w-10 h-10 text-[#fbbf24] animate-bounce absolute" />
          <Sun className="w-5 h-5 text-blue-400 absolute top-2 right-2 animate-spin" style={{ animationDuration: "12s" }} />
        </div>
      </div>

      {/* Typography Elements */}
      <div className="text-center mt-8 z-10">
        <h1 className={`text-3xl font-bold tracking-tight bg-gradient-to-r from-yellow-300 via-[#fbbf24] to-amber-500 bg-clip-text text-transparent ${language === "ur" ? "font-urdu text-4xl mt-2" : ""}`}>
          {t.appName}
        </h1>
        <p className={`text-slate-400 text-sm font-medium tracking-wide mt-2 ${language === "ur" ? "text-base font-urdu" : "font-mono"}`}>
          {t.appTagline}
        </p>
      </div>

      {/* Subtext and location info */}
      <div className="text-center z-10 absolute bottom-12 left-0 right-0 px-6">
        <div className="inline-flex items-center gap-2 bg-[#1e293b] border border-[#334155] px-3 py-1 rounded-full text-xs text-slate-350 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-[#fbbf24] animate-pulse" />
          <span className={language === "ur" ? "font-urdu text-xs" : "font-mono tracking-tight"}>{t.peshawarLocation}</span>
        </div>
        
        <p className={`text-slate-450 text-xs mt-4 ${language === "ur" ? "font-urdu" : "font-sans"}`}>
          {t.splashText}
        </p>

        {/* Click to skip helper */}
        <button 
          onClick={onDismiss}
          className="mt-4 px-3 py-1 bg-[#fbbf24]/15 hover:bg-[#fbbf24]/25 text-[#fbbf24] text-[10px] rounded uppercase font-mono tracking-widest transition-all select-none cursor-pointer border border-[#fbbf24]/20"
        >
          {language === "ur" ? "سکپ کریں" : "Skip Animation"}
        </button>
      </div>
    </div>
  );
};
