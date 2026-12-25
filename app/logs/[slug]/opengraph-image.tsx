import { getLogData } from "@/lib/markdown";
import { shareImage } from "@/lib/share";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return shareImage("Engineering writing", (await getLogData((await params).slug)).title);
}
