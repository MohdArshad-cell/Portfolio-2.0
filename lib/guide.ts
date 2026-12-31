import { experience, research } from "@/data/profile";
import { getProject } from "@/data/projects";
import { actions } from "./assistant";

const project = (id: string) => ({label: getProject(id)!.title, href: "/project/" + id});
const benchmarks = {label: "Measured benchmarks", href: "/benchmarks"};
const decisions = {label: "Engineering decisions", href: "/decisions"};

export const prompts = [
  "Which Java project should I start with?", "How does FlashTix prevent double booking?",
  "Which projects demonstrate distributed systems?", "Which projects use Kafka?",
  "What did Arshad contribute at HireEase?", "What AI experience does Arshad have?",
  "Show me measured benchmarks", `Who wrote ${research.name}?`, "Open résumé",
];

export function guide(query: string) {
  const q = query.toLowerCase().replace(/[?.!]+$/, "").trim();
  if (/\bjava\b/.test(q) && /strongest|best|start with|recommend/.test(q))
    return {text: "I’d start with FlashTix for Java concurrency. Follow a contested seat through a Redis lease and JPA version check, then inspect the concurrency test. For event-driven Java, see SentinelLedger.",
      links:[project("flashtix"),project("sentinelledger")]};
  if (q.includes("flashtix") && /double.book|concurrency|lock|oversell/.test(q))
    return {text: "FlashTix takes a temporary Redis lock per ticket. A JPA version check stops an outdated write at commit if the lease expires. A conditional Lua script releases the lock only if the caller still owns it.",
      links:[project("flashtix"),{label:"Compare locking strategies",href:"/decisions#locking"}]};
  if (/which projects use kafka|projects using kafka/.test(q))
    return {text:"Kafka carries payment events in SentinelLedger and buffers notification work for StreamFlow.", links:[project("sentinelledger"), project("streamflow")]};
  if (/which (backend systems|projects .*distributed systems)|show .*distributed systems/.test(q))
    return {text:"SentinelLedger coordinates a payment across four services. StreamFlow separates notification intake from persistence. GateFlow applies a shared quota across application instances.",links:[project("sentinelledger"),project("streamflow"),project("gateflow")]};
  if (q.includes("hireease") && /contribut|what did|responsibilit/.test(q))
    return {text:experience[0].points.join(" "),links:[actions.experience]};
  if (q.includes("what ai experience"))
    return {text:"Arshad built a Gemini résumé pipeline at HireEase. Career Catalyst turns structured drafts into PDFs, and FusionRAG combines keyword and semantic retrieval.",links:[actions.experience,project("careercatalyst"),project("fusionrag")]};
  if (/geosentin[ae]l|research paper/.test(q) && /present|author|wrote|written/.test(q))
    return {text:`${research.author} wrote the paper and presented it at ${research.conference}.`, links:[actions.research]};
  if (/^(show me |show |open )?(measured )?benchmarks?$/.test(q))
    return {text:"The published tests cover ranking and cache lookups in FusionRAG and circuit breaker recovery in EventPulse. The measurements use isolated components on localhost.", links:[benchmarks,project("fusionrag"),project("eventpulse")]};
  if (/^(open )?(engineering )?decisions$/.test(q))
    return {text:"Compare storage, locking, service boundaries, messaging and search design.", links:[decisions]};
  return null;
}
