import Hero from "@/components/Hero";
import ProfessionalHighlights from "@/components/ProfessionalHighlights";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Credentials from "@/components/Credentials";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <Hero />
    <div className="wrap">
      <ProfessionalHighlights />
      <Experience />
      <Projects />
      <Skills />
      <Research />
      <Credentials />
      <Timeline />
      <Contact />
    </div>
  </>;
}
