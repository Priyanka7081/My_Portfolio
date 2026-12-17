import { useState, useRef, useEffect } from "react";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaMicrophone,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const QUICK_PROMPTS = ["Skills", "Projects", "Experience", "Resume", "Contact"];

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hi 👋 I'm Priyanka Kumari's portfolio assistant. Ask about skills, projects, internship, or contact info!",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // ================= SIMPLE BOT =================
  const getBotReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi"))
      return "Hello 👋 Welcome to Priyanka Kumari's portfolio! Tap a quick topic below or ask anything.";

    if (msg.includes("skill") || msg.includes("tech") || msg.includes("stack"))
      return "Priyanka works with MERN (React.js, Next.js, Node.js, Express.js, MongoDB), MySQL, Java, Socket.io, WebRTC, Tailwind CSS, AWS S3 (Basics) & Git.";

    if (msg.includes("project"))
      return "Live highlights: CodeView (code-view.in — real-time collaborative editor with WebRTC & AI), RC Services Lead Dashboard (rcservices.co.in), and PetWorld!";

    if (msg.includes("intern") || msg.includes("experience") || msg.includes("work"))
      return "Full Stack Developer at RC Services (Sep 2026–Present), Frontend Developer at Tech5tecknology (2025–2026), Software Engineer Intern at Trayistats AI (2025), & Wayspire MERN Intern (2024).";

    if (msg.includes("resume") || msg.includes("cv") || msg.includes("education"))
      return "B.Tech CSE (GNIOT, 2026) & Diploma IT (2023). You can download Priyanka's latest resume via 'Download Resume' in the Hero or Contact section!";

    if (msg.includes("contact") || msg.includes("email") || msg.includes("hire") || msg.includes("phone"))
      return "Email: priyankau7081@gmail.com | Phone: +91 7081550355 | Noida, UP.";

    return "Thanks for reaching out! Ask about Skills, Projects, Experience, Resume, or email priyankau7081@gmail.com.";
  };

  // ================= SEND MESSAGE =================
  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = { text, sender: "user" };
    const botReply = {
      text: getBotReply(text),
      sender: "bot",
    };

    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput("");
  };

  // ================= VOICE =================
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        { text: "Voice input is not supported in this browser.", sender: "bot" },
      ]);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    setListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const voiceText = event.results[0][0].transcript;
      sendMessage(voiceText);
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
  };

  return (
    <>
      {/* ================= CHAT POPUP ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 w-[340px] max-w-[calc(100vw-2rem)] h-[480px] 
            bg-[#0b1224]/95 backdrop-blur-xl border border-white/15 text-white 
            rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.65)] z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-sky-500/90 via-emerald-500/90 to-cyan-400/90 text-slate-950 p-4 flex justify-between items-center font-semibold">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-slate-950/15 flex items-center justify-center">
                  <FaRobot />
                </span>
                <div>
                  <p className="text-sm leading-tight">Portfolio Assistant</p>
                  <p className="text-[11px] font-medium opacity-80">
                    Priyanka Kumari
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-lg hover:bg-black/10 transition"
              >
                <FaTimes />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-sky-500 to-emerald-500 text-slate-950 font-medium ml-auto rounded-br-sm"
                      : "bg-white/10 border border-white/10 text-gray-100 rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/5 hover:bg-emerald-500/20 
                  border border-white/10 hover:border-emerald-400/40 text-gray-200 transition"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 bg-black/20 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-emerald-400/60"
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              />

              {/* Send */}
              <button
                onClick={() => sendMessage(input)}
                aria-label="Send message"
                className="bg-gradient-to-r from-sky-400 to-emerald-400 text-slate-950 px-3 rounded-xl hover:brightness-110 transition"
              >
                <FaPaperPlane className="text-sm" />
              </button>

              {/* Voice */}
              <motion.button
                onClick={startVoice}
                aria-label="Voice input"
                animate={
                  listening
                    ? { scale: [1, 1.15, 1], boxShadow: "0 0 20px #22c55e" }
                    : { scale: 1 }
                }
                transition={{ repeat: listening ? Infinity : 0, duration: 1 }}
                className="bg-white/10 border border-white/10 text-emerald-400 px-3 rounded-xl hover:bg-white/15 transition"
              >
                <FaMicrophone />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FLOAT BUTTON ================= */}
      <motion.button
        onClick={() => setOpen(!open)}
        aria-label="Toggle portfolio assistant"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full 
        bg-gradient-to-br from-sky-400 via-emerald-400 to-cyan-300 
        text-slate-950 text-xl shadow-[0_0_25px_rgba(34,197,94,0.45)] 
        flex items-center justify-center z-50"
      >
        {open ? <FaTimes /> : <FaRobot />}
      </motion.button>
    </>
  );
}

export default ChatWidget;
