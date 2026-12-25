"use client";
import { useEffect } from "react";

export default function CodeControls() {
  useEffect(() => {
    const controls = Array.from(document.querySelectorAll<HTMLElement>(".article-body pre > code")).map(code => {
      const bar = document.createElement("div");
      bar.className = "code-tools between";
      bar.textContent = code.className.replace("language-", "") || "Example";
      const button = document.createElement("button");
      button.textContent = "Copy code";
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || "");
          button.textContent = "Copied";
        } catch {
          button.textContent = "Select code to copy";
        }
      };
      bar.append(button);
      code.parentElement?.before(bar);
      return bar;
    });
    return () => controls.forEach(bar => bar.remove());
  }, []);
  return null;
}
