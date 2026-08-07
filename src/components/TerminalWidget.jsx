import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, stats } from '../data/portfolioData';
import { FiTerminal, FiX, FiMinimize2, FiMaximize2, FiCornerDownLeft } from 'react-icons/fi';

export default function TerminalWidget({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', content: 'Welcome to Sudhiksha\'s Interactive CLI v1.0.0' },
    { type: 'system', content: 'Type "help" to see available commands.' }
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'user', content: `sudhiksha@portfolio:~$ ${input}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          content: `Available commands:
  about      - Display personal introduction and summary
  projects   - List top featured projects
  skills     - View programming languages and tech stack
  experience - View work & leadership roles
  gpa        - Show academic GPA score
  contact    - Display email, phone, and social links
  resume     - Get link to full resume
  matrix     - Secret digital rain animation
  clear      - Clear terminal screen`
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          content: `${personalInfo.name} - ${personalInfo.roleTitle}
${personalInfo.bio}`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          content: `1. SightSense – AI Powered Visual System (Python, OpenCV, YOLO, PyTorch, Raspberry Pi)
2. Monday.com BI Agent (FastAPI, Python, Monday.com API, Gemini AI)
3. AI Interview Copilot (Python, FastAPI, React, Gemini AI, ReportLab)
4. Green City Simulator - AI Solar Planning (Python, Streamlit, Gemini AI)
5. Full-Stack Airbnb Clone (MongoDB, Express, React, Node)
6. Django E-Commerce Platform (Python, Django, SQL)
7. Mini Social Media Platform (Node.js, Express.js, HTML, CSS)
8. LeetCode & DSA Solutions Library (100+ Solved DSA Problems)`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          content: `Languages: Python, Java, C, C++, JavaScript, SQL
Web: React.js, Node.js, Express.js, HTML5, CSS3, Tailwind CSS
AI & Data: Gemini API, LangChain, OpenCV, YOLO, Pandas, NumPy
Cloud & DB: AWS, GCP, MySQL, MongoDB, Git`
        });
        break;

      case 'experience':
        newHistory.push({
          type: 'output',
          content: `• Student Placement Coordinator | Jyothy Institute of Technology (2024-Present)
• Full Stack Development Trainee | CodeAlpha (2024)`
        });
        break;

      case 'gpa':
      case 'education':
        newHistory.push({
          type: 'output',
          content: `Degree: B.E. Computer Science & Engineering (2023 - 2027)
Institution: Jyothy Institute of Technology, Bengaluru
Cumulative GPA: 8.91 / 10`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          content: `Email: ${personalInfo.email}
Phone: ${personalInfo.phone}
LinkedIn: ${personalInfo.linkedin}
GitHub: ${personalInfo.github}`
        });
        break;

      case 'resume':
        newHistory.push({
          type: 'output',
          content: `Resume available at: ${personalInfo.github}`
        });
        break;

      case 'matrix':
        newHistory.push({
          type: 'output',
          content: `Wake up, recruiter... The Matrix has you. Follow the green line.`
        });
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        newHistory.push({
          type: 'error',
          content: `Command not found: "${cmd}". Type "help" for valid commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#2d2018] border border-[#4a2c20] rounded-2xl shadow-2xl overflow-hidden z-10 font-mono text-xs sm:text-sm"
        >
          {/* Terminal Title Bar */}
          <div className="bg-[#1f1610] px-4 py-3 border-b border-[#4a2c20] flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500 hover:opacity-80 cursor-pointer" onClick={onClose} />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            
            <div className="flex items-center gap-2 text-[#e8decb] font-bold text-xs">
              <FiTerminal className="text-[#a45a47]" />
              <span>sudhiksha@portfolio:~ (zsh)</span>
            </div>

            <button onClick={onClose} className="text-[#e8decb] hover:text-white">
              <FiX className="w-4 h-4" />
            </button>
          </div>

          {/* Output Screen */}
          <div className="p-4 sm:p-6 h-80 sm:h-96 overflow-y-auto space-y-3 bg-[#2d2018]/95 text-stone-200">
            {history.map((item, index) => (
              <div key={index} className="leading-relaxed">
                {item.type === 'user' && (
                  <span className="text-[#e8decb] font-semibold">{item.content}</span>
                )}
                {item.type === 'system' && (
                  <span className="text-amber-200 font-medium">{item.content}</span>
                )}
                {item.type === 'output' && (
                  <pre className="text-stone-300 whitespace-pre-wrap font-mono text-xs mt-1 bg-[#1f1610]/90 p-2.5 rounded-lg border border-[#4a2c20]">
                    {item.content}
                  </pre>
                )}
                {item.type === 'error' && (
                  <span className="text-orange-400">{item.content}</span>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Command Prompt Input */}
          <form onSubmit={handleCommand} className="p-3 bg-[#1f1610] border-t border-[#4a2c20] flex items-center gap-2">
            <span className="text-[#e8decb] font-bold">sudhiksha@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help'..."
              className="flex-1 bg-transparent text-white focus:outline-none font-mono text-xs sm:text-sm"
            />
            <button type="submit" className="text-[#e8decb] hover:text-white">
              <FiCornerDownLeft className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
