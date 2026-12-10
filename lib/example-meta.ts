import type { Metadata } from "next";
import type { Lang } from "@/lib/content";

/** Las metas de las páginas de las obras de ejemplo. */
export function pageMetadata(lang: Lang, o: { title: string; description: string; paths: Record<Lang, string>; image?: string }): Metadata {
  return {
    metadataBase: new URL("https://www.bim30.com"),
    title: `${o.title} · BIM30`,
    description: o.description,
    alternates: { canonical: o.paths[lang], languages: { es: o.paths.es, en: o.paths.en } },
    openGraph: { title: o.title, description: o.description, images: o.image ? [o.image] : undefined, locale: lang === "es" ? "es_ES" : "en_US" },
  };
}
