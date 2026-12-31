import RequestFlow from "./RequestFlow";
import { ArrowDownRight, Download, Github, MapPin } from "lucide-react";
import { profile, experience } from "@/data/profile";
import Playground from "./Playground";

export default function Hero() {
  return <section id="about" className="hero" aria-label="01 / Introduction">
    <div className="wrap hero-inner">
      <div className="intro">
        <div className="byline"><span className="hero-number">01 / About</span><a href="#experience"><i /><span className="job-status">Currently at</span> {experience[0].company}</a>
          <span><MapPin size={14} />{profile.location}</span></div>
        <h1>Mohd <span>Arshad</span></h1>
        <p className="role">{profile.role}</p>
        <p className="bio">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">View projects <ArrowDownRight /></a>
          <a className="btn" download href={profile.resume}><Download />Download résumé</a>
          <a className="btn github" aria-label="GitHub profile" href={profile.github}><Github /><span>GitHub</span></a>
        </div>
        <RequestFlow />
      </div>
      <Playground />
    </div>
  </section>;
}
