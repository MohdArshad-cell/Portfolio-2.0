import Link from "next/link";
import { notFound } from "next/navigation";
import { labs } from "@/data/labs";
import FlashTix from "@/components/lab/FlashTix";
import FusionRAG from "@/components/lab/FusionRAG";

type Props = { params: Promise<{id: string}> };
export const generateStaticParams = () => labs.map(({id}) => ({id}));

async function experiment({params}: Props) {
  const {id} = await params;
  return labs.find(l => l.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const lab = await experiment(props);
  return { title: lab.title + " simulation", description: lab.question, alternates: { canonical: "/lab/" + lab.id } };
}
export default async function Simulation(props: Props) {
  const lab = await experiment(props);
  return <article className="reader">
    <Link href="/lab">← System design lab</Link>
    <p className="eyebrow">Educational simulation</p>
    <h1>{lab.title}</h1>
    <p className="lead">{lab.question}</p>
    <p>{lab.detail} Inputs and results are modeled locally. They do not measure production performance.</p>
    {lab.id === "flashtix" ? <FlashTix /> : <FusionRAG />}
    <Link className="text-link" href={"/project/" + lab.id}>Read the {lab.title} case study →</Link>
  </article>;
}
