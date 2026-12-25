import { Award } from "lucide-react";
import { credentials } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Credentials() {
  return <section id="credentials" className="block-section">
    <SectionTitle index="06" label="Credentials" title="Certifications" />
    <ul className="certs">{credentials.map(c => <li key={c.title}>
      <Award size={21} className="accent" /><strong>{c.title}</strong>
      {c.issued && <span className="meta">{c.issued}</span>}
    </li>)}</ul>
  </section>;
}
