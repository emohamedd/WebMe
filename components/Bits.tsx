"use client";
import { useEffect, useRef, useState } from "react";

/** Greets the company named in ?pour= */
export function Hello({ hello, text }: { hello: string; text: string }) {
  const [who, setWho] = useState("");
  useEffect(() => { setWho((new URLSearchParams(location.search).get("pour") ?? "").trim().slice(0, 28)); }, []);
  return who ? <p className="hello"><strong>{hello} {who}.</strong> {text}</p> : null;
}

export function Weave({ label, hint, placeholder }: { label: string; hint: string; placeholder: string }) {
  const [v, setV] = useState("");
  useEffect(() => { setV((new URLSearchParams(location.search).get("pour") ?? "").slice(0, 28)); }, []);
  return (
    <div className="weave">
      <label htmlFor="weave">{label}</label>
      <input id="weave" value={v} maxLength={28} placeholder={placeholder} autoComplete="organization" aria-describedby="weave-hint"
        onChange={(e) => { setV(e.target.value); window.dispatchEvent(new CustomEvent("weave", { detail: e.target.value })); }} />
      <p id="weave-hint">{hint}</p>
    </div>
  );
}

export function Copy({ text, label, done }: { text: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <button type="button" className="plain" aria-live="polite" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setOk(true); clearTimeout(t.current); t.current = setTimeout(() => setOk(false), 2400); } catch { /* the address is written next to the button */ }
    }}>{ok ? done : label}</button>
  );
}

/** Language link that keeps the place in the page and the woven name. */
export function LangLink({ href, lang, children, label }: { href: string; lang: string; children: React.ReactNode; label: string }) {
  return (
    <a href={href} hrefLang={lang} lang={lang} aria-label={label} className="lang" onClick={(e) => {
      e.preventDefault();
      document.cookie = `lang=${lang};path=/;max-age=31536000;samesite=lax`;
      location.href = href + location.search + location.hash;
    }}>{children}</a>
  );
}

/** Section links: a row on large screens, a button that opens them on phones. */
export function Nav({ label, open, close, children }: { label: string; open: string; close: string; children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  /* The router skips Back when the entry came from a plain "#" link, such as the skip link. */
  useEffect(() => {
    const here = location.pathname;
    const onPop = (e: PopStateEvent) => { if (!e.state && location.pathname !== here) location.reload(); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return (
    <nav aria-label={label} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOn(false); }}
      onKeyDown={(e) => { if (e.key === "Escape" && on) { setOn(false); btn.current?.focus(); } }}>
      <button ref={btn} type="button" aria-expanded={on} aria-controls="nav" onClick={() => setOn(!on)}>{on ? close : open}</button>
      <div id="nav" className={on ? "open" : undefined}>{children}</div>
    </nav>
  );
}
