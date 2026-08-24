import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initialization of Gemini API Client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
    system: "Multi-Agent Compliance Monitoring System (Tier-2 Global Bank)",
  });
});

// API: Live Multi-Agent Deliberation using Gemini 3.7 Flash
app.post("/api/gemini/analyze-scenario", async (req, res) => {
  try {
    const { scenarioTitle, regulator, domain, tradingData, commsData, regulatoryRules } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.status(200).json({
        success: true,
        mode: "fallback",
        message: "Gemini API key not configured. Using high-fidelity pre-computed agent consensus engine.",
      });
    }

    const prompt = `You are orchestrating a Tier-2 Global Bank's Multi-Agent Compliance Monitoring System.
Four autonomous specialized compliance agents are reviewing the following case:

CASE TITLE: ${scenarioTitle}
PRIMARY REGULATOR: ${regulator}
DOMAIN: ${domain}

TRADING / TRANSACTION DATA:
${JSON.stringify(tradingData, null, 2)}

COMMUNICATIONS / CHAT TRANSCRIPTS:
${JSON.stringify(commsData, null, 2)}

APPLICABLE REGULATORY RULES & PRECEDENTS:
${JSON.stringify(regulatoryRules, null, 2)}

Generate structured compliance analysis from all 4 agents plus the conflict resolution engine and final SAR dossier in JSON.
Return JSON with this exact schema:
{
  "tma": {
    "agentName": "Transaction Monitor Agent (TMA-01)",
    "anomalyDetected": boolean,
    "confidenceScore": number (0.0 to 1.0),
    "primarySignals": string[],
    "findings": string,
    "evidenceSummary": string
  },
  "csa": {
    "agentName": "Communication Scanner Agent (CSA-02)",
    "intentFlagged": boolean,
    "confidenceScore": number (0.0 to 1.0),
    "collusionKeywords": string[],
    "findings": string,
    "sentimentRisk": "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"
  },
  "ruta": {
    "agentName": "Regulatory Update Tracker (RUTA-03)",
    "statutoryBreaches": string[],
    "jurisdiction": string,
    "enforcementPrecedent": string,
    "regulatorySeverity": "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"
  },
  "conflictEngine": {
    "conflictIdentified": boolean,
    "disputeSummary": string,
    "resolutionMethod": "BAYESIAN_EVIDENTIARY_FUSION" | "REGULATORY_PRECEDENCE_OVERRIDE" | "WEIGHTED_CONSENSUS",
    "compositeRiskScore": number (0 to 100),
    "requiresHitlEscalation": boolean,
    "escalationLevel": "L1_ANALYST" | "L2_COMPLIANCE_OFFICER" | "L3_CCO_LEGAL"
  },
  "rgaa": {
    "agentName": "Report Generator & Audit Agent (RGAA-04)",
    "sarFilingRecommended": boolean,
    "suspicionSummary": string,
    "recommendedActions": string[],
    "auditHash": string
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      mode: "live-gemini",
      data: parsed,
    });
  } catch (error: any) {
    console.error("Gemini Multi-Agent Analysis Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to execute Gemini multi-agent compliance analysis",
    });
  }
});

// API: Custom Sandbox Analysis
app.post("/api/gemini/custom-investigation", async (req, res) => {
  try {
    const { customTransactions, customCommunications, jurisdiction, deskType } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.status(200).json({
        success: true,
        mode: "simulated",
        data: {
          tma: {
            anomalyDetected: true,
            confidenceScore: 0.92,
            primarySignals: ["Anomalous Order-to-Trade Ratio (24.3:1)", "Rapid Post-Trade Order Cancellations", "Price Distortion at Market Close"],
            findings: `Transaction Monitor identified rapid quote layering on desk [${deskType || "Equities Derivatives"}]. Out of 420 submitted orders, 94.2% were cancelled within 120ms of execution depth shift.`,
          },
          csa: {
            intentFlagged: true,
            confidenceScore: 0.88,
            collusionKeywords: ["don't record this", "switch to WhatsApp", "push it through before 4pm"],
            findings: `Communication Scanner extracted 3 off-channel deflection attempts and high-pressure promissory language between trader and external counterparty.`,
            sentimentRisk: "HIGH",
          },
          ruta: {
            statutoryBreaches: ["SEC Rule 10b-5 (Employment of Manipulative and Deceptive Practices)", "FINRA Rule 5210 (Publication of Transactions and Quotations)", "Dodd-Frank Section 747 (Anti-Disruptive Practices)"],
            jurisdiction: jurisdiction || "US / SEC & FINRA",
            regulatorySeverity: "CRITICAL",
          },
          conflictEngine: {
            conflictIdentified: false,
            resolutionMethod: "BAYESIAN_EVIDENTIARY_FUSION",
            compositeRiskScore: 94,
            requiresHitlEscalation: true,
            escalationLevel: "L3_CCO_LEGAL",
          },
          rgaa: {
            sarFilingRecommended: true,
            suspicionSummary: `Cross-agent evidentiary synthesis confirms correlated market manipulation and off-channel collusion under ${jurisdiction || "SEC/FINRA"} mandate. Immediate trade halt and FinCEN SAR submission recommended.`,
            recommendedActions: ["Issue immediate desk trading freeze", "Preserve all unencrypted personal device communications", "File Suspicious Activity Report (SAR) Form 111 with FinCEN within 24 hours", "Notify Head of Global Surveillance & General Counsel"],
            auditHash: "0x" + Math.random().toString(16).substring(2, 10) + "d8f99e4b7c120" + Date.now().toString(16),
          },
        },
      });
    }

    const prompt = `Analyze this custom user-submitted financial activity in a Tier-2 Global Bank compliance sandbox:
DESK TYPE: ${deskType || "General Trading & Lending"}
JURISDICTION: ${jurisdiction || "SEC / FINRA / FCA / OFAC"}

CUSTOM TRANSACTIONS / RAW DATA:
${customTransactions || "None provided"}

CUSTOM COMMUNICATIONS / LOGS:
${customCommunications || "None provided"}

Run the 4 autonomous compliance agents (TMA-01, CSA-02, RUTA-03, RGAA-04), resolve conflicts, score risk (0-100), and draft findings in JSON matching:
{
  "tma": { "anomalyDetected": boolean, "confidenceScore": number, "primarySignals": string[], "findings": string },
  "csa": { "intentFlagged": boolean, "confidenceScore": number, "collusionKeywords": string[], "findings": string, "sentimentRisk": "CRITICAL"|"HIGH"|"MEDIUM"|"LOW" },
  "ruta": { "statutoryBreaches": string[], "jurisdiction": string, "regulatorySeverity": "CRITICAL"|"HIGH"|"MEDIUM"|"LOW" },
  "conflictEngine": { "conflictIdentified": boolean, "resolutionMethod": string, "compositeRiskScore": number, "requiresHitlEscalation": boolean, "escalationLevel": "L1_ANALYST"|"L2_COMPLIANCE_OFFICER"|"L3_CCO_LEGAL" },
  "rgaa": { "sarFilingRecommended": boolean, "suspicionSummary": string, "recommendedActions": string[], "auditHash": string }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      mode: "live-gemini",
      data: parsed,
    });
  } catch (error: any) {
    console.error("Custom Investigation Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to analyze custom data",
    });
  }
});

