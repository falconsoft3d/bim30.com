import { ArrowLeft, Download, ExternalLink, Presentation } from "lucide-react";
import type { Metadata } from "next";
import { CONTENT, HOME, type Lang } from "@/lib/content";
import { EXAMPLES_PAGE, EXAMPLES_TEXT, examplesOf } from "@/lib/examples";

export function examplesMeta(lang: Lang): Metadata {
  const t = EXAMPLES_TEXT[lang];
  return {
    metadataBase: new URL("https://www.bim30.com"),
    title: `${t.tag} · BIM30`,
    description: t.lead,
    alternates: { canonical: EXAMPLES_PAGE[lang], languages: { es: EXAMPLES_PAGE.es, en: EXAMPLES_PAGE.en } },
  };
}

/** Las obras de ejemplo: lo principal de cada una y los enlaces a su página entera en dmarlonstudio.com. */
export function ExamplesPage({ lang }: { lang: Lang }) {
  const c = CONTENT[lang];
  const t = EXAMPLES_TEXT[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  return (
    <main className="bg-white">
      <section className="bg-night pt-16 pb-14 text-white">
        <div className="mx-auto max-w-5xl px-5">
          <div className="flex items-center justify-between gap-4">
            <a href={HOME[lang]} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
              <ArrowLeft className="size-4" aria-hidden />
              {t.back}
            </a>
            <a href={EXAMPLES_PAGE[other]} hrefLang={other} className="text-sm font-medium text-white/70 hover:text-white">
              {c.footer.lang}
            </a>
          </div>
          <p className="mt-8 text-sm font-semibold tracking-wider text-amber uppercase">{t.tag}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">{t.lead}</p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl space-y-14 px-5 py-14">
        {examplesOf(lang).map((e) => (
          <article key={e.slug} className="rounded-2xl bg-soft p-6 ring-1 ring-line">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{e.name}</h2>
                <p className="mt-3 leading-relaxed text-muted">{e.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.facts.map((f) => (
                    <li key={f} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-line">
                      {f}
                    </li>
                  ))}
                </ul>
                <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                  {e.stats.map(([v, k]) => (
                    <div key={k} className="rounded-xl bg-white p-3 ring-1 ring-line">
                      <dt className="text-xs text-muted">{k}</dt>
                      <dd className="text-lg font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={e.page} className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:opacity-90">
                    <ExternalLink className="size-4" aria-hidden />
                    {t.open}
                  </a>
                  <a href={e.presentation} className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-semibold ring-1 ring-line hover:ring-brand">
                    <Presentation className="size-4" aria-hidden />
                    {t.presentation}
                  </a>
                  <a href={e.zip} className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-semibold ring-1 ring-line hover:ring-brand">
                    <Download className="size-4" aria-hidden />
                    {t.zip}
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {e.images.map((im, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={im.src}
                    src={im.src}
                    alt={im.alt}
                    loading={i ? "lazy" : undefined}
                    className={`w-full rounded-xl bg-white object-contain ring-1 ring-line ${i === 0 ? "col-span-2" : ""}`}
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
