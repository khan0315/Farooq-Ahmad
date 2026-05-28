import React, { useState } from "react";
import {
  Users,
  Search,
  Plus,
  Trash2,
  Edit2,
  Wrench,
  User,
  Phone,
  MapPin,
  Calendar,
  AlertCircle,
  Mic,
  MicOff,
  Play,
  CheckCircle,
  HelpCircle,
  FileText,
  Cpu
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";
import { Customer, DeviceType } from "../types";

export const CustomerManager: React.FC = () => {
  const {
    language,
    customers,
    addCustomer,
    updateCustomerDetails,
    deleteCustomer,
    services,
    aiTroubleshoot
  } = useApp();

  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deviceType, setDeviceType] = useState<DeviceType>("UPS");
  const [problem, setProblem] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [serviceCharges, setServiceCharges] = useState(1000);
  const [notes, setNotes] = useState("");
  
  // Voice Recording simulation states
  const [isRecording, setIsRecording] = useState(false);
  const [playbackUrl, setPlaybackUrl] = useState<string | undefined>(undefined);
  const [waveform, setWaveform] = useState<number[]>([]);

  // AI Diagnostic response container
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const t = translations[language];

  // Filters List
  const filteredCustomers = customers.filter(cust => 
    cust.name.toLowerCase().includes(search.toLowerCase()) || 
    cust.phone.includes(search) || 
    cust.deviceType.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenAdd = () => {
    setName("");
    setPhone("");
    setAddress("");
    setDeviceType("UPS");
    setProblem("");
    setDeliveryDate(new Date(Date.now() + 172800000).toISOString().split("T")[0]); // 2 days default
    setServiceCharges(1200);
    setNotes("");
    setPlaybackUrl(undefined);
    setAiReport(null);
    setShowAddForm(true);
    setEditingId(null);
  };

  const handleOpenEdit = (cust: Customer) => {
    setName(cust.name);
    setPhone(cust.phone);
    setAddress(cust.address);
    setDeviceType(cust.deviceType);
    setProblem(cust.problem);
    setDeliveryDate(cust.deliveryDate);
    setServiceCharges(cust.serviceCharges);
    setNotes(cust.notes);
    setPlaybackUrl(cust.voiceNoteUrl);
    setAiReport(null);
    setEditingId(cust.id);
    setShowAddForm(true);
  };

  const simulateRecordVoice = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate ticking signal waveform
      const interval = setInterval(() => {
        setWaveform(prev => {
          const next = [...prev, Math.floor(Math.random() * 80) + 15];
          if (next.length > 25) next.shift();
          return next;
        });
      }, 150);
      
      // Stop automatically after 8 seconds
      setTimeout(() => {
        setIsRecording(false);
        clearInterval(interval);
        // Save dummy base64 simulated clip url
        setPlaybackUrl("data:audio/wav;base64,SimulatedAudioBytesOnlyForWarsakWorkflow");
      }, 7000);
    } else {
      setIsRecording(false);
    }
  };

  // Run server AI diagnostics
  const handleTriggerAiDiagnostic = async () => {
    if (!problem) {
      alert(language === "ur" ? "پہلے خرابی کا مسئلہ درج کریں!" : "Please write a problem description first.");
      return;
    }
    setIsAiLoading(true);
    setAiReport(null);
    try {
      const data = await aiTroubleshoot(deviceType, problem);
      setAiReport(data.diagnosis);
      if (data.estimatedCost) {
        setServiceCharges(data.estimatedCost);
      }
      // Populate custom quick diagnostic note into the file
      setNotes(prev => prev + `\n[AI Diagnostic]: Recommended focus on: ${data.suggestedParts.join(", ")}`);
    } catch {
      setAiReport("Could not load AI recommendations right now.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert(language === "ur" ? "نام اور فون نمبر لازمی ہیں!" : "Name and Phone Number are required!");
      return;
    }

    const payload = {
      name,
      phone,
      address,
      deviceType,
      problem,
      deliveryDate,
      serviceCharges: Number(serviceCharges),
      notes,
      partsUsed: [], // Empty parts setup, will allocate inside billing
      hasPaid: false,
      voiceNoteUrl: playbackUrl
    };

    if (editingId) {
      updateCustomerDetails(editingId, payload);
    } else {
      addCustomer(payload);
    }
    setShowAddForm(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-hidden">
      
      {/* Search Header */}
      <div className="bg-[#1e293b] p-4 border-b border-[#334155] sticky top-0 z-10 flex gap-2">
        <div className="relative flex-1 flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-450" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#fbbf24]"
            placeholder={t.searchPlaceholder}
          />
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 px-3.5 py-2.5 rounded-xl font-bold flex items-center gap-1.5 transition-all outline-none cursor-pointer duration-150 text-xs shadow-md shadow-yellow-400/5 active:scale-95 animate-duration-150"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span className={language === "ur" ? "font-urdu text-xs mt-0.5" : ""}>{t.addCustomerQuick}</span>
        </button>
      </div>

      {/* Main Customers Body List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredCustomers.length === 0 ? (
          <div className="text-center text-slate-500 py-16">
            <Users className="w-12 h-12 stroke-[1.2] mx-auto opacity-35 mb-2.5 text-slate-600" />
            <p className={`text-xs ${language === "ur" ? "font-urdu" : "font-mono"}`}>{t.noRecords}</p>
          </div>
        ) : (
          filteredCustomers.map(cust => (
            <div
              key={cust.id}
              className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 relative hover:border-slate-400/30 transition-all shadow-md"
            >
              {/* Top details Row */}
              <div className="flex justify-between items-start mb-2.5">
                <div>
                  <h4 className="font-bold text-sm text-[#fbbf24] leading-tight">
                    {cust.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-mono mt-1 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-500 shrink-0" />
                    <span>{cust.phone}</span>
                  </p>
                </div>

                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  cust.status === "Pending" ? "bg-[#78350f] text-[#fef3c7] border border-amber-600/30" :
                  cust.status === "Checking" ? "bg-[#78350f] text-[#fef3c7] border border-amber-600/30" :
                  cust.status === "Repairing" ? "bg-[#1e3a8a] text-[#dbeafe] border border-blue-500/30" :
                  cust.status === "Completed" ? "bg-[#064e3b] text-[#d1fae5] border border-emerald-500/30" :
                  "bg-slate-705 text-slate-100 border border-slate-600/20"
                } ${language === "ur" ? "font-urdu text-[11px]" : ""}`}>
                  {t[cust.status]}
                </span>
              </div>

              {/* Middle details Address / Problem Description */}
              <div className="space-y-1.5 p-2 bg-[#0f172a] rounded-xl border border-[#334155]/60 text-xs mb-3.5">
                <p className="text-slate-300 font-medium flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="font-mono text-slate-405 mr-1">{cust.deviceType}:</span>
                  <span className="truncate max-w-[195px] text-slate-200">{cust.problem}</span>
                </p>

                {cust.address && (
                  <p className="text-slate-400 flex items-center gap-1.5 text-[11px] font-mono">
                    <MapPin className="w-3.5 h-3.5 text-slate-650 shrink-0" />
                    <span className="truncate max-w-[210px]">{cust.address}</span>
                  </p>
                )}

                {cust.voiceNoteUrl && (
                  <div className="flex items-center gap-1.5 text-[11px] text-[#fbbf24] bg-[#fbbf24]/5 px-2 py-1 rounded border border-[#fbbf24]/10 w-fit">
                    <Mic className="w-3 h-3 text-[#fbbf24]" />
                    <span>{t.voiceNotes} attached</span>
                  </div>
                )}
              </div>

              {/* Bottom dates/controls */}
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-t border-[#334155]/60 pt-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>Deliv: {cust.deliveryDate}</span>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={() => handleOpenEdit(cust)}
                    className="p-1.5 text-blue-400 hover:text-blue-350 cursor-pointer transition-all active:scale-90"
                    title="Edit record"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(t.deleteConfirm)) deleteCustomer(cust.id);
                    }}
                    className="p-1.5 text-red-400 hover:text-red-350 cursor-pointer transition-all active:scale-90"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Form Modal Dialog Frame (renders directly over tree) */}
      {showAddForm && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 overflow-y-auto pb-8 p-4">
          <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-5 shadow-xl max-w-sm mx-auto my-4 space-y-4">
            
            <div className="flex justify-between items-center border-b border-[#334155] pb-2">
              <h3 className={`text-sm font-bold text-[#fbbf24] ${language === "ur" ? "font-urdu text-lg" : ""}`}>
                {editingId ? t.editCustomer : t.addCustomer}
              </h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-xs text-[#fbbf24] hover:text-white cursor-pointer font-mono"
              >
                {language === "ur" ? "کینسل" : "Close"}
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5 text-xs text-slate-200">
              {/* Customer Name */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.customerName}</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 pl-9 pr-4 text-white placeholder-slate-600 outline-none"
                  />
                </div>
              </div>

              {/* Phone number */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.phoneNumber}</label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 pl-9 pr-4 font-mono text-white placeholder-slate-600 outline-none"
                    placeholder="e.g. 03469038602"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.address}</label>
                <div className="relative flex items-center">
                  <MapPin className="absolute left-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 pl-9 pr-4 text-white placeholder-slate-650 outline-none"
                    placeholder="Warsak Peshawar, or Hayatabad"
                  />
                </div>
              </div>

              {/* Device Category & estimated selection */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px] block">{t.deviceType}</label>
                  <select
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value as DeviceType)}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 text-white appearance-none cursor-pointer focus:outline-none"
                  >
                    <option value="UPS" className="bg-[#1e293b]">UPS</option>
                    <option value="Inverter" className="bg-[#1e293b]">Inverter</option>
                    <option value="Battery" className="bg-[#1e293b]">Battery</option>
                    <option value="Solar Inverter" className="bg-[#1e293b]">Solar Inverter</option>
                    <option value="Stabilizer/Regulator" className="bg-[#1e293b]">Stabilizer/Regulator</option>
                    <option value="Voltage Protector" className="bg-[#1e293b]">Voltage Protector</option>
                    <option value="Fan" className="bg-[#1e293b]">Fan</option>
                    <option value="Iron" className="bg-[#1e293b]">Iron</option>
                    <option value="Extension Board" className="bg-[#1e293b]">Extension Board</option>
                    <option value="Other" className="bg-[#1e293b]">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[#fbbf24] text-[11px] block">{t.deliveryDate}</label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-1.5 px-3 font-mono text-white outline-none"
                  />
                </div>
              </div>

              {/* Problem Description */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{t.problemDesc}</label>
                <input
                  type="text"
                  required
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-2 px-3 text-white placeholder-slate-650 outline-none"
                  placeholder="Describe faulty component or sounds"
                />
              </div>

              {/* Voice Notes Recorder Simulator Section */}
              <div className="bg-[#0f172a] p-2 text-[11px] rounded-xl border border-[#334155] flex justify-between items-center gap-2">
                <div>
                  <span className={`block font-semibold text-slate-300 ${language === "ur" ? "font-urdu" : "font-mono"}`}>
                    {t.voiceNotes} Support
                  </span>
                  <span className="text-slate-500 font-mono text-[9px]">
                    {isRecording ? "Listening raw voice..." : playbackUrl ? "Simulated clip active" : "Inject voice diagnostic feedback"}
                  </span>
                </div>

                {isRecording ? (
                  <button
                    type="button"
                    onClick={simulateRecordVoice}
                    className="p-2 bg-red-400 text-white rounded-full animate-pulse cursor-pointer shrink-0"
                  >
                    <MicOff className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={simulateRecordVoice}
                    className="p-2 bg-[#fbbf24]/10 border border-[#fbbf24]/20 hover:bg-[#fbbf24]/25 text-[#fbbf24] rounded-full cursor-pointer shrink-0"
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Custom micro visualization wave when recording active */}
              {isRecording && (
                <div className="flex justify-center items-center gap-[3px] py-1 bg-[#0f172a]/50 rounded duration-150">
                  {waveform.map((h, i) => (
                    <div 
                      key={i} 
                      className="w-[3px] bg-[#fbbf24] rounded-full" 
                      style={{ height: `${h}px`, transition: 'height 0.1s ease' }} 
                    />
                  ))}
                </div>
              )}

              {/* AI Troubleshoot and Estimator Section (The server side Gemini API integration!) */}
              <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-[#334155] space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5 text-blue-400 font-bold font-mono text-[10px]">
                    <Cpu className="w-4 h-4 text-[#fbbf24] animate-spin" style={{ animationDuration: "10s" }} />
                    <span>{t.aiAssistant}</span>
                  </div>
                  
                  <button
                    type="button"
                    disabled={isAiLoading || !problem}
                    onClick={handleTriggerAiDiagnostic}
                    className="px-2 py-1 bg-yellow-400 text-slate-950 font-bold rounded-lg cursor-pointer text-[9px] hover:bg-yellow-350 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    {isAiLoading ? "Studying..." : t.runAi}
                  </button>
                </div>

                {aiReport && (
                  <div className="bg-slate-950/50 border border-slate-900 p-2.5 rounded-xl block max-h-36 overflow-y-auto font-mono text-[10px] text-slate-300 whitespace-pre-line leading-relaxed">
                    <span className="text-yellow-400 text-[9px] uppercase tracking-wider block font-bold mb-1.5">{t.aiHeader}</span>
                    {aiReport}
                  </div>
                )}
              </div>

              {/* Service Charges Input */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-slate-400 text-[11px]">{t.serviceCharges} (PKR)</label>
                  <span className="text-[9px] text-yellow-400 font-mono">Recom: 1,000 - 3,000</span>
                </div>
                <input
                  type="number"
                  value={serviceCharges}
                  onChange={(e) => setServiceCharges(Number(e.target.value))}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-yellow-400 rounded-xl py-1.5 px-3 font-mono"
                />
              </div>

              {/* Additional notes */}
              <div className="space-y-1">
                <label className="text-slate-400 text-[11px] block">{language === "ur" ? "اضافی ریمارکس" : "Additional Repair Remarks"}</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-yellow-400 rounded-xl py-1.5 px-3"
                  rows={2}
                  placeholder="e.g. Check battery coupler status"
                />
              </div>

              {/* Submit triggers */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="py-2.5 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-xl font-bold cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="py-2.5 bg-yellow-400 hover:bg-yellow-350 text-slate-950 rounded-xl font-bold shadow-md shadow-yellow-400/5 cursor-pointer"
                >
                  {editingId ? t.update : t.save}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
