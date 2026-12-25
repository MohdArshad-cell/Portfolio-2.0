import { ArrowUpRight } from "lucide-react";
import { clients } from "@/data/clients";
import SectionTitle from "./SectionTitle";

export default function ClientWork() {
  return <section id="clients" className="block-section">
    <SectionTitle index="04" label="Delivery" title="Client work" />
    <div className="additional">{clients.map(client =>
      <article key={client.name} className="project">
        <div className="project-copy">
          <p className="eyebrow">Client work</p>
          <h3>{client.name}</h3><p>{client.description}</p>
          <ul className="tags">{client.stack.map(t => <li key={t}>{t}</li>)}</ul>
          <div className="actions">
            {client.website && <a className="text-link" href={client.website}>View website <ArrowUpRight /></a>}
            <a className="text-link" href={client.source}>GitHub <ArrowUpRight /></a>
          </div>
        </div>
      </article>)}</div>
  </section>;
}
