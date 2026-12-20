import Link from "next/link";
import { cv, section, ui, type Lang } from "@/lib/content";
import { LangLink, Nav } from "./Bits";

export function Header({ lang, other }: { lang: Lang; other: string }) {
  const t = ui[lang], h = `/${lang}`;
  return (
    <header className="beam">
      <a className="skip" href="#main">{t.skip}</a>
      <Link href={h} className="name">Mohamed Amine El Gaouej</Link>
      <Nav label={lang === "fr" ? "Principale" : "Main"} open={t.menu} close={t.close}>
        <Link href={`${h}#${section[lang]}`}>{t.nav.projects}</Link>
        <Link href={`${h}#${lang === "fr" ? "competences" : "skills"}`}>{t.nav.skills}</Link>
        <Link href={`${h}#${lang === "fr" ? "parcours" : "background"}`}>{t.nav.path}</Link>
        <Link href={`${h}#contact`}>{t.nav.contact}</Link>
      </Nav>
      <div className="tools">
        <a href={cv[lang]} className="cv">{t.cv}</a>
        <LangLink href={other} lang={lang === "fr" ? "en" : "fr"} label={t.other}>{t.otherShort}</LangLink>
      </div>
    </header>
  );
}
export function Footer({ lang }: { lang: Lang }) {
  return <footer className="foot"><p>© 2026 Mohamed Amine El Gaouej</p><p>{ui[lang].foot}</p></footer>;
}
