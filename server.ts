import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.post("/api/analyze-sentiment", async (req, res) => {
    const { feedback } = req.body;

    if (!feedback) {
      return res.status(400).json({ error: "Feedback is required" });
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze the following customer feedback and return a structured JSON response:
        
Feedback: "${feedback}"

Return the analysis in this format:
{
  "sentiment": "Positive" | "Negative" | "Neutral",
  "painPoint": "One sentence describing the key pain point",
  "positiveQuote": "The single most positive quote from the feedback"
}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentiment: { type: Type.STRING, enum: ["Positive", "Negative", "Neutral"] },
              painPoint: { type: Type.STRING },
              positiveQuote: { type: Type.STRING }
            },
            required: ["sentiment", "painPoint", "positiveQuote"]
          }
        }
      });

      const analysis = JSON.parse(response.text);
      res.json(analysis);
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to analyze sentiment" });
    }
  });

  app.post("/api/generate-persona", async (req, res) => {
    const { targetMarket, mainGoal, biggestFrustration } = req.body;

    if (!targetMarket || !mainGoal || !biggestFrustration) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a professional user persona based on these details:
Target Market: ${targetMarket}
Main Goal: ${mainGoal}
Biggest Frustration: ${biggestFrustration}

Return a JSON object with:
- name: A fictional professional name
- bio: A detailed 100-word biography that feels authentic
- demographic: A short string like "34-year-old Marketing Lead in London"
- photoPrompt: A short description for an AI image generator to create a professional headshot of this person`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              bio: { type: Type.STRING },
              demographic: { type: Type.STRING },
              photoPrompt: { type: Type.STRING }
            },
            required: ["name", "bio", "demographic", "photoPrompt"]
          }
        }
      });

      const persona = JSON.parse(response.text);
      res.json(persona);
    } catch (error) {
      console.error("Gemini API Error (Persona):", error);
      res.status(500).json({ error: "Failed to generate persona" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
