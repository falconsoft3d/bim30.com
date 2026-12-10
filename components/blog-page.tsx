import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { BLOG_PAGE, BLOG_UI, POSTS, postAlternates, postImage, shotCount, wordCount, type Block, type Post } from "@/lib/blog";
import { CONTENT, HOME, type Lang } from "@/lib/content";
import { EXAMPLES_PAGE } from "@/lib/examples";

const SITE = new URL("https://www.bim30.com");

export function blogMeta(lang: Lang): Metadata {
  const u = BLOG_UI[lang];
  return {
    metadataBase: SITE,
    title: `${u.title} · BIM30 ${u.tag}`,
    description: u.lead,
    alternates: { canonical: BLOG_PAGE[lang], languages: { es: BLOG_PAGE.es, en: BLOG_PAGE.en } },
  };
}

export function postMeta(lang: Lang, p: Post): Metadata {
  const t = p.text[lang];
  const alt = postAlternates(p);
  return {
    metadataBase: SITE,
    title: `${t.title} · BIM30`,
    description: t.summary,
    alternates: { canonical: alt[lang], languages: { es: alt.es, en: alt.en } },
    openGraph: { type: "article", title: t.title, description: t.summary, images: [postImage(p, lang, p.cover)], locale: lang === "es" ? "es_ES" : "en_US", publishedTime: p.date },
  };
}

function fdate(lang: Lang, iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}
function minutes(p: Post, lang: Lang) {
  return Math.max(1, Math.round(wordCount(p.text[lang]) / 200));
}

/** **negrita** y `código` dentro de un texto. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((s, i) =>
        s.startsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">
            {s.slice(2, -2)}
          </strong>
        ) : s.startsWith("`") ? (
          <code key={i} className="rounded bg-soft px-1 py-0.5 font-mono text-[0.9em] text-ink">
            {s.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{s}</span>
        ),
      )}
    </>
  );
}

function Hero({ lang, title, lead, back, backHref, otherHref }: { lang: Lang; title: string; lead: string; back: string; backHref: string; otherHref: string }) {
  const c = CONTENT[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  return (
    <section className="bg-night pt-6 pb-14 text-white">
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex items-center justify-between gap-4">
          <a href={backHref} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden />
            {back}
          </a>
          <a href={otherHref} hrefLang={other} className="text-sm font-medium text-white/70 hover:text-white">
            {c.footer.lang}
          </a>
        </div>
        <p className="mt-8 text-sm font-semibold tracking-wider text-amber uppercase">{BLOG_UI[lang].tag}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-white/75">{lead}</p>
      </div>
    </section>
  );
}

function Card({ lang, p }: { lang: Lang; p: Post }) {
  const u = BLOG_UI[lang];
  const t = p.text[lang];
  const href = postAlternates(p)[lang];
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
      <a href={href} className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={postImage(p, lang, p.cover)} alt={t.title} width={1440} height={900} loading="lazy" className="aspect-[16/10] w-full border-b border-line object-cover object-top" />
      </a>
      <div className="p-5">
        <p className="text-xs text-muted">
          {fdate(lang, p.date)} · {minutes(p, lang)} {u.minutes} · {shotCount(t)} {u.shots}
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">
          <a href={href} className="hover:text-brand">
            {t.title}
          </a>
        </h2>
        <p className="mt-2 leading-relaxed text-muted">{t.summary}</p>
        <a href={href} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
          {u.read}
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
    </article>
  );
}

/** La lista de artículos. */
export function BlogPage({ lang }: { lang: Lang }) {
  const u = BLOG_UI[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  return (
    <>
      <SiteHeader lang={lang} alt={BLOG_PAGE} />
      <main className="bg-white">
        <Hero lang={lang} title={u.title} lead={u.lead} back={u.home} backHref={HOME[lang]} otherHref={BLOG_PAGE[other]} />
        <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-2">
          {POSTS.map((p) => (
            <Card key={p.key} lang={lang} p={p} />
          ))}
        </section>
      </main>
    </>
  );
}

function BlockView({ lang, p, b }: { lang: Lang; p: Post; b: Block }) {
  switch (b.type) {
    case "h":
      return <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">{b.text}</h2>;
    case "p":
      return (
        <p className="mt-4 text-lg leading-relaxed text-muted">
          <Inline text={b.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-muted">
          {b.items.map((x) => (
            <li key={x}>
              <Inline text={x} />
            </li>
          ))}
        </ul>
      );
    case "code":
      return <pre className="mt-4 overflow-x-auto rounded-xl bg-night p-4 text-sm leading-relaxed text-white/90">{b.code}</pre>;
    case "img":
      return (
        <figure className="mt-6">
          <a href={postImage(p, lang, b.src)} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border border-line shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={postImage(p, lang, b.src)} alt={b.caption} width={1440} height={900} loading="lazy" className="h-auto w-full" />
          </a>
          <figcaption className="mt-2 text-sm leading-relaxed text-muted">
            <Inline text={b.caption} />
          </figcaption>
        </figure>
      );
  }
}

/** Un artículo, con sus capturas. */
export function BlogPost({ lang, p }: { lang: Lang; p: Post }) {
  const u = BLOG_UI[lang];
  const t = p.text[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  const alt = postAlternates(p);
  const more = POSTS.filter((q) => q.key !== p.key);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: t.title,
    description: t.summary,
    datePublished: p.date,
    inLanguage: lang,
    image: `${SITE.origin}${postImage(p, lang, p.cover)}`,
    url: `${SITE.origin}${alt[lang]}`,
    publisher: { "@type": "Organization", name: "BIM30", logo: `${SITE.origin}/bim30.png` },
  };
  return (
    <>
      <SiteHeader lang={lang} alt={alt} />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Hero lang={lang} title={t.title} lead={t.summary} back={u.back} backHref={BLOG_PAGE[lang]} otherHref={alt[other]} />
        <article className="mx-auto max-w-3xl px-5 py-12">
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span>{fdate(lang, p.date)}</span>
            <span>·</span>
            <span>
              {minutes(p, lang)} {u.minutes}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Images className="size-4" aria-hidden />
              {shotCount(t)} {u.shots}
            </span>
          </p>
          {t.blocks.map((b, i) => (
            <BlockView key={i} lang={lang} p={p} b={b} />
          ))}
          <p className="mt-10 rounded-xl bg-soft p-4 text-sm leading-relaxed text-muted">{u.made}</p>
          {p.example && (
            <a href={`${EXAMPLES_PAGE[lang]}/${p.example}`} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
              {u.example}
              <ArrowRight className="size-4" aria-hidden />
            </a>
          )}
        </article>
        <section className="border-t border-line bg-soft">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <h2 className="text-xl font-semibold tracking-tight">{u.more}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {more.map((q) => (
                <Card key={q.key} lang={lang} p={q} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
