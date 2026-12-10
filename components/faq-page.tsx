import { SiteHeader } from "@/components/site-header";
import { ArrowLeft, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { CONTENT, FAQ_PAGE, HOME, manualPdf, type Lang } from "@/lib/content";

export function faqMeta(lang: Lang): Metadata {
  const t = CONTENT[lang].faq;
  return {
    metadataBase: new URL("https://www.bim30.com"),
    title: `${t.title} · BIM30`,
    description: t.lead,
    alternates: { canonical: FAQ_PAGE[lang], languages: { es: FAQ_PAGE.es, en: FAQ_PAGE.en } },
  };
}

/** Las preguntas frecuentes, en su propia página (la portada enlaza aquí). */
export function FaqPage({ lang }: { lang: Lang }) {
  const c = CONTENT[lang];
  const t = c.faq;
  const other: Lang = lang === "es" ? "en" : "es";
  // Datos estructurados (FAQPage) para que los buscadores muestren las respuestas.
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <SiteHeader lang={lang} alt={FAQ_PAGE} />
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-night pt-6 pb-14 text-white">
        <div className="mx-auto max-w-3xl px-5">
          <div className="flex items-center justify-between gap-4">
            <a href={HOME[lang]} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
              <ArrowLeft className="size-4" aria-hidden />
              {t.back}
            </a>
            <a href={FAQ_PAGE[other]} hrefLang={other} className="text-sm font-medium text-white/70 hover:text-white">
              {c.footer.lang}
            </a>
          </div>
          <p className="mt-8 text-sm font-semibold tracking-wider text-amber uppercase">{t.tag}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{t.lead}</p>
        </div>
      </section>
      <section className="bg-soft py-14">
        <div className="mx-auto max-w-3xl space-y-3 px-5">
          {t.items.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-xl bg-white p-5 ring-1 ring-line open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="text-xl leading-none text-brand transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
            <p className="text-muted">{t.more}</p>
            <a href={manualPdf(lang)} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              <BookOpen className="size-4" aria-hidden />
              {c.hero.manual}
            </a>
          </div>
          <a href={HOME[lang]} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
            <ArrowLeft className="size-4" aria-hidden />
            {t.back}
          </a>
        </div>
      </section>
    </main>
    </>
  );
}
