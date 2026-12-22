import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/Card";
import { Footer, Header } from "@/components/Shell";
import { jsonLd, langs, personId, projects, section, site, ui, type Lang } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => projects.map((p) => ({ lang, section: section[lang], slug: p.slug })));
type P = { params: Promise<{ lang: string; section: string; slug: string }> };
const silk: Record<string, string> = { "dar-yemma": "dar" };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const img = { url: p.shots[0].src, width: p.shots[0].w, height: p.shots[0].h, alt: p.shots[0].alt[lang] };
  return {
    title: p.name, description: p.line[lang],
    alternates: { canonical: `/${lang}/${section[lang]}/${slug}`, languages: { fr: `/fr/projets/${slug}`, en: `/en/projects/${slug}`, "x-default": `/fr/projets/${slug}` } },
    openGraph: { type: "article", siteName: "Amine El Gaouej", title: p.name, description: p.line[lang], url: `/${lang}/${section[lang]}/${slug}`, images: [img] },
    twitter: { card: "summary_large_image", title: p.name, description: p.line[lang], images: [p.shots[0].src] },
  };
}

export default async function Study({ params }: P) {
  const { lang, section: s, slug } = (await params) as { lang: Lang; section: string; slug: string };
  const i = projects.findIndex((x) => x.slug === slug), p = projects[i];
  if (!p || s !== section[lang]) notFound();
  const t = ui[lang], o: Lang = lang === "fr" ? "en" : "fr", n = projects[(i + 1) % projects.length];
  const url = `${site}/${lang}/${s}/${slug}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": `${url}#work`, url, name: p.name, headline: p.line[lang], description: p.text[lang], inLanguage: lang, image: `${site}${p.shots[0].src}`, author: { "@type": "Person", "@id": personId, name: "Amine El Gaouej", url: `${site}/` } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Amine El Gaouej", item: `${site}/${lang}` }, { "@type": "ListItem", position: 2, name: p.name, item: url }] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <Header lang={lang} other={`/${o}/${section[o]}/${slug}`} />
      <main id="main" className="study" style={{ "--g": p.ground, "--k": p.ink } as React.CSSProperties}>
        <div className="top">
          <div>
            <p><Link href={`/${lang}#${p.slug}`}>{t.back}</Link></p>
            <Card text={p.name} />
            <h1>{p.name}</h1>
            <p className="lede">{p.line[lang]}</p>
            <dl>
              <div><dt>{t.role}</dt><dd>{p.role[lang]}</dd></div>
              <div><dt>{t.when}</dt><dd>{p.when[lang]}</dd></div>
              <div><dt>{t.tech}</dt><dd>{p.stack}</dd></div>
              {p.links.length > 0 && <div><dt>{t.links}</dt><dd>{p.links.map((l) => <a key={l.href} href={l.href}>{l.label[lang]}</a>)}</dd></div>}
            </dl>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="silk" src={`/soie/${silk[slug] ?? slug}.webp`} alt="" width={880} height={1100} fetchPriority="high" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a className="big" href={p.shots[0].src} aria-label={`${t.shot}, ${p.shots[0].alt[lang]}`}><img src={p.shots[0].src} alt={p.shots[0].alt[lang]} width={p.shots[0].w} height={p.shots[0].h} /></a>
        <div className="words">
          {p.study.map((x) => <section key={x.title.en}><h2>{x.title[lang]}</h2><div>{x.body.map((b) => <p key={b.en}>{b[lang]}</p>)}</div></section>)}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a className="big" href={p.shots[1].src} aria-label={`${t.shot}, ${p.shots[1].alt[lang]}`}><img src={p.shots[1].src} alt={p.shots[1].alt[lang]} width={p.shots[1].w} height={p.shots[1].h} loading="lazy" /></a>
      </main>
      <nav aria-label={t.next}><Link className="nextp" href={`/${lang}/${s}/${n.slug}`} style={{ "--g": n.ground, "--k": n.ink } as React.CSSProperties}>
        <span>{t.next}</span><strong>{n.name}</strong><span>{n.line[lang]}</span>
      </Link></nav>
      <Footer lang={lang} />
    </>
  );
}
