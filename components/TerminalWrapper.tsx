"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { TerminalSquare } from "lucide-react";

const Terminal = dynamic(() => import("./Terminal"), { ssr: false });

export default function TerminalWrapper() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function toggle(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(previous => !previous);
      }
    }
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);
  return <>
    <button className="ask" onClick={() => setOpen(true)} aria-label="Ask AI" aria-haspopup="dialog">
      <TerminalSquare size={18} /><span>Ask AI</span>
    </button>
    {open && <Terminal onClose={() => setOpen(false)} />}
  </>;
}
