"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import ReactMarkdown from "react-markdown";

export default function ChatBot() {
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");

    try {
      const res = await fetch("https://bilqeesagent-production.up.railway.app/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { from: "agent", text: data.answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: "agent", text: "⚠️ Sorry, I couldn't connect right now." },
      ]);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center
        bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 hover:opacity-90 transition-all duration-300"
      >
        {open ? (
          <FaTimes className="text-white text-2xl" />
        ) : (
          <img
            src="/assests/chatbot.jpg"
            alt="ChatBot"
            className="w-10 h-10 object-cover rounded-full"
          />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 
            bg-white/80 dark:bg-[#1a1a1a]/80 
            border border-gray-200 dark:border-gray-700
            rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 
            backdrop-blur-lg transition-colors duration-300"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 
            bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 text-white">
              <div className="flex items-center gap-2">
                <img
                  src="/assests/chatbot.jpg"
                  alt="Bot"
                  className="w-8 h-8 rounded-full border border-white"
                />
                <span className="font-semibold">Bilqees AI Assistant</span>
              </div>
              <button onClick={() => setOpen(false)}>
                <FaTimes className="text-white text-lg hover:text-gray-200" />
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3 
              bg-gray-50 dark:bg-[#121212] transition-colors duration-300 
              scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent"
              style={{
                maxHeight: "400px",
                scrollbarWidth: "thin",
                scrollbarColor: "#9ca3af transparent",
              }}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.from === "agent" && (
                    <img
                      src="/assests/chatbot.jpg"
                      alt="Bilqees Assistant"
                      className="w-6 h-6 rounded-full mr-2 self-end"
                    />
                  )}
                  <span
                    className={`px-3 py-2 rounded-xl text-sm max-w-[80%]
                    ${m.from === "user"
                      ? "bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 text-white"
                      : "bg-gray-200 dark:bg-[#2a2a2a] border border-gray-300 dark:border-gray-700 text-black dark:text-gray-200"
                    }`}
                  >
                    <ReactMarkdown>{m.text}</ReactMarkdown>
                  </span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 
            bg-white/80 dark:bg-[#1a1a1a]/80 transition-colors duration-300">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border rounded-lg text-sm 
                  border-gray-300 dark:border-gray-700 
                  bg-white/80 dark:bg-[#1a1a1a]/80 
                  text-black dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 
                  focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
                <button
                  onClick={sendMessage}
                  className="px-4 py-2 rounded-lg text-white 
                  bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 
                  hover:opacity-90 transition duration-300 text-sm"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
