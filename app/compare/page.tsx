import Link from "next/link";
import Comparison from "./Comparison";

export const metadata = {
  title: "Compare a job description | Mohd Arshad",
  description: "Check role requirements against Mohd Arshad’s published projects and experience in your browser.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return <article className="reader compare">
    <Link href="/#experience">← Professional experience</Link>
    <p className="eyebrow">For recruiters</p>
    <h1>Compare a job description</h1>
    <p className="lead">Find the projects and roles that support each requirement.</p>
    <Comparison />
    <Link href="/#projects">Browse all projects →</Link>
  </article>;
}
