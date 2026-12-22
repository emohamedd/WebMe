import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { langs, site, ui, type Lang } from "@/lib/content";
import "../globals.css";

const archivo = localFont({
  src: "../fonts/archivo.woff2", weight: "100 900", display: "swap", variable: "--archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }], adjustFontFallback: "Arial",
});

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#0c2622", colorScheme: "light" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = ui[lang] ?? ui.fr;
  return {
    metadataBase: new URL(site), title: { default: t.title, template: "%s | Amine El Gaouej" }, description: t.desc,
    alternates: { canonical: `/${lang}`, languages: { fr: "/fr", en: "/en", "x-default": "/fr" } },
    authors: [{ name: "Amine El Gaouej", url: site }], creator: "Amine El Gaouej",
    openGraph: { type: "profile", siteName: "Amine El Gaouej", firstName: "Amine", lastName: "El Gaouej", title: t.title, description: t.desc, url: `/${lang}`, locale: lang === "fr" ? "fr_FR" : "en_GB", images: [{ url: "/partage.jpg", width: 1200, height: 630, alt: t.title }] },
    twitter: { card: "summary_large_image", title: t.title, description: t.desc, images: ["/partage.jpg"] },
  };
}

export default async function Root({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!(langs as readonly string[]).includes(lang)) notFound();
  return <html lang={lang} data-scroll-behavior="smooth" className={archivo.variable}><body>{children}</body></html>;
}
