import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { HOME, VERSION, type Lang } from "@/lib/content";
import { DOSSIER, DOSSIER_PAGE, DOSSIER_PDF } from "@/lib/dossier";
import { EXAMPLES, exampleFile } from "@/lib/example-data";

/*
 * El dossier: hojas A4 apaisadas que se ven como un folleto abierto. Todo se mide en cqw (centésimas
 * del ancho de la hoja), así en pantalla y en el PDF la hoja es la misma, solo que más grande o más
 * pequeña. Los colores son los del folleto: turquesa, gris y mucho blanco.
 */
const TEAL = "#2bb3bf";
const TEAL_DARK = "#14808b";
const TEAL_SOFT = "#e3f5f6";
const GREY = "#5d686d";
const SITE = new URL("https://www.bim30.com");

export function dossierMeta(lang: Lang): Metadata {
  const t = DOSSIER[lang];
  return {
    metadataBase: SITE,
    title: `${t.title} · BIM30`,
    description: t.description,
    alternates: { canonical: DOSSIER_PAGE[lang], languages: { es: DOSSIER_PAGE.es, en: DOSSIER_PAGE.en } },
  };
}

const cq = (v: number) => `${v}cqw`;
const shot = (lang: Lang, name: string) => `/shots/${lang}/${name}.jpg`;

