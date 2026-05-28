/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = "en" | "ur";

export type DeviceType =
  | "UPS"
  | "Inverter"
  | "Battery"
  | "Solar Inverter"
  | "Voltage Protector"
  | "Fan"
  | "Iron"
  | "Extension Board"
  | "Stabilizer/Regulator"
  | "Other";

export type RepairStatus =
  | "Pending"
  | "Checking"
  | "Repairing"
  | "Completed"
  | "Delivered";

export interface StockPart {
  id: string;
  name: string; // e.g. MOSFET, Capacitor, Relay, Fuse, Transformer, IC, Cooling fan, Battery terminals, Wires
  count: number;
  minLimit: number;
  price: number;
  history: {
    id: string;
    date: string;
    action: "add" | "remove";
    qty: number;
    note: string;
  }[];
}

export interface PartUsage {
  partId: string;
  partName: string;
  qty: number;
  price: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  deviceType: DeviceType;
  problem: string;
  status: RepairStatus;
  deliveryDate: string;
  partsUsed: PartUsage[];
  serviceCharges: number;
  totalCost: number;
  hasPaid: boolean;
  notes: string;
  voiceNoteUrl?: string; // Data URI base64 formatted audio
  qrcode?: string; // Custom mock path or generated base64
  dates: {
    created: string;
    updated: string;
    delivered?: string;
  };
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  description: string;
  type: "daily" | "monthly";
}

export interface StaffMember {
  id: string;
  name: string;
  role: "admin" | "staff";
  phone: string;
  status: "active" | "inactive";
}

export interface RepairService {
  id: string;
  name: string;
  baseCharge: number;
  urduName: string;
}

export interface AppNotification {
  id: string;
  type: "low_stock" | "delivery" | "completed";
  message: string;
  urduMessage: string;
  date: string;
  read: boolean;
}
