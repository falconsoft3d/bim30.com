import { SiteHeader } from "@/components/site-header";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ArrowLeft, ArrowRight, Check, FileText } from "lucide-react";
import type { Metadata } from "next";
import { CONTENT, HOME, LICENSE_CONTACT, LICENSE_PAGE, LICENSE_TEXT, type Lang } from "@/lib/content";

export function licenseMeta(lang: Lang): Metadata {
  const t = CONTENT[lang].license.page;
  return {
    metadataBase: new URL("https://www.bim30.com"),
    title: `${t.title} · BIM30`,
    description: t.lead,
    alternates: { canonical: LICENSE_PAGE[lang], languages: { es: LICENSE_PAGE.es, en: LICENSE_PAGE.en } },
  };
}

/** **negrita**, ***negrita*** y `código` dentro de una línea del Markdown de la licencia. */
function inline(text: string) {
  return text.split(/(\*{2,3}[^*]+\*{2,3}|`[^`]+`|<https?:[^>]+>)/g).map((p, i) => {
    if (/^\*{2,3}.+\*{2,3}$/.test(p)) return <strong key={i}>{p.replace(/^\*+|\*+$/g, "")}</strong>;
    if (/^`.+`$/.test(p)) return <code key={i} className="rounded bg-soft px-1 text-sm">{p.slice(1, -1)}</code>;
    if (/^<https?:.+>$/.test(p)) return <a key={i} href={p.slice(1, -1)} className="text-brand hover:underline">{p.slice(1, -1)}</a>;
    return p.replace(/\[([^\]]+)\]\(#[^)]+\)/g, "$1");
  });
}

/** El texto de la licencia (public/LICENSE.md): títulos, párrafos, listas y citas. */
function LicenseText() {
  const md = readFileSync(join(process.cwd(), "public", "LICENSE.md"), "utf8");
  const blocks = md.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-4 leading-relaxed text-ink/90">
      {blocks.map((b, i) => {
        if (b === "---") return <hr key={i} className="my-10 border-line" />;
        if (b.startsWith("# ")) return <h2 key={i} className="pt-2 text-2xl font-bold">{inline(b.slice(2))}</h2>;
        if (b.startsWith("## ")) return <h3 key={i} className="pt-4 text-lg font-bold">{inline(b.slice(3))}</h3>;
        if (b.startsWith("> ")) return <blockquote key={i} className="border-l-4 border-line pl-4 text-muted">{inline(b.slice(2))}</blockquote>;
        if (b.startsWith("- "))
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-6">
              {b.split(/\n(?=- )/).map((li, j) => <li key={j}>{inline(li.slice(2).replace(/\n\s*/g, " "))}</li>)}
            </ul>
          );
        return <p key={i}>{inline(b.replace(/\n/g, " "))}</p>;
      })}
    </div>
  );
}

export function LicensePage({ lang }: { lang: Lang }) {
  const t = CONTENT[lang].license;
  const p = t.page;
  return (
    <>
      <SiteHeader lang={lang} alt={LICENSE_PAGE} />
    <main className="bg-white">
      <section className="bg-night pt-6 pb-14 text-white">
        <div className="mx-auto max-w-3xl px-5">
          <a href={HOME[lang]} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden />
            {p.back}
          </a>
          <h1 className="mt-6 text-4xl font-bold tracking-tight">{p.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{p.lead}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl space-y-12 px-5 py-14">
        <div className="grid gap-5 sm:grid-cols-2">
          {t.plans.map((pl) => (
            <div key={pl.name} className={`rounded-2xl p-6 ring-1 ${pl.primary ? "ring-2 ring-brand" : "ring-line"}`}>
              <div className="flex items-baseline justify-between">
                <h2 className="text-lg font-bold">{pl.name}</h2>
                <span className="font-semibold text-brand">{pl.price}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{pl.who}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{p.howTitle}</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed">
            {p.how.map((h) => <li key={h}>{h}</li>)}
          </ol>
          <a href={LICENSE_CONTACT} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-white hover:bg-brand/90">
            {p.buy}
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{p.termsTitle}</h2>
          <ul className="mt-4 space-y-2.5 leading-relaxed">
            {p.terms.map((x) => (
              <li key={x} className="flex gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{p.fullTitle}</h2>
          <p className="mt-2 text-sm text-muted">
            {p.fullNote}{" "}
            <a href={LICENSE_TEXT} className="inline-flex items-center gap-1 text-brand hover:underline">
              <FileText className="size-3.5" aria-hidden />
              LICENSE.md
            </a>
          </p>
          <div className="mt-8 rounded-2xl bg-soft p-6 ring-1 ring-line sm:p-8">
            <LicenseText />
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
