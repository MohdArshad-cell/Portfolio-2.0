"use client";

import dynamic from "next/dynamic";
import { TerminalSquare } from "lucide-react";
import { useControls } from "./ViewModeProvider";
import type { PostLink } from "./CommandPalette";

const Terminal = dynamic(() => import("./Terminal"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function TerminalWrapper({ posts }: { posts: PostLink[] }) {
  const { panel, show } = useControls();
  return <>
    <button className="ask" onClick={() => show("assistant")} aria-label="Ask AI" aria-haspopup="dialog">
      <TerminalSquare size={18} /><span>Ask AI</span>
    </button>
    {panel === "assistant" && <Terminal posts={posts} onClose={() => show(null)} />}
    {panel === "palette" && <CommandPalette posts={posts}/>}
  </>;
}
