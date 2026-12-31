import { Award } from "lucide-react";
import { credentials } from "@/data/profile";

export default function Credentials() {
  return <section id="credentials" className="credentials">
    <h3>Certifications</h3>
    <ul className="certs">{credentials.map(c => <li key={c.title}>
      <Award size={21} className="accent" /><strong>{c.title}</strong>
      {c.issued && <span className="meta">{c.issued}</span>}
    </li>)}</ul>
  </section>;
}
