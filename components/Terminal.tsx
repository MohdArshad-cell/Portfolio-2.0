"use client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { findProjects, projectUrl, publishedProjects } from "@/data/projects";
import { profile } from "@/data/profile";

import { actions, references, type Article } from "@/lib/assistant";

const prompts = [
  "Which backend systems has Arshad built?", "How does FlashTix handle concurrency?",
  "What AI experience does Arshad have?", "Which projects use Kafka?",
  "What did Arshad contribute at HireEase?", "Who co-authored the research paper?", "Open résumé",
];
type Message = { retry?: string; role: string; text: string; links?: { label: string; href: string }[] };

export default function Terminal({ onClose, posts = [] }: { posts?: Article[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const viewport = window.visualViewport;
    const resize = () => {
      if (!viewport || !element) return;
      element.style.setProperty("--visible-height", viewport.height * .9 + "px");
      element.style.top = viewport.offsetTop + viewport.height * .05 + "px";
      element.style.bottom = "auto";
      element.style.marginBlock = "0";
    };
    resize();
    viewport?.addEventListener("resize", resize);
    return () => {
      viewport?.removeEventListener("resize", resize);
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

  const [partial, stream] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [displayHistory, isThinking, partial]);

  const handleCommand = (e: React.KeyboardEvent) => {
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
  };

  async function submit(value: string) {
    const cmd = value.trim();
    if (!cmd || (pending.current && cmd.toLowerCase() !== "clear")) return;
    stream("");
    setDisplayHistory(prev => [...prev, { role: "user", text: cmd }]);
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);
    setInput("");

    // Local Commands Interception
    const lowerCmd = cmd.toLowerCase().replace(/^(?:please )?(?:open|show|view|download|go to|where is|can i see) (?:me )?(?:the |your |arshad's )?/, "").replace(/[?.!]$/, "").replace("résumé","resume");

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
    if (lowerCmd === "help") return reply("projects [keyword] · resume · contact · blog · lab · research · experience · compare · history · clear");
    if (["compare","job description","compare a job description"].includes(lowerCmd))
      return reply("Use the private comparison page for role requirements.", [{label:"Compare a job description",href:"/compare"}]);
    if (lowerCmd === "history") return reply(commandHistory.join("\n") || "History empty.");
    if (lowerCmd === "resume" || lowerCmd === "cv") return reply("Résumé", [actions.resume]);
    if (lowerCmd === "research" || lowerCmd === "lab" || lowerCmd === "linkedin" || lowerCmd === "email" || lowerCmd === "experience")
      return reply("Portfolio", [actions[lowerCmd]]);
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
    const named = publishedProjects.find(p => [p.title,p.id,...p.aliases].some(name =>
      name.toLowerCase() === lowerCmd.replace(/ (simulation|case study)$/, "")));
    if (named) return reply(named.desc, [
      {label:named.title, href:projectUrl(named)},
      ...(named.labId ? [{label:"Try simulation", href:"/lab/"+named.labId}] : []),
    ]);
    const { links } = references(cmd, posts);
    let answer = "";
    let failure = "Assistant unavailable. Try a link below or type help.";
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
      if (!res.ok || !res.body) {
        if (res.status === 429) failure = "Request limit reached. Please retry in a minute.";
        throw new Error();
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      while (true) {
        const chunk = await reader.read();
        if (pending.current !== controller) return;
        if (chunk.done) break;
        answer += chunk.value;
        stream(answer);
      }
      if (!answer.trim() || controller.signal.aborted) throw new Error();
      const ids = JSON.parse(res.headers.get("X-Portfolio-References") ?? "null");
      const related = [
        ...publishedProjects.filter(p => ids?.projects?.includes(p.id)).map(p => ({label:p.title, href:projectUrl(p)})),
        ...posts.filter(p => ids?.articles?.includes(p.slug)).map(p => ({label:p.title, href:"/logs/"+p.slug})),
      ];
      reply(answer, [...links, ...related.filter(item => !links.some(l => l.href === item.href))]);
      setChatHistory(prev => [...prev.slice(-6),
        { role: "user", parts: [{ text: cmd }] }, { role: "model", parts: [{ text: answer }] },
      ]);
    } catch {
      if (pending.current !== controller) return;
      if (controller.signal.aborted) failure = "Stopped.";
      else if (!navigator.onLine) failure = "Offline. Local commands are available.";
      setDisplayHistory(prev => [...prev, {role:"system", text:[answer,failure].filter(Boolean).join("\n"), links, retry:cmd}]);
    } finally {
      if (pending.current === controller) {
        stream("");
        pending.current = null;
        setIsThinking(false);
      }
    }
  }

  return <dialog className="assistant" ref={dialog} onCancel={onClose} aria-label="Portfolio assistant">
    <div className="between"><strong>Arshad_OS / Ask AI</strong><button className="icon" aria-label="Close assistant" onClick={onClose}><X /></button></div>
    <div className="transcript" role="log" aria-label="Conversation">
      {displayHistory.length <= 1 && <>
        <p>AI questions go to Gemini. Keep personal information out of the chat.
          <a href="/compare" onClick={onClose}>Compare a job description privately →</a>
        </p>
        <div className="filters">{prompts.map(q => <button key={q} onClick={() => submit(q)}>{q}</button>)}</div>
      </>}
      {displayHistory.map((msg, index) => <div key={index} className="message">
        <p className={msg.role}>{msg.text}</p>
        {msg.links?.map(link => <a href={link.href} key={link.href} onClick={onClose}>{link.label}</a>)}
        {msg.retry && <button disabled={isThinking} className="btn small" onClick={() => submit(msg.retry!)}>Retry</button>}
      </div>)}
      {isThinking && <p>{partial || "Waiting for a response…"}</p>}
      <div ref={messagesEndRef}/>
    </div>
    <form onSubmit={e => { e.preventDefault(); submit(input); }}>
      <input autoFocus aria-label="Question or command" value={input} maxLength={1000} onChange={e => setInput(e.target.value)}
        onKeyDown={handleCommand} placeholder={isThinking ? "Type clear to reset" : "Question or command"} />
      {isThinking ? <button type="button" key="stop" className="btn" onClick={() => pending.current?.abort()}>Stop</button> :
        <button type="submit" key="send" className="btn primary">Send</button>}
    </form>
    <div className="actions">{[actions.resume,actions.projects,actions.email,actions.linkedin].map(a =>
      <a key={a.href} className="text-link" href={a.href} onClick={onClose}>{a.label}</a>)}</div>
  </dialog>;
}
