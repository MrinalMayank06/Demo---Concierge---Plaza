import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, MessageSquare, ArrowRight, CornerDownLeft, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const PRESET_PROMPTS = [
  "What luxury boutiques are on Floor 1?",
  "What movies are showing tonight in Inox Insignia?",
  "What fine dining options do you suggest?",
  "Where can I find EV charging and valet parking?",
  "Tell me about the Bihar Artisanal Expo."
];

export default function Concierge() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Greetings and welcome to **Plaza Mall**, Patna. 

I am your **Aura Concierge**, an artificial intelligence trained to elevate your shopping experience. How may I guide you through our premier retail floors, fine culinary decks, luxury cinema showtimes, or bespoke guest amenities today?`
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage = textToSend.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      // Prepare history for API (last 6 messages to keep context short and precise)
      const apiHistory = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage,
          history: apiHistory
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with API server");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.text || "I apologize, but I encountered an error formulating my response." }]);
    } catch (error) {
      console.error("Concierge Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Forgive me, my neural linkage is momentarily experiencing high latency. Please retry your inquiry or let me know how else I can serve you."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage(input);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="aura-concierge-panel">
      {/* Sidebar: Presets and Info */}
      <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 rounded-xl bg-luxury-gold/10 border border-luxury-gold/30">
              <Sparkles className="w-5 h-5 text-luxury-gold" />
            </div>
            <div>
              <h3 className="font-display font-medium text-lg text-white">Aura Smart Assistant</h3>
              <p className="text-xs font-mono text-zinc-400">Powered by Gemini 3.5 Core</p>
            </div>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mb-6">
            Our AI Concierge is calibrated with deep knowledge of Plaza Mall. Ask any question about stores, levels, food court recommendations, VIP amenities, or movie times.
          </p>

          <h4 className="text-xs font-mono uppercase tracking-wider text-luxury-gold mb-3">Refined Curations</h4>
          <div className="space-y-2.5">
            {PRESET_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="w-full text-left p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-luxury-gold/40 hover:bg-zinc-900 text-sm text-zinc-300 hover:text-white transition-all duration-300 group flex items-center justify-between"
                id={`preset-${idx}`}
              >
                <span className="truncate pr-2">{prompt}</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all duration-300 text-luxury-gold flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-900 flex items-start space-x-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 animate-pulse" />
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-500 font-bold block mb-0.5">Concierge Operational</span>
            <p className="text-xs text-zinc-400">Guiding visitors 24/7 with bespoke intelligence.</p>
          </div>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="lg:col-span-8 flex flex-col h-[550px] rounded-2xl bg-zinc-900/40 border border-zinc-800/80 overflow-hidden shadow-2xl relative">
        {/* Subtle Ambient Background Layer */}
        <div className="absolute inset-0 bg-radial-gradient from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />

        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between z-10">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-luxury-gold animate-pulse shadow-[0_0_10px_#d4af37]" />
            <span className="font-display font-medium text-sm text-white">Aura Concierge Suite</span>
          </div>
          <span className="text-xs font-mono text-zinc-400">Muzaffarpur Registry</span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 z-10">
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} items-start space-x-3.5`}
              >
                {/* Icon for Assistant */}
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-luxury-gold/15 border border-luxury-gold/30 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-luxury-gold" />
                  </div>
                )}

                {/* Message Bubble */}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-luxury-gold text-zinc-950 font-medium rounded-tr-none shadow-lg shadow-luxury-gold/5"
                      : "bg-zinc-950/70 border border-zinc-800 text-zinc-200 rounded-tl-none whitespace-pre-wrap"
                  }`}
                >
                  {m.role === "assistant" ? (
                    // Very basic inline markdown renderer for bullets and bold text
                    m.content.split("\n").map((line, lineIdx) => {
                      let processed = line;
                      let isBullet = false;

                      if (line.trim().startsWith("- ")) {
                        isBullet = true;
                        processed = line.trim().slice(2);
                      }

                      // Match bold syntax **text**
                      const boldParts = processed.split(/\*\*(.*?)\*\*/g);

                      const lineContent = boldParts.map((part, partIdx) => {
                        if (partIdx % 2 === 1) {
                          return <strong key={partIdx} className="text-luxury-gold font-semibold">{part}</strong>;
                        }
                        return part;
                      });

                      if (isBullet) {
                        return (
                          <div key={lineIdx} className="flex items-start space-x-2 my-1">
                            <span className="text-luxury-gold mt-1.5">•</span>
                            <span>{lineContent}</span>
                          </div>
                        );
                      }

                      return <p key={lineIdx} className="mb-2 last:mb-0">{lineContent}</p>;
                    })
                  ) : (
                    m.content
                  )}
                </div>

                {/* Icon for User */}
                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-zinc-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing State */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start items-center space-x-3.5"
            >
              <div className="w-8 h-8 rounded-full bg-luxury-gold/15 border border-luxury-gold/30 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-luxury-gold" />
              </div>
              <div className="bg-zinc-950/70 border border-zinc-800 text-zinc-400 rounded-2xl rounded-tl-none px-5 py-4 flex items-center space-x-2">
                <span className="text-xs font-mono text-zinc-500 mr-2">Formulating strategy...</span>
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-bounce" style={{ animationDelay: "0s" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-bounce" style={{ animationDelay: "0.2s" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-bounce" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-4 border-t border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md z-10 flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your inquiry for Aura Concierge..."
            disabled={isLoading}
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-luxury-gold/60 transition-all duration-300"
            id="concierge-input-box"
          />
          <button
            onClick={() => handleSendMessage(input)}
            disabled={isLoading || !input.trim()}
            className="p-3.5 rounded-xl bg-luxury-gold text-zinc-950 hover:bg-white hover:text-zinc-950 font-semibold transition-all duration-300 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            id="concierge-submit-btn"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