/** Una hoja: A4 apaisado. [n]: su número, abajo; la portada no lo lleva. */
function Sheet({ n, children, bg = "#ffffff" }: { n?: number; children: React.ReactNode; bg?: string }) {
  return (
    <section className="dossier-sheet relative mx-auto w-full max-w-6xl overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5" style={{ background: bg }}>
      <div className="dossier-inner relative aspect-[297/210] w-full" style={{ containerType: "inline-size" }}>
        {children}
        {n !== undefined && (
          <div className="absolute flex items-center gap-[0.8cqw]" style={{ right: cq(2.4), bottom: cq(1.8), fontSize: cq(0.95), color: GREY, background: "rgba(255,255,255,0.94)", borderRadius: cq(2), padding: `${cq(0.35)} ${cq(0.9)}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/bim30.png" alt="" style={{ width: cq(1.4), height: cq(1.4) }} />
            <span style={{ letterSpacing: "0.08em" }}>BIM30</span>
            <span style={{ color: TEAL, fontWeight: 600 }}>{String(n).padStart(2, "0")}</span>
          </div>
        )}
      </div>
    </section>
  );
}

/** La mitad de la hoja, como la página de un folleto abierto. */
function Half({ side, children, className = "", style = {} }: { side: "l" | "r"; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute top-0 bottom-0 ${className}`} style={{ left: side === "l" ? 0 : "50%", width: "50%", ...style }}>
      {children}
    </div>
  );
}

/** El pliegue del centro: una sombra suave. */
function Fold() {
  return <div className="pointer-events-none absolute top-0 bottom-0" style={{ left: "calc(50% - 1.2cqw)", width: cq(2.4), background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06) 50%, transparent)" }} />;
}

/** Una forma curva de color (las manchas del folleto). */
function Blob({ d, style, fill = TEAL, opacity = 1 }: { d: string; style: React.CSSProperties; fill?: string; opacity?: number }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute" style={style} aria-hidden>
      <path d={d} fill={fill} opacity={opacity} />
    </svg>
  );
}
const BLOB_A = "M62 2C82 4 98 18 97 40C96 58 84 66 88 80C92 94 76 100 58 97C40 94 34 84 18 86C4 88 -2 72 4 58C10 44 22 42 20 26C18 10 42 0 62 2Z";
const BLOB_B = "M30 4C52 -2 70 10 84 8C98 6 102 30 92 46C84 60 96 74 86 88C76 100 52 96 38 92C22 88 4 96 2 76C0 58 14 52 10 36C6 20 12 9 30 4Z";
const BLOB_C = "M48 0C70 0 100 6 100 30L100 100L0 100C6 84 24 78 22 60C20 42 4 38 8 22C12 8 28 0 48 0Z";

/** La pestaña de color con su texto (como «Suscripción» del folleto). */
function Tab({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="inline-block" style={{ background: TEAL, color: "#fff", padding: `${cq(1)} ${cq(2.2)} ${cq(1.1)}`, borderRadius: `0 ${cq(1.2)} ${cq(1.2)} 0`, boxShadow: "0 0.4cqw 1.2cqw rgba(20,128,139,0.25)" }}>
      <div style={{ fontSize: cq(2.1), fontWeight: 300, lineHeight: 1.1 }}>{title}</div>
      <div style={{ fontSize: cq(1.05), opacity: 0.92, marginTop: cq(0.2) }}>{sub}</div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: cq(1.05), color: TEAL_DARK, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600 }}>{children}</p>;
}

function Title({ children, size = 3.6 }: { children: React.ReactNode; size?: number }) {
  return <h2 style={{ fontSize: cq(size), fontWeight: 250, lineHeight: 1.08, letterSpacing: "-0.01em", color: "#1f2a2e", marginTop: cq(0.6) }}>{children}</h2>;
}

function Bullets({ items, size = 1.3 }: { items: string[]; size?: number }) {
  return (
    <ul style={{ fontSize: cq(size), color: "#2a3438", lineHeight: 1.35 }}>
      {items.map((x) => (
        <li key={x} className="flex items-start" style={{ gap: cq(0.8), marginTop: cq(0.55) }}>
          <span style={{ color: TEAL, fontSize: cq(size * 0.8), marginTop: cq(0.15) }}>▶</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** Una captura de la app en su marco. */
function Shot({ src, alt, style, fade = false }: { src: string; alt: string; style: React.CSSProperties; fade?: boolean }) {
  return (
    <div className="absolute overflow-hidden" style={{ borderRadius: cq(0.8), boxShadow: "0 1.2cqw 3cqw rgba(15,40,45,0.22)", background: "#fff", ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="block h-full w-full object-cover object-left-top" loading="eager" />
      {fade && <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 38%)" }} />}
    </div>
  );
}

/** Lo que dibuja el recorrido del cliente: un tablero con barras, un Gantt, una curva y tarjetas. */
function JourneyArt() {
  return (
    <svg viewBox="0 0 400 300" className="absolute" style={{ left: "10%", top: "16%", width: "80%", height: "62%" }} aria-hidden>
      <defs>
        <filter id="sh" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0b3d44" floodOpacity="0.25" />
        </filter>
      </defs>
      {/* el tablero */}
      <rect x="40" y="40" width="250" height="170" rx="12" fill="#ffffff" filter="url(#sh)" />
      <rect x="56" y="56" width="70" height="8" rx="4" fill="#cfd8dc" />
      <rect x="56" y="70" width="44" height="6" rx="3" fill="#e3e9eb" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={62 + i * 34} y={190 - [50, 80, 64, 104, 90, 120][i]} width="18" height={[50, 80, 64, 104, 90, 120][i]} rx="4" fill={i % 2 ? "#7c5cd6" : TEAL} />
      ))}
      <path d="M58 168 C 110 160, 140 110, 180 104 S 250 70, 276 62" fill="none" stroke="#f2b134" strokeWidth="4" strokeLinecap="round" />
      {/* el Gantt */}
      <rect x="230" y="120" width="150" height="110" rx="12" fill="#ffffff" filter="url(#sh)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={244 + [0, 18, 34, 56, 78][i]} y={136 + i * 17} width={[50, 60, 44, 52, 40][i]} height="9" rx="4.5" fill={i === 2 ? "#f06d5a" : i % 2 ? "#7c5cd6" : TEAL} />
      ))}
      {/* las tarjetas */}
      <rect x="250" y="22" width="110" height="64" rx="10" fill="#ffffff" filter="url(#sh)" />
      <circle cx="272" cy="44" r="10" fill={TEAL_SOFT} />
      <path d="M267 44 l4 4 l7 -8" stroke={TEAL_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="290" y="38" width="56" height="7" rx="3.5" fill="#cfd8dc" />
      <rect x="290" y="50" width="38" height="6" rx="3" fill="#e3e9eb" />
      <rect x="264" y="66" width="82" height="8" rx="4" fill="#7c5cd6" opacity="0.85" />
      <rect x="10" y="190" width="120" height="70" rx="10" fill="#ffffff" filter="url(#sh)" />
      <circle cx="34" cy="214" r="11" fill="#fdecc8" />
      <path d="M29 214 h10 M34 209 v10" stroke="#d89614" strokeWidth="3" strokeLinecap="round" />
      <rect x="52" y="208" width="62" height="7" rx="3.5" fill="#cfd8dc" />
      <rect x="52" y="220" width="40" height="6" rx="3" fill="#e3e9eb" />
      <rect x="24" y="240" width="92" height="7" rx="3.5" fill={TEAL} opacity="0.75" />
      {/* las flechas que suben */}
      <circle cx="150" cy="30" r="13" fill="#ffffff" filter="url(#sh)" />
      <path d="M150 37 v-13 m-5 5 l5 -5 l5 5" stroke={TEAL_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="205" cy="238" r="13" fill="#ffffff" filter="url(#sh)" />
      <path d="M205 245 v-13 m-5 5 l5 -5 l5 5" stroke="#7c5cd6" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function DossierPage({ lang }: { lang: Lang }) {
  const t = DOSSIER[lang];
  const ex = t.examples.items.map((it) => {
    const e = EXAMPLES.find((x) => x.slug === it.slug);
    const d = e?.data[lang];
    return { ...it, img: d ? exampleFile(it.slug, lang, d.view3d) : "" };
  });
  const pad = { left: cq(5), right: cq(4), top: cq(5) };
  return (
    <>
      <div className="print-hide">
        <SiteHeader lang={lang} alt={DOSSIER_PAGE} />
        <section className="bg-night pt-4 pb-10 text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
            <div>
              <a href={HOME[lang]} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
                <ArrowLeft className="size-4" aria-hidden />
                BIM30
              </a>
              <h1 className="mt-3 text-3xl font-light tracking-tight sm:text-4xl">{t.title}</h1>
              <p className="mt-2 max-w-2xl text-white/70">{t.print}</p>
            </div>
            <a href={DOSSIER_PDF[lang]} download className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ background: TEAL }}>
              <Download className="size-4" aria-hidden />
              {t.download}
            </a>
          </div>
        </section>
      </div>

      <main className="dossier space-y-10 bg-[#eef2f3] px-4 py-12 print:space-y-0 print:bg-white print:p-0">
        {/* 1 · Portada */}
        <Sheet>
          <Half side="l">
            <div className="absolute" style={{ left: cq(5), top: cq(5) }}>
              <div className="flex items-center" style={{ gap: cq(1.2) }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/bim30.png" alt="" style={{ width: cq(4), height: cq(4) }} />
                <span style={{ fontSize: cq(3), fontWeight: 700, letterSpacing: "-0.02em", color: "#1f2a2e" }}>BIM30</span>
              </div>
            </div>
            <div className="absolute" style={{ left: 0, top: cq(15) }}>
              <Tab title={t.cover.tab} sub={t.cover.tabSub} />
            </div>
            <div className="absolute" style={{ left: cq(5), right: cq(3), top: cq(27) }}>
              <Eyebrow>
                {t.cover.eyebrow} · {lang === "es" ? "versión" : "version"} {VERSION}
              </Eyebrow>
              <h1 style={{ fontSize: cq(4.6), fontWeight: 200, lineHeight: 1.05, color: "#1f2a2e", marginTop: cq(1), letterSpacing: "-0.015em" }}>{t.cover.title}</h1>
              <p style={{ fontSize: cq(1.5), color: GREY, lineHeight: 1.45, marginTop: cq(2), maxWidth: cq(40) }}>{t.cover.lead}</p>
              <div className="flex flex-wrap" style={{ gap: cq(0.8), marginTop: cq(2.4) }}>
                {t.cover.chips.map((c) => (
                  <span key={c} style={{ fontSize: cq(1), color: TEAL_DARK, border: `1px solid ${TEAL}`, borderRadius: cq(2), padding: `${cq(0.35)} ${cq(1.1)}` }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <p className="absolute" style={{ left: cq(5), bottom: cq(3), fontSize: cq(1.1), color: GREY, letterSpacing: "0.06em" }}>
              www.bim30.com
            </p>
          </Half>
          <Half side="r">
            <Blob d={BLOB_C} style={{ left: "6%", top: 0, width: "94%", height: "100%" }} />
            <Blob d={BLOB_A} fill="#ffffff" opacity={0.12} style={{ left: "52%", top: "6%", width: "44%", height: "40%" }} />
            <Shot src={shot(lang, "window")} alt="BIM30" style={{ left: "16%", top: "17%", width: "92%", height: "56%", transform: "rotate(-2deg)" }} />
            <div className="absolute flex" style={{ left: "14%", right: "6%", bottom: "9%", gap: cq(1.2) }}>
              {t.cover.badges.map((b) => (
                <div key={b.label} className="flex-1" style={{ background: "#ffffff", borderRadius: cq(1), padding: `${cq(1)} ${cq(1.2)}`, boxShadow: "0 0.6cqw 1.6cqw rgba(0,0,0,0.15)" }}>
                  <div style={{ fontSize: cq(2.6), fontWeight: 300, color: TEAL_DARK, lineHeight: 1 }}>{b.value}</div>
                  <div style={{ fontSize: cq(0.95), color: GREY, marginTop: cq(0.4), lineHeight: 1.25 }}>{b.label}</div>
                </div>
              ))}
            </div>
          </Half>
        </Sheet>

        {/* 2 · Qué ofrece */}
        <Sheet n={2}>
          <Half side="l">
            <div className="absolute" style={{ left: 0, top: cq(4) }}>
              <Tab title={t.offer.tab} sub={t.offer.tabSub} />
            </div>
            <div className="absolute" style={{ left: cq(5), right: cq(3), top: cq(14) }}>
              <Title size={3.8}>{t.offer.title}</Title>
              <p style={{ fontSize: cq(1.3), color: GREY, marginTop: cq(0.8), lineHeight: 1.4 }}>{t.offer.lead}</p>
              <div className="grid grid-cols-2" style={{ columnGap: cq(2.5), marginTop: cq(1.6) }}>
                {t.offer.groups.map((g, i) => (
                  <div key={g.title} style={{ gridColumn: i === 2 ? "1 / span 2" : undefined, marginTop: i === 2 ? cq(1.4) : 0 }}>
                    <p style={{ fontSize: cq(1.15), color: TEAL_DARK, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>▸ {g.title}</p>
                    <div style={i === 2 ? { columnCount: 2, columnGap: cq(2.5) } : undefined}>
                      <Bullets items={g.items} size={1.2} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Half>
          <Fold />
          <Half side="r" style={{ background: "linear-gradient(180deg,#f7fafb,#eef3f4)" }}>
            <Blob d={BLOB_B} fill={TEAL_SOFT} style={{ left: "8%", top: "6%", width: "86%", height: "70%" }} />
            <Shot src={shot(lang, "item-links")} alt="" style={{ left: "6%", top: "12%", width: "100%", height: "58%" }} fade />
            <div className="absolute" style={{ left: "10%", right: "10%", bottom: "12%", border: `2px solid ${TEAL}`, borderRadius: cq(1.4), padding: `${cq(1.2)} ${cq(1.6)}`, background: "#ffffff" }}>
              <p style={{ fontSize: cq(1.25), color: TEAL_DARK, lineHeight: 1.4 }}>{t.offer.note}</p>
            </div>
          </Half>
        </Sheet>

        {/* 3 · Recorrido del cliente */}
        <Sheet n={3}>
          <Half side="l">
            <div className="absolute" style={{ ...pad }}>
              <Title size={4.2}>{t.journey.title}</Title>
              <ol style={{ marginTop: cq(2.2) }}>
                {t.journey.steps.map((s, i) => (
                  <li key={s} className="flex items-baseline" style={{ gap: cq(1.2), fontSize: cq(1.7), fontWeight: 300, letterSpacing: "0.14em", textTransform: "uppercase", color: i % 2 ? "#8b979b" : "#4b575b", lineHeight: 1.55 }}>
                    <span style={{ fontSize: cq(1), color: TEAL_DARK, fontWeight: 600, letterSpacing: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p style={{ fontSize: cq(1.3), color: GREY, marginTop: cq(2.2), lineHeight: 1.45, maxWidth: cq(38) }}>{t.journey.text}</p>
            </div>
          </Half>
          <Fold />
          <Half side="r">
            <Blob d={BLOB_A} style={{ left: "4%", top: "4%", width: "96%", height: "92%" }} />
            <Blob d={BLOB_B} fill="#ffffff" opacity={0.14} style={{ left: "-4%", top: "58%", width: "50%", height: "40%" }} />
            <JourneyArt />
            <div className="absolute grid grid-cols-2" style={{ left: "10%", right: "8%", bottom: "8%", gap: cq(0.9) }}>
              {t.journey.stages.map((s) => (
                <div key={s.title} style={{ background: "rgba(255,255,255,0.94)", borderRadius: cq(0.9), padding: `${cq(0.7)} ${cq(1)}` }}>
                  <p style={{ fontSize: cq(1.05), fontWeight: 600, color: TEAL_DARK }}>{s.title}</p>
                  <p style={{ fontSize: cq(0.9), color: GREY, lineHeight: 1.3, marginTop: cq(0.2) }}>{s.text}</p>
                </div>
              ))}
            </div>
          </Half>
        </Sheet>

        {/* 4 · Del plano al presupuesto */}
        <Sheet n={4}>
          <Half side="l" style={{ background: "linear-gradient(180deg,#f7fafb,#eef3f4)" }}>
            <Blob d={BLOB_B} fill={TEAL} opacity={0.9} style={{ left: "-10%", top: "8%", width: "70%", height: "62%" }} />
            <Shot src={shot(lang, "cad-3d")} alt="" style={{ left: "8%", top: "10%", width: "86%", height: "48%" }} />
            <div className="absolute grid grid-cols-3" style={{ left: "8%", right: "6%", top: "64%", gap: cq(1) }}>
              {[
                ["arch", t.plans.tabs[0]],
                ["cad-struct", t.plans.tabs[1]],
                ["cad-earth", t.plans.tabs[2]],
              ].map(([img, tab]) => {
                const x = tab as { name: string; text: string };
                return (
                  <div key={x.name} style={{ background: "#ffffff", borderRadius: cq(0.8), overflow: "hidden", boxShadow: "0 0.6cqw 1.4cqw rgba(0,0,0,0.12)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot(lang, img as string)} alt="" className="block w-full object-cover object-center" style={{ height: cq(7.5) }} />
                    <div style={{ padding: `${cq(0.6)} ${cq(0.8)}` }}>
                      <p style={{ fontSize: cq(1.05), fontWeight: 600, color: TEAL_DARK }}>{x.name}</p>
                      <p style={{ fontSize: cq(0.85), color: GREY, lineHeight: 1.25 }}>{x.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Half>
          <Fold />
          <Half side="r">
            <div className="absolute" style={{ ...pad }}>
              <Eyebrow>{t.plans.eyebrow}</Eyebrow>
              <Title size={3.9}>{t.plans.title}</Title>
              <p style={{ fontSize: cq(1.3), color: GREY, marginTop: cq(1.6), lineHeight: 1.5 }}>{t.plans.text}</p>
              <div style={{ marginTop: cq(1.4) }}>
                <Bullets items={t.plans.points} />
              </div>
              <div style={{ marginTop: cq(2.4), border: `2px solid ${TEAL}`, borderRadius: cq(1.4), padding: `${cq(1)} ${cq(1.4)}` }}>
                <p style={{ fontSize: cq(1.3), color: TEAL_DARK }}>{t.plans.note}</p>
              </div>
            </div>
          </Half>
        </Sheet>

        {/* 5 · Programación */}
        <Sheet n={5}>
          <Half side="l">
            <div className="absolute" style={{ ...pad }}>
              <Eyebrow>{t.schedule.eyebrow}</Eyebrow>
              <Title size={3.9}>{t.schedule.title}</Title>
              <p style={{ fontSize: cq(1.3), color: GREY, marginTop: cq(1.6), lineHeight: 1.5 }}>{t.schedule.text}</p>
              <div style={{ marginTop: cq(1.4) }}>
                <Bullets items={t.schedule.points} />
              </div>
              <div className="flex" style={{ gap: cq(1), marginTop: cq(2.4) }}>
                {t.schedule.stats.map((s) => (
                  <div key={s.value} className="flex-1" style={{ background: TEAL_SOFT, borderRadius: cq(1), padding: `${cq(0.9)} ${cq(1)}` }}>
                    <div style={{ fontSize: cq(1.9), fontWeight: 300, color: TEAL_DARK }}>{s.value}</div>
                    <div style={{ fontSize: cq(0.9), color: GREY, lineHeight: 1.25 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Half>
          <Fold />
          <Half side="r">
            <Blob d={BLOB_C} style={{ left: "10%", top: 0, width: "90%", height: "100%" }} />
            <Shot src={shot(lang, "gantt")} alt="" style={{ left: "8%", top: "9%", width: "88%", height: "44%" }} />
            <Shot src={shot(lang, "scurve")} alt="" style={{ left: "4%", top: "57%", width: "44%", height: "32%" }} />
            <Shot src={shot(lang, "cert")} alt="" style={{ left: "52%", top: "57%", width: "44%", height: "32%" }} />
          </Half>
        </Sheet>

        {/* 6 · IA y API */}
        <Sheet n={6}>
          <Half side="l">
            <Blob d={BLOB_A} fill={TEAL_SOFT} style={{ left: "4%", top: "6%", width: "92%", height: "88%" }} />
            <Shot src={shot(lang, "ai-mcp")} alt="" style={{ left: "8%", top: "10%", width: "84%", height: "48%" }} />
            <div className="absolute" style={{ left: "10%", right: "10%", top: "63%", background: "#13232a", borderRadius: cq(1), padding: `${cq(1.2)} ${cq(1.4)}`, boxShadow: "0 1cqw 2.4cqw rgba(0,0,0,0.25)" }}>
              <pre style={{ fontSize: cq(1.05), color: "#bdecef", lineHeight: 1.45, whiteSpace: "pre-wrap", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>{t.ai.code}</pre>
              <p style={{ fontSize: cq(0.95), color: TEAL, marginTop: cq(0.8) }}>{t.ai.providers}</p>
            </div>
          </Half>
          <Fold />
          <Half side="r">
            <div className="absolute" style={{ ...pad }}>
              <Eyebrow>{t.ai.eyebrow}</Eyebrow>
              <Title size={3.9}>{t.ai.title}</Title>
              <p style={{ fontSize: cq(1.3), color: GREY, marginTop: cq(1.6), lineHeight: 1.5 }}>{t.ai.text}</p>
              <div style={{ marginTop: cq(1.4) }}>
                <Bullets items={t.ai.points} />
              </div>
            </div>
          </Half>
        </Sheet>

        {/* 7 · Obras de ejemplo */}
        <Sheet n={7}>
          <div className="absolute" style={{ left: cq(5), right: cq(5), top: cq(4.5) }}>
            <div className="flex items-end justify-between" style={{ gap: cq(4) }}>
              <div>
                <Eyebrow>{t.examples.eyebrow}</Eyebrow>
                <Title size={3.6}>{t.examples.title}</Title>
              </div>
              <p style={{ fontSize: cq(1.2), color: GREY, lineHeight: 1.45, maxWidth: cq(38) }}>{t.examples.text}</p>
            </div>
            <div className="grid" style={{ gridTemplateColumns: `repeat(${ex.length > 8 ? 5 : 4}, minmax(0, 1fr))`, gap: cq(1.4), marginTop: cq(2.6) }}>
              {ex.map((e) => (
                <div key={e.slug} style={{ borderRadius: cq(1), overflow: "hidden", background: "#ffffff", boxShadow: "0 0.6cqw 1.8cqw rgba(15,40,45,0.14)", border: "1px solid #e3e9eb" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.img} alt={e.name} className="block w-full object-cover" style={{ height: cq(ex.length > 8 ? 10 : 12.5), background: "#eef3f4" }} />
                  <div style={{ padding: `${cq(0.8)} ${cq(1.1)}`, borderTop: `3px solid ${TEAL}` }}>
                    <p style={{ fontSize: cq(1.25), fontWeight: 500, color: "#1f2a2e" }}>{e.name}</p>
                    <p style={{ fontSize: cq(0.95), color: GREY }}>{e.fact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Blob d={BLOB_B} fill={TEAL} opacity={0.12} style={{ right: "-6%", top: "-10%", width: "30%", height: "34%" }} />
        </Sheet>

        {/* 8 · Formatos y licencia */}
        <Sheet n={8}>
          <Half side="l">
            <div className="absolute" style={{ ...pad }}>
              <Eyebrow>{t.license.eyebrow}</Eyebrow>
              <Title size={3.7}>{t.license.title}</Title>
              <p style={{ fontSize: cq(1.1), color: TEAL_DARK, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: cq(2) }}>▸ {t.license.formatsTitle}</p>
              <div className="grid grid-cols-2" style={{ gap: cq(1.2), marginTop: cq(1.4) }}>
                {t.license.formats.map((f) => (
                  <div key={f.name} style={{ border: "1px solid #dfe7e9", borderLeft: `3px solid ${TEAL}`, borderRadius: cq(0.8), padding: `${cq(1.1)} ${cq(1.2)}` }}>
                    <p style={{ fontSize: cq(1.5), fontWeight: 500, color: "#1f2a2e" }}>{f.name}</p>
                    <p style={{ fontSize: cq(1), color: GREY, lineHeight: 1.3, marginTop: cq(0.2) }}>{f.what}</p>
                  </div>
                ))}
              </div>
            </div>
          </Half>
          <Fold />
          <Half side="r">
            <Blob d={BLOB_C} style={{ left: "6%", top: 0, width: "94%", height: "100%" }} />
            <div className="absolute grid grid-cols-2" style={{ left: "14%", right: "6%", top: "12%", gap: cq(1.2) }}>
              {t.license.plans.map((p, i) => (
                <div key={p.name} style={{ background: "#ffffff", borderRadius: cq(1.2), padding: `${cq(1.4)} ${cq(1.4)}`, boxShadow: "0 1cqw 2.4cqw rgba(0,0,0,0.18)", outline: i === 1 ? `3px solid #f2b134` : undefined }}>
                  <p style={{ fontSize: cq(1.1), color: GREY, letterSpacing: "0.12em", textTransform: "uppercase" }}>{p.name}</p>
                  <p style={{ fontSize: cq(2.6), fontWeight: 300, color: TEAL_DARK, marginTop: cq(0.3) }}>{p.price}</p>
                  <p style={{ fontSize: cq(0.95), color: GREY, lineHeight: 1.35, marginTop: cq(0.6) }}>{p.who}</p>
                  <Bullets items={p.items} size={1} />
                </div>
              ))}
            </div>
            <div className="absolute" style={{ left: "32%", right: "6%", bottom: "13%", color: "#ffffff" }}>
              <p style={{ fontSize: cq(3), fontWeight: 200, lineHeight: 1.1 }}>{t.license.contactTitle}</p>
              <p style={{ fontSize: cq(1.25), lineHeight: 1.45, marginTop: cq(0.8), opacity: 0.95 }}>{t.license.contact}</p>
              <p style={{ fontSize: cq(1.8), fontWeight: 600, marginTop: cq(1.4), letterSpacing: "0.04em" }}>{t.license.site}</p>
            </div>
          </Half>
        </Sheet>
      </main>
    </>
  );
}
