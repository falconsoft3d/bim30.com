import type { Metadata } from "next";
import { CONTENT, HOME, type Lang } from "@/lib/content";

const SITE = "https://www.bim30.com";

export function metaFor(lang: Lang): Metadata {
  const t = CONTENT[lang];
  return {
    metadataBase: new URL(SITE),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: HOME[lang], languages: { es: HOME.es, en: HOME.en, "x-default": HOME.es } },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: HOME[lang],
      siteName: "BIM30",
      locale: lang === "es" ? "es_ES" : "en_US",
      type: "website",
      images: [{ url: `/shots/${lang}/window.jpg`, width: 1440, height: 900 }],
    },
  };
}

/** El documento de cada idioma (español en /, inglés en /en). */
export function Root({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
