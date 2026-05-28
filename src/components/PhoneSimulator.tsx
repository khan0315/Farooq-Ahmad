import React, { useState, useEffect } from "react";
import {
  Wifi,
  Battery,
  Shield,
  Clock,
  Zap,
  CheckCircle,
  HelpCircle,
  Book,
  Smartphone,
  ExternalLink,
  Users,
  Briefcase,
  Layers,
  FileSpreadsheet
} from "lucide-react";
import { useApp } from "../context/AppContext";

interface PhoneSimulatorProps {
  children: React.ReactNode;
}

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({ children }) => {
  const { language, setLanguage, darkMode, setDarkMode, currentUser, logoutUser, offlineMode, setOfflineMode } = useApp();

  // Simulated Phone Stats
  const [phoneTime, setPhoneTime] = useState("");
  const [batteryLevel, setBatteryLevel] = useState(98);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hrs = now.getHours();
      const mins = String(now.getMinutes()).padStart(2, "0");
      const ampm = hrs >= 12 ? "PM" : "AM";
      hrs = hrs % 12;
      hrs = hrs ? hrs : 12; // first hour is 12
      setPhoneTime(`${hrs}:${mins} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#0f172a] text-slate-100 p-4 lg:p-8 justify-center items-center gap-8 font-sans relative overflow-hidden">
      
      {/* Dynamic atmospheric grid lines backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* LEFT: Evaluation Guide & Quick Shortcuts */}
      <div className="w-full lg:w-96 text-xs text-slate-400 space-y-4 shrink-0 lg:max-h-[640px] overflow-y-auto pr-2">
        
        {/* Shop identity branding */}
        <div className="space-y-1.5 border-b-3 border-[#fbbf24] pb-4 bg-[#1e3a8a] p-5 rounded-2xl shadow-lg">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-[#fbbf24] text-[#0f172a] font-black text-2xl rounded-lg shadow-sm">
            W
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white mt-2">
            WARSAK ELECTRONICS
          </h1>
          <p className="text-[11px] font-mono tracking-wider text-amber-300 font-bold uppercase leading-normal">
            UPS | Solar | Electrical Services
          </p>
        </div>

        {/* Informative tips to evaluate */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3 shadow-md">
          <h4 className="font-bold text-white flex items-center gap-1.5">
            <Book className="w-4 h-4 text-[#fbbf24]" />
            <span className="text-amber-400">Developer Evaluation Board</span>
          </h4>

          <ul className="space-y-2.5 text-slate-350 list-disc list-inside leading-relaxed">
            <li>
              <strong className="text-white">Bilingual translations</strong>: Use the multilingual button inside the phone frame to switch instantly between English (LTR) and Urdu Nastaliq (RTL).
            </li>
            <li>
              <strong className="text-white">AI Troubleshooting</strong>: In customer checkout, click the "Run AI Diagnostics" button. Gemini API parses physical electronics issues to generate suspicious fault components & repair rates.
            </li>
            <li>
              <strong className="text-white">Offline sync fallback</strong>: Toggle "Signal mode" on top. The app is fully responsive offline and saves variables locally inside <code className="text-[10px] bg-slate-950 px-1 py-0.5 rounded text-amber-400">localStorage</code>.
            </li>
            <li>
              <strong className="text-white">Math backups</strong>: The solar calculator uses calibrated equations based on battery depth, continuous loads, and efficiency curves.
            </li>
          </ul>
        </div>

        {/* Demo Roles list */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-3.5 space-y-2 text-[11px] shadow-sm">
          <span className="text-amber-450 uppercase tracking-widest text-[9px] font-mono font-bold block">Preset Credentials</span>
          <div className="flex justify-between text-slate-300">
            <span>Admin profile:</span>
            <span className="font-mono text-yellow-400">Farooq Warsak / admin</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Staff profile:</span>
            <span className="font-mono text-blue-400">Naveed Khan / staff</span>
          </div>
        </div>

        {/* Contacts */}
        <div className="text-[10px] text-slate-500 font-mono flex justify-between tracking-tight border-t border-slate-850 pt-3">
          <span>Peshawar, Pakistan</span>
          <span>Warsak Road Office</span>
        </div>

      </div>

      {/* CENTER: Glowing Smartphone Frame wrapping the application */}
      <div className="relative">
        {/* Dynamic device outer shell */}
        <div className="relative w-[310px] h-[640px] bg-slate-950 border-8 border-slate-900 rounded-[3rem] shadow-2xl shadow-yellow-450/5 hover:border-slate-800 transition-all overflow-hidden flex flex-col">
          
          {/* Top Notch speaker and camera area */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-slate-900 w-32 h-6 rounded-b-2xl z-50 flex items-center justify-center gap-1.5 select-none pointer-events-none">
            <div className="w-2 h-2 rounded-full bg-slate-950" />
            <div className="w-12 h-1.5 rounded-full bg-slate-950" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
          </div>

          {/* Device Status Bar */}
          <div className="bg-[#1e3a8a] pt-6 px-4 pb-1.5 flex justify-between items-center text-[10px] font-mono text-yellow-200 select-none z-40 relative">
            <span>{phoneTime}</span>
            
            <div className="flex items-center gap-1.5">
              {/* Online / Offline dynamic signal Indicator */}
              <button
                onClick={() => setOfflineMode(!offlineMode)}
                className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded cursor-pointer ${
                  offlineMode 
                    ? "bg-red-400/15 border border-red-500/10 text-red-400" 
                    : "bg-green-500/15 border border-green-500/10 text-emerald-450"
                }`}
                title="Toggle online network status"
              >
                <div className={`w-1.5 h-1.5 rounded-full ${offlineMode ? "bg-red-500" : "bg-emerald-400 animate-pulse"}`} />
                <span className="text-[8px] uppercase">{offlineMode ? "オフ" : "オン"}</span>
              </button>

              <Wifi className="w-3 h-3 text-slate-300" />
              
              <div className="flex items-center gap-0.5">
                <Battery className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <span>{batteryLevel}%</span>
              </div>
            </div>
          </div>

          {/* Active app flow container viewport */}
          <div className="flex-1 bg-[#0f172a] overflow-hidden relative flex flex-col pt-0">
            {children}
          </div>

          {/* Simulated iOS Home drag strip */}
          <div className="bg-[#0f172a] py-2 flex justify-center items-center cursor-default z-40 relative border-t border-slate-900">
            <div className="w-24 h-1 bg-slate-800 rounded-full" />
          </div>

        </div>

        {/* Mobile floating shadow ring */}
        <div className="absolute -inset-1 rounded-[3.1rem] border border-yellow-400/10 pointer-events-none" />
      </div>

    </div>
  );
};
export default PhoneSimulator;
