"use client";
import { useControls } from "./ViewModeProvider";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Search, Sun, Terminal, X } from "lucide-react";
import { profile } from "@/data/profile";

const sections = [
  ["about", "About"], ["experience", "Experience"], ["projects", "Projects"],
  ["lab", "Lab"], ["research", "Research"], ["writing", "Writing"],
];

export default function Navbar() {
  const { developer, switchMode, show } = useControls();
  const path = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--read", String(max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0));
      if (path !== "/" || open) return;
      let section = "about";
      for (const [id] of [...sections, ["achievements"], ["contact"]]) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < innerHeight * 0.4) section = id;
      }
      setActive(section);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path, open]);

  function close() {
    if (open) trigger.current?.focus();
    setOpen(false);
  }

  return <header className="top" onKeyDown={e => { if (e.key === "Escape") close(); }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <div className="wrap navline">
      <Link href="/#about" className="brand" onClick={close}><Terminal size={22} strokeWidth={2.6} />Arshad<span>_OS</span></Link>
      <button className="icon menu" ref={trigger} aria-controls="navigation" aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={open ? "opened" : ""} aria-label="Primary">
        {sections.map(([id, name]) => <Link key={id} href={"/#" + id} onClick={close}
          aria-current={(path === "/" ? active === id :
            (path.startsWith("/project/") && id === "projects") ||
            (path.startsWith("/lab") && id === "lab") ||
            (path.startsWith("/logs") && id === "writing")) ? "location" : undefined}>{name}</Link>)}
        <Link href="/decisions" onClick={close} aria-current={path === "/decisions" ? "page" : undefined}>Decisions</Link>
        <a href={profile.resume} onClick={close}>Résumé</a>
        <button className="mode" aria-label={developer ? "Switch to recruiter view" : "Explore engineering details in developer view"}
          onClick={() => { close(); switchMode(); }}>{developer ? "Recruiter view" : "Developer view"}</button>
      </nav>
      <button className="icon search-trigger" aria-label="Open command palette" aria-haspopup="dialog" title="Search (Ctrl/⌘ K)" onClick={() => { close(); show("palette"); }}><Search /></button>
      <button className="icon theme" aria-label="Toggle light and dark theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><Sun /><Moon /></button>
      <Link href="/#contact" className="btn small" onClick={close}>Contact <ArrowUpRight /></Link>
    </div>
  </header>;
}
