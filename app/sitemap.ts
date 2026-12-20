import type { MetadataRoute } from "next";
import { langs, projects, section, site } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const one = (f: (l: "fr" | "en") => string) => langs.map((l) => ({ url: site + f(l), alternates: { languages: { fr: site + f("fr"), en: site + f("en") } } }));
  return [...one((l) => `/${l}`), ...projects.flatMap((p) => one((l) => `/${l}/${section[l]}/${p.slug}`))];
}
