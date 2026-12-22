import Link from "next/link";
import { Card } from "@/components/Card";
import { Copy, Hello, Weave } from "@/components/Bits";
import { Footer, Header } from "@/components/Shell";
import { Loom } from "@/components/Loom";
import { base42, clients, cv, draftCols, draftRows, email, github, jsonLd, linkedin, path, personId, portrait, projects, roles, section, site, type Lang, ui } from "@/lib/content";

const threads: Record<string, [string, string, string]> = {
  palier: ["palier", "#3f6b4f", "#f2c85a"], "dar-yemma": ["dar", "#7b2b12", "#ffb48a"], casapus: ["casapus", "#0e3b47", "#f08a4a"],
  linder: ["linder", "#7c1730", "#ffd9cf"], camagru: ["camagru", "#14306a", "#69c7e8"],
};
const cloth = (img: string, mode: number, c1: string, c2: string, band = 0) => `/soie/${img}.webp|${mode}|${c1}|${c2}|${band}`;
const color = (g: string, k: string) => ({ "--g": g, "--k": k }) as React.CSSProperties;

function Silk({ src, alt = "", eager }: { src: string; alt?: string; eager?: boolean }) {
  return (
    <div className="slot" data-grab>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="silk" src={`/soie/${src}.webp`} alt={alt} width={880} height={1100} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" draggable={false} />
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang, t = ui[lang], s = section[lang];
  const ids = { base: lang === "fr" ? "fondations" : "foundations", skills: lang === "fr" ? "competences" : "skills", path: lang === "fr" ? "parcours" : "background" };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site}/#site`, url: `${site}/`, name: "Amine El Gaouej", alternateName: ["El Gaouej", "elgaouej.xyz"], inLanguage: ["fr", "en"], publisher: { "@id": personId } },
      { "@type": "ProfilePage", "@id": `${site}/${lang}#page`, url: `${site}/${lang}`, name: t.title, description: t.desc, inLanguage: lang, isPartOf: { "@id": `${site}/#site` }, mainEntity: { "@id": personId } },
      {
        "@type": "Person", "@id": personId, name: "Amine El Gaouej", givenName: "Amine", familyName: "El Gaouej", alternateName: ["Amine Elgaouej", "Elgaouej"],
        url: `${site}/`, image: `${site}${portrait}`, description: t.who, jobTitle: lang === "fr" ? "Développeur full-stack" : "Full-stack developer", email: `mailto:${email}`,
        address: { "@type": "PostalAddress", addressLocality: "Lyon", addressCountry: "FR" }, sameAs: [linkedin, github], knowsLanguage: ["ar", "fr", "en"],
        knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "C++"],
        alumniOf: [{ "@type": "EducationalOrganization", name: "1337" }, { "@type": "EducationalOrganization", name: "42 Lyon Auvergne-Rhône-Alpes" }],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <Header lang={lang} other={lang === "fr" ? "/en" : "/fr"} />
      <Loom pause={t.pause} play={t.play} />
      <main id="main">
        <section className="sec hero" style={color("#bfc3c2", "#0c2622")} data-cloth={cloth("amine-el-gaouej", 1, "#0b453d", "#f6d5de", 1)}>
          <div className="col">
            <Hello hello={t.hello} text={t.helloText} />
            <h1>Amine{" "}<br />El Gaouej</h1>
            <p className="job">{t.job}</p>
            <p className="pitch">{t.pitch}</p>
            <p className="acts">
              <Link className="btn" href={`#${s}`}>{t.seeProjects}</Link>
              <a className="btn line" href={cv[lang]}>{t.getCv}</a>
            </p>
            <p className="note"><span className="mouse">{t.portraitNote}</span><span className="touch">{t.portraitTouch}</span></p>
          </div>
          <Silk src="amine-el-gaouej" alt={t.portraitAlt} eager />
        </section>

        <section className="sec index" id={s} style={color("#0c2622", "#e9efe9")} data-cloth="|0|#0b453d|#f6d5de|0">
          <div className="full">
            <h2>{t.cardsTitle}</h2>
            <p className="lede">{t.cardsNote}</p>
            <ul className="chain">
              {projects.map((p) => (
                <li key={p.slug} style={{ color: p.slug === "casapus" ? "#4fa3b5" : p.slug === "camagru" ? "#6f9be6" : p.ground }}>
                  <Link href={`#${p.slug}`}><Card text={p.name} /><span>{p.name}</span></Link>
                </li>
              ))}
              <li style={{ color: "#8fc7ac" }}><Link href={`#${ids.base}`}><Card text="C, C++" /><span>C, C++</span></Link></li>
            </ul>
          </div>
        </section>

        {projects.map((p) => {
          const [img, c1, c2] = threads[p.slug], href = `/${lang}/${s}/${p.slug}`;
          return (
            <section key={p.slug} id={p.slug} className="sec proj" style={color(p.ground, p.ink)} data-cloth={cloth(img, 1, c1, c2)} aria-labelledby={`${p.slug}-t`}>
              <div className="col">
                <Card text={p.name} />
                <h2 id={`${p.slug}-t`}>{p.name}</h2>
                <p className="lede">{p.line[lang]}</p>
                <p>{p.text[lang]}</p>
                <p className="meta">{p.role[lang]}<br />{p.stack}</p>
                <p className="acts">
                  <Link className="btn" href={href}>{t.study}<span className="sr">{", "}{p.name}</span></Link>
                  {p.links.map((l) => <a key={l.href} className="btn line" href={l.href}>{l.label[lang]}</a>)}
                </p>
                <div className="shots">
                  {p.shots.map((x) => (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img key={x.src} src={x.src} alt={x.alt[lang]} width={x.w} height={x.h} loading="lazy" decoding="async" />
                  ))}
                </div>
              </div>
              <Silk src={img} />
            </section>
          );
        })}

        <section id={ids.base} className="sec proj" style={color(base42.ground, base42.ink)} data-cloth={cloth("maze", 1, "#12352c", "#a9dcc0")}>
          <div className="col">
            <Card text="C, C++" />
            <h2>{t.base}</h2>
            <p className="lede">{t.baseLine}</p>
            <p>{t.baseText}</p>
            <ul className="repos">
              {base42.items.map((r) => (
                <li key={r.name}><h3><a href={r.href}>{r.name}</a></h3><p>{r.text[lang]}</p><p className="meta">{r.stack}</p></li>
              ))}
            </ul>
          </div>
          <Silk src="maze" />
        </section>

        <section id={ids.skills} className="sec" style={color("#e4e7e5", "#0c2622")} data-cloth="|0|#12352c|#a9dcc0|0">
          <div className="full">
            <h2>{t.skillsTitle}</h2>
            <ul className="roles">
              {roles.map((r) => <li key={r.name.en}><h3>{r.name[lang]}</h3><p>{r.text[lang]}</p></li>)}
            </ul>
            <div className="draft">
              <div>
                <h3 id="draft-t">{t.draftTitle}</h3>
                <p>{t.draftNote}</p>
              </div>
              <table aria-labelledby="draft-t">
                <thead><tr><th scope="col"><span className="sr">{t.draftSkill}</span></th>{draftCols.map((c) => <th key={c.name} scope="col"><span>{c.name}</span></th>)}</tr></thead>
                <tbody>
                  {draftRows.map((r) => (
                    <tr key={r.name.en}><th scope="row">{r.name[lang]}</th>
                      {draftCols.map((c, i) => <td key={c.name} className={r.on.includes(i) ? "on" : undefined} style={r.on.includes(i) ? { "--c": c.c } as React.CSSProperties : undefined}><span className="sr">{r.on.includes(i) ? t.used : t.unused}</span></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id={ids.path} className="sec" style={color("#0c2622", "#e9efe9")} data-cloth="|0|#12352c|#a9dcc0|0">
          <div className="full">
            <h2>{t.pathTitle}</h2>
            <div className="who"><h3>{t.whoTitle}</h3><p>{t.who}</p><p>{t.whoName}</p></div>
            <ol className="path">
              {path.map((x) => (
                <li key={x.name.en}><p className="when">{x.when[lang]}</p><div><h3>{x.name[lang]}</h3><p className="place">{x.place[lang]}</p><p>{x.text[lang]}</p></div></li>
              ))}
              <li><p className="when">{t.langs}</p><div><p>{t.langsText}</p></div></li>
            </ol>
            <h3 className="sub">{t.clientsTitle}</h3>
            <ul className="clients">
              {clients.map((c) => (
                <li key={c.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
                  <h4>{c.href ? <a href={c.href}>{c.name}</a> : c.name}</h4>
                  <p>{c.text[lang]}</p>
                  {!c.href && <p className="meta">{t.offline}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="sec contact" style={color("#bfc1bc", "#0c2622")} data-cloth={cloth("lyon", 1, "#1d6a58", "#e58bb2", 1)}>
          <div className="col">
            <h2>{t.contactTitle}</h2>
            <blockquote className="lede quote"><p>{t.quote}</p></blockquote>
            <p>{t.contactText}</p>
            <p className="acts">
              <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(t.mailSubject)}`}>{t.write}</a>
              <a className="btn line" href={cv[lang]}>{t.getCv}</a>
            </p>
            <p className="mail">{email} <Copy text={email} label={t.copy} done={t.copied} /></p>
            <p className="soc"><a href={linkedin}>LinkedIn</a> <a href={github}>GitHub</a></p>
            <Weave label={t.weaveLabel} hint={t.weaveHint} placeholder={t.weavePlaceholder} />
          </div>
          <Silk src="lyon" alt={lang === "fr" ? "Lyon brodée en soie : Fourvière, le Vieux Lyon et une passerelle rouge sur la Saône" : "Lyon embroidered in silk: Fourvière, the old town and a red footbridge over the Saône"} />
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
