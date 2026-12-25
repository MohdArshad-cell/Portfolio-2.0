"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal as TerminalIcon, Zap, Command, Activity } from "lucide-react";
import { playKeystrokeSound, playBootSound } from "@/lib/audio";

import { findProjects, projectUrl } from "@/data/projects";
import { profile } from "@/data/profile";

type Message = { role: string; text: string; links?: { label: string; href: string }[] };

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const pending = useRef<AbortController | null>(null);
  
  // TERMINAL HISTORY
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model', parts: { text: string }[] }[]>([]);
  const [displayHistory, setDisplayHistory] = useState<Message[]>([
    { role: "system", text: "ARSHAD_OS [Version 1.2.0.442]" },
    { role: "system", text: "(c) Arshad Systems. All architectural protocols active." },
    { role: "system", text: "Type 'help' for available commands." },
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayHistory, isThinking]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleCommand = async (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
      return;
    }
    
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
      return;
    }

    if (e.key === "Enter" && input.trim()) {
      const cmd = input.trim();
      setDisplayHistory(prev => [...prev, { role: "user", text: cmd }]);
      setCommandHistory(prev => [...prev, cmd]);
      setHistoryIndex(-1);
      setInput("");
      
      // Local Commands Interception
      const lowerCmd = cmd.toLowerCase();
      
      const reply = (text: string, links?: Message["links"]) =>
        setDisplayHistory(prev => [...prev, { role: "system", text, links }]);
      if (lowerCmd === "clear") {
        pending.current?.abort();
        pending.current = null;
        setIsThinking(false);
        setDisplayHistory([]);
        setCommandHistory([]);
        setChatHistory([]);
        return;
      }
      if (lowerCmd === "help") return reply("projects [keyword] · resume · contact · blog · history · clear");
      if (lowerCmd === "history") return reply(commandHistory.join("\n") || "History empty.");
      if (lowerCmd === "resume" || lowerCmd === "cv") return reply("Résumé", [{ label: "Open PDF", href: profile.resume }]);
      if (lowerCmd === "contact") return reply(profile.location, [
        { label: profile.email, href: "mailto:" + profile.email },
        { label: "LinkedIn", href: profile.linkedin },
        { label: "GitHub", href: profile.github },
      ]);
      if (lowerCmd === "blog") return reply("Articles", [{ label: "Engineering blog", href: "/logs" }]);
      if (/^projects( |$)/.test(lowerCmd)) {
        const matches = findProjects(lowerCmd.slice(8));
        return reply(matches.length ? "Selected work" : "No matching projects.", matches.map(p => ({
          label: (p.rank <= 4 ? "Featured" : "Additional") + " · " + p.title,
          href: projectUrl(p),
        })));
      }
      if (pending.current) return reply("Type clear to cancel the current question.");
      const controller = new AbortController();
      pending.current = controller;
      setIsThinking(true);
      try {
        const res = await fetch("/api/terminal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ command: cmd, history: chatHistory.slice(-8) }),
          signal: controller.signal,
        });
        const data = await res.json();
        if (controller.signal.aborted) return;
        reply(data.response);
        if (res.ok) setChatHistory(prev => [
          ...prev.slice(-6),
          { role: "user", parts: [{ text: cmd }] },
          { role: "model", parts: [{ text: data.response }] },
        ]);
      } catch {
        if (!controller.signal.aborted) reply("Connection unavailable. Type help for local commands.");
      } finally {
        if (pending.current === controller) {
          pending.current = null;
          setIsThinking(false);
        }
      }
    }
  };

  return (
    <>
      {/* 1. BOOT TRIGGER: Added Glow & Hover Scale */}
      {!isOpen && (
  <motion.button
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    onClick={() => {
      setIsOpen(true);
      playBootSound();
    }}
    className="!fixed !bottom-12 !right-8 z-[999] h-[48px] flex items-center gap-3 px-8 bg-[#05060a]/90 backdrop-blur-md border border-[#00f3ff]/50 text-[#00f3ff] font-mono text-[10px] uppercase tracking-[0.3em] group pointer-events-auto overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.1)] rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f3ff]"
    aria-label="Open Terminal"
  >
    <div className="absolute inset-0 bg-[#00f3ff] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
    
    <Zap size={14} className="relative z-10 group-hover:text-black transition-colors" />
    <span className="relative z-10 group-hover:text-black transition-colors font-black">
      Initialise_Kernel
    </span>
  </motion.button>
)}

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10 pointer-events-none">
            {/* 2. MAIN CONTAINER: Added Glassmorphism and Heavy Shadow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              className={`relative w-full max-w-5xl h-[85vh] bg-[#05060a]/95 border border-white/10 ring-white/5 shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col font-mono rounded-none overflow-hidden backdrop-blur-3xl pointer-events-auto ring-1 transition-all duration-100`}
            >
              {/* Scanline Overlay Layer */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.05] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,4px_100%]" />
              
              {/* 3. HEADER: High-Contrast Industrial Header */}
              <div className="flex items-center justify-between px-8 py-5 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-10">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-[#00f3ff] rounded-full animate-pulse shadow-[0_0_10px_#00f3ff]" />
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[#00f3ff]">Arshad_OS_V1.2</span>
                  </div>
                  <div className="hidden lg:flex items-center gap-6 text-gray-500 border-l border-white/10 pl-10">
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase font-bold text-gray-600">Secure_Node</span>
                      <span className="text-[10px] text-white font-bold">LKO_MAINFRAME_01</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase font-bold text-gray-600">Auth_Status</span>
                      <span className="text-[10px] text-[#00f3ff] font-bold">VISITOR</span>
                    </div>
                  </div>
                </div>
                <button aria-label="Close Terminal" onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-red-500 transition-all hover:rotate-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"><X size={20} /></button>
              </div>

              <div className="flex-1 flex overflow-hidden">
                {/* 4. SIDEBAR: Functional Navigation Indicators */}
                <div className="hidden md:flex w-16 flex-col items-center py-10 border-r border-white/10 bg-black/40">
                  <Activity size={18} className="text-[#00f3ff]/40 mb-12" />
                  <div className="flex-1 flex flex-col justify-around text-[9px] text-gray-600 font-black tracking-widest [writing-mode:vertical-lr] rotate-180">
                    <span>SECTOR_07_ACTIVE</span>
                    <span className="text-[#00f3ff]/30">PORTFOLIO</span>
                    <span>SIGNAL_STRENGTH_MAX</span>
                  </div>
                </div>

                {/* 5. OUTPUT: Redesigned Message Bubbles */}
                <div className="flex-1 p-10 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 space-y-12 pr-12 relative">
                  {displayHistory.map((msg, i) => (
                    <motion.div
                      key={`msg-${i}`}
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      className={`relative group ${msg.role === 'user' ? 'ml-auto max-w-[70%]' : 'max-w-[85%]'}`}
                    >
                      {/* Meta Tags for messages */}
                      <div className={`flex items-center gap-3 mb-3 text-[9px] font-black uppercase tracking-widest ${msg.role === 'user' ? 'justify-end text-gray-500' : 'text-[#00f3ff]/60'}`}>
                        {msg.role === 'user' ? (
                          <><span>User_Auth_Session</span><Command size={10} /></>
                        ) : (
                          <><TerminalIcon size={10} /><span>Portfolio</span></>
                        )}
                      </div>

                      <div className={`p-6 rounded-none border ${
                        msg.role === 'user' 
                          ? 'bg-white/5 border-white/10 text-white' 
                          : 'bg-[#00f3ff]/5 border-[#00f3ff]/20 text-[#00f3ff]'
                      } shadow-lg backdrop-blur-sm`}>
                        <span className="whitespace-pre-wrap leading-relaxed text-sm font-medium tracking-tight">
                          {msg.text}
                          {msg.links?.map(link => (
                            <a className="block underline break-all" key={link.href} href={link.href}>{link.label}</a>
                          ))}
                        </span>
                      </div>
                    </motion.div>
                  ))}

                  <AnimatePresence>
                    {isThinking && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="max-w-[85%]"
                      >
                        <div className="flex items-center gap-3 mb-3 text-[9px] font-black uppercase tracking-widest text-[#00f3ff]/60">
                          <TerminalIcon size={10} />
                          <span>Kernel_Processing</span>
                        </div>
                        <div className="p-5 rounded-none border border-[#00f3ff]/20 bg-[#00f3ff]/5 backdrop-blur-sm flex items-center gap-4">
                          <div className="flex gap-1.5">
                            <span className="w-1.5 h-1.5 bg-[#00f3ff] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1.5 h-1.5 bg-[#00f3ff] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1.5 h-1.5 bg-[#00f3ff] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                          <span className="text-xs text-[#00f3ff]/80 font-bold tracking-widest uppercase">Compiling_Response...</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* 6. INPUT: High-Focus Input with Prompt */}
              <div className={`p-8 bg-black/60 border-t border-white/10 flex items-center gap-6 transition-opacity ${isThinking ? 'opacity-50' : 'opacity-100'}`}>
                <div className="flex items-center gap-3 text-[#00f3ff]">
                  <span className={`text-xs font-black px-2 py-1 ${isThinking ? 'bg-yellow-500/10 text-yellow-500' : 'bg-[#00f3ff]/10'}`}>
                    {isThinking ? 'BUSY' : 'GUEST'}
                  </span>
                  <span className="text-sm font-black tracking-widest">~$</span>
                </div>
                <input
                  type="text" 
                  value={input} 
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (e.target.value.length > input.length) {
                      playKeystrokeSound();
                    }
                  }} 
                  onKeyDown={handleCommand}
                  maxLength={1000}
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-700 text-sm font-bold tracking-widest focus:ring-0 disabled:cursor-not-allowed"
                  placeholder={isThinking ? 'Type clear to cancel' : 'EXECUTE COMMAND OR QUERY...'}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
