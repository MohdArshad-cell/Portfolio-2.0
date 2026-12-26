import RequestFlow from "./RequestFlow";
import { ArrowDownRight, Download, Github, MapPin } from "lucide-react";
import { profile, experience } from "@/data/profile";
import StackArt from "./StackArt";

export default function Hero() {
  return <section id="about" className="hero">
    <div className="wrap hero-inner">
      <div className="intro">
        <div className="byline"><a href="#experience"><i />Currently at {experience[0].company}</a>
          <span><MapPin size={14} />{profile.location}</span></div>
        <h1>Mohd <span>Arshad</span></h1>
        <p className="role">{profile.role}</p>
        <p className="bio">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">View projects <ArrowDownRight /></a>
          <a className="btn" download href={profile.resume}><Download />Download résumé</a>
          <a className="btn github" aria-label="GitHub profile" href={profile.github}><Github /></a>
        </div>
        <RequestFlow />
      </div>
      <StackArt />
    </div>
  </section>;
}
