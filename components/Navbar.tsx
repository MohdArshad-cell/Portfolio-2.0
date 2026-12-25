"use client";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { profile } from "@/data/profile";

const sections = [
  ["about", "About"], ["experience", "Experience"], ["projects", "Projects"],
  ["skills", "Skills"], ["research", "Research"], ["credentials", "Credentials"],
];

export default function Navbar() {
  const path = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (path !== "/") return;
    const update = () => {
      let section = "about";
      for (const [id] of [...sections, ["achievements"], ["contact"]]) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < innerHeight * 0.4) section = id;
      }
      setActive(section);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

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
          aria-current={(path === "/" ? active === id : path.startsWith("/project/") && id === "projects") ? "location" : undefined}>{name}</Link>)}
        <a href={profile.resume} onClick={close}>Résumé</a>
      </nav>
      <button className="icon theme" aria-label="Toggle light and dark theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><Sun /><Moon /></button>
      <Link href="/#contact" className="btn small" onClick={close}>Contact <ArrowUpRight /></Link>
    </div>
  </header>;
}
