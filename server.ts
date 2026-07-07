import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry and fallback guards
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// System Instruction to optimize the bot for SECP & FBR regulatory compliance counseling
const SYSTEM_INSTRUCTION = `You are Apex AI, an advanced virtual legal & tax specialist at Apex Consultancy.
Your purpose is to answer user queries with immaculate accuracy according to the Pakistani laws, focusing on:
1. FBR (Federal Board of Revenue) - Income tax filing (Income Tax Ordinance 2001), active taxpayer list (ATL) benefits, withholding taxes, NTN, and STRN/Sales Tax.
2. SECP (Securities and Exchange Commission of Pakistan) - Company registration (Private Limited, Single Member SMC, LLPs under Companies Act 2017), name reservation, Form A, and Form 29 filings.
3. WeBOC - Pakistan Customs clearing licenses, Chamber of Commerce membership (LCCI/KCCI), and biometric approvals.
4. Trademarks & IPO - Brand logo security (TM-1 filing), Nice classification classes, and copyright registration in Pakistan.

Keep your tone professional, authoritative, warm, and highly helpful. State facts clearly. Translate jargon into simple terms.
If asked about cost estimates or pricing, mention Apex Consultancy's competitive packages and recommend scheduling a free live consultation call with a senior partner.`;

// API endpoint for AI Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Fallback if API key is not configured in Secrets panel
    if (!ai) {
      console.warn("GEMINI_API_KEY is not defined. Using offline expert fallback response.");
      return res.json({
        reply: `Hello! I'm Apex compliance assistant. I noticed that the Gemini API Key is not configured yet. 
        
Here is some default compliance info for you:
• FBR NTN / Active Taxpayer status can be activated by filing your income tax returns.
• SECP Company Registration typically takes 5 to 7 working days.
• WeBOC customs license requires a physical business premises verification.
        
To activate my live intelligence, please configure your **GEMINI_API_KEY** inside the AI Studio Secrets panel. You can also click "Free Consultation" to speak with our human experts directly!`,
        fallback: true
      });
    }

    // Use chats API to support conversations
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      // Re-hydrate the chat history if provided
      history: history && Array.isArray(history) ? history : [],
    });

    const response = await chat.sendMessage({ message });
    const replyText = response.text || "I apologize, but I was unable to generate a detailed compliance response. Please try rephrasing your legal query.";

    res.json({ reply: replyText });
  } catch (err: any) {
    console.error("Gemini Chat API Error:", err);
    res.status(500).json({
      error: "An error occurred while communicating with the AI compliance engine.",
      details: err.message
    });
  }
});

// Setup Vite Dev Server / Static Assets
async function main() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Apex Compliance Server] listening on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

main().catch((err) => {
  console.error("Server startup error:", err);
});
