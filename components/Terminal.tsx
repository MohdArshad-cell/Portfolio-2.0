"use client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { findProjects, projectUrl } from "@/data/projects";
import { profile } from "@/data/profile";

type Message = { role: string; text: string; links?: { label: string; href: string }[] };

export default function Terminal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => {
      pending.current?.abort();
      element?.close();
    };
  }, []);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const pending = useRef<AbortController | null>(null);
  
  // TERMINAL HISTORY
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model', parts: { text: string }[] }[]>([]);
  const [displayHistory, setDisplayHistory] = useState<Message[]>([
    { role: "system", text: "Ask about my projects or experience. Type help for local commands." },
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [displayHistory, isThinking]);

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

  return <dialog className="assistant" ref={dialog} onCancel={onClose} aria-label="Portfolio assistant">
    <div className="between"><strong>Arshad_OS / Ask AI</strong><button className="icon" aria-label="Close assistant" onClick={onClose}><X /></button></div>
    <div className="transcript" role="log">
      {displayHistory.map((msg, index) => <p key={index} className={msg.role}>
        {msg.text}
        {msg.links?.map(link => <a href={link.href} key={link.href} onClick={onClose}>{link.label}</a>)}
      </p>)}
      {isThinking && <p>Thinking…</p>}
      <div ref={messagesEndRef}/>
    </div>
    <input autoFocus aria-label="Question or command" value={input} maxLength={1000} onChange={e => setInput(e.target.value)}
      onKeyDown={handleCommand} placeholder={isThinking ? "Type clear to cancel" : "Ask a question and press Enter"} />
  </dialog>;
}
