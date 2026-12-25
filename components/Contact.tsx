"use client";
import Link from "next/link";
import { useState } from "react";
import { Copy, Mail, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Email copied.");
    } catch {
      setMessage("Select the email address above and copy it manually.");
    }
  }
  return <footer id="contact" className="block-section">
    <SectionTitle index="07" label="Contact" title="Get in touch" />
    <p>{profile.invitation}</p>
    <p className="email">{profile.email}</p>
    <div className="actions">
      <a className="btn primary" href={"mailto:" + profile.email}><Mail />Email me</a>
      <button className="btn" onClick={copy}><Copy />Copy email</button>
    </div>
    <p role="status">{message}</p>
    <div className="foot">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a>
      <a href={profile.resume}>Résumé</a><Link href="/logs">Writing</Link>
      <a href="#about" className="text-link">Top <ArrowUp /></a>
    </div>
  </footer>;
}
