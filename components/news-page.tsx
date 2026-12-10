import { SiteHeader } from "@/components/site-header";
import { ArrowLeft, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { CONTENT, HOME, NEWS_PAGE, manualPdf, type Lang } from "@/lib/content";

export function newsMeta(lang: Lang): Metadata {
  const t = CONTENT[lang].news;
  return {
    metadataBase: new URL("https://www.bim30.com"),
    title: `${t.title} · BIM30`,
    description: t.lead,
    alternates: { canonical: NEWS_PAGE[lang], languages: { es: NEWS_PAGE.es, en: NEWS_PAGE.en } },
  };
}

/** Las novedades de cada versión, en su propia página (la portada no las lleva). */
export function NewsPage({ lang }: { lang: Lang }) {
  const c = CONTENT[lang];
  const t = c.news;
  const other: Lang = lang === "es" ? "en" : "es";
  return (
    <>
      <SiteHeader lang={lang} alt={NEWS_PAGE} />
    <main className="bg-white">
      <section className="bg-night pt-6 pb-14 text-white">
        <div className="mx-auto max-w-4xl px-5">
          <div className="flex items-center justify-between gap-4">
            <a href={HOME[lang]} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
              <ArrowLeft className="size-4" aria-hidden />
              {t.back}
            </a>
            <a href={NEWS_PAGE[other]} hrefLang={other} className="text-sm font-medium text-white/70 hover:text-white">
              {c.footer.lang}
            </a>
          </div>
          <p className="mt-8 text-sm font-semibold tracking-wider text-amber uppercase">{t.tag}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{t.lead}</p>
          <a href={manualPdf(lang)} className="mt-6 inline-flex items-center gap-2 font-medium text-white/85 hover:text-white">
            <BookOpen className="size-4" aria-hidden />
            {c.hero.manual}
          </a>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14">
        <ol className="space-y-4">
          {t.items.map((n, i) => (
            <li
              key={n.version}
              id={`v${n.version}`}
              className={`flex scroll-mt-10 gap-5 rounded-2xl p-5 ring-1 ${i === 0 ? "bg-brand/5 ring-brand/30" : "bg-soft ring-line"}`}
            >
              <div className="w-24 shrink-0">
                <p className={`font-bold ${i === 0 ? "text-brand" : "text-ink"}`}>{n.version}</p>
                <p className="text-xs text-muted">{n.date}</p>
              </div>
              <p className="leading-relaxed text-muted">{n.text}</p>
            </li>
          ))}
        </ol>
        <a href={HOME[lang]} className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
          <ArrowLeft className="size-4" aria-hidden />
          {t.back}
        </a>
      </section>
    </main>
    </>
  );
}
