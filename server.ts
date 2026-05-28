import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily to avoid crashing if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables. AI Troubleshooting Assistant will run in simulated mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// AI Troubleshoot endpoint
app.post("/api/troubleshoot", async (req, res) => {
  const { device, problem, language } = req.body;
  
  if (!device || !problem) {
    return res.status(400).json({ error: "Device and problem description are required." });
  }

  const isUrdu = language === "ur";
  
  try {
    const hasRealKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
    
    if (!hasRealKey) {
      // Simulate highly high-fidelity response if key is missing or is the placeholder
      setTimeout(() => {
        if (isUrdu) {
          return res.json({
            diagnosis: `ہیلو! یہ "وارثک الیکٹرانکس" کا خودکار AI مددگار ہے۔ ${device} کے مسئلے ("${problem}") کا تجزیہ درج ذیل ہے:
            
1. **ممکنہ خرابی (Suspected Component):** 
   - ایسے مسائل میں زیادہ تر **MOSFET** (موسفٹ) شارٹ ہو جاتے ہیں یا **fuses** (فیوز) جل جاتے ہیں۔
   - کنٹرول کارڈ کا **IC** فریکوئنسی نہیں بنا رہا۔

2. **ٹیسٹنگ کے مراحل (Steps to Troubleshoot):**
   - ملٹی میٹر کو بیپ (Diode Test) موڈ پر رکھ کر تمام MOSFETs کے سورس اور ڈرین کو چیک کریں۔
   - ان پٹ ریلے (Relay) کے کانٹیکٹس چیک کریں کہ وہ چپکے ہوئے تو نہیں ہیں۔
   - وولٹیج ریگولیٹر پر 5V اور 12V سپلائی چیک کریں۔

3. **تبدیلی کے پرزہ جات (Estimated Parts & Cost):**
   - متبادل موسفٹ (MOSFET IRF3205) یا ریلے: اندازاً 150 روپے تا 500 روپے۔
   - سروس اور مرمت کے چارجز: 500 روپے۔`,
            suggestedParts: ["MOSFET", "Relay", "Fuse"],
            estimatedCost: 800
          });
        } else {
          return res.json({
            diagnosis: `Hello! This is the Warsak Electronics AI Assistant analyzing your ${device} issue ("${problem}"):

1. **Suspected Cause & Faulty Component:**
   - Under these conditions, the issue is typically a short-circuited **MOSFET** assembly, a blown input **Fuse**, or a faulty voltage regulation **IC**.
   - If it is a solar inverter, check the DC surge protectors and charging couplers.

2. **Step-by-Step Troubleshooting Guide:**
   - Use a digital multimeter on Diode/Continuity mode to check each MOSFET gate-drain path.
   - Trace the feedback loop around the driver circuit to ensure the primary PWM controller output matches standards.
   - Inspect capacitors for bulges, fluid leaks, or high ESR.

3. **Required Parts & Estimated Costs:**
   - Expected parts: N-Channel MOSFETs (e.g., IRF3205/FJP13009), 10uF control capacitors.
   - Estimated Material Cost: Rs. 350 - 1,200 (depending on grade).
   - Standard Labor Service Charge: Rs. 600.`,
            suggestedParts: ["MOSFET", "Capacitor", "Fuse", "IC"],
            estimatedCost: 1100
          });
        }
      }, 1000);
      return;
    }

    const prompt = `You are a professional master technician and senior electrical engineer at Warsak Electronics Center in Peshawar Pakistan.
Analyze this repair issue for:
Device: ${device}
Problem Description: ${problem}

Provide a detailed diagnostic report in ${isUrdu ? "Urdu (using simple, professional Urdu language)" : "English"}.
Your report MUST contain:
1. **Suspected Faulty Components:** Direct suspects like MOSFETs, capacitors, relays, regulators, transformers, custom ICs etc. Explain why.
2. **Detailed Step-by-Step Troubleshooting Instructions:** For a technician to test and pinpoint the error. Mention multimeter checks, continuity tests, or safety precautions.
3. **Estimated Spare Parts Requirements:** What exact parts might need replacement and standard estimated Pakistani Rupees (PKR) price guidance.

Keep the formatting clean with markdown headings and lists. No filler language. Always sound helpful, highly skilled, and practical.`;

    const ai = getAiClient();
    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const responseText = result.text || "";
    
    // Parse suspected parts using a fast heuristic or simple parsing from text
    const suggestedParts: string[] = [];
    const lowerText = responseText.toLowerCase();
    const partsList = ["mosfet", "capacitor", "relay", "fuse", "transformer", "ic", "resistor", "diode", "transistor", "fan", "regulator"];
    
    partsList.forEach(p => {
      if (lowerText.includes(p)) {
        suggestedParts.push(p.toUpperCase());
      }
    });

    if (suggestedParts.length === 0) {
      suggestedParts.push("MOSFET", "Capacitor");
    }

    res.json({
      diagnosis: responseText,
      suggestedParts,
      estimatedCost: 800 // base standard rate
    });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate diagnostic report. " + error.message });
  }
});


// Serve static assets or mount Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Warsak Electronics Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
