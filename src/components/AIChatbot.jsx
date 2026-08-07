import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, projectsData, skillCategories } from '../data/portfolioData';
import { FiMessageSquare, FiX, FiSend, FiUser, FiSmile } from 'react-icons/fi';
import { FaRobot } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';

const presetQuestions = [
  "What are Sudhiksha's top projects?",
  "What is her GPA and education?",
  "What skills does she specialize in?",
  "How can I contact her for job roles?"
];

export default function AIChatbot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hi! I'm SudhiBot AI 🤖. Ask me anything about Sudhiksha's projects, technical skills, education, or career achievements!`
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');

    // Generate intelligent AI response
    setTimeout(() => {
      let botResponse = "";
      const qLower = query.toLowerCase();

      if (qLower.includes("project") || qLower.includes("work") || qLower.includes("built")) {
        botResponse = `Sudhiksha has built several impressive projects:\n1. 👁️ **SightSense** - AI Powered Visual Interpretation System (YOLOv8, OpenCV, PyTorch & Raspberry Pi).\n2. 📊 **Monday.com BI Agent** - AI-Powered Business Intelligence Assistant using FastAPI, Monday.com API & Gemini AI.\n3. 🤖 **AI Interview Copilot** - Adaptive Mock Interview & resume ATS platform using FastAPI, React & Gemini AI.\n4. 🌟 **Green City Simulator** - AI Solar Planning app using Gemini API, Python & Streamlit.\n5. 🏠 **Airbnb Clone** - MERN stack property rental platform with JWT auth.`;
      } else if (qLower.includes("dsa") || qLower.includes("leetcode") || qLower.includes("code")) {
        botResponse = `Sudhiksha has solved **100+ DSA & LeetCode problems** across Arrays, Strings, Trees, Graphs, Dynamic Programming, and Backtracking! Check out her solutions repository on GitHub at [github.com/sudhiksha-prabhakar/leetcode-solutions](https://github.com/sudhiksha-prabhakar/leetcode-solutions).`;
      } else if (qLower.includes("gpa") || qLower.includes("education") || qLower.includes("college") || qLower.includes("study")) {
        botResponse = `Sudhiksha is pursuing her **B.E. in Computer Science & Engineering** at Jyothy Institute of Technology, Bengaluru (2023–2027) with a stellar GPA of **8.91 / 10**! Prior to this, she scored 92.8% in Pre-University and 90% in SSLC.`;
      } else if (qLower.includes("skill") || qLower.includes("stack") || qLower.includes("technolog") || qLower.includes("language")) {
        botResponse = `Her core technical stack includes:\n• **Languages**: Python, Java, C, C++, JavaScript, SQL\n• **Frontend & Web**: React.js, Tailwind CSS, HTML5, Node.js, Express.js\n• **AI & Cloud**: Gemini API, LangChain, OpenCV, AWS, GCP, MySQL, MongoDB`;
      } else if (qLower.includes("contact") || qLower.includes("email") || qLower.includes("hire") || qLower.includes("job") || qLower.includes("reach")) {
        botResponse = `You can reach Sudhiksha directly:\n📧 **Email**: ${personalInfo.email}\n📱 **Phone**: ${personalInfo.phone}\n💼 **LinkedIn**: [linkedin.com/in/sudhikshap](${personalInfo.linkedin})\n💻 **GitHub**: [github.com/sudhiksha-prabhakar](${personalInfo.github})`;
      } else if (qLower.includes("certif") || qLower.includes("aws") || qLower.includes("cloud")) {
        botResponse = `Sudhiksha holds top industry certifications:\n• AWS Academy Graduate - Cloud Developing\n• Google Cloud Foundation Certification\n• Full Stack Programming (MERN & Java)\n• Claude 101 / Platform 101 by Anthropic`;
      } else {
        botResponse = `Sudhiksha Prabhakar is a final-year B.E. Computer Science student at Jyothy Institute of Technology (8.91 GPA) specializing in Full-Stack Development (MERN), Java, Python, and AI integration. Feel free to reach her at ${personalInfo.email}!`;
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-[#1c1714] border border-[#3d3129] rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[500px]"
        >
          {/* Bot Header */}
          <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-600 p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
                <FaRobot className="w-6 h-6 text-amber-200 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-sm flex items-center gap-1.5">
                  SudhiBot AI <HiSparkles className="w-3.5 h-3.5 text-amber-300" />
                </h3>
                <p className="text-[10px] text-amber-100 font-mono">Portfolio Assistant • Online</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#181412]/90 text-xs">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-amber-700 flex items-center justify-center text-white shrink-0 mt-1">
                    <FaRobot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white rounded-br-none font-medium'
                      : 'bg-[#221c18] border border-[#3d3129] text-stone-200 rounded-bl-none whitespace-pre-line'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center text-white shrink-0 mt-1">
                    <FiUser className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Questions Chips */}
          <div className="px-3 py-2 bg-[#221c18] border-t border-[#3d3129] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {presetQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-[#181412] hover:bg-amber-600/50 text-[10px] text-amber-400 font-mono border border-[#3d3129] transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-[#221c18] border-t border-[#3d3129] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask SudhiBot a question..."
              className="flex-1 bg-[#181412] text-white text-xs px-3 py-2 rounded-xl border border-[#3d3129] focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white hover:opacity-90 transition-opacity"
            >
              <FiSend className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
