import { Database, Layers, Network, Server, Workflow } from "lucide-react";
import type { Load } from "@/lib/simulations/architecture";

const units = [
  [310, 64, "API gateway", Network, "#5df4ff"],
  [156, 151, "Service A", Server, "#47d6ff"],
  [464, 151, "Service B", Server, "#47d6ff"],
  [156, 278, "Redis", Layers, "#52efbe"],
  [464, 278, "Kafka", Workflow, "#b999ff"],
  [310, 364, "PostgreSQL", Database, "#8d9bff"],
] as const;

const edges = [
  "M310 64 L156 151", "M310 64 L464 151",
  "M156 151 L156 278", "M464 151 L464 278",
  "M156 151 L385 278 L464 278", "M464 151 L235 278 L156 278",
  "M464 278 L310 364",
];

export default function StackArt({ load, blocked, paused }: {load: Load; blocked: boolean; paused: boolean}) {
  return <svg viewBox="0 0 620 436" fill="none" className="system-map" data-paused={paused}
    role="img" aria-label={"Simulated API gateway routing to " + (load.serviceDown ? "service A" : "services A and B") +
      ", Redis for reads and Kafka for writes. PostgreSQL " + (blocked ? "unavailable." : "online.")}>
    <defs>
      <pattern id="mesh" width="72" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 0L72 40M72 0L0 40" stroke="currentColor" opacity=".15"/>
        <circle cx="36" cy="20" r="1.35" fill="currentColor" opacity=".42"/>
      </pattern>
      <radialGradient id="fade"><stop offset=".5" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="vignette"><rect width="620" height="436" fill="url(#fade)"/></mask>
      <linearGradient id="tile" x2=".75" y2="1">
        <stop stopColor="#263d5d"/><stop offset=".54" stopColor="#0b1931"/><stop offset="1" stopColor="#163456"/>
      </linearGradient>
      <path id="diamond" d="M-7 -36Q0 -40 7 -36L61 -6Q72 0 61 6L7 36Q0 40 -7 36L-61 6Q-72 0 -61 -6Z"/>
    </defs>
    <g mask="url(#vignette)">
      <rect width="620" height="436" fill="url(#mesh)"/>
      {[-1,1].map(s => <g key={s} transform={`translate(310 0) scale(${s} 1)`}>
        {Array.from({length: 8}, (_, i) => <path key={i} transform={`translate(0 ${i*8})`}
          d="M0 329 L-110 268H-176L-310 194M-310 193L-200 132H-131L0 59" stroke="#599fff" opacity=".26"/>)}
      </g>)}
    </g>
    {edges.map((d,i) => {
      const off = (load.serviceDown && [1,3,5].includes(i)) || (i===6 && blocked);
      return <g key={i} stroke={off ? "#ff8087" : i===6 ? "#ac91ff" : "#32c9fa"}>
        <path d={d} strokeWidth="7" opacity=".1"/>
        <path d={d} strokeWidth="1.6" opacity=".7" strokeDasharray={off ? "4 6" : undefined}/>
        {!off && <path d={d} className="packet" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 70"
          style={{animationDuration: (90/load.traffic) + "s"}}/>}
      </g>;
    })}
    {units.map(([x,y,name,Icon,tint],i) => {
      const off = (i===2 && load.serviceDown) || (i===5 && blocked);
      const color = off ? "#ff8087" : tint;
      const left = x===156 || i===5;
      const offset = left ? -1 : 1;
      const labelX = (i===5 ? 82 : 44) * offset;
      const labelY = i===5 ? 10 : -46;
      return <g key={name} transform={`translate(${x} ${y})`}>
        <ellipse cy="13" rx="118" ry="70" fill="url(#fade)" opacity=".045"/>
        <g stroke={color} strokeWidth="1.5">
          {[17,10,4].map(depth => <use key={depth} href="#diamond" y={depth} fill="#071225" strokeOpacity={depth===10 ? 1 : .55}/>)}
          <use href="#diamond" fill="url(#tile)" style={{filter: "drop-shadow(0 3px 9px "+color+"55)"}}/>
          <use href="#diamond" transform="scale(.83)" strokeOpacity=".35"/>
          <path d="M-48 7l40 22q8 4 16 0l40-22" strokeWidth="2.5" opacity=".75"/>
          {[12,20,28].map(dx => <path d={`M${dx} ${49-dx*.55}v3`} key={dx} strokeWidth="3"/>)}
        </g>
        <Icon x="-18" y="-20" size={36} color={color} strokeWidth={1.85}/>
        <path d={i===5 ? "M-54 5l-26 14h-100" : `M${offset*32} -22l${offset*24} -15h${offset*78}`} stroke="currentColor" opacity=".62"/>
        <circle cx={i===5 ? -54 : offset*32} cy={i===5 ? 5 : -22} r="3.2" fill={color}/>
        <text x={labelX} y={labelY} textAnchor={left ? "end" : "start"} fill="var(--ink)" fontSize="16" fontWeight="550">{name}</text>
        {off && <text className="offline" x={i===5 ? -82 : offset*70} y={i===5 ? 40 : -14} fill="var(--danger)" textAnchor={left ? "end" : "start"} fontSize="14">OFFLINE</text>}
      </g>;
    })}
  </svg>;
}
