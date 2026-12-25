import { ImageResponse } from "next/og";

export function shareImage(label: string, title: string) {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex",
    flexDirection: "column", justifyContent: "center", padding: 94, background: "#080f1d", color: "white" }}>
    <span style={{ color: "#60e8f6", fontSize: 36 }}>Arshad_OS / {label}</span>
    <span style={{ fontSize: title.length > 32 ? 68 : 93, marginTop: 32 }}>{title}</span>
    <span style={{ marginTop: 40, fontSize: 32 }}>Mohd Arshad · Backend & AI Systems</span>
  </div>);
}
