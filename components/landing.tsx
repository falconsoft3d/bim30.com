import { ArrowRight, BookOpen, ChartGantt, Check, Copy, Database, Download, FileText, FolderTree, Layers, Lock, Percent, Ruler } from "lucide-react";
import type { ComponentType } from "react";
import { OsIcon } from "@/components/os-icon";
import { Screens } from "@/components/screens";
import { CONTENT, DOWNLOADS, HOME, LICENSE_CONTACT, LICENSE_PAGE, manualPdf, shot, type Lang } from "@/lib/content";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  tree: FolderTree,
  layers: Layers,
  ruler: Ruler,
  percent: Percent,
  database: Database,
  copy: Copy,
  gantt: ChartGantt,
  lock: Lock,
};

function Tag({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-sm font-semibold tracking-wide uppercase ${light ? "text-amber" : "text-brand"}`}>{children}</p>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/bim30.png" alt="" width={36} height={36} className="size-9" />
      <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>BIM30</span>
    </span>
  );
}

function DownloadButton({ os, label, primary = false }: { os: "macos" | "windows"; label: string; primary?: boolean }) {
  return (
    <a
      href={DOWNLOADS[os]}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-base font-semibold transition-all ${
        primary
          ? "bg-amber text-night shadow-lg shadow-amber/30 hover:-translate-y-0.5 hover:bg-yellow-300"
          : "bg-white/10 text-white ring-1 ring-white/25 hover:-translate-y-0.5 hover:bg-white/20"
      }`}
    >
      <OsIcon os={os} />
      {label}
    </a>
  );
}

