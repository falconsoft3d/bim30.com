import { ArrowLeft, Box, CalendarRange, Download, FileDown, FileText, Layers, Presentation, Ruler } from "lucide-react";
import { ExampleLinks, type LinkedItem } from "@/components/example-links";
import { Lightbox } from "@/components/lightbox";
import { SiteHeader } from "@/components/site-header";
import {
  EXAMPLES,
  EXAMPLES_UI,
  date,
  exampleAlternates,
  exampleFile,
  exampleOf,
  fileSize,
  money,
  num,
  presentationAlternates,
  type Example,
  type ExampleData,
  type ExamplesUi,
  type Headline,
} from "@/lib/example-data";
import { manualPdf, type Lang } from "@/lib/content";
import { EXAMPLES_PAGE } from "@/lib/examples";

const SCRIPT_URL = "https://github.com/falconsoft3d/dmarlonstudio.com/blob/main/scripts/examples";

function builtArea(d: ExampleData) {
  return d.built.ground + (d.built.upper ?? 0);
}

/** Las cifras de la obra, en una fila. */
function Stats({ lang, d, u, h }: { lang: Lang; d: ExampleData; u: ExamplesUi; h?: Headline }) {
  const stats = [
    { icon: Ruler, value: h ? h.value : `${num(lang, builtArea(d), 0)} m²`, label: h ? h.label : u.built },
    { icon: Layers, value: String(d.plans.length), label: u.plansN },
    { icon: FileText, value: money(lang, d.budget.cost, d.budget.currency), label: u.budget.toLowerCase() },
    { icon: CalendarRange, value: String(Math.round(d.schedule.days / 5)), label: u.weeks },
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-lg border border-line bg-soft px-3 py-2.5">
          <dt className="flex items-center gap-1.5 text-xs text-muted">
            <s.icon className="size-3.5" aria-hidden />
            {s.label}
          </dt>
          <dd className="mt-1 font-semibold tabular-nums">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Diagrama de barras de la programación, en SVG (sin JavaScript). */
export function Gantt({ lang, d, compact = false }: { lang: Lang; d: ExampleData; compact?: boolean }) {
  const tasks = compact ? d.schedule.tasks.filter((t) => t.level === 0) : d.schedule.tasks;
  const day = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 864e5;
  const t0 = day(d.schedule.start);
  const t1 = day(d.schedule.finish) + 1;
  const W = 1000;
  const L = compact ? 300 : 360;
  const rowH = compact ? 30 : 20;
  const top = 26;
  const H = top + tasks.length * rowH + 6;
  const x = (iso: string) => L + ((day(iso) - t0) / (t1 - t0)) * (W - L - 8);
  // una marca al principio de cada mes
  const months: { x: number; label: string }[] = [];
  const s = new Date(d.schedule.start + "T00:00:00Z");
  for (let m = new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + 1, 1)); m.getTime() / 864e5 < t1; m = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 1, 1))) {
    const iso = m.toISOString().slice(0, 10);
    months.push({ x: x(iso), label: new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", { month: "short", timeZone: "UTC" }).format(m) });
  }
  const cut = (t: string, n: number) => (t.length > n ? t.slice(0, n - 1) + "…" : t);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${d.name} · ${date(lang, d.schedule.start)} – ${date(lang, d.schedule.finish)}`}>
      <text x={L} y={14} className="fill-muted" fontSize={11}>
        {date(lang, d.schedule.start)}
      </text>
      {months.map((m) => (
        <g key={m.x}>
          <line x1={m.x} x2={m.x} y1={top - 6} y2={H} className="stroke-line" strokeWidth={1} />
          <text x={m.x + 3} y={14} className="fill-muted" fontSize={11}>
            {m.label}
          </text>
        </g>
      ))}
      {tasks.map((t, i) => {
        const y = top + i * rowH;
        const sum = t.level === 0;
        const bx = x(t.start);
        const bw = Math.max(3, x(t.finish) + (W - L - 8) / (t1 - t0) - bx);
        const bh = sum ? (compact ? 14 : 8) : 10;
        const fill = t.critical && !sum ? "#dc2626" : sum ? "var(--color-ink, #111)" : "var(--color-brand, #2563eb)";
        return (
          <g key={t.code}>
            <text x={sum ? 4 : 18} y={y + rowH / 2 + 4} fontSize={compact ? 13 : 11} fontWeight={sum ? 600 : 400} className="fill-ink">
              {cut(`${t.code} ${t.name}`, compact ? 40 : 52)}
            </text>
            <rect x={bx} y={y + (rowH - bh) / 2} width={bw} height={bh} rx={2} fill={fill} opacity={sum ? 0.75 : 0.9} />
          </g>
        );
      })}
    </svg>
  );
}

/** El presupuesto por capítulos, con una barra por su peso. */
function Chapters({ lang, d, u, h }: { lang: Lang; d: ExampleData; u: ExamplesUi; h?: Headline }) {
  const s = u.sections;
  const max = Math.max(...d.budget.chapters.map((c) => c.amount));
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-line text-left text-xs text-muted">
          <th className="py-2 pr-3 font-medium">{s.chapter}</th>
          <th className="hidden py-2 pr-3 font-medium sm:table-cell" />
          <th className="py-2 text-right font-medium">{s.amount}</th>
        </tr>
      </thead>
      <tbody>
        {d.budget.chapters.map((c) => (
          <tr key={c.code} className="border-b border-line/60">
            <td className="py-2 pr-3">
              <span className="font-mono text-xs text-muted">{c.code}</span> {c.name}
              <span className="ml-1 text-xs text-muted">
                · {c.items} {s.items}
              </span>
            </td>
            <td className="hidden w-40 py-2 pr-3 sm:table-cell">
              <div className="h-2 rounded-full bg-soft">
                <div className="h-2 rounded-full bg-brand" style={{ width: `${(100 * c.amount) / max}%` }} />
              </div>
            </td>
            <td className="py-2 text-right tabular-nums">{money(lang, c.amount, d.budget.currency)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td className="pt-3 pr-3 font-semibold" colSpan={2}>
            {s.cost}
          </td>
          <td className="pt-3 text-right font-semibold tabular-nums">{money(lang, d.budget.cost, d.budget.currency)}</td>
        </tr>
        <tr>
          <td className="pt-1 pr-3 text-muted" colSpan={2}>
            {s.sale}
          </td>
          <td className="pt-1 text-right text-muted tabular-nums">{money(lang, d.budget.sale, d.budget.currency)}</td>
        </tr>
        {!h && (
          <tr>
            <td className="pt-1 pr-3 text-xs text-muted" colSpan={3}>
              {money(lang, d.budget.cost / builtArea(d), d.budget.currency)} {s.perM2}
            </td>
          </tr>
        )}
      </tfoot>
    </table>
  );
}

function Rooms({ lang, d, u }: { lang: Lang; d: ExampleData; u: ExamplesUi }) {
  const s = u.sections;
  if (!d.rooms)
    return (
      <ul className="max-w-xl divide-y divide-line/60 text-sm">
        {(d.areas ?? []).map((r) => (
          <li key={String(r[0])} className="flex justify-between py-1.5">
            <span>{String(r[0])}</span>
            <span className="tabular-nums text-muted">
              {num(lang, Number(r[1]))} {r.length > 2 ? String(r[2]) : s.area}
            </span>
          </li>
        ))}
      </ul>
    );
  const groups: [string, [string, number][]][] = [
    [s.ground, d.rooms.ground.map((r) => [String(r[0]), Number(r[1])])],
    [s.upper, d.rooms.upper.map((r) => [String(r[0]), Number(r[1])])],
    [s.outdoor, [[s.porch, d.rooms.porch], [s.terrace, d.rooms.terrace]]],
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {groups.map(([g, rows]) => (
        <div key={g}>
          <p className="text-xs font-medium tracking-wide text-muted uppercase">{g}</p>
          <ul className="mt-2 divide-y divide-line/60 text-sm">
            {rows.map(([n, a]) => (
              <li key={n} className="flex justify-between py-1.5">
                <span>{n}</span>
                <span className="tabular-nums text-muted">
                  {num(lang, a)} {s.area}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const pc = (lang: Lang, v: number) => `${num(lang, 100 * v, 0)} %`;

/** El cálculo eléctrico: cada circuito con sus puntos, su intensidad, su protección, su cable y su caída de tensión. */
function ElectricalTable({ lang, el, u, compact = false }: { lang: Lang; el: NonNullable<ExampleData["electrical"]>; u: ExamplesUi; compact?: boolean }) {
  const s = u.sections;
  const th = "py-1.5 pr-3 text-left font-medium text-muted";
  const td = "py-1.5 pr-3 tabular-nums";
  const worst = Math.max(...el.circuits.map((c) => c.drop_pct), 3);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-line">
          <tr>
            <th className={th}>{s.circuit}</th>
            <th className={th}>{s.points}</th>
            {!compact && <th className={th}>P</th>}
            <th className={th}>{s.current}</th>
            <th className={th}>{s.breaker}</th>
            <th className={th}>{s.cable}</th>
            {!compact && <th className={th}>{s.runLength}</th>}
            <th className={th}>{s.drop}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/60">
          {el.circuits.map((c) => (
            <tr key={c.code}>
              <td className="py-1.5 pr-3">
                <span className="font-mono text-xs text-muted">{c.code}</span> {c.name}
              </td>
              <td className={td}>{c.points}</td>
              {!compact && <td className={td}>{num(lang, c.power_w, 0)} W</td>}
              <td className={td}>{num(lang, c.current_a, 1)} A</td>
              <td className={td}>
                {c.afdd ? "AFDD " : ""}
                {c.breaker_a} A
              </td>
              <td className="py-1.5 pr-3 font-mono text-xs">
                2×{num(lang, c.section_mm2, 1)}+T · Ø{c.tube_mm}
              </td>
              {!compact && <td className={td}>{num(lang, c.length_m, 1)} m</td>}
              <td className={td}>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-16 overflow-hidden rounded bg-soft ring-1 ring-line">
                    <span className="block h-full bg-brand" style={{ width: `${Math.min(100, (100 * c.drop_pct) / worst)}%` }} />
                  </span>
                  {num(lang, c.drop_pct, 2)} %
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted">
        {s.rcds}: {el.rcds.map((r) => `${r.id} (${r.type}): ${r.circuits.join(", ")}`).join(" · ")}
      </p>
    </div>
  );
}

/** El cálculo: las combinaciones con sus esfuerzos máximos y las barras por sección con su aprovechamiento. */
function AnalysisTables({ lang, a, u, compact = false }: { lang: Lang; a: NonNullable<ExampleData["analysis"]>; u: ExamplesUi; compact?: boolean }) {
  const s = u.sections;
  const nm = Object.fromEntries(a.combos.map((c) => [c.id, c.name]));
  const th = "py-1.5 pr-3 text-left font-medium text-muted";
  const td = "py-1.5 pr-3 tabular-nums";
  return (
    <div className={compact ? "grid gap-4 md:grid-cols-2" : "space-y-8"}>
      <div className="overflow-x-auto">
        <p className="mb-2 text-xs font-medium tracking-wide text-muted uppercase">{s.combos}</p>
        <table className="w-full text-sm">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>{s.combo}</th>
              {!compact && <th className={th}>{s.tension}</th>}
              <th className={th}>{s.compression}</th>
              {!compact && <th className={th}>{s.shear}</th>}
              <th className={th}>{s.moment}</th>
              <th className={th}>{s.deflection}</th>
              <th className={th}>{s.utilisation}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {a.combos.map((c) => (
              <tr key={c.id}>
                <td className="py-1.5 pr-3">
                  {c.name}
                  <span className="block text-xs text-muted">{c.formula}</span>
                </td>
                {!compact && <td className={td}>{num(lang, c.summary.n_max, 1)} kN</td>}
                <td className={td}>{num(lang, c.summary.n_min, 1)} kN</td>
                {!compact && <td className={td}>{num(lang, c.summary.v_max, 1)} kN</td>}
                <td className={td}>{num(lang, c.summary.m_max, 1)} kN·m</td>
                <td className={td}>
                  {num(lang, c.summary.deflection_max_mm, 1)} mm
                </td>
                <td className={td}>{pc(lang, c.summary.steel_ratio_max ?? 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-muted">
          {s.deflection} {s.allowable}: L/300 = {num(lang, a.deflection_limit_mm, 1)} mm · {a.combos[0]?.classification}
        </p>
      </div>
      <div className="overflow-x-auto">
        <p className="mb-2 text-xs font-medium tracking-wide text-muted uppercase">{s.members}</p>
        <table className="w-full text-sm">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>{s.members}</th>
              <th className={th}>{s.section}</th>
              {!compact && <th className={th}>{s.tension}</th>}
              {!compact && <th className={th}>{s.compression}</th>}
              <th className={th}>{s.utilisation}</th>
              <th className={th}>{s.governing}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {a.groups.map((g) => (
              <tr key={g.section}>
                <td className="py-1.5 pr-3">{g.name}</td>
                <td className="py-1.5 pr-3 font-mono text-xs">{g.section}</td>
                {!compact && <td className={td}>{num(lang, g.n_max, 1)} kN</td>}
                {!compact && <td className={td}>{num(lang, g.n_min, 1)} kN</td>}
                <td className={td}>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-16 overflow-hidden rounded bg-soft ring-1 ring-line">
                      <span className="block h-full bg-brand" style={{ width: `${Math.min(100, 100 * g.ratio)}%` }} />
                    </span>
                    {pc(lang, g.ratio)}
                  </span>
                </td>
                <td className="py-1.5 pr-3 text-xs text-muted">{nm[g.combo] ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EarthTables({ lang, ea, u, compact = false }: { lang: Lang; ea: NonNullable<ExampleData["earthworks"]>; u: ExamplesUi; compact?: boolean }) {
  const s = u.sections;
  const th = "py-1.5 pr-3 text-left font-medium text-muted";
  const td = "py-1.5 pr-3 tabular-nums";
  const m3 = (v: number) => `${num(lang, v, 0)} m³`;
  const m2 = (v: number, d = 0) => `${num(lang, v, d)} m²`;
  return (
    <div className={compact ? "grid gap-4 md:grid-cols-2" : "space-y-8"}>
      {ea.pads.length > 0 && <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>{s.pad}</th>
              <th className={th}>{s.level}</th>
              <th className={th}>{s.padArea}</th>
              <th className={th}>{s.cut}</th>
              <th className={th}>{s.fill}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {ea.pads.map((p) => (
              <tr key={p.name}>
                <td className="py-1.5 pr-3">{p.name}</td>
                <td className={td}>{num(lang, p.level, 2)}</td>
                <td className={td}>{m2(p.area)}</td>
                <td className={td}>{m3(p.cut)}</td>
                <td className={td}>{m3(p.fill)}</td>
              </tr>
            ))}
            <tr className="font-medium">
              <td className="py-1.5 pr-3">{s.earthTotal}</td>
              <td />
              <td />
              <td className={td}>{m3(ea.summary.cut)}</td>
              <td className={td}>{m3(ea.summary.fill)}</td>
            </tr>
          </tbody>
        </table>
      </div>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>{s.section2}</th>
              {!compact && <th className={th}>{s.length}</th>}
              <th className={th}>{s.cutArea}</th>
              <th className={th}>{s.fillArea}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {ea.sections.map((x) => (
              <tr key={x.name}>
                <td className="py-1.5 pr-3 font-mono text-xs">{x.name}</td>
                {!compact && <td className={td}>{num(lang, x.length, 0)} m</td>}
                <td className={td}>{m2(x.cut_area, 1)}</td>
                <td className={td}>{m2(x.fill_area, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** La estación de un PK: 4+250. */
function pkOf(v: number): string {
  const r = Math.round(v);
  return `${Math.floor(r / 1000)}+${String(r % 1000).padStart(3, "0")}`;
}

function RoadTables({ lang, rd, u, compact = false }: { lang: Lang; rd: NonNullable<ExampleData["road"]>; u: ExamplesUi; compact?: boolean }) {
  const s = u.sections;
  const th = "py-1.5 pr-3 text-left font-medium text-muted";
  const td = "py-1.5 pr-3 tabular-nums";
  const stations = (
    <div className="overflow-x-auto">
      {!compact && <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.stations}</p>}
      <table className="w-full text-sm">
        <thead className="border-b border-line">
          <tr>
            <th className={th}>{s.pk}</th>
            <th className={th}>{s.groundLevel}</th>
            <th className={th}>{s.grade}</th>
            <th className={th}>{s.diff}</th>
            <th className={th}>{s.cutArea}</th>
            <th className={th}>{s.fillArea}</th>
            <th className={th}>{s.mass}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/60">
          {rd.stations.map((x) => (
            <tr key={x.pk}>
              <td className="py-1.5 pr-3 font-mono text-xs">{pkOf(x.pk)}</td>
              <td className={td}>{num(lang, x.ground, 2)}</td>
              <td className={td}>{num(lang, x.grade, 2)}</td>
              <td className={td}>{x.diff > 0 ? "+" : ""}{num(lang, x.diff, 2)}</td>
              <td className={td}>{num(lang, x.cut_area, 1)} m²</td>
              <td className={td}>{num(lang, x.fill_area, 1)} m²</td>
              <td className={td}>{num(lang, x.mass, 0)} m³</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  if (compact) return stations;
  return (
    <div className="space-y-10">
      {stations}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-x-auto">
          <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.alignment}</p>
          <table className="w-full text-sm">
            <thead className="border-b border-line">
              <tr>
                <th className={th}>{s.kind}</th>
                <th className={th}>{s.fromPk}</th>
                <th className={th}>{s.toPk}</th>
                <th className={th}>{s.radius}</th>
                <th className={th}>{s.angle}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {rd.alignment.map((a) => (
                <tr key={a.start}>
                  <td className="py-1.5 pr-3">{a.kind === "C" ? s.curve : s.tangent}</td>
                  <td className="py-1.5 pr-3 font-mono text-xs">{pkOf(a.start)}</td>
                  <td className="py-1.5 pr-3 font-mono text-xs">{pkOf(a.end)}</td>
                  <td className={td}>{a.kind === "C" ? `${num(lang, a.radius, 0)} m` : ""}</td>
                  <td className={td}>{a.kind === "C" ? `${num(lang, Math.abs(a.angle), 0)}° ${a.angle > 0 ? "↺" : "↻"}` : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.vertical}</p>
          <table className="w-full text-sm">
            <thead className="border-b border-line">
              <tr>
                <th className={th}>{s.pk}</th>
                <th className={th}>{s.level}</th>
                <th className={th}>{s.vcurve}</th>
                <th className={th}>{s.slope}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {rd.pvis.map((v) => (
                <tr key={v.pk}>
                  <td className="py-1.5 pr-3 font-mono text-xs">{pkOf(v.pk)}</td>
                  <td className={td}>{num(lang, v.level, 2)}</td>
                  <td className={td}>{v.curve ? `${num(lang, v.curve, 0)} m` : ""}</td>
                  <td className={td}>{v.grade === null ? "" : `${v.grade > 0 ? "+" : ""}${num(lang, v.grade, 2)} %`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/** Los colores de unos valores: los de la leyenda de la lámina que los tiene todos. */
function gisColors(g: NonNullable<ExampleData["gis"]>, keys: string[]): Record<string, string> {
  const sh = g.sheets.find((q) => q.legend.length > 0 && keys.every((k) => q.legend.some((l) => l.label === k)));
  return Object.fromEntries((sh?.legend ?? []).map((l) => [l.label, l.color]));
}

function GisTables({ g, u, compact = false }: { g: NonNullable<ExampleData["gis"]>; u: ExamplesUi; compact?: boolean }) {
  const s = u.sections;
  const th = "py-1.5 pr-3 text-left font-medium text-muted";
  const td = "py-1.5 pr-3 tabular-nums";
  const table = (title: string, col: string, rows: [string, number][]) => {
    const c = gisColors(g, rows.map((r) => r[0]));
    return (
      <div className="overflow-x-auto">
        <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{title}</p>
        <table className="w-full text-sm">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>{col}</th>
              <th className={th}>{s.gisCount}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {rows.map(([k, v]) => (
              <tr key={k}>
                <td className="py-1.5 pr-3">
                  <span className="mr-2 inline-block size-3 rounded-full border border-black/20 align-[-1px]" style={{ background: c[k] ?? "#9E9E9E" }} />
                  {k}
                </td>
                <td className={td}>{v}</td>
              </tr>
            ))}
            <tr className="font-medium">
              <td className="py-1.5 pr-3">{s.total}</td>
              <td className={td}>{rows.reduce((a, r) => a + r[1], 0)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };
  return (
    <div className={compact ? "grid grid-cols-3 gap-6" : "grid gap-8 md:grid-cols-2 lg:grid-cols-3"}>
      {table(s.gisLamps, s.gisAction, Object.entries(g.lamp_actions))}
      {table(s.gisTreeActions, s.gisAction, Object.entries(g.tree_actions))}
      {table(s.gisSpecies, s.gisSpeciesCol, g.species.map((q) => [q.name, q.count] as [string, number]))}
    </div>
  );
}

function RobotTables({ lang, rb, u, compact = false }: { lang: Lang; rb: NonNullable<ExampleData["robot"]>; u: ExamplesUi; compact?: boolean }) {
  const s = u.sections;
  const th = "py-1.5 pr-3 text-left font-medium text-muted";
  const td = "py-1.5 pr-3 tabular-nums";
  const tg = rb.parts.reduce((a, p) => a + p.grams, 0);
  const tt = rb.parts.reduce((a, p) => a + p.hours, 0);
  const parts = (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-line">
          <tr>
            <th className={th}>{s.part}</th>
            <th className={th}>{s.qty}</th>
            <th className={th}>{s.sizeMm}</th>
            <th className={th}>{s.volume}</th>
            <th className={th}>{s.weight}</th>
            <th className={th}>{s.printTime}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/60">
          {rb.parts.map((p) => (
            <tr key={p.code}>
              <td className="py-1.5 pr-3">
                <span className="font-mono text-xs text-muted">{p.code}</span> {p.name}
              </td>
              <td className={td}>{p.qty}</td>
              <td className={td}>{p.size_mm.map((v) => num(lang, v, 0)).join(" × ")}</td>
              <td className={td}>{num(lang, p.volume_cm3, 1)} cm³</td>
              <td className={td}>{num(lang, p.grams, 0)} g</td>
              <td className={td}>{num(lang, p.hours, 1)} h</td>
            </tr>
          ))}
          <tr className="font-medium">
            <td className="py-1.5 pr-3">{s.total}</td>
            <td className={td}>{rb.parts.reduce((a, p) => a + p.qty, 0)}</td>
            <td className={td} />
            <td className={td} />
            <td className={td}>{num(lang, tg, 0)} g</td>
            <td className={td}>{num(lang, tt, 1)} h</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
  if (compact) return parts;
  return (
    <div className="space-y-10">
      {parts}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-x-auto">
          <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.beds}</p>
          <table className="w-full text-sm">
            <thead className="border-b border-line">
              <tr>
                <th className={th}>{s.bed}</th>
                <th className={th}>{s.part}</th>
                <th className={th}>{s.weight}</th>
                <th className={th}>{s.printTime}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {rb.beds.map((b, i) => (
                <tr key={i}>
                  <td className={td}>{i + 1}</td>
                  <td className="py-1.5 pr-3 font-mono text-xs">{b.parts.join(", ")}</td>
                  <td className={td}>{num(lang, b.grams, 0)} g</td>
                  <td className={td}>{num(lang, b.hours, 1)} h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.bought}</p>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-line/60">
              {rb.bought.map((b) => (
                <tr key={b.code}>
                  <td className="py-1.5 pr-3">{b.name}</td>
                  <td className={td}>× {b.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ButtonLink({ href, children, primary = false, download = false }: { href: string; children: React.ReactNode; primary?: boolean; download?: boolean }) {
  return (
    <a
      href={href}
      download={download || undefined}
      className={
        primary
          ? "inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-strong"
          : "inline-flex items-center justify-center gap-2 rounded-md border border-line bg-soft px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
      }
    >
      {children}
    </a>
  );
}

function Section({ id, title, text, children }: { id: string; title: string; text?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {text && <p className="mt-2 max-w-3xl text-muted text-pretty">{text}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/** /ejemplos: la lista de obras. */
export function ExamplesIndex({ lang }: { lang: Lang }) {
  const u = EXAMPLES_UI[lang];
  return (
    <>
      <SiteHeader lang={lang} alt={EXAMPLES_PAGE} />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6">
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">{u.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{u.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted text-pretty">{u.lead}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EXAMPLES.map((e) => (
              <ExampleCard key={e.slug} lang={lang} e={e} u={u} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function ExampleCard({ lang, e, u }: { lang: Lang; e: Example; u: ExamplesUi }) {
  const d = e.data[lang];
  const href = exampleAlternates(e.slug)[lang];
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      <a href={href} className="block bg-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={exampleFile(e.slug, lang, d.view3d)} alt={d.name} width={1536} height={1024} className="h-auto w-full" />
      </a>
      <div className="p-5">
        <h2 className="text-xl font-semibold tracking-tight">
          <a href={href} className="hover:text-brand">
            {d.name}
          </a>
        </h2>
        <p className="mt-2 text-muted">{e.text[lang].summary}</p>
        <div className="mt-4">
          <Stats lang={lang} d={d} u={u} h={e.text[lang].headline} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <ButtonLink href={href} primary>
            {u.open}
          </ButtonLink>
          <ButtonLink href={presentationAlternates(e.slug)[lang]}>
            <Presentation className="size-4" aria-hidden />
            {u.presentation}
          </ButtonLink>
          <ButtonLink href={exampleFile(e.slug, lang, d.zip.path)} download>
            <Download className="size-4" aria-hidden />
            .zip · {fileSize(lang, d.zip.size)}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

/** /ejemplos/<obra>: la obra entera. */
/** Las partidas medidas en los planos, con sus textos ya hechos para la parte que corre en el navegador. */
function linkedItems(lang: Lang, slug: string, d: ExampleData, u: ExamplesUi): LinkedItem[] {
  const ms: Record<string, string> = u.sections.measures;
  const cur = d.budget.currency;
  return d.links.map((x) => ({
    code: x.code,
    name: x.name,
    chapter: x.chapter,
    unit: x.unit,
    price: money(lang, x.price, cur),
    quantity: num(lang, x.quantity),
    amount: money(lang, x.amount, cur),
    lines: x.lines.map((m) => ({
      comment: m.comment,
      measure: ms[m.measure ?? ""] ?? m.measure ?? "",
      plan: m.plan ?? "",
      objects: m.objects ?? 0,
      partial: num(lang, m.partial),
    })),
    sheets: x.sheets.map((q) => ({ plan: q.plan, src: exampleFile(slug, lang, q.png) })),
  }));
}

export function ExampleDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const e = exampleOf(slug)!;
  const u = EXAMPLES_UI[lang];
  const s = u.sections;
  const d = e.data[lang];
  const x = e.text[lang];
  const f = (p: string) => exampleFile(slug, lang, p);
  const pdf = d.files.find((q) => q.path.startsWith(d.dirs.planos + "/") && q.path.endsWith(".pdf"))!;
  const dxfOf = (i: number) => d.files.filter((q) => q.path.endsWith(".dxf"))[i];
  const groups = [d.dirs.planos, d.dirs.render, d.dirs.pres, d.dirs.prog, d.dirs.docs];
  return (
    <>
      <SiteHeader lang={lang} alt={exampleAlternates(slug)} />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6">
          <a href={EXAMPLES_PAGE[lang]} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden />
            {u.title}
          </a>
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div>
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">{u.eyebrow}</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{d.name}</h1>
              <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{x.intro}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {x.facts.map((q) => (
                  <li key={q} className="rounded-full border border-line px-3 py-1 text-sm">
                    {q}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <ButtonLink href={f(d.zip.path)} primary download>
                  <Download className="size-4" aria-hidden />
                  {u.downloadAll} · {fileSize(lang, d.zip.size)}
                </ButtonLink>
                <ButtonLink href={presentationAlternates(slug)[lang]}>
                  <Presentation className="size-4" aria-hidden />
                  {u.presentation}
                </ButtonLink>
                <ButtonLink href={f(d.b30)} download>
                  <FileDown className="size-4" aria-hidden />
                  {u.openB30}
                </ButtonLink>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted">{x.source}</p>
            </div>
            <div>
              <a href={f(d.view3d)} data-lb="vista-3d" className="block cursor-zoom-in">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f(d.view3d)} alt={`${s.view3d} · ${d.name}`} width={1536} height={1024} className="h-auto w-full rounded-xl border border-line shadow-md" />
              </a>
              <div className="mt-4">
                <Stats lang={lang} d={d} u={u} h={e.text[lang].headline} />
              </div>
            </div>
          </div>
        </section>

        <Section id="planos" title={s.plans} text={s.plansText.replace("{n}", String(d.plans.length))}>
          <div className="mb-5">
            <ButtonLink href={f(pdf.path)} download>
              <FileDown className="size-4" aria-hidden />
              {s.allPdf} · {fileSize(lang, pdf.size)}
            </ButtonLink>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {d.plans.map((p, i) => (
              <figure key={p.png} className="overflow-hidden rounded-lg border border-line bg-white">
                <a href={f(p.png)} data-lb="planos" className="block cursor-zoom-in">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f(p.png)} alt={p.name} width={1984} height={1403} loading="lazy" className="h-auto w-full" />
                </a>
                <figcaption className="flex items-center justify-between gap-2 border-t border-line bg-white px-3 py-2 text-sm">
                  <span>{p.name}</span>
                  <span className="flex gap-3 text-xs">
                    <a href={f(p.png)} download className="text-muted hover:text-brand">
                      PNG
                    </a>
                    {dxfOf(i) && (
                      <a href={f(dxfOf(i).path)} download className="text-muted hover:text-brand">
                        DXF
                      </a>
                    )}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section id="vista-3d" title={x.viewTitle ?? s.view3d} text={x.renderNote}>
          <a href={f(d.view3d)} data-lb="vista-3d" className="block max-w-4xl cursor-zoom-in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f(d.view3d)} alt={`${s.view3d} · ${d.name}`} width={1536} height={1024} loading="lazy" className="h-auto w-full rounded-xl border border-line" />
          </a>
        </Section>

        {d.analysis && (
          <Section id="calculo" title={s.analysis} text={x.analysisText}>
            <p className="-mt-3 mb-6 text-sm text-muted">
              {d.analysis.loads_text ??
                (d.analysis.loads
                  ? s.loadsLine
                      .replace("{g}", num(lang, d.analysis.loads.g))
                      .replace("{s}", num(lang, d.analysis.loads.s))
                      .replace("{w}", num(lang, d.analysis.loads.w))
                      .replace("{bay}", num(lang, d.analysis.loads.bay))
                  : "")}
            </p>
            <AnalysisTables lang={lang} a={d.analysis} u={u} />
            <p className="mt-10 mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.diagrams}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.analysis.sheets.map((i) => d.plans[i]).filter(Boolean).map((p) => (
                <a key={p.png} href={f(p.png)} data-lb="hojas-1" className="cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f(p.png)} alt={p.name} width={1984} height={1403} loading="lazy" className="h-auto w-full" />
                  <span className="block border-t border-line px-3 py-2 text-sm">{p.name}</span>
                </a>
              ))}
            </div>
          </Section>
        )}

        {d.electrical && (
          <Section id="calculo-electrico" title={s.electrical} text={x.electricalText}>
            <p className="-mt-3 mb-6 text-sm text-muted">
              {s.electricalLine
                .replace("{p}", num(lang, d.electrical.power_w, 0))
                .replace("{u}", num(lang, d.electrical.voltage, 0))
                .replace("{a}", String(d.electrical.main_breaker_a))
                .replace("{s}", String(d.electrical.service.section_mm2))
                .replace("{l}", num(lang, d.electrical.service.length_m, 1))
                .replace("{d}", num(lang, d.electrical.service.drop_pct, 2))
                .replace("{r}", num(lang, d.electrical.earth.r_total, 2))
                .replace("{ring}", num(lang, d.electrical.earth.ring_m, 1))
                .replace("{rods}", String(d.electrical.earth.rods))}
            </p>
            <ElectricalTable lang={lang} el={d.electrical} u={u} />
            <p className="mt-10 mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.electricalSheets}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.electrical.sheets.map((i) => d.plans[i]).filter(Boolean).map((p) => (
                <a key={p.png} href={f(p.png)} data-lb="hojas-2" className="cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f(p.png)} alt={p.name} width={1984} height={1403} loading="lazy" className="h-auto w-full" />
                  <span className="block border-t border-line px-3 py-2 text-sm">{p.name}</span>
                </a>
              ))}
            </div>
          </Section>
        )}

        {d.road && (
          <Section id="carretera" title={s.road} text={x.roadText}>
            <p className="-mt-3 mb-6 text-sm text-muted">
              {s.roadLine
                .replace("{l}", num(lang, d.road.length / 1000, 2))
                .replace("{p}", num(lang, d.road.paved, 1))
                .replace("{w}", num(lang, d.road.width, 1))
                .replace("{c}", num(lang, d.road.crossfall, 0))
                .replace("{e}", num(lang, d.road.step, 0))
                .replace("{o}", String(d.road.culverts.length))
                .replace("{mn}", num(lang, d.road.mass_min, 0))
                .replace("{mx}", num(lang, d.road.mass_max, 0))}
            </p>
            <RoadTables lang={lang} rd={d.road} u={u} />
          </Section>
        )}

        {d.gis && (
          <Section id="sig" title={s.gis} text={x.gisText}>
            <p className="-mt-3 mb-6 text-sm text-muted">
              {s.gisLine
                .replace("{l}", num(lang, d.gis.lamps, 0))
                .replace("{t}", num(lang, d.gis.trees, 0))
                .replace("{f}", num(lang, d.gis.benches + d.gis.bins, 0))
                .replace("{c}", num(lang, d.gis.panels, 0))
                .replace("{m}", num(lang, d.gis.duct_m, 0))
                .replace("{a}", num(lang, d.gis.kw_before, 2))
                .replace("{b}", num(lang, d.gis.kw_after, 2))
                .replace("{e}", num(lang, d.gis.kwh_saved, 0))
                .replace("{s}", num(lang, d.gis.eur_saved, 0))}
            </p>
            <GisTables g={d.gis} u={u} />
            <p className="mt-10 mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.gisSheets}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.gis.sheets.map((sh, i) => ({ sh, p: d.plans[i] })).filter((q) => q.p).map(({ sh, p }) => (
                <a key={p.png} href={f(p.png)} data-lb="hojas-3" className="cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f(p.png)} alt={p.name} width={1984} height={1403} loading="lazy" className="h-auto w-full" />
                  <span className="block border-t border-line px-3 py-2 text-sm">{p.name}</span>
                  {sh.legend.length > 0 && (
                    <span className="flex flex-wrap gap-x-3 gap-y-1 px-3 pb-3 text-xs text-muted">
                      {sh.legend.filter((l) => l.count > 0).map((l) => (
                        <span key={l.label} className="whitespace-nowrap">
                          <span className="mr-1 inline-block size-2.5 rounded-full border border-black/20" style={{ background: l.color }} />
                          {l.label} ({l.count})
                        </span>
                      ))}
                    </span>
                  )}
                </a>
              ))}
            </div>
            {d.gis.geojson && (
              <p className="mt-6 text-sm">
                <a href={f(`${d.dirs.docs}/${d.gis.geojson}`)} className="font-medium text-brand hover:underline">
                  {s.gisGeojson}
                </a>
              </p>
            )}
          </Section>
        )}

        {d.robot && (
          <Section id="piezas" title={s.robot} text={x.robotText}>
            <p className="-mt-3 mb-6 text-sm text-muted">
              {s.robotLine
                .replace("{k}", num(lang, d.robot.kg, 2))
                .replace("{r}", num(lang, d.robot.reach_mm, 0))
                .replace("{t}", num(lang, d.robot.export_triangles, 0))}
            </p>
            <RobotTables lang={lang} rb={d.robot} u={u} />
            <p className="mt-10 mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.robotSheets}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.robot.sheets.map((i) => d.plans[i]).filter(Boolean).map((p) => (
                <a key={p.png} href={f(p.png)} data-lb="hojas-4" className="cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f(p.png)} alt={p.name} width={1984} height={1403} loading="lazy" className="h-auto w-full" />
                  <span className="block border-t border-line px-3 py-2 text-sm">{p.name}</span>
                </a>
              ))}
            </div>
          </Section>
        )}

        {d.earthworks && (
          <Section id="movimiento-tierras" title={s.earthworks} text={x.earthworksText}>
            <p className="-mt-3 mb-6 text-sm text-muted">
              {s.earthLine
                .replace("{n}", num(lang, d.earthworks.points, 0))
                .replace("{t}", num(lang, d.earthworks.summary.triangles, 0))
                .replace("{c}", num(lang, d.earthworks.cut_slope, d.earthworks.cut_slope % 1 ? 1 : 0))
                .replace("{f}", num(lang, d.earthworks.fill_slope, d.earthworks.fill_slope % 1 ? 1 : 0))
                .replace("{s}", num(lang, d.earthworks.swell, 2))
                .replace("{b}", num(lang, d.earthworks.summary.cut - d.earthworks.summary.fill, 0))
                .replace("{h}", num(lang, d.earthworks.summary.haul, 0))
                .replace("{a}", num(lang, d.earthworks.summary.area, 0))}
            </p>
            <EarthTables lang={lang} ea={d.earthworks} u={u} />
            <p className="mt-10 mb-3 text-xs font-medium tracking-wide text-muted uppercase">{s.earthSheets}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.earthworks.sheets.map((i) => d.plans[i]).filter(Boolean).map((p) => (
                <a key={p.png} href={f(p.png)} data-lb="hojas-5" className="cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f(p.png)} alt={p.name} width={1984} height={1403} loading="lazy" className="h-auto w-full" />
                  <span className="block border-t border-line px-3 py-2 text-sm">{p.name}</span>
                </a>
              ))}
            </div>
          </Section>
        )}

        {(d.rooms || d.areas) && (
          <Section id="superficies" title={s.rooms}>
            <Rooms lang={lang} d={d} u={u} />
          </Section>
        )}

        <Section id="presupuesto" title={s.budget} text={x.budgetText}>
          <div className="max-w-4xl">
            <Chapters lang={lang} d={d} u={u} h={x.headline} />
          </div>
        </Section>

        {d.links.length > 0 && (
          <Section id="enlazado" title={s.linked} text={`${s.linkedText} ${d.links.length} ${s.linkedItems}.`}>
            <ExampleLinks
              items={linkedItems(lang, slug, d, u)}
              first={Math.max(0, d.links.findIndex((q) => q.code === e.featuredItem))}
              l={{ measuredOn: s.measuredOn, objects: s.objects, line: s.line, quantity: s.quantity, price: s.price, amount: s.amount, openSheet: s.openSheet }}
            />
          </Section>
        )}

        <Section
          id="programacion"
          title={s.schedule}
          text={`${s.scheduleText} ${date(lang, d.schedule.start)} – ${date(lang, d.schedule.finish)} · ${d.schedule.days} ${s.workingDays}.`}
        >
          <div className="overflow-x-auto rounded-lg border border-line bg-white p-3">
            <div className="min-w-[760px]">
              <Gantt lang={lang} d={d} />
            </div>
          </div>
        </Section>

        <Section id="archivos" title={s.files} text={s.filesText}>
          <div className="grid gap-6 md:grid-cols-2">
            {groups.map((g) => (
              <div key={g}>
                <p className="flex items-center gap-1.5 font-mono text-sm font-medium">
                  <Box className="size-4 text-muted" aria-hidden />
                  {g}/
                </p>
                <ul className="mt-2 divide-y divide-line/60 text-sm">
                  {d.files
                    .filter((q) => q.path.startsWith(g + "/"))
                    .map((q) => (
                      <li key={q.path} className="flex justify-between gap-3 py-1.5">
                        <a href={f(q.path)} download className="truncate hover:text-brand">
                          {q.path.slice(g.length + 1)}
                        </a>
                        <span className="shrink-0 text-xs text-muted tabular-nums">{fileSize(lang, q.size)}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="como-se-hizo" title={s.how} text={x.how}>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={`${SCRIPT_URL}/${e.script}`}>{s.script}</ButtonLink>
            <ButtonLink href={manualPdf(lang)}>{s.apiManual}</ButtonLink>
          </div>
        </Section>
      </main>
      <Lightbox lang={lang} />
    </>
  );
}

/** Una diapositiva 16:9: en pantalla, una tras otra; al imprimir, una página apaisada cada una. */
function Slide({ n, total, name, children }: { n: number; total: number; name: string; children: React.ReactNode }) {
  return (
    <section className="example-slide relative mx-auto flex aspect-[16/9] w-full max-w-6xl snap-start flex-col overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-line">
      <div className="flex min-h-0 flex-1 flex-col p-[4%]">{children}</div>
      <div className="flex items-center justify-between px-[4%] pb-[2%] text-xs text-muted">
        <span>{name} · BIM30</span>
        <span className="font-mono">
          {n} / {total}
        </span>
      </div>
    </section>
  );
}

function SlideTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="mb-[2%]">
      <p className="text-xs font-semibold tracking-wide text-brand uppercase sm:text-sm">{eyebrow}</p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-3xl">{children}</h2>
    </div>
  );
}

/** /ejemplos/<obra>/presentacion: la obra en diapositivas. */
export function ExamplePresentation({ lang, slug }: { lang: Lang; slug: string }) {
  const e = exampleOf(slug)!;
  const u = EXAMPLES_UI[lang];
  const s = u.sections;
  const sl = u.slides;
  const d = e.data[lang];
  const x = e.text[lang];
  const f = (p: string) => exampleFile(slug, lang, p);
  const pairs = [0, 2, 4, 6, 8].map((i) => d.plans.slice(i, i + 2)).filter((pp) => pp.length > 0);
  const top = d.links.find((q) => q.code === e.featuredItem) ?? d.links[0] ?? null;
  const total = 6 + pairs.length + (top ? 1 : 0) + (d.analysis ? 1 : 0) + (d.electrical ? 1 : 0) + (d.earthworks ? 1 : 0) + (d.road ? 1 : 0) + (d.robot ? 1 : 0) + (d.gis ? 1 : 0);
  let n = 0;
  return (
    <>
    <div className="print:hidden">
      <SiteHeader lang={lang} alt={presentationAlternates(slug)} />
    </div>
    <main className="example-deck min-h-screen snap-y snap-mandatory space-y-8 overflow-y-auto bg-soft px-4 py-8 print:space-y-0 print:p-0">
      <div className="mx-auto flex max-w-6xl items-center justify-between text-sm text-muted print:hidden">
        <a href={exampleAlternates(slug)[lang]} className="inline-flex items-center gap-1.5 hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          {sl.back}
        </a>
        <span className="hidden sm:inline">{sl.print}</span>
      </div>

      <Slide n={++n} total={total} name={d.name}>
        <div className="grid min-h-0 flex-1 items-center gap-[4%] md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">{u.eyebrow}</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-5xl">{d.name}</h1>
            <p className="mt-4 hidden text-muted sm:block">{x.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {x.facts.map((q) => (
                <li key={q} className="rounded-full border border-line px-3 py-1 text-xs sm:text-sm">
                  {q}
                </li>
              ))}
            </ul>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f(d.view3d)} alt={d.name} width={1536} height={1024} className="h-auto max-h-full w-full rounded-lg object-contain" />
        </div>
      </Slide>

      <Slide n={++n} total={total} name={d.name}>
        <SlideTitle eyebrow={x.what}>
          {x.headline ? `${x.headline.value} ${x.headline.label}` : `${num(lang, builtArea(d), 0)} m² ${u.built}`}
        </SlideTitle>
        <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm">
          <Rooms lang={lang} d={d} u={u} />
        </div>
        <p className="mt-2 text-xs text-muted">{x.source}</p>
      </Slide>

      {pairs.map((pp, k) => (
        <Slide key={k} n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={`${sl.plans} · ${2 * k + 1}–${2 * k + pp.length} / ${d.plans.length}`}>{pp.map((p) => p.name).join(" · ")}</SlideTitle>
          <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2%]">
            {pp.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.png} src={f(p.png)} alt={p.name} width={1984} height={1403} className="h-auto max-h-full w-full rounded border border-line bg-white object-contain" />
            ))}
          </div>
        </Slide>
      ))}

      <Slide n={++n} total={total} name={d.name}>
        <SlideTitle eyebrow={x.viewTitle ?? s.view3d}>{d.name}</SlideTitle>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f(d.view3d)} alt={d.name} width={1536} height={1024} className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain" />
        </div>
      </Slide>

      {d.analysis && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={s.analysis}>{d.analysis.combos.map((c) => c.formula).slice(0, 3).join(" · ")}</SlideTitle>
          <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm">
            <AnalysisTables lang={lang} a={d.analysis} u={u} compact />
          </div>
        </Slide>
      )}

      {d.electrical && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={s.electrical}>
            {num(lang, d.electrical.power_w, 0)} W · {d.electrical.circuits.length} {s.circuit.toLowerCase()}s
          </SlideTitle>
          <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm [&_td]:py-[0.3%]">
            <ElectricalTable lang={lang} el={d.electrical} u={u} compact />
          </div>
        </Slide>
      )}

      {d.gis && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={s.gis}>
            {num(lang, d.gis.lamps, 0)} · {num(lang, d.gis.trees, 0)} · {num(lang, d.gis.kw_before, 2)} → {num(lang, d.gis.kw_after, 2)} kW
          </SlideTitle>
          <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm [&_td]:py-[0.5%]">
            <GisTables g={d.gis} u={u} compact />
          </div>
        </Slide>
      )}

      {d.robot && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={s.robot}>
            {num(lang, d.robot.kg, 2)} kg PETG · {num(lang, d.robot.reach_mm, 0)} mm
          </SlideTitle>
          <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm [&_td]:py-[0.6%]">
            <RobotTables lang={lang} rb={d.robot} u={u} compact />
          </div>
        </Slide>
      )}

      {d.road && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={s.road}>
            {num(lang, d.road.length / 1000, 2)} km · {s.cut.toLowerCase()} {num(lang, d.road.cut, 0)} m³ · {s.fill.toLowerCase()} {num(lang, d.road.fill, 0)} m³
          </SlideTitle>
          <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm [&_td]:py-[0.3%]">
            <RoadTables lang={lang} rd={d.road} u={u} compact />
          </div>
        </Slide>
      )}

      {d.earthworks && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={s.earthworks}>
            {s.cut} {num(lang, d.earthworks.summary.cut, 0)} m³ · {s.fill.toLowerCase()} {num(lang, d.earthworks.summary.fill, 0)} m³
          </SlideTitle>
          <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm">
            <EarthTables lang={lang} ea={d.earthworks} u={u} compact />
          </div>
        </Slide>
      )}

      <Slide n={++n} total={total} name={d.name}>
        <SlideTitle eyebrow={sl.budget}>{money(lang, d.budget.cost, d.budget.currency)}</SlideTitle>
        <div className="min-h-0 flex-1 overflow-hidden text-xs sm:text-sm [&_td]:py-[0.35%]">
          <Chapters lang={lang} d={d} u={u} h={x.headline} />
        </div>
      </Slide>

      {top && (
        <Slide n={++n} total={total} name={d.name}>
          <SlideTitle eyebrow={`${sl.linked} · ${d.links.length} ${s.linkedItems}`}>
            <span className="font-mono text-base text-muted sm:text-xl">{top.code}</span> {top.name}
          </SlideTitle>
          <div className="grid min-h-0 flex-1 gap-[3%] md:grid-cols-[1fr_1.6fr]">
            <div className="min-h-0 overflow-hidden text-xs sm:text-sm">
              <p className="text-muted">
                {num(lang, top.quantity)} {top.unit} × {money(lang, top.price, d.budget.currency)} ={" "}
                <span className="font-semibold text-ink">{money(lang, top.amount, d.budget.currency)}</span>
              </p>
              <ul className="mt-3 space-y-2">
                {top.lines.map((m, i) => (
                  <li key={i} className="rounded-lg border border-line bg-soft px-3 py-2">
                    <span className="flex justify-between gap-2">
                      <span>{m.comment}</span>
                      <span className="tabular-nums">{num(lang, m.partial)}</span>
                    </span>
                    {m.plan && (
                      <span className="text-muted">
                        {m.plan} · {(s.measures as Record<string, string>)[m.measure ?? ""] ?? m.measure} · {m.objects} {s.objects}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-muted">{sl.linkedText}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f(top.sheets[0].png)} alt={`${top.code} · ${top.sheets[0].plan}`} width={1323} height={935} className="h-auto max-h-full w-full rounded border border-line bg-white object-contain" />
          </div>
        </Slide>
      )}

      <Slide n={++n} total={total} name={d.name}>
        <SlideTitle eyebrow={sl.schedule}>
          {date(lang, d.schedule.start)} – {date(lang, d.schedule.finish)} · {d.schedule.days} {s.workingDays}
        </SlideTitle>
        <div className="flex min-h-0 flex-1 items-center">
          <Gantt lang={lang} d={d} compact />
        </div>
      </Slide>

      <Slide n={++n} total={total} name={d.name}>
        <SlideTitle eyebrow={sl.docs}>{sl.made}</SlideTitle>
        <p className="max-w-3xl text-muted sm:text-lg">{sl.madeText}</p>
        <ul className="mt-4 grid gap-2 text-xs sm:grid-cols-2 sm:text-sm">
          {[d.dirs.planos, d.dirs.render, d.dirs.pres, d.dirs.prog, d.dirs.docs].map((g) => (
            <li key={g} className="rounded-lg border border-line bg-soft px-3 py-2">
              <span className="font-mono font-medium">{g}/</span>
              <span className="ml-2 text-muted">
                {d.files
                  .filter((q) => q.path.startsWith(g + "/"))
                  .map((q) => q.path.split(".").pop()!.toUpperCase())
                  .filter((v, i, a) => a.indexOf(v) === i)
                  .join(" · ")}
              </span>
            </li>
          ))}
          <li className="rounded-lg border border-line bg-soft px-3 py-2">
            <span className="font-mono font-medium">{d.b30}</span>
          </li>
        </ul>
        <div className="mt-auto pt-4 print:hidden">
          <ButtonLink href={f(d.zip.path)} primary download>
            <Download className="size-4" aria-hidden />
            {u.downloadAll} · {fileSize(lang, d.zip.size)}
          </ButtonLink>
        </div>
      </Slide>
    </main>
    </>
  );
}
