import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  DollarSign,
  Plus,
  Trash2,
  AlertCircle
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

export const ExpenseManager: React.FC = () => {
  const { language, expenses, addExpense, deleteExpense, customers, currentUser } = useApp();

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState(100);
  const [type, setType] = useState<"daily" | "monthly">("daily");
  const [description, setDescription] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const t = translations[language];

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || amount <= 0) return;
    addExpense(category, amount, type, description);
    setCategory("");
    setAmount(100);
    setDescription("");
    setShowAddModal(false);
  };

  // Calculations
  const totalInflow = customers.reduce((sum, c) => sum + c.totalCost, 0);
  const totalOutflow = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netEarnings = totalInflow - totalOutflow;

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-y-auto pb-10">
      
      <div className="p-4 space-y-4">
        
        {/* Dynamic Profit Margin Board */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-3xl p-5 space-y-3.5 shadow-md select-none text-xs">
          <h4 className="font-mono text-[10px] text-blue-400 uppercase tracking-widest block font-bold border-b border-[#334155]/60 pb-2 flex justify-between items-center">
            <span>{t.profitTrend}</span>
            <TrendingUp className="w-4 h-4 text-emerald-400 animate-pulse" />
          </h4>

          {/* Inflow Total */}
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Total Workshop Bookings Inflow:</span>
            <span className="font-mono text-emerald-400 font-bold">PKR {totalInflow.toLocaleString()}</span>
          </div>

          {/* Outflow total */}
          <div className="flex justify-between items-center py-1.5 border-t border-[#334155]/40">
            <span className="text-slate-400">{t.totalExp}:</span>
            <span className="font-mono text-red-450 font-bold">PKR {totalOutflow.toLocaleString()}</span>
          </div>

          {/* Net calculated Ledger profit */}
          <div className="flex justify-between items-center bg-[#0f172a] px-3 py-2.5 rounded-xl border border-[#334155]/50 mt-2.5">
            <span className="font-semibold text-slate-300">{t.netProfit}:</span>
            <span className={`font-mono text-sm font-bold ${netEarnings >= 0 ? "text-emerald-400" : "text-red-405"}`}>
              PKR {netEarnings.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Section Actions header */}
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
            {language === "ur" ? "روپے خرچوں کی تفاصیل" : "📑 WORKSHOP EXPENSES LEDGER"}
          </span>

          {currentUser?.role === "admin" && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-2.5 py-1.5 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 rounded-lg text-xs font-bold font-mono flex items-center gap-1 cursor-pointer select-none active:scale-95 transition-all duration-150"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>{language === "ur" ? "نیا خرچہ" : "Log Expense"}</span>
            </button>
          )}
        </div>

        {/* Logged Item list */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden divide-y divide-[#334155] shadow-md">
          {expenses.length === 0 ? (
            <div className="text-center text-slate-500 py-10 text-xs">
              No custom expenditures logged yet.
            </div>
          ) : (
            expenses.map(exp => (
              <div key={exp.id} className="p-3.5 flex justify-between items-center text-xs hover:bg-[#0f172a]/20 transition-all">
                <div>
                  <h5 className="font-semibold text-slate-200">{exp.category}</h5>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5 capitalize">Type: {exp.type} • Note: {exp.description || "N/A"}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right font-mono">
                    <span className="text-red-400 font-bold">- PKR {exp.amount}</span>
                    <span className="block text-[9px] text-slate-500 mt-0.5">{exp.date}</span>
                  </div>

                  {currentUser?.role === "admin" && (
                    <button
                      onClick={() => deleteExpense(exp.id)}
                      className="text-red-400 hover:text-red-350 transition-all cursor-pointer p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

      </div>

      {/* Log Custom Expense Dialog Frame */}
      {showAddModal && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 p-4">
          <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-5 shadow-xl max-w-sm mx-auto my-12 space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-[#334155]">
              <span className="font-bold text-[#fbbf24] text-xs uppercase font-mono">Log Workshop Expense</span>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-xs text-[#fbbf24] hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleCreateExpense} className="space-y-3.5 text-xs text-slate-200">
              {/* Category */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.category}</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 focus:outline-none placeholder:text-slate-600 text-white"
                  placeholder="e.g. Solder wire procurement"
                />
              </div>

              {/* Amount */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.amount}</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 font-mono text-white outline-none"
                />
              </div>

              {/* Type Category selection */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">Schedule interval</label>
                <div className="grid grid-cols-2 bg-[#0f172a] p-1.5 rounded-xl border border-[#334155]/65 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setType("daily")}
                    className={`text-center py-1.5 rounded-lg font-bold transition-all cursor-pointer ${type === "daily" ? "bg-[#1e3a8a] text-[#fbbf24]" : "text-slate-400"}`}
                  >
                    Daily Outlay
                  </button>
                  <button
                    type="button"
                    onClick={() => setType("monthly")}
                    className={`text-center py-1.5 rounded-lg font-bold transition-all cursor-pointer ${type === "monthly" ? "bg-[#1e3a8a] text-[#fbbf24]" : "text-slate-400"}`}
                  >
                    Monthly Outlay
                  </button>
                </div>
              </div>

              {/* Custom specs */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.desc}</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 text-white outline-none"
                  placeholder="Additional note remarks"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 mt-2 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 font-bold rounded-xl text-xs cursor-pointer shadow-md select-none transition-all"
              >
                Log Expenditure
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
