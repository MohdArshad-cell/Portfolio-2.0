import SectionTitle from "./SectionTitle";
import Link from "next/link";
import { labs } from "@/data/labs";

export function Experiments({preview = false}: {preview?: boolean}) {
  return <div className="experiments">{(preview ? labs.slice(0,2) : labs).map(lab =>
    <Link key={lab.id} href={"/lab/" + lab.id} prefetch={false} className="bench">
      <span className="eyebrow">{lab.title} ↗</span>
      <h3>{lab.question}</h3>
      <p className="dev-only">{lab.detail}</p>
    </Link>)}</div>;
}

export default function LabPreview() {
  return <section className="block-section" id="lab">
    <SectionTitle index="04" label="Interactive simulations" title="System design lab" />
    <Experiments preview />
    <div className="actions"><Link className="text-link" href="/lab">Explore all {labs.length} experiments →</Link>
      <Link className="text-link" href="/decisions">Engineering decisions →</Link>
    </div>
  </section>;
}
