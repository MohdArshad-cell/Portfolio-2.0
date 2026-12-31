import LabPreview from "@/components/LabPreview";
import LatestLogs from "@/components/LatestLogs";
import Hero from "@/components/Hero";
import ProfessionalHighlights from "@/components/ProfessionalHighlights";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export const revalidate = 3600;
export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <Hero />
    <div className="wrap">
      <ProfessionalHighlights />
      <Experience />
      <Projects />
      <LabPreview />
      <Skills />
      <Research />
      <LatestLogs />
      <Timeline />
      <Contact />
    </div>
  </>;
}
