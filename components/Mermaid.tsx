"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

export default function Mermaid({ chart, projectId }: { chart: string; projectId: string }) {
  const host = useRef<HTMLDivElement>(null);
  const id = "chart" + useId().replace(/[^a-z0-9]/gi, "");
  const [scale, setScale] = useState(1);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = host.current!;
    let cancelled = false;
    const observer = new IntersectionObserver(async entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      try {
        const { default: mermaid } = await import("mermaid");
        if (cancelled) return;
        mermaid.initialize({ startOnLoad: false, theme: "dark", securityLevel: "strict" });
        const { svg } = await mermaid.render(id, chart);
        if (!cancelled) node.innerHTML = svg;
      } catch {
        if (!cancelled) setFailed(true);
      }
    }, { rootMargin: "250px" });
    observer.observe(node);
    return () => { cancelled = true; observer.disconnect(); };
  }, [chart, id]);

  const fallback = "/asset/" + projectId + "-flow.png";
  if (failed) return <a href={fallback}>
    <Image src={fallback} width={860} height={600} unoptimized style={{ height: "auto" }} alt="Open static architecture diagram" />
  </a>;
  return <div className="diagram">
    <div className="actions">
      <button className="btn small" onClick={() => setScale(Math.max(1, scale - 0.5))} disabled={scale === 1} aria-label="Zoom out">−</button>
      <span>{scale * 100}%</span>
      <button className="btn small" onClick={() => setScale(Math.min(3, scale + 0.5))} disabled={scale === 3} aria-label="Zoom in">+</button>
    </div>
    <div className="chart-scroll" tabIndex={0} role="region" aria-label="Architecture diagram">
      <div ref={host} style={{ width: scale * 100 + "%" }}>Loading diagram…</div>
    </div>
  </div>;
}
