import React, { useState } from "react";
import {
  Cpu,
  Plus,
  MinusCircle,
  PlusCircle,
  History,
  AlertTriangle,
  FileSpreadsheet,
  Layers,
  Sparkles
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";
import { StockPart } from "../types";

export const StockInventory: React.FC = () => {
  const { language, stock, adjustStock, addStockItem, currentUser } = useApp();

  const [activeTab, setActiveTab] = useState<"inventory" | "ledger">("inventory");
  const [selectedPart, setSelectedPart] = useState<StockPart | null>(null);
  const [adjustQty, setAdjustQty] = useState(1);
  const [note, setNote] = useState("");
  const [showAdjustDrawer, setShowAdjustDrawer] = useState(false);
  const [adjustType, setAdjustType] = useState<"add" | "remove">("add");

  // New Part State
  const [showNewPartModal, setShowNewPartModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCount, setNewCount] = useState(10);
  const [newMinLimit, setNewMinLimit] = useState(5);
  const [newPrice, setNewPrice] = useState(150);

  const t = translations[language];

  const handleOpenAdjust = (part: StockPart, type: "add" | "remove") => {
    setSelectedPart(part);
    setAdjustType(type);
    setAdjustQty(1);
    setNote(type === "add" ? "Restocking shipment arrived" : "Assigned manually to counter task");
    setShowAdjustDrawer(true);
  };

  const handleApplyAdjustment = () => {
    if (!selectedPart) return;
    if (adjustQty <= 0) {
      alert(language === "ur" ? "تعداد 1 یا اس سے زائد ہونی چاہیے!" : "Quantity must be 1 or more!");
      return;
    }
    adjustStock(selectedPart.id, adjustQty, adjustType, note || "Manual adjustment");
    setShowAdjustDrawer(false);
  };

  const handleAddNewPart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    addStockItem(newName, newCount, newMinLimit, newPrice);
    setShowNewPartModal(false);
    setNewName("");
  };

  // Compile full history logs
  const ledgerLogs = stock.flatMap(item => 
    item.history.map(hist => ({
      ...hist,
      partName: item.name,
      partId: item.id
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-hidden">
      
      {/* Tab Selectors */}
      <div className="bg-[#1e293b] px-4 pt-4 pb-2 border-b border-[#334155] sticky top-0 z-10">
        <div className="grid grid-cols-2 bg-[#0f172a] p-1 rounded-xl text-xs font-mono border border-[#334155]/60">
          <button
            onClick={() => setActiveTab("inventory")}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === "inventory"
                ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-[#fbbf24]/20 shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{language === "ur" ? "اسٹاک لسٹ" : "Inventory"}</span>
          </button>
          <button
            onClick={() => setActiveTab("ledger")}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === "ledger"
                ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-[#fbbf24]/20 shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>{t.history}</span>
          </button>
        </div>
      </div>

      {/* Primary body view switcher */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activeTab === "inventory" ? (
          <>
            {/* Quick Helper Tool Actions */}
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-505 uppercase tracking-widest font-mono">
                {language === "ur" ? "پرزہ جات کا حساب" : "🛠️ WORKSHOP SPARE PARTS TRACKER"}
              </span>

              {currentUser?.role === "admin" && (
                <button
                  onClick={() => setShowNewPartModal(true)}
                  className="px-2.5 py-1.5 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 rounded-lg text-xs font-bold font-mono flex items-center gap-1 cursor-pointer active:scale-95 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{language === "ur" ? "نیا پرزہ" : "New Part"}</span>
                </button>
              )}
            </div>

            {/* Part entries cards */}
            {stock.map(part => {
              const isLow = part.count <= part.minLimit;
              const fillPct = Math.min(100, Math.max(5, (part.count / (part.minLimit * 3)) * 100));
              
              return (
                <div
                  key={part.id}
                  className={`bg-[#1e293b] border rounded-2xl p-4 transition-all relative ${
                    isLow ? "border-amber-500/40 shadow-md shadow-amber-500/5 animate-pulse" : "border-[#334155] hover:border-[#fbbf24]/40"
                  }`}
                >
                  {/* Item Description */}
                   <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-[#fbbf24] leading-tight">
                        {part.name}
                      </h4>
                      <div className="flex gap-2 items-center mt-1 text-[11px] font-mono text-slate-400">
                        <span>Price: PKR {part.price}</span>
                        <span>•</span>
                        <span>Min limit: {part.minLimit}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className={`text-xl font-bold font-mono ${isLow ? "text-amber-450" : "text-white"}`}>
                        {part.count}
                      </div>
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">QTY left</span>
                    </div>
                  </div>

                  {/* Meter visualizer */}
                  <div className="mt-3.5">
                    <div className="w-full bg-[#0f172a] h-1.5 rounded-full overflow-hidden border border-[#334155]/40">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isLow ? "bg-gradient-to-r from-amber-500 to-yellow-405" : "bg-gradient-to-r from-blue-500 to-cyan-500"
                        }`}
                        style={{ width: `${fillPct}%` }}
                      />
                    </div>
                    {isLow && (
                      <div className="flex items-center gap-1 text-[10px] text-[#fbbf24] mt-1.5 font-mono">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.lowStockWarn}</span>
                      </div>
                    )}
                  </div>

                  {/* Add / Reduce action counters */}
                  <div className="flex justify-between items-center border-t border-[#334155]/50 mt-4 pt-3.5">
                    <span className="text-[10px] text-slate-400 font-mono">Trigger rapid change:</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenAdjust(part, "remove")}
                        className="px-2 py-1 bg-red-400/10 border border-red-500/20 text-red-400 text-[10px] font-mono rounded hover:bg-red-500/20 cursor-pointer active:scale-95 flex items-center gap-1"
                      >
                        <MinusCircle className="w-3.5 h-3.5" />
                        <span>Deduct</span>
                      </button>
                      <button
                        onClick={() => handleOpenAdjust(part, "add")}
                        className="px-2 py-1 bg-green-400/10 border border-green-500/20 text-green-405 text-[10px] font-mono rounded hover:bg-green-500/20 cursor-pointer active:scale-95 flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          /* Ledger stock Logs */
          <div className="bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden p-1.5 shadow-md">
            <div className="bg-slate-900/35 p-3 flex justify-between items-center border-b border-[#334155]">
              <span className="text-xs uppercase font-mono text-slate-300">{t.logsHistory}</span>
              <FileSpreadsheet className="w-4 h-4 text-[#fbbf24]" />
            </div>

            <div className="divide-y divide-[#334155]">
              {ledgerLogs.length === 0 ? (
                <div className="text-center text-slate-500 py-10 text-xs">
                  {language === "ur" ? "کوئی ہسٹری دستیاب نہیں ہے" : "No adjustments logged yet"}
                </div>
              ) : (
                ledgerLogs.map(log => (
                  <div key={log.id} className="p-3 text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-semibold text-slate-200">{log.partName}</h5>
                        <p className="text-[10px] text-slate-400 italic mt-0.5">Note: {log.note}</p>
                      </div>

                      <div className="text-right">
                        <span className={`inline-block px-1.5 py-0.5 rounded font-mono font-bold text-[10px] ${
                          log.action === "add" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                        }`}>
                          {log.action === "add" ? "+" : "-"}{log.qty}
                        </span>
                        <span className="block text-[9px] text-slate-500 font-mono mt-0.5">
                          {new Date(log.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Adjust Spare part counts modal drawer overlay */}
      {showAdjustDrawer && selectedPart && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-[#1e293b] rounded-t-3xl border-t border-[#334155] p-5 space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-[#334155]">
              <div>
                <h4 className="font-bold text-[#fbbf24] text-sm">
                  {adjustType === "add" ? t.addStock : t.removeStock}
                </h4>
                <p className="text-slate-400 text-xs font-mono mt-0.5">{selectedPart.name}</p>
              </div>
              <button
                onClick={() => setShowAdjustDrawer(false)}
                className="text-xs text-[#fbbf24] hover:text-white cursor-pointer font-mono"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.qty} to adjust</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setAdjustQty(p => Math.max(1, p - 1))}
                    className="p-2 bg-[#0f172a] border border-[#334155] rounded-xl font-bold cursor-pointer text-sm w-9 h-9 text-white hover:bg-slate-800"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={adjustQty}
                    onChange={(e) => setAdjustQty(Number(e.target.value))}
                    className="w-full text-center bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] py-1.5 rounded-xl font-mono text-lg text-white outline-none"
                  />
                  <button
                    onClick={() => setAdjustQty(p => p + 1)}
                    className="p-2 bg-[#0f172a] border border-[#334155] rounded-xl font-bold cursor-pointer text-sm w-9 h-9 text-white hover:bg-slate-800"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.note}</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 text-white outline-none"
                  placeholder="e.g. Broken in transit or standard checkup"
                />
              </div>

              <button
                onClick={handleApplyAdjustment}
                className={`w-full py-3 font-bold rounded-xl shadow-lg cursor-pointer ${
                  adjustType === "add" 
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950" 
                    : "bg-gradient-to-r from-red-500 to-orange-600 text-white shadow-red-550/5"
                }`}
              >
                Confirm adjustment ({adjustType === "add" ? "+" : "-"}{adjustQty})
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add New Part Modal Frame */}
      {showNewPartModal && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 p-4">
          <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-5 shadow-xl max-w-sm mx-auto my-12 space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-[#334155]">
              <span className="font-bold text-[#fbbf24] text-xs uppercase font-mono">Create Stock Profile</span>
              <button
                onClick={() => setShowNewPartModal(false)}
                className="text-xs text-[#fbbf24] hover:text-white cursor-pointer font-mono"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleAddNewPart} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.partName}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 text-white focus:outline-none"
                  placeholder="e.g. Diode bridge GBU2510"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px] block">Initial Qty</label>
                  <input
                    type="number"
                    value={newCount}
                    onChange={(e) => setNewCount(Number(e.target.value))}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-1.5 px-3 font-mono text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px] block">Min Limit</label>
                  <input
                    type="number"
                    value={newMinLimit}
                    onChange={(e) => setNewMinLimit(Number(e.target.value))}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-1.5 px-3 font-mono text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.priceUnit} (PKR)</label>
                <input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 font-mono text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 font-bold rounded-xl cursor-pointer shadow-md shadow-yellow-405/5 transition-all text-xs uppercase font-mono tracking-wider"
              >
                Save Spare Component
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
