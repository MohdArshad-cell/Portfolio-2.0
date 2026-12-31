import Link from "next/link";
import { Experiments } from "@/components/LabPreview";

export const metadata = { title: "System design lab | Mohd Arshad", description: "Try seven interactive simulations of distributed systems, concurrent bookings, API limits and AI retrieval.", alternates: { canonical: "/lab" } };
export default function Lab() {
  return <div className="reader">
    <p className="eyebrow">Educational simulations</p>
    <h1>System design lab</h1>
    <p>Explore seven design decisions with small, reproducible examples in your browser.</p>
    <div className="actions"><Link href="/#playground">Architecture playground ↗</Link><Link href="/decisions">Engineering decisions ↗</Link><Link href="/benchmarks">Measured benchmarks ↗</Link></div>
    <Experiments />
  </div>;
}