/** La página de BIM30 en [lang]. */
export function Landing({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  const nav = [
    ["#funciones", t.nav.features],
    ["#programacion", t.nav.schedule],
    ["#formatos", t.nav.formats],
    ["#capturas", t.nav.screens],
    ["#licencia", t.nav.license],
    ["#preguntas", t.nav.faq],
  ];
  return (
    <>
      {/* Cabecera */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5">
          <a href={HOME[lang]} aria-label="BIM30">
            <Logo light />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-white/80 lg:flex">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="transition-colors hover:text-white">
                {label}
              </a>
            ))}
            <a href={manualPdf(lang)} className="transition-colors hover:text-white">
              {t.nav.manual}
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={HOME[other]} hrefLang={other} className="text-sm font-medium text-white/80 hover:text-white">
              {t.footer.lang}
            </a>
            <a
              href="#descargar"
              className="hidden rounded-lg bg-amber px-4 py-2 text-sm font-semibold text-night transition-colors hover:bg-yellow-300 sm:inline-flex"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Héroe */}
        <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40">
          <div className="blueprint absolute inset-0" aria-hidden />
          <div
            className="absolute -top-40 left-1/2 h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(22,163,74,0.45),transparent)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl px-5 text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium ring-1 ring-white/15">
              <span className="size-2 rounded-full bg-amber" aria-hidden />
              {t.hero.badge}
            </p>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">{t.hero.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 text-pretty">{t.hero.lead}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <DownloadButton os="macos" label={t.hero.mac} primary />
              <DownloadButton os="windows" label={t.hero.win} />
            </div>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/60">
              <span>{t.hero.note}</span>
              <a href={manualPdf(lang)} className="inline-flex items-center gap-1.5 font-medium text-white/85 hover:text-white">
                <BookOpen className="size-4" aria-hidden />
                {t.hero.manual}
              </a>
            </p>
            <div className="relative mx-auto mt-16 max-w-6xl">
              <div className="absolute -inset-x-10 -bottom-10 top-10 rounded-[40px] bg-brand/30 blur-3xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/20">
                <div className="flex items-center gap-1.5 border-b border-line bg-soft px-4 py-2.5" aria-hidden>
                  <span className="size-3 rounded-full bg-[#ff5f57]" />
                  <span className="size-3 rounded-full bg-[#febc2e]" />
                  <span className="size-3 rounded-full bg-[#28c840]" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(lang, "window")} alt={t.hero.alt} width={1440} height={900} className="block w-full" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        {/* Cifras */}
        <section className="border-b border-line bg-white">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-12 lg:grid-cols-4">
            {t.stats.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="text-3xl font-bold tracking-tight text-brand">{s.value}</dt>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Funciones */}
        <section id="funciones" className="scroll-mt-10 bg-soft py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <Tag>{t.features.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t.features.title}</h2>
              <p className="mt-4 text-lg text-muted text-pretty">{t.features.text}</p>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.features.items.map((f) => {
                const Icon = ICONS[f.icon];
                return (
                  <li
                    key={f.title}
                    className="group rounded-2xl bg-white p-6 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10"
                  >
                    <span className="inline-grid size-12 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Presupuesto, programación y seguimiento */}
        <section id="programacion" className="scroll-mt-10 bg-white py-24">
          <div className="mx-auto max-w-7xl space-y-28 px-5">
            {t.splits.map((s, i) => (
              <div key={s.tag} className="grid items-center gap-12 lg:grid-cols-2">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <Tag>{s.tag}</Tag>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{s.text}</p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-0.5 inline-grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                          <Check className="size-3.5" aria-hidden />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative">
                  <div
                    className={`absolute -inset-4 rounded-3xl ${i % 2 ? "-rotate-2 bg-amber/25" : "rotate-2 bg-brand/15"}`}
                    aria-hidden
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot(lang, s.image)}
                    alt={s.alt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="relative w-full rounded-2xl shadow-xl ring-1 ring-black/10"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Formatos */}
        <section id="formatos" className="scroll-mt-10 bg-night py-24 text-white">
          <div className="mx-auto max-w-5xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <Tag light>{t.formats.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t.formats.title}</h2>
              <p className="mt-4 text-lg text-white/70 text-pretty">{t.formats.text}</p>
            </div>
            <div className="mt-12 overflow-x-auto rounded-2xl ring-1 ring-white/15">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-white/60">
                  <tr>
                    {t.formats.head.map((h) => (
                      <th key={h} className="px-5 py-3.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {t.formats.rows.map((r) => (
                    <tr key={r[0]}>
                      <td className="px-5 py-4 font-semibold text-amber">{r[0]}</td>
                      <td className="px-5 py-4">
                        <Check className="size-4 text-green-400" aria-label={r[1]} />
                      </td>
                      <td className="px-5 py-4">
                        <Check className="size-4 text-green-400" aria-label={r[2]} />
                      </td>
                      <td className="px-5 py-4 text-white/75">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Capturas */}
        <section id="capturas" className="scroll-mt-10 bg-soft py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <Tag>{t.screens.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.screens.title}</h2>
              <p className="mt-4 text-lg text-muted">{t.screens.text}</p>
            </div>
            <Screens items={t.screens.items} base={`/shots/${lang}`} title={t.screens.title} />
          </div>
        </section>

        {/* Empezar */}
        <section className="bg-white py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center">
              <Tag>{t.steps.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.steps.title}</h2>
            </div>
            <ol className="mt-14 grid gap-8 md:grid-cols-3">
              {t.steps.items.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl p-6 text-center ring-1 ring-line">
                  <span className="mx-auto inline-grid size-14 place-items-center rounded-2xl bg-brand text-2xl font-bold text-white shadow-lg shadow-brand/30">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  {i < 2 && (
                    <ArrowRight className="absolute top-12 -right-6 hidden size-5 text-line md:block" aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Novedades */}
        <section id="novedades" className="scroll-mt-10 bg-white py-24">
          <div className="mx-auto max-w-4xl px-5">
            <div className="text-center">
              <Tag>{t.news.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.news.title}</h2>
            </div>
            <ol className="mt-12 space-y-4">
              {t.news.items.map((n, i) => (
                <li key={n.version} className={`flex gap-5 rounded-2xl p-5 ring-1 ${i === 0 ? "bg-brand/5 ring-brand/30" : "bg-soft ring-line"}`}>
                  <div className="w-24 shrink-0">
                    <p className={`font-bold ${i === 0 ? "text-brand" : "text-ink"}`}>{n.version}</p>
                    <p className="text-xs text-muted">{n.date}</p>
                  </div>
                  <p className="leading-relaxed text-muted">{n.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Licencia */}
        <section id="licencia" className="scroll-mt-10 bg-night py-24 text-white">
          <div className="mx-auto max-w-5xl px-5">
            <div className="text-center">
              <Tag light>{t.license.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.license.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">{t.license.text}</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {t.license.plans.map((p) => (
                <div
                  key={p.name}
                  className={`flex flex-col rounded-2xl p-7 ${p.primary ? "bg-white text-ink shadow-2xl ring-2 ring-amber" : "bg-white/5 ring-1 ring-white/15"}`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold">{p.name}</h3>
                    <p className={`text-lg font-semibold ${p.primary ? "text-brand" : "text-amber"}`}>{p.price}</p>
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${p.primary ? "text-muted" : "text-white/70"}`}>{p.who}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <Check className={`mt-0.5 size-4 shrink-0 ${p.primary ? "text-brand" : "text-amber"}`} aria-hidden />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.primary ? LICENSE_CONTACT : "#descargar"}
                    className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition-colors ${
                      p.primary ? "bg-brand text-white hover:bg-brand/90" : "bg-white/10 ring-1 ring-white/25 hover:bg-white/20"
                    }`}
                  >
                    {p.cta}
                    <ArrowRight className="size-4" aria-hidden />
                  </a>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center">
              <a href={LICENSE_PAGE[lang]} className="inline-flex items-center gap-2 font-semibold text-amber hover:underline">
                <FileText className="size-4" aria-hidden />
                {t.license.more}
              </a>
            </p>
          </div>
        </section>

        {/* Preguntas */}
        <section id="preguntas" className="scroll-mt-10 bg-soft py-24">
          <div className="mx-auto max-w-3xl px-5">
            <div className="text-center">
              <Tag>{t.faq.tag}</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.faq.title}</h2>
            </div>
            <div className="mt-12 space-y-3">
              {t.faq.items.map((f) => (
                <details key={f.q} className="group rounded-xl bg-white p-5 ring-1 ring-line open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span className="text-xl leading-none text-brand transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Descargar */}
        <section id="descargar" className="relative scroll-mt-10 overflow-hidden bg-brand py-24 text-white">
          <div className="blueprint absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-4xl font-bold tracking-tight">{t.cta.title}</h2>
              <p className="mt-3 text-lg text-white/80">{t.cta.text}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ["macos", t.cta.mac, t.cta.macNote],
                    ["windows", t.cta.win, t.cta.winNote],
                  ] as const
                ).map(([os, label, note]) => (
                  <a
                    key={os}
                    href={DOWNLOADS[os]}
                    className="group flex items-center gap-4 rounded-2xl bg-white p-5 text-ink shadow-xl transition-transform hover:-translate-y-1"
                  >
                    <span className="inline-grid size-12 shrink-0 place-items-center rounded-xl bg-night text-white">
                      <OsIcon os={os} className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold">{label}</span>
                      <span className="block text-xs text-muted">{note}</span>
                    </span>
                    <Download className="size-5 text-brand" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-night/40 p-7 ring-1 ring-white/20 backdrop-blur">
              <FileText className="size-8 text-amber" aria-hidden />
              <h3 className="mt-4 text-xl font-bold">{t.cta.manualTitle}</h3>
              <p className="mt-2 text-white/75">{t.cta.manualText}</p>
              <div className="mt-6 flex flex-col gap-2">
                <a href={manualPdf("es")} hrefLang="es" className="inline-flex items-center gap-2 font-semibold text-amber hover:underline">
                  <BookOpen className="size-4" aria-hidden />
                  {t.cta.manualEs}
                </a>
                <a href={manualPdf("en")} hrefLang="en" className="inline-flex items-center gap-2 font-semibold text-amber hover:underline">
                  <BookOpen className="size-4" aria-hidden />
                  {t.cta.manualEn}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night py-10 text-sm text-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <Logo light />
          <p>
            <a href="https://www.dmarlonstudio.com" className="hover:text-white">
              {t.footer.made}
            </a>{" "}
            · © 2026 {t.footer.rights} ·{" "}
            <a href={LICENSE_PAGE[lang]} className="hover:text-white">
              {t.nav.license}
            </a>
          </p>
          <a href={HOME[other]} hrefLang={other} className="hover:text-white">
            {t.footer.lang}
          </a>
        </div>
      </footer>
    </>
  );
}
