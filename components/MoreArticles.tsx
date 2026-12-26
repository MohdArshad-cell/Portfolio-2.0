"use client";
import { useControls } from "./ViewModeProvider";

export default function MoreArticles({count, children}: {count: number; children: React.ReactNode}) {
  const { developer } = useControls();
  return <details open={developer}>
    <summary>More articles ({count})</summary>
    {children}
  </details>;
}
