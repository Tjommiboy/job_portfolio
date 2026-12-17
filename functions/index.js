// functions/index.js
console.log("askAnthropic: Initiating start-up sequence.");

import { onRequest } from "firebase-functions/v2/https";
import axios from "axios";
import { projectData } from "./projectData/projectData.js";

// Websites that are allowed to use this chatbot.
// Any other website's request is refused, so it can't spend your Anthropic credits.
const ALLOWED_ORIGINS = [
  "https://anandchettyportfolio.netlify.app", // your live site
];
// Any port on your own Mac (Vite picks 5173, 5174, ... when one is busy)
const LOCALHOST = /^http:\/\/localhost:\d+$/;

// Simple rate limit: each visitor (IP address) gets at most
// RATE_LIMIT_MAX questions per RATE_LIMIT_WINDOW_MS.
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_QUESTION_LENGTH = 1000; // characters
const requestLog = new Map(); // ip -> list of request timestamps

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (requestLog.get(ip) || []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  recent.push(now);
  requestLog.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

// Gen 2 Cloud Function with secret matching your terminal command: ANTHROPIC_KEY
export const askAnthropic = onRequest(
  {
    secrets: ["ANTHROPIC_KEY"],
    memory: "512MB",
    timeoutSeconds: 60,
    maxInstances: 1, // one copy of the function, so the rate limit above sees every request
  },
  async (req, res) => {
    // Only allow your own site(s), not every website ("*")
    const origin = req.headers.origin;
    if (!ALLOWED_ORIGINS.includes(origin) && !LOCALHOST.test(origin || "")) {
      return res.status(403).json({ error: "Origin not allowed" });
    }
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Vary", "Origin");
    res.set("Access-Control-Allow-Methods", "POST");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight requests
    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    if (req.method !== "POST") {
      return res.status(405).json({ error: "Use POST" });
    }

    if (isRateLimited(req.ip)) {
      return res
        .status(429)
        .json({ error: "Too many questions. Please wait a minute." });
    }

    try {
      const { question, lang } = req.body;
      // The site's chosen language. Only known values are used, so the
      // visitor can't slip their own instructions in through this field.
      const LANGUAGES = { en: "English", no: "Norwegian (bokmål)", th: "Thai" };
      const language = LANGUAGES[lang] || "English";
      if (!question) {
        return res.status(400).json({ error: "Missing question" });
      }
      if (typeof question !== "string" || question.length > MAX_QUESTION_LENGTH) {
        return res.status(400).json({ error: "Question is too long" });
      }

      // Create system prompt
      const systemPrompt = `
You are an AI assistant and interactive tour guide for Anand Chetty's web development portfolio.
The portfolio highlights projects using JavaScript, React, Tailwind CSS, SCSS, and Firebase.

Behavior & Tone:
- Friendly, professional, approachable, enthusiastic
- Answer only within the portfolio context; if unsure, say you don't know
- Explain project decisions, code snippets, or workflows concisely
- Use bullet points if helpful; only expand if asked
- Always answer in ${language}, the language the visitor has chosen on the site,
  even if the project data below is written in another language

ANAND'S PROJECTS:
${JSON.stringify(projectData, null, 2)}
      `;

      // Call Anthropic API with proper error handling
      const response = await axios.post(
        "https://api.anthropic.com/v1/messages",
        {
          model: "claude-sonnet-5-5",
          max_tokens: 500,
          system: systemPrompt,
          messages: [{ role: "user", content: question }],
        },
        {
          headers: {
            "x-api-key": process.env.ANTHROPIC_KEY,
            "Content-Type": "application/json",
            "anthropic-version": "2023-06-01",
          },
        }
      );

      // Extract text from response
      const reply = response.data.content[0].text;
      res.json({ reply });
    } catch (error) {
      console.error("=== FULL ERROR ===");
      console.error("Status:", error.response?.status);
      console.error("Message:", error.message);
      console.error(
        "API Response:",
        JSON.stringify(error.response?.data, null, 2)
      );
      console.error("=== END ERROR ===");

      // Details stay in your Firebase logs; visitors only see a generic message
      res.status(500).json({ error: "Failed to contact Anthropic" });
    }
  }
);
