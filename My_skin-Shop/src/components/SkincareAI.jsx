import React, { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Loader2,
  Sparkles,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";

const SkincareAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      text:
        "ជម្រាបសួរ! ខ្ញុំជា AI ជំនួយការ Skincare របស់ My Skin Store ✨\n\n" +
        "តើអ្នកមានបញ្ហាស្បែកមុខ ឬចង់ឱ្យខ្ញុំជួយណែនាំអ្វីដែរ?",
      isAI: true,
      timestamp: new Date(),
    },
  ]);

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    const userMessage = {
      id: Date.now(),
      text: userMsg,
      isAI: false,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    const systemInstruction = `
អ្នកគឺជា "My Skin AI Advisor" របស់ហាង My Skin Store។
តួនាទីរបស់អ្នក៖
- ជួយឆ្លើយសំណួរអំពី Skincare និងការថែរក្សាស្បែក។
- ជួយអ្នកប្រើស្វែងយល់ពីប្រភេទស្បែករបស់ពួកគេ។
- ផ្តល់ការណែនាំទូទៅអំពី skincare routine។
- ឆ្លើយជាភាសាខ្មែរ ងាយយល់ និងរាក់ទាក់។
- កុំអះអាងថាអ្នកជាវេជ្ជបណ្ឌិត ប្រសិនបើមានបញ្ហាស្បែកធ្ងន់ធ្ងរ ណែនាំឱ្យជួបអ្នកជំនាញ។
`;

    const apiKey = "AQ.Ab8RN6LqcFNr_************************";

    // មុខងារ Retry ពេលជួប Error 503
    const sendMessageWithRetry = async (retries = 3, delay = 1000) => {
      try {
        const ai = new GoogleGenAI({ apiKey: apiKey });
        const response = await ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents: userMsg,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          },
        });
        return response.text;
      } catch (error) {
        if (retries > 0 && error.message?.includes("503")) {
          console.warn(
            `Server busy, retrying in ${delay}ms... (${retries} attempts left)`,
          );
          await new Promise((resolve) => setTimeout(resolve, delay));
          return sendMessageWithRetry(retries - 1, delay * 2);
        }
        throw error;
      }
    };

    try {
      const aiReply = await sendMessageWithRetry();

      if (aiReply) {
        setMessages([
          ...updatedMessages,
          {
            id: Date.now() + 1,
            text: aiReply.trim(),
            isAI: true,
            timestamp: new Date(),
          },
        ]);
      } else {
        throw new Error("Empty response from AI");
      }
    } catch (error) {
      console.error("❌ AI Error:", error);
      setMessages([
        ...updatedMessages,
        {
          id: Date.now() + 1,
          text: "សុំទោស! ប្រព័ន្ធ AI កំពុងមានអ្នកប្រើប្រាស់ច្រើនខ្លាំង (High Demand)។ សូមចុចផ្ញើសារម្តងទៀតជាបន្តបន្ទាប់។",
          isAI: true,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString("km-KH", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="group bg-gradient-to-r from-[#782372] to-[#9b2d8f] hover:shadow-2xl text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center relative"
        >
          <MessageCircle className="w-7 h-7 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full animate-pulse" />
        </button>
      ) : (
        <div className="w-[360px] sm:w-[400px] bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden flex flex-col h-[550px] transition-all duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#782372] to-[#9b2d8f] text-white p-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-white/20 rounded-full">
                <Bot className="w-5 h-5 text-purple-100" />
              </div>
              <div>
                <h3 className="font-bold text-sm flex items-center gap-1.5">
                  My Skin AI Advisor
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                </h3>
                <p className="text-[11px] text-purple-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gradient-to-b from-[#FBEBF3]/30 to-white">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-end gap-2 ${
                  m.isAI ? "justify-start" : "justify-end"
                }`}
              >
                {m.isAI && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#782372] to-[#9b2d8f] text-white flex items-center justify-center text-xs shrink-0 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] p-3 rounded-2xl text-sm leading-relaxed ${
                    m.isAI
                      ? "bg-white text-gray-800 shadow-md rounded-bl-none border border-purple-50"
                      : "bg-gradient-to-r from-[#782372] to-[#9b2d8f] text-white rounded-br-none shadow-md"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{m.text}</div>
                  <div
                    className={`text-[10px] mt-1.5 ${
                      m.isAI ? "text-gray-400" : "text-purple-200"
                    }`}
                  >
                    {formatTime(m.timestamp)}
                  </div>
                </div>
                {!m.isAI && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 flex items-center justify-center text-xs shrink-0 shadow-md">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-gray-500 text-xs pl-9">
                <Loader2 className="w-4 h-4 animate-spin text-[#782372]" />
                <span>AI កំពុងគិត...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="សួរអំពី Skincare..."
              className="flex-1 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-[#782372] focus:ring-2 focus:ring-purple-100 transition-all"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="bg-gradient-to-r from-[#782372] to-[#9b2d8f] hover:shadow-lg disabled:opacity-50 text-white p-2.5 rounded-xl transition-all duration-200 shrink-0 hover:scale-105"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkincareAI;
