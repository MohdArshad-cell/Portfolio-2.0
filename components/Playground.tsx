"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { advance, defaults, initial, route } from "@/lib/simulations/architecture";
import StackArt from "./StackArt";

export default function Playground() {
  const modal = useRef<HTMLDialogElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [load, set] = useState(defaults);
  const [state, update] = useState(initial);
  const [open, show] = useState(false);
  const [paused, pause] = useState(false);
  const { rejected, hits, writes } = route(load);
  const tick = () => update(s => advance(s, load));

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const node = root.current!;
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute("data-away", !entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open || paused) return;
    const timer = setInterval(() => update(s => advance(s, load)), 1000);
    return () => clearInterval(timer);
  }, [open, paused, load]);

  const controls = <button className="icon" aria-label={paused ? "Play simulation" : "Pause simulation"} onClick={() => pause(!paused)}>
    {paused ? <Play size={16}/> : <Pause size={16}/>}
  </button>;
  const diagram = <StackArt load={load} blocked={load.databaseDown || state.cooldown > 0} paused={paused}/>;
  return <div id="playground" className="playground" ref={root}>
    {open ? <div className="map-placeholder"/> : diagram}
    <div className="map-controls">
      <button onClick={() => { show(true); modal.current?.showModal(); }} aria-haspopup="dialog">
        <SlidersHorizontal size={16}/> Architecture playground
      </button>
      {controls}
    </div>
    <dialog className="simulator" ref={modal} aria-labelledby="sandbox-title" onClose={() => show(false)}>
      {open && <>
        <div className="between">
          <div><span className="eyebrow">Browser simulation · {state.second}s</span>
          <h2 id="sandbox-title">Architecture playground</h2></div>
          <button autoFocus className="icon" aria-label="Close playground" onClick={() => modal.current?.close()}><X/></button>
        </div>
        <div className="sandbox-grid">
          <div>{diagram}
            <div className="actions">
              {controls}
              <button className="btn small" onClick={() => { pause(true); tick(); }}>Step 1s</button>
              <button className="btn small" onClick={() => {set(defaults); update(initial); pause(false);}}><RotateCcw/> Reset</button>
            </div>
          </div>
          <div className="bench">
            <label>Incoming requests <strong>{load.traffic}/s</strong>
              <input type="range" min="10" max="180" step="10" value={load.traffic} onChange={e => set({...load, traffic: +e.target.value})}/>
            </label>
            <div className="actions">
              <button className="btn small" aria-pressed={load.serviceDown} onClick={() => set({...load, serviceDown: !load.serviceDown})}>
                {load.serviceDown ? "Restore" : "Disable"} service B</button>
              <button className="btn small" aria-pressed={load.databaseDown} onClick={() => set({...load, databaseDown: !load.databaseDown})}>
                {load.databaseDown ? "Restore" : "Fail"} database</button>
            </div>
            <p>{hits} cache reads/s · {writes} writes/s · {rejected} rejected/s</p>
            <dl className="readout">
              {[["Queued",state.pending],["Last commit",state.committed],["Retries",state.retries],
                ["Circuit",state.cooldown ? "Open · "+state.cooldown+"s" : state.failures>=3 ? "Probe" : "Closed"]].map(([label,n]) =>
                <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
            </dl>
            <p role="status">{state.event}</p>
          </div>
        </div>
        <p className="meta">Each service accepts 60 requests/s. Redis serves 40% of accepted requests. The consumer commits up to 90 writes/s. After three failed batches it waits three seconds before retrying. All rates are illustrative.</p>
      </>}
    </dialog>
  </div>;
}
