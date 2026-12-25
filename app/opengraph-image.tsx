import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 100, background: "#080f1d", color: "white", width: "100%", height: "100%" }}>
    <span style={{ fontSize: 34, color: "#60efff" }}>Arshad_OS</span>
    <span style={{ fontSize: 112 }}>{profile.name}</span>
    <span style={{ fontSize: 42 }}>{profile.role}</span>
  </div>);
}
