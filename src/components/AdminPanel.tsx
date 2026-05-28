import React, { useState } from "react";
import {
  Users,
  Settings,
  Database,
  Briefcase,
  AlertCircle,
  TrendingDown,
  CheckCircle,
  Plus
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

export const AdminPanel: React.FC = () => {
  const {
    language,
    staff,
    addStaff,
    toggleStaffStatus,
    services,
    updateServicePrice,
    exportDatabase,
    importDatabase,
    currentUser
  } = useApp();

  const [staffName, setStaffName] = useState("");
  const [staffPhone, setStaffPhone] = useState("");
  const [staffRole, setStaffRole] = useState<"admin" | "staff">("staff");
  const [showStaffModal, setShowStaffModal] = useState(false);

  // File Upload states for database restore
  const [fileRestoreError, setFileRestoreError] = useState("");

  const t = translations[language];

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffName || !staffPhone) return;
    addStaff(staffName, staffRole, staffPhone);
    setStaffName("");
    setStaffPhone("");
    setShowStaffModal(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      const success = importDatabase(result);
      if (success) {
        alert(t.restoreSuccess);
        setFileRestoreError("");
      } else {
        setFileRestoreError("Failed: File structure is incorrect or corrupted.");
      }
    };
    reader.readAsText(file);
  };

  // Restrict access to Admins
  if (currentUser?.role !== "admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[480px] p-6 text-center text-slate-400 bg-[#0f172a]">
        <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
        <h3 className="font-bold text-white text-base">Access Denied / ایڈمن لاگ ان درکار ہے</h3>
        <p className="text-xs mt-2 max-w-xs text-slate-500 leading-relaxed">
          The Admin Workshop Panel is restricted. Please sign out and log back in as "Admin" using developer quick-fill credentials.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-y-auto pb-10">
      
      <div className="p-4 space-y-4">
        
        {/* Staff Management section */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3.5 shadow-md">
          <div className="flex justify-between items-center border-b border-[#334155]/65 pb-2">
            <div className="flex items-center gap-1.5 text-[#fbbf24] font-bold">
              <Users className="w-4 h-4 text-[#fbbf24]" />
              <h4 className={`text-xs uppercase font-mono tracking-wider ${language === "ur" ? "font-urdu text-sm" : ""}`}>
                {t.staffTitle}
              </h4>
            </div>

            <button
              onClick={() => setShowStaffModal(true)}
              className="px-2 py-1 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-0.5 active:scale-95 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === "ur" ? "جوڑیں" : "Add Staff"}</span>
            </button>
          </div>

          <div className="divide-y divide-[#334155]">
            {staff.map(member => (
              <div key={member.id} className="py-2.5 flex justify-between items-center text-xs">
                <div>
                  <h5 className="font-semibold text-slate-200">{member.name}</h5>
                  <p className="text-[10px] text-slate-450 font-mono mt-0.5">Ph: {member.phone} • Role: {member.role}</p>
                </div>

                <button
                  onClick={() => toggleStaffStatus(member.id)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer transition-all ${
                    member.status === "active" 
                      ? "bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20" 
                      : "bg-red-500/10 text-red-405 border border-red-500/20 hover:bg-red-500/20"
                  }`}
                >
                  {member.status === "active" ? "Active" : "Suspended"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Adjust standard repair pricing catalog */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3 shadow-md">
          <div className="flex items-center gap-1.5 border-b border-[#334155]/65 pb-2 text-[#fbbf24] font-bold">
            <Briefcase className="w-4 h-4 text-blue-400" />
            <h4 className="text-xs uppercase font-mono tracking-wider">{t.servicesManager}</h4>
          </div>

          <div className="space-y-3 text-xs">
            {services.map(srv => (
              <div key={srv.id} className="flex justify-between items-center p-2.5 bg-[#0f172a] rounded-xl border border-[#334155]/60 hover:bg-[#0f172a]/70">
                <div>
                  <h5 className={`font-semibold text-slate-200 ${language === "ur" ? "font-urdu text-sm" : ""}`}>
                    {language === "ur" ? srv.urduName : srv.name}
                  </h5>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-slate-500">PKR</span>
                  <input
                    type="number"
                    value={srv.baseCharge}
                    onChange={(e) => updateServicePrice(srv.id, Number(e.target.value))}
                    className="w-20 bg-[#1e293b] border border-[#334155] focus:border-[#fbbf24] text-center py-1 rounded-lg font-mono text-white text-xs outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Backup Database system */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3.5 shadow-md">
          <div className="flex items-center gap-1.5 border-b border-[#334155]/65 pb-2 text-[#fbbf24] font-bold">
            <Database className="w-4 h-4 text-emerald-400" />
            <span className="text-xs uppercase font-mono tracking-wider">{t.databackup}</span>
          </div>

          <div className="space-y-3.5 text-xs text-slate-300">
            <p className={language === "ur" ? "font-urdu text-[12px] leading-relaxed" : "leading-relaxed"}>
              {language === "ur" ? "اپنا تمام ڈیٹا محفوظ کریں اور ضرورت پڑنے پر فائل کو واپس اپلوڈ کر کے بحال کریں۔" : "Secure all customer, spare-parts ledger and billing totals in single backups."}
            </p>

            <div className="grid grid-cols-2 gap-2 select-none">
              <button
                onClick={exportDatabase}
                className="py-2.5 bg-[#0f172a] border border-[#334155] hover:bg-slate-800 text-[#fbbf24] rounded-xl font-mono text-[10px] tracking-wide cursor-pointer text-center duration-150 active:scale-95"
              >
                {t.backupText}
              </button>

              <label className="py-2.5 bg-[#fbbf24] text-slate-950 rounded-xl font-bold font-mono text-[10px] tracking-wide cursor-pointer text-center block duration-150 shadow-sm active:scale-95 hover:bg-yellow-350">
                <span>{t.restoreText}</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {fileRestoreError && (
              <span className="text-[10px] text-red-400 font-mono italic block">{fileRestoreError}</span>
            )}
          </div>
        </div>

      </div>

      {/* Staff modal setup */}
      {showStaffModal && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 p-4">
          <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-5 shadow-xl max-w-sm mx-auto my-12 space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-[#334155] text-[#fbbf24] font-bold">
              <span className="text-xs font-mono uppercase">Enroll Staff Member</span>
              <button
                onClick={() => setShowStaffModal(false)}
                className="text-xs text-[#fbbf24] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCreateStaff} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">Full Name</label>
                <input
                  type="text"
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] text-white rounded-xl py-2 px-3 focus:outline-none"
                  placeholder="e.g. Javed Iqbal"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">Phone Code</label>
                <input
                  type="text"
                  required
                  value={staffPhone}
                  onChange={(e) => setStaffPhone(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] text-white rounded-xl py-2 px-3 focus:outline-none font-mono"
                  placeholder="e.g. 03001234567"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">Workshop Role</label>
                <select
                  value={staffRole}
                  onChange={(e) => setStaffRole(e.target.value as "admin" | "staff")}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] text-white rounded-xl py-2 px-3 cursor-pointer outline-none"
                >
                  <option value="staff" className="bg-[#1e293b]">Associate Repair Technician</option>
                  <option value="admin" className="bg-[#1e293b]">Operations manager (Admin)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 font-bold rounded-xl shadow-md text-xs uppercase cursor-pointer transition-all"
              >
                Enroll Member
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
