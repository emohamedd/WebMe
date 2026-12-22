import type { MetadataRoute } from "next";
import { langs, portrait, projects, section, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");
  const one = (f: (l: "fr" | "en") => string, images: string[]) => langs.map((l) => ({
    url: site + f(l), lastModified, images: images.map((i) => site + i),
    alternates: { languages: { fr: site + f("fr"), en: site + f("en"), "x-default": site + f("fr") } },
  }));
  return [...one((l) => `/${l}`, [portrait]), ...projects.flatMap((p) => one((l) => `/${l}/${section[l]}/${p.slug}`, p.shots.map((x) => x.src)))];
}
