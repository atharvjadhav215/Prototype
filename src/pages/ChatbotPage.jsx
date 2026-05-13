import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Leaf, RotateCcw, Mic } from "lucide-react";

const MOCK_RESPONSES = {
  default: "I'm your AgriMitra AI assistant! I can help you with crop diseases, weather, market prices, farming techniques, and government schemes. What would you like to know?",
  rice: "For rice cultivation: Use certified seeds, maintain proper water levels (5-7 cm), apply NPK fertilizers in split doses, and monitor for brown planthopper and blast disease. The ideal transplanting time is when seedlings are 25-30 days old.",
  wheat: "For wheat: Sow between October-November, use 100-125 kg seed/hectare, apply basal dose of 120 kg N, 60 kg P2O5, 40 kg K2O per hectare. Watch out for yellow rust and loose smut.",
  disease: "Common crop diseases include: 1) Leaf Blight - treat with Mancozeb 2) Rust - use Propiconazole 3) Wilt - apply Carbendazim. Upload a photo using Crop Analysis for accurate diagnosis!",
  weather: "Current weather advisory: Moderate rainfall expected in Maharashtra. Avoid spraying pesticides in the next 48 hours. Good time to apply basal fertilizers before rain.",
  price: "Today's market prices (APMC Pune): Tomato ₹1200/qtl, Onion ₹800/qtl, Potato ₹600/qtl, Rice ₹2100/qtl, Wheat ₹2200/qtl. Check Market Prices page for full data.",
  scheme: "Key government schemes: 1) PM-KISAN: ₹6000/year direct benefit 2) Pradhan Mantri Fasal Bima Yojana: Crop insurance 3) Kisan Credit Card: Low-interest farm credit 4) PMKSY: Irrigation scheme.",
};

const getResponse = (msg) => {
  const lower = msg.toLowerCase();
  if (lower.includes("rice") || lower.includes("paddy")) return MOCK_RESPONSES.rice;
  if (lower.includes("wheat")) return MOCK_RESPONSES.wheat;
  if (lower.includes("disease") || lower.includes("pest") || lower.includes("fungal")) return MOCK_RESPONSES.disease;
  if (lower.includes("weather") || lower.includes("rain") || lower.includes("climate")) return MOCK_RESPONSES.weather;
  if (lower.includes("price") || lower.includes("market") || lower.includes("mandi")) return MOCK_RESPONSES.price;
  if (lower.includes("scheme") || lower.includes("subsidy") || lower.includes("government")) return MOCK_RESPONSES.scheme;
  return MOCK_RESPONSES.default;
};

const SUGGESTIONS = ["How to grow rice?", "Wheat disease treatment", "Today's market prices", "Government schemes for farmers", "Weather advisory"];

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    { id: 1, role: "assistant", text: "Namaste! 🌱 I'm AgriMitra AI, your personal farming assistant. Ask me about crops, diseases, market prices, weather, or government schemes!", time: new Date() }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async (text = input) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: "user", text, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 500));
    const botMsg = { id: Date.now() + 1, role: "assistant", text: getResponse(text), time: new Date() };
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleKeyDown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

  const resetChat = () => setMessages([{ id: 1, role: "assistant", text: "Chat reset! How can I help you today?", time: new Date() }]);

  return (
    <div className=" bg-gradient-to-br from-emerald-50 to-white flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 py-6 flex flex-col h-[calc(100vh-4rem)]">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-700 rounded-2xl p-4 mb-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Bot className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">AgriMitra AI Assistant</h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                <span className="text-emerald-100 text-sm">Online • Ready to help</span>
              </div>
            </div>
          </div>
          <button onClick={resetChat} className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors text-white">
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 space-y-4 mb-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "assistant" ? "bg-gradient-to-br from-emerald-500 to-green-600" : "bg-gradient-to-br from-blue-500 to-indigo-600"}`}>
                {msg.role === "assistant" ? <Bot className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-white" />}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${msg.role === "assistant" ? "bg-emerald-50 border border-emerald-100 text-gray-800 rounded-tl-none" : "bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-tr-none"}`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.role === "assistant" ? "text-gray-400" : "text-white/70"}`}>
                  {msg.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl rounded-tl-none px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => sendMessage(s)} className="text-xs px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full hover:bg-emerald-100 transition-colors whitespace-nowrap">
              <Leaf className="w-3 h-3 inline mr-1" />{s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-3 flex items-center gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about crops, diseases, market prices..."
            className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400 bg-transparent"
          />
          <button onClick={() => sendMessage()} disabled={!input.trim() || isTyping}
            className="p-2.5 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
