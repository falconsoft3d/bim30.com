import { CONTENT, FAQ_PAGE, HOME, NEWS_PAGE, manualPdf, type Lang } from "@/lib/content";
import { DOSSIER, DOSSIER_PAGE } from "@/lib/dossier";
import { EXAMPLES_PAGE, EXAMPLES_TEXT } from "@/lib/examples";
import { MobileMenu } from "@/components/mobile-menu";
import { BLOG_PAGE, BLOG_UI } from "@/lib/blog";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/bim30.png" alt="" width={36} height={36} className="size-9" />
      <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>BIM30</span>
    </span>
  );
}

/**
 * El menú de arriba, igual en todas las páginas. En la portada va encima del héroe
 * (overlay); en las demás, en su franja oscura. alt: esta página en cada idioma.
 */
export function SiteHeader({ lang, alt, overlay = false }: { lang: Lang; alt: Record<Lang, string>; overlay?: boolean }) {
  const t = CONTENT[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  const home = HOME[lang] === "/" ? "" : HOME[lang];
  const nav: [string, string][] = [
    [`${home}/#funciones`, t.nav.features],
    [`${home}/#programacion`, t.nav.schedule],
    [`${home}/#formatos`, t.nav.formats],
    [`${home}/#capturas`, t.nav.screens],
    [`${home}/#licencia`, t.nav.license],
    [EXAMPLES_PAGE[lang], EXAMPLES_TEXT[lang].nav],
    [BLOG_PAGE[lang], BLOG_UI[lang].nav],
    [DOSSIER_PAGE[lang], DOSSIER[lang].nav],
    [FAQ_PAGE[lang], t.nav.faq],
    [NEWS_PAGE[lang], t.nav.news],
    [manualPdf(lang), t.nav.manual],
  ];
  return (
    <header className={overlay ? "absolute inset-x-0 top-0 z-20" : "relative z-20 bg-night"}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5">
        <a href={HOME[lang]} aria-label="BIM30">
          <Logo light />
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-white/80 lg:flex">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={alt[other]} hrefLang={other} className="text-sm font-medium text-white/80 hover:text-white">
            {t.footer.lang}
          </a>
          <a
            href={`${home}/#descargar`}
            className="hidden rounded-lg bg-amber px-4 py-2 text-sm font-semibold text-night transition-colors hover:bg-yellow-300 sm:inline-flex"
          >
            {t.nav.download}
          </a>
          <MobileMenu nav={nav} download={[`${home}/#descargar`, t.nav.download]} label={lang === "es" ? "Menú" : "Menu"} />
        </div>
      </div>
    </header>
  );
}
