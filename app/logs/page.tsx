import ArticleBrowser from "@/components/ArticleBrowser";
import Link from "next/link";
import { getSortedLogsData } from "@/lib/markdown";

export const metadata = {
  title: "Engineering writing | Mohd Arshad",
  description: "Notes on backend engineering and applied AI by Mohd Arshad.",
  alternates: { canonical: "/logs" },
};

export default function LogsIndex() {
  return <div className="reader">
    <Link href="/">← Home</Link>
    <p className="eyebrow">System logs</p>
    <h1>Engineering writing</h1>
    <ArticleBrowser posts={getSortedLogsData()} />
  </div>;
}
