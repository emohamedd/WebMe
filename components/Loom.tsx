"use client";
import { useEffect, useRef, useState } from "react";
import type { Bolt, LoomApi } from "@/lib/loom";

/** Hangs the cloth. Without WebGL, the still images stay in place. */
export function Loom({ pause, play }: { pause: string; play: string }) {
  const api = useRef<LoomApi | null>(null);
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  const stillRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const wide = matchMedia("(min-width: 1000px) and (min-height: 560px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    stillRef.current = calm.matches; setStill(calm.matches);
    let word = new URLSearchParams(location.search).get("pour") ?? "", dead = false, run = 0;

    const start = async () => {
      const id = ++run;
      api.current?.destroy(); api.current = null; setOn(false);
      root.classList.remove("loom-on", "loom-fixed");
      const { createLoom } = await import("@/lib/loom");
      await document.fonts.ready;
      if (dead || id !== run) return;
      const fixed = wide.matches;
      const all = [...document.querySelectorAll<HTMLElement>("[data-cloth]")];
      const bolts: Bolt[] = (fixed ? all : all.slice(0, 1)).map((el) => {
        const [tex, mode, c1, c2, band] = el.dataset.cloth!.split("|");
        return { el, tex: tex || null, mode: Number(mode) as Bolt["mode"], c1, c2, band: band === "1" };
      });
      const host = fixed ? document.getElementById("stage")! : document.querySelector<HTMLElement>("[data-cloth] .slot")!;
      api.current = createLoom({
        fixed, host, bolts, still: stillRef.current,
        onReady: () => { root.classList.add("loom-on"); if (fixed) root.classList.add("loom-fixed"); setOn(true); },
        onFail: () => { root.classList.remove("loom-on", "loom-fixed"); setOn(false); },
      });
      if (word) api.current?.weave(word);
    };
    const onWeave = (e: Event) => { word = (e as CustomEvent<string>).detail; api.current?.weave(word); };
    window.addEventListener("weave", onWeave);
    wide.addEventListener("change", start);
    start();
    return () => { dead = true; window.removeEventListener("weave", onWeave); wide.removeEventListener("change", start); api.current?.destroy(); api.current = null; root.classList.remove("loom-on", "loom-fixed"); };
  }, []);

  useEffect(() => { document.documentElement.classList.toggle("loom-still", still); }, [still]);

  return (
    <>
      <div id="stage" />
      {on && (
        <button type="button" className="freeze" onClick={() => { stillRef.current = !still; setStill(!still); api.current?.pause(!still); }}>
          {still ? play : pause}
        </button>
      )}
    </>
  );
}
