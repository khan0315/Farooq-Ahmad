import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Customer,
  StockPart,
  Expense,
  Language,
  DeviceType,
  RepairStatus,
  AppNotification,
  StaffMember,
  RepairService
} from "../types";

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (dm: boolean) => void;
  currentUser: { username: string; role: "admin" | "staff" } | null;
  loginUser: (username: string, role: "admin" | "staff") => boolean;
  logoutUser: () => void;
  
  customers: Customer[];
  addCustomer: (cust: Omit<Customer, "id" | "dates" | "totalCost">) => void;
  updateCustomerStatus: (id: string, status: RepairStatus) => void;
  updateCustomerDetails: (id: string, updated: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  
  stock: StockPart[];
  adjustStock: (id: string, qty: number, action: "add" | "remove", note: string) => void;
  addStockItem: (name: string, count: number, minLimit: number, price: number) => void;
  
  expenses: Expense[];
  addExpense: (category: string, amount: number, type: "daily" | "monthly", description: string) => void;
  deleteExpense: (id: string) => void;
  
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  
  staff: StaffMember[];
  addStaff: (name: string, role: "admin" | "staff", phone: string) => void;
  toggleStaffStatus: (id: string) => void;
  
  services: RepairService[];
  updateServicePrice: (id: string, newPrice: number) => void;

  offlineMode: boolean;
  setOfflineMode: (off: boolean) => void;
  
  exportDatabase: () => void;
  importDatabase: (jsonData: string) => boolean;

  // AI assistant integration
  aiTroubleshoot: (device: string, problem: string) => Promise<{ diagnosis: string; suggestedParts: string[]; estimatedCost: number }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Config States
  const [language, setLanguageState] = useState<Language>("en");
  const [darkMode, setDarkModeState] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<{ username: string; role: "admin" | "staff" } | null>(null);
  const [offlineMode, setOfflineMode] = useState<boolean>(false);

  // Core Data States
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [stock, setStock] = useState<StockPart[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [services, setServices] = useState<RepairService[]>([]);

  // Toggle Language with proper root attributes for RTL/LTR font alignment
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const setDarkMode = (dm: boolean) => {
    setDarkModeState(dm);
    if (dm) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Seed default data if not present in localStorage
  useEffect(() => {
    // 1. Language and Dark Mode
    const savedLang = localStorage.getItem("warsak_lang") as Language;
    if (savedLang) setLanguage(savedLang);
    else setLanguage("en");

    const savedDark = localStorage.getItem("warsak_dark");
    if (savedDark !== null) setDarkMode(savedDark === "true");
    else setDarkMode(true);

    // 2. Customers Seed
    const savedCustomers = localStorage.getItem("warsak_customers");
    if (savedCustomers) {
      setCustomers(JSON.parse(savedCustomers));
    } else {
      const seedCustomers: Customer[] = [
        {
          id: "cust_1",
          name: "Khan Bahadur",
          phone: "03459123456",
          address: "Warsak Road, Peshawar",
          deviceType: "UPS",
          problem: "Overload red warning light is on continuously and does not charge battery.",
          status: "Completed",
          deliveryDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
          partsUsed: [{ partId: "part_1", partName: "MOSFET", qty: 4, price: 120 }],
          serviceCharges: 1000,
          totalCost: 1480,
          hasPaid: false,
          notes: "Repaired micro controller gate signal line. Tested with 120Ah battery loader.",
          dates: {
            created: new Date().toISOString(),
            updated: new Date().toISOString()
          }
        },
        {
          id: "cust_2",
          name: "Muhammad Ali Peshawar",
          phone: "03009876543",
          address: "Regi Model Town, Peshawar",
          deviceType: "Solar Inverter",
          problem: "Error 09 bus soft start failed. Trips on solar input.",
          status: "Repairing",
          deliveryDate: new Date(Date.now() + 259200000).toISOString().split("T")[0],
          partsUsed: [
            { partId: "part_2", partName: "Capacitor", qty: 2, price: 50 },
            { partId: "part_6", partName: "IC (PWM Driver)", qty: 1, price: 85 }
          ],
          serviceCharges: 2500,
          totalCost: 2685,
          hasPaid: false,
          notes: "Replacing high voltage bus capacitor and isolation optocouplers.",
          dates: {
            created: new Date(Date.now() - 86400000).toISOString(),
            updated: new Date().toISOString()
          }
        },
        {
          id: "cust_3",
          name: "Sardar Shah Khan",
          phone: "03123456789",
          address: "University Road, Peshawar",
          deviceType: "Stabilizer/Regulator",
          problem: "Relay clicking noise continuously and output voltage is fluctuating.",
          status: "Pending",
          deliveryDate: new Date(Date.now() + 172800000).toISOString().split("T")[0],
          partsUsed: [],
          serviceCharges: 800,
          totalCost: 800,
          hasPaid: false,
          notes: "Suspecting faulty transformer sensing tap or loose dry-joints on sensing relay coil.",
          dates: {
            created: new Date().toISOString(),
            updated: new Date().toISOString()
          }
        },
        {
          id: "cust_4",
          name: "Professor Bilal",
          phone: "03339012345",
          address: "Hayatabad, Peshawar",
          deviceType: "Battery",
          problem: "Acid gravity check and backup terminal high resistance cleaning.",
          status: "Delivered",
          deliveryDate: new Date(Date.now() - 86400000).toISOString().split("T")[0],
          partsUsed: [{ partId: "part_8", partName: "Battery terminals", qty: 2, price: 60 }],
          serviceCharges: 300,
          totalCost: 420,
          hasPaid: true,
          notes: "Completed gravity correction to 1.250. Customer collected terminal clamp accessories.",
          dates: {
            created: new Date(Date.now() - 172800000).toISOString(),
            updated: new Date(Date.now() - 86400000).toISOString(),
            delivered: new Date(Date.now() - 86400000).toISOString()
          }
        }
      ];
      setCustomers(seedCustomers);
      localStorage.setItem("warsak_customers", JSON.stringify(seedCustomers));
    }

    // 3. Stock Seed
    const savedStock = localStorage.getItem("warsak_stock");
    if (savedStock) {
      setStock(JSON.parse(savedStock));
    } else {
      const seedStock: StockPart[] = [
        { id: "part_1", name: "MOSFET IRF3205 / FJP13009", count: 28, minLimit: 10, price: 120, history: [] },
        { id: "part_2", name: "Capacitor 470uF / 450V", count: 4, minLimit: 8, price: 50, history: [{ id: "log_1", date: new Date().toISOString(), action: "remove", qty: 2, note: "Used in Muhammad Ali Peshawar's solar inverter repair" }] },
        { id: "part_3", name: "Relay (12V / 30A)", count: 12, minLimit: 5, price: 180, history: [] },
        { id: "part_4", name: "Fuse (15A / 40A Blade)", count: 75, minLimit: 20, price: 15, history: [] },
        { id: "part_5", name: "Transformer (12V Sensing / Control)", count: 2, minLimit: 3, price: 1450, history: [] },
        { id: "part_6", name: "IC SG3525 / TL494 PWM Driver", count: 18, minLimit: 5, price: 85, history: [] },
        { id: "part_7", name: "Cooling fan (12V DC / Heavy Brushless)", count: 6, minLimit: 5, price: 290, history: [] },
        { id: "part_8", name: "Battery terminals (Heavy Brass Lead Clamps)", count: 32, minLimit: 10, price: 60, history: [] },
        { id: "part_9", name: "Copper Wires (Rolls 1.5mm / 2.5mm)", count: 3, minLimit: 2, price: 2800, history: [] }
      ];
      setStock(seedStock);
      localStorage.setItem("warsak_stock", JSON.stringify(seedStock));
    }

    // 4. Expenses Seed
    const savedExpenses = localStorage.getItem("warsak_expenses");
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    } else {
      const seedExpenses: Expense[] = [
        { id: "exp_1", category: "Shop Electricity Bill", amount: 6200, date: new Date().toISOString().split("T")[0], description: "Monthly utility power bill", type: "monthly" },
        { id: "exp_2", category: "Solder lead core wire", amount: 1400, date: new Date().toISOString().split("T")[0], description: "Bought 5 rolls of 60/40 quality solder wire", type: "daily" },
        { id: "exp_3", category: "Staff Tea & Roti", amount: 480, date: new Date().toISOString().split("T")[0], description: "Daily hospitality snacks", type: "daily" },
        { id: "exp_4", category: "Warsak Shop Rent", amount: 15000, date: new Date(Date.now() - 432000000).toISOString().split("T")[0], description: "Warsak road central shop premium monthly rent", type: "monthly" }
      ];
      setExpenses(seedExpenses);
      localStorage.setItem("warsak_expenses", JSON.stringify(seedExpenses));
    }

    // 5. Staff Seed
    const savedStaff = localStorage.getItem("warsak_staff");
    if (savedStaff) {
      setStaff(JSON.parse(savedStaff));
    } else {
      const seedStaff: StaffMember[] = [
        { id: "staff_1", name: "Farooq Warsak", role: "admin", phone: "03469038602", status: "active" },
        { id: "staff_2", name: "Naveed Khan", role: "staff", phone: "03450987654", status: "active" },
        { id: "staff_3", name: "Bilal Engineer", role: "staff", phone: "03112233445", status: "active" }
      ];
      setStaff(seedStaff);
      localStorage.setItem("warsak_staff", JSON.stringify(seedStaff));
    }

    // 6. Services list
    const savedServices = localStorage.getItem("warsak_services");
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      const seedServices: RepairService[] = [
        { id: "srv_1", name: "UPS Repairing", baseCharge: 1200, urduName: "یو پی ایس کی مرمت" },
        { id: "srv_2", name: "Inverter Repairing", baseCharge: 1500, urduName: "انورٹر کی مرمت" },
        { id: "srv_3", name: "Solar panels Setup Instruction", baseCharge: 8000, urduName: "سولر پینل سیٹ اپ" },
        { id: "srv_4", name: "Stabilizer and Regulator Repair", baseCharge: 1000, urduName: "اسٹیبلائزر/ریگولیٹر مرمت" },
        { id: "srv_5", name: "Home & Office Wiring Task", baseCharge: 5000, urduName: "گھر اور آفس وائرنگ" },
        { id: "srv_6", name: "Voltage Protector Checkup", baseCharge: 400, urduName: "وولٹیج پروٹیکٹر سروس" }
      ];
      setServices(seedServices);
      localStorage.setItem("warsak_services", JSON.stringify(seedServices));
    }

  }, []);

  // Sync to localstorage whenever state changes
  useEffect(() => {
    if (customers.length > 0) localStorage.setItem("warsak_customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    if (stock.length > 0) {
      localStorage.setItem("warsak_stock", JSON.stringify(stock));
      // Re-evaluate notification triggers for low stock dynamically
      const lowStockParts = stock.filter(item => item.count <= item.minLimit);
      const newNotifs: AppNotification[] = lowStockParts.map(part => ({
        id: `notif_low_${part.id}_${part.count}`,
        type: "low_stock" as const,
        message: `Stock Warning: ${part.name} is low in inventory! Current count is ${part.count}.`,
        urduMessage: `انتباہ: پرزہ "${part.name}" کا اسٹاک ختم ہونے والا ہے! بقایا صرف ${part.count} موجود ہے۔`,
        date: new Date().toLocaleDateString(),
        read: false
      }));
      setNotifications(prev => {
        const filtered = prev.filter(n => !n.id.startsWith("notif_low_"));
        return [...filtered, ...newNotifs];
      });
    }
  }, [stock]);

  useEffect(() => {
    if (expenses.length > 0) localStorage.setItem("warsak_expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    if (staff.length > 0) localStorage.setItem("warsak_staff", JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    if (services.length > 0) localStorage.setItem("warsak_services", JSON.stringify(services));
  }, [services]);

  // Auth Functions
  const loginUser = (username: string, role: "admin" | "staff"): boolean => {
    // Standard mock credentials for testing ease
    // Admin password: Admin/Staff matches
    setCurrentUser({ username, role });
    // Add login notification
    const welcomeNotif: AppNotification = {
      id: `notif_login_${Date.now()}`,
      type: "completed",
      message: `User ${username} successfully signed in as ${role}.`,
      urduMessage: `صارف ${username} بحیثیت ${role === "admin" ? "ایڈمن" : "اسٹاف"} کامیابی سے لاگ ان ہو گئے۔`,
      date: new Date().toLocaleDateString(),
      read: false
    };
    setNotifications(prev => [welcomeNotif, ...prev]);
    return true;
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  // Customer Actions
  const addCustomer = (cust: Omit<Customer, "id" | "dates" | "totalCost">) => {
    const totalCost = cust.serviceCharges + cust.partsUsed.reduce((acc, p) => acc + (p.price * p.qty), 0);
    const newCust: Customer = {
      ...cust,
      id: `cust_${Date.now()}`,
      totalCost,
      qrcode: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=WarsakElectronics-Bill-${Date.now()}`,
      dates: {
        created: new Date().toISOString(),
        updated: new Date().toISOString()
      }
    };
    
    // Deduct stock accordingly for used parts
    cust.partsUsed.forEach(usage => {
      adjustStock(usage.partId, usage.qty, "remove", `Auto-assigned to Client ${cust.name}`);
    });

    setCustomers(prev => [newCust, ...prev]);

    // Send Notification
    const textDesc = `Registered ${cust.name}'s new repair order containing ${cust.deviceType}.`;
    const urduDesc = `نئے کسٹمر "${cust.name}" کا نیا مرمت آرڈر ("${cust.deviceType}") رجسٹر کر لیا گیا ہے۔`;
    setNotifications(prev => [
      {
        id: `notif_cust_${Date.now()}`,
        type: "delivery" as const,
        message: textDesc,
        urduMessage: urduDesc,
        date: new Date().toLocaleDateString(),
        read: false
      },
      ...prev
    ]);
  };

  const updateCustomerStatus = (id: string, status: RepairStatus) => {
    setCustomers(prev =>
      prev.map(c => {
        if (c.id === id) {
          const isFinished = status === "Completed";
          const isDelivered = status === "Delivered";
          
          if (isFinished) {
            // Trigger customized repair complete notification
            const completeNotif: AppNotification = {
              id: `notif_comp_${id}_${Date.now()}`,
              type: "completed" as const,
              message: `Task Completed: ${c.name}'s ${c.deviceType} is successfully repaired and fully tested. Ready for collection.`,
              urduMessage: `کام مکمل: گاہک ${c.name} کی ڈیوائس "${c.deviceType}" مرمت اور ٹیسٹنگ کے بعد تیار ہے۔ وصول کر سکتے ہیں۔`,
              date: new Date().toLocaleDateString(),
              read: false
            };
            setNotifications(o => [completeNotif, ...o]);
          }

          return {
            ...c,
            status,
            dates: {
              ...c.dates,
              updated: new Date().toISOString(),
              delivered: isDelivered ? new Date().toISOString() : c.dates.delivered
            }
          };
        }
        return c;
      })
    );
  };

  const updateCustomerDetails = (id: string, updated: Partial<Customer>) => {
    setCustomers(prev =>
      prev.map(c => {
        if (c.id === id) {
          const merged = { ...c, ...updated };
          const calculatedTotal = merged.serviceCharges + merged.partsUsed.reduce((acc, p) => acc + (p.price * p.qty), 0);
          return {
            ...merged,
            totalCost: calculatedTotal,
            dates: {
              ...merged.dates,
              updated: new Date().toISOString()
            }
          };
        }
        return c;
      })
    );
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  // Stock Actions
  const adjustStock = (id: string, qty: number, action: "add" | "remove", note: string) => {
    setStock(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newCount = action === "add" ? item.count + qty : Math.max(0, item.count - qty);
          const historyItem = {
            id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
            date: new Date().toISOString(),
            action,
            qty,
            note
          };
          return {
            ...item,
            count: newCount,
            history: [historyItem, ...item.history]
          };
        }
        return item;
      })
    );
  };

  const addStockItem = (name: string, count: number, minLimit: number, price: number) => {
    const newItem: StockPart = {
      id: `part_${Date.now()}`,
      name,
      count,
      minLimit,
      price,
      history: [{
        id: `hist_${Date.now()}`,
        date: new Date().toISOString(),
        action: "add",
        qty: count,
        note: "Initial material setup"
      }]
    };
    setStock(prev => [...prev, newItem]);
  };

  // Expense Actions
  const addExpense = (category: string, amount: number, type: "daily" | "monthly", description: string) => {
    const newExp: Expense = {
      id: `exp_${Date.now()}`,
      category,
      amount,
      date: new Date().toISOString().split("T")[0],
      description,
      type
    };
    setExpenses(prev => [newExp, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // Notification Actions
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Staff Actions
  const addStaff = (name: string, role: "admin" | "staff", phone: string) => {
    const newStaff: StaffMember = {
      id: `staff_${Date.now()}`,
      name,
      role,
      phone,
      status: "active"
    };
    setStaff(prev => [...prev, newStaff]);
  };

  const toggleStaffStatus = (id: string) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, status: s.status === "active" ? "inactive" : "active" } : s));
  };

  // Service Pricing Actions
  const updateServicePrice = (id: string, newPrice: number) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, baseCharge: newPrice } : s));
  };

  // AI assistant simulation call
  const aiTroubleshoot = async (device: string, problem: string) => {
    try {
      const response = await fetch("/api/troubleshoot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ device, problem, language })
      });
      if (!response.ok) {
        throw new Error("Diagnosis server could not be reached.");
      }
      return await response.json();
    } catch (e: any) {
      console.warn("Falling back to local simulation due to:", e);
      return {
        diagnosis: language === "ur" 
          ? `کنٹرول پینل نے آف لائن تجزیہ کیا: ڈیوائس ${device} میں خرابی ("${problem}") عام طور پر شارٹ سرکٹ کی نشاندہی کرتی ہے۔ MOSFETs اور کنٹرول فیوز کی تندرستی چیک کریں۔`
          : `Local Analysis: The designated device ${device} shows symptoms of heavy thermal load/tripping. Ensure DC supply leads are intact, check high current output MOSFET values.`,
        suggestedParts: ["MOSFET", "Capacitor", "Fuse"],
        estimatedCost: 600
      };
    }
  };

  // Export / Import Data
  const exportDatabase = () => {
    const backupObj = {
      customers,
      stock,
      expenses,
      staff,
      services,
      version: "warsak_v1.0",
      timestamp: new Date().toISOString()
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupObj, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Warsak_Database_Backup_${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDatabase = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.customers && parsed.stock && parsed.expenses) {
        setCustomers(parsed.customers);
        setStock(parsed.stock);
        setExpenses(parsed.expenses);
        if (parsed.staff) setStaff(parsed.staff);
        if (parsed.services) setServices(parsed.services);
        
        localStorage.setItem("warsak_customers", JSON.stringify(parsed.customers));
        localStorage.setItem("warsak_stock", JSON.stringify(parsed.stock));
        localStorage.setItem("warsak_expenses", JSON.stringify(parsed.expenses));
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        darkMode,
        setDarkMode,
        currentUser,
        loginUser,
        logoutUser,
        customers,
        addCustomer,
        updateCustomerStatus,
        updateCustomerDetails,
        deleteCustomer,
        stock,
        adjustStock,
        addStockItem,
        expenses,
        addExpense,
        deleteExpense,
        notifications,
        markNotificationRead,
        clearNotifications,
        staff,
        addStaff,
        toggleStaffStatus,
        services,
        updateServicePrice,
        offlineMode,
        setOfflineMode,
        exportDatabase,
        importDatabase,
        aiTroubleshoot
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside an AppProvider context");
  }
  return context;
};
