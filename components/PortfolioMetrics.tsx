"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { demoEvents, visitEvents } from "@/lib/metrics";

function blocked() {
  return navigator.doNotTrack === "1" ||
    (navigator as Navigator & {globalPrivacyControl?: boolean}).globalPrivacyControl === true;
}

function count(event: string | undefined) {
  if (!event || blocked()) return;
  void fetch("/api/metrics", {
    method: "POST",
    headers: { "X-Portfolio-Event": event },
    credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
  }).catch(() => undefined);
}

export default function PortfolioMetrics() {
  const pathname = usePathname();
  const [enabled, enable] = useState(false);
  const [restricted, restrict] = useState(false);
  const previous = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    if (previous.current !== pathname) count(visitEvents.get(pathname));
    previous.current = pathname;
    function activate(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const target = e.target.closest("a")?.getAttribute("href");
      if (target) count(target === profile.resume ? "resume" : demoEvents.get(target));
    }
    function resume() { count("resume"); }
    document.addEventListener("click", activate, true);
    window.addEventListener("portfolio-resume", resume);
    return () => {
      document.removeEventListener("click", activate, true);
      window.removeEventListener("portfolio-resume", resume);
    };
  }, [enabled, pathname]);

  return <aside className="wrap metrics">
    <label><input type="checkbox" checked={enabled} disabled={restricted} onChange={e => {
      if (blocked()) restrict(true);
      else enable(e.target.checked);
    }}/> Allow anonymous counts during this visit</label>
    <p>{restricted ? "Your browser privacy setting blocks counting." :
      "Count case study views, live demo clicks and résumé clicks. Only event names are sent. Refreshing turns this off."}</p>
  </aside>;
}
