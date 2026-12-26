"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Panel = "palette" | "assistant" | null;
interface Controls {
  developer: boolean;
  switchMode: () => void;
  panel: Panel;
  show: (panel: Panel) => void;
}
const Context = createContext<Controls>({
  developer: false, switchMode: () => {}, panel: null, show: () => {},
});
export const useControls = () => useContext(Context);

export default function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [developer, setDeveloper] = useState(false);
  const [panel, show] = useState<Panel>(null);
  const path = usePathname();

  useEffect(() => {
    function readMode() {
      const mode = new URL(location.href).searchParams.get("view");
      if (mode === "developer" || mode === "recruiter") {
        setDeveloper(mode === "developer");
        try { localStorage.setItem("portfolio-view", mode); } catch {}
      } else {
        try { setDeveloper(localStorage.getItem("portfolio-view") === "developer"); } catch {}
      }
    }
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!event.repeat) show(previous => previous === "palette" ? null : "palette");
      }
    }
    readMode();
    window.addEventListener("popstate", readMode);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", readMode);
      window.removeEventListener("keydown", onKey);
    };
  }, [path]);

  function switchMode() {
    const url = new URL(location.href);
    const mode = developer ? "recruiter" : "developer";
    url.searchParams.set("view", mode);
    history.replaceState(null, "", url);
    try { localStorage.setItem("portfolio-view", mode); } catch {}
    setDeveloper(!developer);
  }

  return <Context.Provider value={{ developer, switchMode, panel, show }}>
    <div data-view={developer ? "developer" : "recruiter"}>{children}</div>
  </Context.Provider>;
}
