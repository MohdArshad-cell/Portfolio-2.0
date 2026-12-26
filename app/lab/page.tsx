import { Experiments } from "@/components/LabPreview";

export const metadata = { title: "System design lab", alternates: { canonical: "/lab" } };
export default function Lab() {
  return <div className="reader">
    <p className="eyebrow">Educational simulations</p>
    <h1>System design lab</h1>
    <p>Explore seven design decisions with small, reproducible examples in your browser.</p>
    <Experiments />
  </div>;
}
