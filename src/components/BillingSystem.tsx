import React, { useState } from "react";
import {
  FileText,
  User,
  Plus,
  Coins,
  Receipt,
  Printer,
  Share2,
  CheckCircle,
  AlertTriangle,
  QrCode,
  DollarSign
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";
import { Customer, PartUsage } from "../types";

export const BillingSystem: React.FC = () => {
  const { language, customers, stock, updateCustomerDetails, adjustStock } = useApp();

  const [selectedCustId, setSelectedCustId] = useState("");
  const [selectedPartId, setSelectedPartId] = useState("");
  const [partQty, setPartQty] = useState(1);
  const [invoiceParts, setInvoiceParts] = useState<PartUsage[]>([]);
  const [extraCharges, setExtraCharges] = useState(0);

  // Receipt preview frames toggling
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptRecord, setReceiptRecord] = useState<Customer | null>(null);

  const t = translations[language];

  // Load target customer
  const targetCust = customers.find(c => c.id === selectedCustId);

  const handleAddPartToInvoice = () => {
    if (!selectedPartId) return;
    const targetPart = stock.find(p => p.id === selectedPartId);
    if (!targetPart) return;

    if (targetPart.count < partQty) {
      alert(language === "ur" ? "پرزہ جات کا اسٹاک کم ہے!" : "Not enough spare parts in inventory stock!");
      return;
    }

    // Check if key part exists, merge quantity
    const existingIndex = invoiceParts.findIndex(ip => ip.partId === selectedPartId);
    if (existingIndex > -1) {
      const updated = [...invoiceParts];
      updated[existingIndex].qty += partQty;
      setInvoiceParts(updated);
    } else {
      const newItem: PartUsage = {
        partId: selectedPartId,
        partName: targetPart.name.split(" ")[0], // short name
        qty: partQty,
        price: targetPart.price
      };
      setInvoiceParts(prev => [...prev, newItem]);
    }

    // Deduct stock
    adjustStock(selectedPartId, partQty, "remove", `Assigned during bill creation for ${targetCust?.name || "Client"}`);
    setPartQty(1);
  };

  const handleRemovePartFromInvoice = (partId: string, qty: number) => {
    setInvoiceParts(prev => prev.filter(p => p.partId !== partId));
    // Return stock back
    adjustStock(partId, qty, "add", "Removed from pending cart invoice");
  };

  const partsTotal = invoiceParts.reduce((acc, p) => acc + (p.price * p.qty), 0);
  const totalDue = (targetCust?.serviceCharges || 0) + partsTotal + Number(extraCharges);

  const handleGenerateInvoice = () => {
    if (!selectedCustId || !targetCust) {
      alert(language === "ur" ? "پہلے گاہک کا انتخاب کریں!" : "Please select a Customer first!");
      return;
    }

    const updatedPayload = {
      partsUsed: [...targetCust.partsUsed, ...invoiceParts],
      serviceCharges: targetCust.serviceCharges + Number(extraCharges),
      totalCost: targetCust.totalCost + partsTotal + Number(extraCharges),
      hasPaid: true, // Auto mark paid on invoice finalization
      status: "Completed" as const, // auto-ready
    };

    updateCustomerDetails(selectedCustId, updatedPayload);

    // Save for receipt screen
    setReceiptRecord({
      ...targetCust,
      ...updatedPayload,
      id: `warsak_rec_${Date.now()}` // for preview simplicity
    });
    
    setShowReceipt(true);
    setInvoiceParts([]);
    setExtraCharges(0);
  };

  const handleSimulatePrint = () => {
    alert(language === "ur" ? "موبائل تھرمل پرنٹر پر بل بھیجا جا رہا ہے..." : "Thermal system ticket sent into printer buffer...");
  };

  const buildWhatsAppText = (rec: Customer) => {
    const title = "*Warsak Electronics Center Peshawar*";
    const billText = `*INVOICE RECIPET*\n\n*Name:* ${rec.name}\n*Device:* ${rec.deviceType}\n*Work:* ${rec.problem}\n\n*Service labor fee:* PKR ${rec.serviceCharges}\n*Grand Net Total:* PKR ${rec.totalCost}\n\n*Status:* ${rec.hasPaid ? "PAID" : "UNPAID"}\n\nThank you for choosing Warsak Electronics Central Peshawar!`;
    return `https://wa.me/${rec.phone}?text=${encodeURIComponent(title + "\n" + billText)}`;
  };

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-y-auto pb-10">
      
      {/* Selection Section */}
      <div className="p-4 space-y-4">
        
        {/* Core Billing setup card */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3 shadow-md">
          <div className="flex items-center gap-2 text-[#fbbf24] font-bold border-b border-[#334155]/60 pb-2">
            <Receipt className="w-5 h-5 text-[#fbbf24]" />
            <span className={language === "ur" ? "font-urdu text-base" : "text-xs uppercase font-mono tracking-wider"}>{t.makeBill}</span>
          </div>

          {/* Select Customer Profile */}
          <div className="space-y-1">
            <label className="text-slate-400 text-[11px] block">{t.billTo}</label>
            <select
              value={selectedCustId}
              onChange={(e) => {
                setSelectedCustId(e.target.value);
                setInvoiceParts([]);
              }}
              className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] py-2.5 px-3 rounded-xl text-xs text-white uppercase outline-none"
            >
              <option value="" className="bg-[#1e293b]">{language === "ur" ? "-- گاہک منتخب کریں --" : "-- Select Active Customer --"}</option>
              {customers.map(c => (
                <option key={c.id} value={c.id} className="bg-[#1e293b]">{c.name} ({c.deviceType})</option>
              ))}
            </select>
          </div>

          {targetCust && (
            <div className="p-3 bg-[#0f172a] rounded-xl space-y-1 my-1 text-[11px] border border-[#334155]/60 font-mono">
              <p className="font-semibold text-[#fbbf24]">Diagnosis: {targetCust.problem}</p>
              <p className="text-slate-400 mt-1">Base labor charges: PKR {targetCust.serviceCharges}</p>
            </div>
          )}
        </div>

        {targetCust && (
          <>
            {/* Spare Parts Allocation Cart Box */}
            <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3 shadow-md animate-fade-in">
              <h4 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block font-bold border-b border-[#334155]/60 pb-2">
                {language === "ur" ? "تبدیل شدہ پرزہ جات جوڑیں" : "📦 ASSIGN INSTALLED SPARE MATERIAL"}
              </h4>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1 text-xs">
                  <label className="text-slate-400 text-[10px] block">{t.partName}</label>
                  <select
                    value={selectedPartId}
                    onChange={(e) => setSelectedPartId(e.target.value)}
                    className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] py-1.5 px-2 rounded-xl text-white outline-none"
                  >
                    <option value="" className="bg-[#1e293b]">-- Select Material --</option>
                    {stock.map(p => (
                      <option key={p.id} value={p.id} className="bg-[#1e293b]">{p.name} (PKR {p.price})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-1 grid-flow-row">
                  <div className="col-span-2 space-y-1 text-xs">
                    <label className="text-slate-400 text-[10px] block">Qty</label>
                    <input
                      type="number"
                      value={partQty}
                      onChange={(e) => setPartQty(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-[#0f172a] border border-[#334155] text-center py-1.5 rounded-xl font-mono text-white outline-none"
                    />
                  </div>
                  
                  <div className="col-span-1 flex items-end">
                    <button
                      onClick={handleAddPartToInvoice}
                      className="w-full py-1.5 bg-[#fbbf24] text-slate-950 hover:bg-yellow-350 cursor-pointer rounded-xl font-bold font-mono text-center mb-0.5 active:scale-95 transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Part list allocated */}
              {invoiceParts.length > 0 && (
                <div className="bg-[#0f172a] rounded-xl p-2.5 space-y-2 border border-[#334155]/60 divide-y divide-[#334155]">
                  {invoiceParts.map(ip => (
                    <div key={ip.partId} className="flex justify-between items-center text-[11px] font-mono pt-1 text-slate-300">
                      <span>{ip.partName} (x{ip.qty})</span>
                      <div className="flex gap-2.5 items-center">
                        <span>PKR {ip.price * ip.qty}</span>
                        <button
                          onClick={() => handleRemovePartFromInvoice(ip.partId, ip.qty)}
                          className="text-red-400 hover:text-red-550 font-bold text-xs cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Total Summary and checkout trigger */}
            <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-3 shadow-md animate-fade-in">
              <h4 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block font-bold border-b border-[#334155]/60 pb-2">
                {language === "ur" ? "بل کا تفصیلی حساب" : "🧾 INVOICE GRAND SUMMARY"}
              </h4>

              {/* Service professional charge adjustments */}
              <div className="flex justify-between items-center text-xs text-slate-300 font-mono">
                <span>{t.serviceCharges}:</span>
                <span>PKR {targetCust.serviceCharges}</span>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-300 font-mono">
                <span>{t.materialsPrice}:</span>
                <span>PKR {partsTotal}</span>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <label className="text-slate-400 text-[10px]">Extra markup/fittings charges:</label>
                  <span className="font-mono text-slate-400">PKR {extraCharges || 0}</span>
                </div>
                <input
                  type="number"
                  value={extraCharges}
                  onChange={(e) => setExtraCharges(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#fbbf24] rounded-xl py-1 px-3.5 font-mono text-xs text-right text-white outline-none"
                  placeholder="0"
                />
              </div>

              {/* Grand Total Row */}
              <div className="flex justify-between items-center border-t border-[#334155]/65 pt-3.5 font-bold">
                <div className="text-slate-300 text-xs">Net Pay Due:</div>
                <div className="text-xl text-[#fbbf24] font-mono">Rs. {totalDue.toLocaleString()}</div>
              </div>

              <button
                onClick={handleGenerateInvoice}
                className="w-full py-3.5 mt-2 bg-[#fbbf24] hover:bg-yellow-350 text-slate-950 font-bold rounded-xl cursor-pointer active:scale-[0.98] text-xs shadow-md shadow-[#fbbf24]/5 transition-all tracking-wider uppercase font-mono"
              >
                {t.makeBill} & Mark Paid
              </button>
            </div>
          </>
        )}

      </div>

      {/* Complete Thermal ticket receipt overlay view */}
      {showReceipt && receiptRecord && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 p-4 overflow-y-auto pb-10">
          <div className="bg-white text-slate-950 rounded-2xl max-w-sm mx-auto p-5 space-y-5 animate-scale-up border-[3px] border-[#fbbf24] relative">
            
            {/* Top aesthetic headers */}
            <div className="text-center font-mono space-y-1 border-b border-dashed border-slate-400 pb-4">
              <h3 className="text-lg font-bold leading-tight">WARSAK ELECTRONICS</h3>
              <p className="text-[10px] text-slate-600 font-bold">UPS & SOLAR SERVICE CENTRE</p>
              <p className="text-[9px] text-slate-500">Warsak Road, Peshawar Pakistan</p>
              <p className="text-[9px] text-slate-500">Ph: 0346-9038602</p>
            </div>

            {/* Receipt core information and variables */}
            <div className="font-mono text-xs space-y-2 border-b border-dashed border-slate-400 pb-4">
              <div className="flex justify-between">
                <span>Receipt No:</span>
                <span className="font-bold">#WE-{Date.now().toString().slice(-5)}</span>
              </div>
              <div className="flex justify-between">
                <span>Client Name:</span>
                <span className="font-bold">{receiptRecord.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Contact Phone:</span>
                <span className="font-bold">{receiptRecord.phone}</span>
              </div>
              <div className="flex justify-between">
                <span>Device/Category:</span>
                <span className="font-bold capitalize">{receiptRecord.deviceType}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Mode:</span>
                <span className="bg-emerald-100 text-emerald-800 px-1 py-0.5 rounded font-bold uppercase text-[9px]">PAID</span>
              </div>
            </div>

            {/* Invoice Line components details */}
            <div className="font-mono text-xs space-y-2 border-b border-dashed border-slate-400 pb-4">
              <div className="flex justify-between border-b pb-1 font-bold text-[10px] text-slate-600 uppercase">
                <span>Item Work Description</span>
                <span>Subtotal</span>
              </div>
              <div className="flex justify-between">
                <span>Repair Service labor charges:</span>
                <span>PKR {receiptRecord.serviceCharges}</span>
              </div>
              
              {receiptRecord.partsUsed && receiptRecord.partsUsed.map((part, i) => (
                <div key={i} className="flex justify-between text-slate-800">
                  <span>Part: {part.partName} (x{part.qty})</span>
                  <span>PKR {part.price * part.qty}</span>
                </div>
              ))}
            </div>

            {/* Grand summation net calculations */}
            <div className="font-mono text-right space-y-1.5 border-b border-dashed border-slate-400 pb-4">
              <div className="text-[11px] text-slate-600">Total Material Cost: PKR {partsTotal}</div>
              <div className="text-sm font-bold">Grand Total Paid: PKR {totalDue}</div>
            </div>

            {/* Simulated verification bar barcode code qr */}
            <div className="flex flex-col items-center justify-center space-y-2 py-4">
              <div className="p-2 border-2 border-slate-900 bg-white rounded-lg">
                <QrCode className="w-20 h-20 text-slate-900" />
              </div>
              <span className="text-[9px] font-mono text-slate-505 uppercase tracking-widest">warsakelectronics.pk</span>
            </div>

            <p className="text-center font-mono font-bold text-[10px] pt-1.5 border-t border-slate-350 tracking-wider">
              *** JAZAKALLAH KHAIR (شکریہ) ***
            </p>

            {/* Ticket interaction actions */}
            <div className="flex gap-2 pt-3 border-t border-dashed border-slate-400 select-none">
              <button
                onClick={handleSimulatePrint}
                className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-[10px] font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Ticket</span>
              </button>

              <a
                href={buildWhatsAppText(receiptRecord)}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-mono text-[10px] font-bold rounded-xl flex items-center justify-center gap-1 text-center decoration-none"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp Bill</span>
              </a>
            </div>

            <button
              onClick={() => setShowReceipt(false)}
              className="w-full text-center text-xs underline text-slate-650 hover:text-slate-950 font-bold block pt-1.5 cursor-pointer border-t select-none"
            >
              Back to Checkout
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