// API: Compliance AI Tutor for Undergrad/MBA/Engineering Students
app.post("/api/gemini/ask-compliance-tutor", async (req, res) => {
  try {
    const { question, topicContext } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.status(200).json({
        success: true,
        mode: "offline",
        answer: `In multi-agent compliance systems, autonomous agents must maintain strict separation of concerns while sharing a verifiable blackboard memory. When Transaction Monitor (TMA) flags a quantitative threshold anomaly (e.g. order-to-cancellation ratio > 20:1), Communication Scanner (CSA) validates subjective trader intent (e.g., Bloomberg chat or off-channel WhatsApp keywords). The Conflict Resolution Engine applies Bayesian evidentiary fusion to prevent false positives before triggering Human-in-the-Loop (HITL) escalation.`,
      });
    }

    const prompt = `You are a Senior Compliance Architect & Professor of Financial Engineering and Multi-Agent AI Systems.
A student/practitioner is asking a question related to Part A-F of the Tier-2 Global Bank Multi-Agent Compliance Monitoring System.

TOPIC CONTEXT: ${topicContext || "General Agentic Compliance Architecture"}
QUESTION: ${question}

Provide an authoritative, clear, structured response covering:
1. Core Conceptual Principle (Agentic AI mechanics, A2A communication, or regulatory rule)
2. Real-World Wall Street / Banking Application (SEC, FCA, FINRA, OFAC context)
3. Technical Best Practice (State graph, LangGraph/AutoGen pattern, Bayesian confidence calculation, or SAR filing standard)`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        temperature: 0.4,
      },
    });

    res.json({
      success: true,
      mode: "live-gemini",
      answer: response.text,
    });
  } catch (error: any) {
    console.error("Compliance Tutor Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to query compliance tutor",
    });
  }
});

// Vite middleware for development / Static serving for production
async function startServer() {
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
    console.log(`Multi-Agent Compliance Monitoring Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
