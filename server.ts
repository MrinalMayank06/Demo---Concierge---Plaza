import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Shared lazy-initialized Gemini instance
  let aiClient: GoogleGenAI | null = null;
  function getAiClient(): GoogleGenAI | null {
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

  // API Route: Live Mall Operational Metrics
  app.get("/api/metrics", (req, res) => {
    // Generate organic real-time numbers
    const hour = new Date().getHours();
    let visitorBase = 2200;
    if (hour >= 12 && hour < 16) visitorBase = 5400;
    else if (hour >= 16 && hour < 21) visitorBase = 7200;
    else if (hour >= 21) visitorBase = 3100;

    const fluctuation = Math.floor(Math.sin(Date.now() / 60000) * 150);
    const activeVisitors = visitorBase + fluctuation;
    const capacityPct = Math.round((activeVisitors / 10000) * 100);

    res.json({
      activeVisitors,
      capacityPct,
      ambientTemp: "21.5°C",
      airQualityIndex: 38,
      greenEnergyUsage: "100%",
      parking: {
        B1_Regular: { occupied: 136, total: 150 },
        B2_Regular: { occupied: 208, total: 250 },
        B3_VIP: { occupied: 45, total: 50 },
        EV_Charging: { occupied: 8, total: 12 }
      },
      cinemaOccupancy: "78%",
      todaysGrossSales: "₹4.8M"
    });
  });

  // API Route: AI Concierge Assistant
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const systemInstruction = `You are Aura Concierge, the ultra-luxury, sophisticated AI ambassador and guide for the premier Icon Plaza Mall in Muzaffarpur, Bihar.
Your tone is highly refined, elite, warm, and sophisticated—reminiscent of the liquid silver and quantum gold aesthetic of Project Aura.
Provide detailed, helpful, and brand-aligned information about the mall's offerings:
- Location: Muzaffarpur, Bihar (prime location, accessible via national highway).
- High-End Stores: Zara, Armani Exchange, Louis Vuitton, Prada, Sabyasachi, Ritu Kumar, H&M, Marks & Spencer, Fabindia, Sephora, Mac, Apple Store (Unicorn), and Reliance Digital.
- Dining: Fine dining options like Golden Leaf (Indian Royal), Sakura (Japanese/Sushi), L'Opera (French Cafe), The Tasting Room (Italian), plus food court favorites KFC, McDonalds, Subway, Biryani Blues, and Wow! Momo.
- Cinema: Aura Multiplex, powered by Inox Insignia, with 6 ultra-luxury screens, pristine Dolby Atmos sound, and reclining leather seats with butler services.
- Curated Events: "Luxury Summer Soirée" (July 1-15) and "Bihar Artisanal Expo" (August 10-15) featuring local handloom Sonepur designs and reimagined Madhubani paintings.
- Services: VIP Lounge, valet parking, EV charging stations on Level B1, hands-free shopping (bag drop off), mother's rooms, high-speed VIP Wi-Fi ("Aura_Free_WiFI").
- Hours: 10:00 AM to 10:00 PM daily.

Keep your answers elegant, beautifully structured (using markdown or lists where appropriate), and polite. Always maintain a first-class hospitality tone.`;

    try {
      const client = getAiClient();

      if (!client) {
        // Safe graceful local fallback
        console.warn("GEMINI_API_KEY is not configured. Falling back to local concierge intelligence.");
        const lowerMsg = message.toLowerCase();
        let fallbackResponse = `**Welcome to Icon Plaza Mall, Muzaffarpur.** \n\nI am operating in local standby mode. Let me answer your inquiry: \n\n`;

        if (lowerMsg.includes("store") || lowerMsg.includes("brand") || lowerMsg.includes("directory") || lowerMsg.includes("shop")) {
          fallbackResponse += `Our premier brands represent the peak of retail elegance:\n- **Luxury Row**: Zara, Armani Exchange, Louis Vuitton (Boutique), Prada (Boutique), Sabyasachi.\n- **Premium Essentials**: H&M, Marks & Spencer, Fabindia.\n- **Beauty**: Sephora, MAC Luxe, Kama Ayurveda.\n- **Tech**: Apple Premium Reseller (Unicorn), Reliance Digital.\n\nAll stores are open from 10:00 AM to 10:00 PM.`;
        } else if (lowerMsg.includes("food") || lowerMsg.includes("eat") || lowerMsg.includes("restaurant") || lowerMsg.includes("dining")) {
          fallbackResponse += `Savor spectacular culinary experiences at our dining locations:\n- **Fine Dining**: *Golden Leaf* (Royal Indian), *Sakura* (Japanese), *L'Opera* (French Café).\n- **The Food Plaza**: McDonald's, KFC, Biryani Blues, Wow! Momo, Subway.`;
        } else if (lowerMsg.includes("movie") || lowerMsg.includes("cinema") || lowerMsg.includes("multiplex") || lowerMsg.includes("inox")) {
          fallbackResponse += `The **Aura Multiplex (Inox Insignia)** offers 6 high-concept screens with 4K laser projection, Dolby Atmos audio, and plush leather recliners featuring VIP waiter calling. Movie shows run from 10:00 AM until 1:00 AM.`;
        } else if (lowerMsg.includes("parking") || lowerMsg.includes("valet") || lowerMsg.includes("ev")) {
          fallbackResponse += `We offer multi-level smart parking across levels B1, B2, and B3:\n- **Valet Parking**: Complimentarily available at the Grand VIP Portico entrance.\n- **EV Charging**: 12 high-speed ports available on Level B1.\n- **Smart Slots**: Dynamic electronic signage guides you to open spots.`;
        } else if (lowerMsg.includes("event") || lowerMsg.includes("offer") || lowerMsg.includes("promo")) {
          fallbackResponse += `Discover our upcoming seasonal curators:\n- **Luxury Summer Soirée** (July 1-15): Premium styling masterclasses and classical violinists.\n- **Bihar Artisanal Expo** (Aug 10-15): Local Sonepur and Madhubani arts crafted into contemporary fashion.\n- **Gilded Rewards**: 15% cashback on luxury purchases with elite cards.`;
        } else {
          fallbackResponse += `Icon Plaza Mall stands as Muzaffarpur's premiere lifestyle epicenter. We host world-class international brands, the 6-screen luxury Inox Insignia multiplex, fine dining restaurants, and curated seasonal galas.\n\nHow else may I assist you today? You can ask about our **brands, cinema, restaurants, parking, or guest services**!`;
        }

        return res.json({ text: fallbackResponse });
      }

      // Reconstruct conversation history for chat context
      // Note: We use chat mode or direct prompt with history formatted
      let formattedContents = "";
      if (history && Array.isArray(history)) {
        history.forEach((h: any) => {
          const prefix = h.role === "user" ? "Visitor" : "Aura Concierge";
          formattedContents += `${prefix}: ${h.content}\n\n`;
        });
      }
      formattedContents += `Visitor: ${message}\n\nAura Concierge:`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failure communicating with Aura Concierge. Please try again." });
    }
  });

  // Serve static files in production, integrate Vite in dev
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
    console.log(`[Icon Plaza Mall Server] Operational on port http://localhost:${PORT}`);
  });
}

startServer();
