import React, { useState } from "react";
import {
  Sun,
  Zap,
  Battery,
  Calculator,
  AlertTriangle,
  Lightbulb,
  Fan,
  Tv,
  HelpCircle,
  Radio
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

export const SolarCalculator: React.FC = () => {
  const { language } = useApp();
  const t = translations[language];

  // Load States
  const [fans, setFans] = useState(3);
  const [lights, setLights] = useState(6);
  const [appliances, setAppliances] = useState(0); // high load e.g. Iron/Fridge (1000W ea)
  const [television, setTelevision] = useState(1); // Tv/computers (150W ea)

  // Battery setup details
  const [batteryAh, setBatteryAh] = useState(150); // Ah rating
  const [systemVolts, setSystemVolts] = useState(12); // 12V, 24V, 48V
  const [peakSunHours, setPeakSunHours] = useState(5.5); // standard Peshawar solar sun index

  // Core Math
  const fanLoadPrComponent = 80;
  const lightLoadPrComponent = 18;
  const televisionLoadPrComponent = 120;
  const applianceLoadPrComponent = 1000;

  const totalLoadWatts = 
    (fans * fanLoadPrComponent) + 
    (lights * lightLoadPrComponent) + 
    (television * televisionLoadPrComponent) + 
    (appliances * applianceLoadPrComponent);

  // Backup calc: (Ah * Volts * 0.85 efficiency) / totalLoadWatts = hours
  // Guard against divide by zero
  const rawBackupTimeHours = totalLoadWatts > 0 
    ? (batteryAh * systemVolts * 0.80) / totalLoadWatts 
    : 0;

  const backupTimeHoursFormatted = rawBackupTimeHours === 0 
    ? "0.0" 
    : rawBackupTimeHours > 24 
    ? "24+" 
    : rawBackupTimeHours.toFixed(1);

  // Solar sizing: totalLoadWatts * safety factor e.g 1.3 to charge + run concurrently, divided by typical 540W panel rating
  const minSolarArrayRequiredWatts = totalLoadWatts * 1.25;
  const recomPanelsCount = totalLoadWatts > 0 
    ? Math.max(1, Math.ceil(minSolarArrayRequiredWatts / 540)) 
    : 0;

  // Inverter Sizing: Continuous load * safety factor 1.25
  const minInverterRatingWatts = totalLoadWatts * 1.30;
  // Convert to general recommended commercially available size (1.2kW, 2.2kW, 3.2kW, 6kW etc)
  const getCommerciallyAvailableInverter = (watts: number) => {
    if (watts === 0) return "0W (N/A)";
    if (watts <= 1200) return "1.2 kW UPS (12V Input)";
    if (watts <= 2500) return "2.5 kW / 3.2 kW Inverter (24V Input)";
    if (watts <= 6000) return "6.0 kW Inverter System (48V Input)";
    return `${(watts / 1000).toFixed(1)} kW Heavy Industrial Inverter System`;
  };

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-y-auto pb-10">
      
      <div className="p-4 space-y-4">
        
        {/* Core Settings card */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-4 shadow-md">
          <div className="flex items-center gap-2 border-b border-[#334155]/65 pb-2 text-[#fbbf24] font-bold">
            <Calculator className="w-5 h-5 text-[#fbbf24]" />
            <h3 className={language === "ur" ? "font-urdu text-base" : "text-xs uppercase font-mono tracking-wider"}>
              {t.calculatorTitle}
            </h3>
          </div>

          <div className="space-y-3.5 text-xs text-slate-300">
            {/* Input ceiling Fans count */}
            <div className="flex justify-between items-center bg-[#0f172a] p-2.5 rounded-xl border border-[#334155]/60">
              <div className="flex gap-2 items-center">
                <Fan className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <h5 className="font-semibold">{language === "ur" ? "پنکھے کا لوڈ" : "Ceiling Fans (80W)"}</h5>
                  <p className="text-[10px] text-slate-500 font-mono">Consumes ~80W each</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setFans(p => Math.max(0, p - 1))}
                  className="w-8 h-8 flex items-center justify-center bg-[#1e293b] border border-[#334155] rounded-lg font-bold hover:bg-slate-800 cursor-pointer text-white"
                >
                  -
                </button>
                <span className="font-mono text-sm w-4 text-center text-[#fbbf24] font-bold">{fans}</span>
                <button
                  type="button"
                  onClick={() => setFans(p => p + 1)}
                  className="w-8 h-8 flex items-center justify-center bg-[#1e293b] border border-[#334155] rounded-lg font-bold hover:bg-slate-800 cursor-pointer text-white"
                >
                  +
                </button>
              </div>
            </div>

            {/* Input LED bulbs count */}
            <div className="flex justify-between items-center bg-[#0f172a] p-2.5 rounded-xl border border-[#334155]/60">
              <div className="flex gap-2 items-center">
                <Lightbulb className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <div>
                  <h5 className="font-semibold">{language === "ur" ? "ایل ای ڈی بلب" : "LED Lights (18W)"}</h5>
                  <p className="text-[10px] text-slate-500 font-mono">Consumes ~18W each</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLights(p => Math.max(0, p - 1))}
                  className="w-8 h-8 flex items-center justify-center bg-[#1e293b] border border-[#334155] rounded-lg font-bold hover:bg-slate-800 cursor-pointer text-white"
                >
                  -
                </button>
                <span className="font-mono text-sm w-4 text-center text-[#fbbf24] font-bold">{lights}</span>
                <button
                  type="button"
                  onClick={() => setLights(p => p + 1)}
                  className="w-8 h-8 flex items-center justify-center bg-[#1e293b] border border-[#334155] rounded-lg font-bold hover:bg-slate-800 cursor-pointer text-white"
                >
                  +
                </button>
              </div>
            </div>

            {/* High Load units (Appliances fridge e.g.) */}
            <div className="flex justify-between items-center bg-[#0f172a] p-2.5 rounded-xl border border-[#334155]/60">
              <div className="flex gap-2 items-center">
                <Tv className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="font-semibold">{language === "ur" ? "فریج یا بھاری استری" : "Heavy Load: Fridge/Iron (1000W)"}</h5>
                  <p className="text-[10px] text-slate-500 font-mono">Consumes ~1000W each</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setAppliances(p => Math.max(0, p - 1))}
                  className="w-8 h-8 flex items-center justify-center bg-[#1e293b] border border-[#334155] rounded-lg font-bold hover:bg-slate-800 cursor-pointer text-white"
                >
                  -
                </button>
                <span className="font-mono text-sm w-4 text-center text-[#fbbf24] font-bold">{appliances}</span>
                <button
                  type="button"
                  onClick={() => setAppliances(p => p + 1)}
                  className="w-8 h-8 flex items-center justify-center bg-[#1e293b] border border-[#334155] rounded-lg font-bold hover:bg-slate-800 cursor-pointer text-white"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Battery Capacity configuration block */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3.5 shadow-md">
          <div className="flex items-center gap-2 border-b border-[#334155]/65 pb-2 text-blue-450 font-bold">
            <Battery className="w-5 h-5 text-blue-400" />
            <h4 className="text-xs font-mono uppercase tracking-wider">{language === "ur" ? "بیٹری بیک اپ کھاتہ" : "BATTERY BACKUP CONFIG"}</h4>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-xs text-slate-200">
            <div className="space-y-1">
              <label className="text-slate-450 text-[10px]">{t.batteryCapacity}</label>
              <select
                value={batteryAh}
                onChange={(e) => setBatteryAh(Number(e.target.value))}
                className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] py-2 px-3 rounded-xl cursor-pointer text-white outline-none"
              >
                <option value={100} className="bg-[#1e293b]">100 Ah (Standard)</option>
                <option value={120} className="bg-[#1e293b]">120 Ah</option>
                <option value={150} className="bg-[#1e293b]">150 Ah (Recommended)</option>
                <option value={200} className="bg-[#1e293b]">200 Ah (Heavy Tubular)</option>
                <option value={400} className="bg-[#1e293b]">400 Ah (Double Pack)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-455 text-[10px]">{t.voltsSystem}</label>
              <select
                value={systemVolts}
                onChange={(e) => setSystemVolts(Number(e.target.value))}
                className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] py-2 px-3 rounded-xl cursor-pointer text-white outline-none"
              >
                <option value={12} className="bg-[#1e293b]">12 V (1 Battery Setup)</option>
                <option value={24} className="bg-[#1e293b]">24 V (2 Battery Setup)</option>
                <option value={48} className="bg-[#1e293b]">48 V (4 Battery Setup)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dynamic calculation results visual panel */}
        {totalLoadWatts > 0 && (
          <div className="bg-[#0f172a] border border-[#334155] rounded-3xl p-5 space-y-3.5 shadow-md shadow-blue-500/5 animate-scale-up">
            <h4 className="font-mono text-[10px] text-blue-450 uppercase tracking-widest block font-bold border-b border-[#334155]/50 pb-2 flex justify-between items-center">
              <span>{t.calcResults}</span>
              <Sun className="w-4 h-4 text-[#fbbf24] animate-spin" style={{ animationDuration: "10s" }} />
            </h4>

            {/* Total Watts */}
            <div className="flex justify-between items-center py-1">
              <div className="text-xs text-slate-400">{t.totLoad}:</div>
              <div className="font-mono text-base font-bold text-[#fbbf24]">
                {totalLoadWatts} <span className="text-xs text-slate-500">Watts</span>
              </div>
            </div>

            {/* Recommended Panels */}
            <div className="flex justify-between items-center py-1 border-t border-[#334155]/40">
              <div className="text-xs text-slate-400">{t.recomPanels}:</div>
              <div className="font-mono text-sm font-bold text-yellow-500 flex items-center gap-1">
                <span>{recomPanelsCount} x 540W Plates</span>
              </div>
            </div>

            {/* Suggested UPS size */}
            <div className="flex justify-between items-center py-1 border-t border-[#334155]/40">
              <div className="text-xs text-slate-400">{t.recomInverter}:</div>
              <div className="font-mono text-xs font-bold text-blue-400 text-right">
                {getCommerciallyAvailableInverter(minInverterRatingWatts)}
              </div>
            </div>

            {/* Achieved continuous backup in hours */}
            <div className="flex justify-between items-center py-2 bg-[#1e293b] px-3.5 rounded-xl border border-[#334155] mt-2.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-405">
                <Battery className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.calculatedBackup}:</span>
              </div>
              <div className="font-mono text-base font-bold text-emerald-400">
                ~ {backupTimeHoursFormatted} <span className="text-xs text-slate-500">Hours</span>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
