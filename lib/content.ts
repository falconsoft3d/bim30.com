/** Textos de bim30.com en español (/) e inglés (/en). */
export type Lang = "es" | "en";

const REPO = "https://github.com/falconsoft3d/dmarlonstudio.com/releases/download/demos";

/** Las descargas: la misma app (español e inglés) para cada sistema. */
export const DOWNLOADS = {
  macos: `${REPO}/cpp_budget-macOS.zip`,
  windows: `${REPO}/cpp_budget-Windows.zip`,
};
export const manualPdf = (lang: Lang) => `/manual/BIM30-Manual-${lang}.pdf`;
export const shot = (lang: Lang, name: string) => `/shots/${lang}/${name}.jpg`;
export const HOME: Record<Lang, string> = { es: "/", en: "/en" };
export const VERSION = "1.0.165";

type Feature = { icon: string; title: string; text: string };
type Split = { tag: string; title: string; text: string; points: string[]; image: string; alt: string };

export type Content = {
  meta: { title: string; description: string };
  nav: { features: string; schedule: string; formats: string; screens: string; faq: string; manual: string; download: string };
  hero: {
    badge: string;
    title: string;
    lead: string;
    mac: string;
    win: string;
    manual: string;
    note: string;
    alt: string;
  };
  stats: { value: string; label: string }[];
  features: { tag: string; title: string; text: string; items: Feature[] };
  splits: Split[];
  formats: { tag: string; title: string; text: string; head: string[]; rows: string[][] };
  screens: { tag: string; title: string; text: string; items: { name: string; label: string }[] };
  steps: { tag: string; title: string; items: { title: string; text: string }[] };
  faq: { tag: string; title: string; items: { q: string; a: string }[] };
  cta: {
    title: string;
    text: string;
    mac: string;
    win: string;
    macNote: string;
    winNote: string;
    manualTitle: string;
    manualText: string;
    manualEs: string;
    manualEn: string;
  };
  footer: { made: string; rights: string; lang: string };
};

const es: Content = {
  meta: {
    title: "BIM30 · Presupuestos y programación de obra para macOS y Windows",
    description:
      "BIM30 hace el presupuesto de una obra y la programa: capítulos, partidas, descompuestos, mediciones BIM, márgenes, Gantt, camino crítico y valor ganado. Importa y exporta BC3, Excel BIM30 y Plantilla 2000, con la obra en SQLite. Gratis para macOS y Windows.",
  },
  nav: {
    features: "Funciones",
    schedule: "Programación",
    formats: "Formatos",
    screens: "Capturas",
    faq: "Preguntas",
    manual: "Manual",
    download: "Descargar",
  },
  hero: {
    badge: "Versión 1.0.161 · macOS y Windows",
    title: "El presupuesto y la programación de su obra, en una sola app",
    lead: "Capítulos, partidas y descompuestos, mediciones con enlaces BIM, márgenes y venta, Gantt con camino crítico y el seguimiento con valor ganado. Lee y escribe BC3, Excel y Plantilla 2000, al céntimo.",
    mac: "Descargar para macOS",
    win: "Descargar para Windows",
    manual: "Leer el manual (PDF)",
    note: "Gratis · Español e inglés · Sin cuentas ni conexión",
    alt: "BIM30 con un edificio de 12 viviendas abierto: el árbol de capítulos, la tabla de partidas, el visor BIM y las mediciones",
  },
  stats: [
    { value: "BC3", label: "FIEBDC-3, de ida y vuelta" },
    { value: "0,00 €", label: "de diferencia en los totales" },
    { value: "44.000+", label: "conceptos en una base de precios" },
    { value: "ES · EN", label: "la app en dos idiomas" },
  ],
  features: {
    tag: "Funciones",
    title: "Todo lo que lleva un presupuesto de obra",
    text: "Una cinta como la de una suite de oficina, con cada cosa en su pestaña, y paneles que se pliegan para dejar sitio a la tabla.",
    items: [
      { icon: "tree", title: "Capítulos y partidas", text: "El árbol de la obra con capítulos en verde, partidas en amarillo y cada recurso con su icono. Doble clic para entrar en una partida." },
      { icon: "layers", title: "Descompuestos", text: "Materiales, mano de obra, equipos, subcontratos y medios auxiliares en porcentaje, con su rendimiento y su precio." },
      { icon: "ruler", title: "Mediciones BIM", text: "Unidades, largo, ancho, alto y fórmulas, con el identificador IFC de cada elemento y el edificio resaltado." },
      { icon: "percent", title: "Estándar o APU", text: "Gastos generales, beneficio e IVA, o el análisis de precios unitarios con rendimiento, cuadrilla, herramienta menor y AIU. Margen y venta por partida." },
      { icon: "database", title: "Banco de precios", text: "Todos los recursos de la obra: cambie un precio y cambia en todas las partidas; suba o baje un tipo entero un porcentaje." },
      { icon: "copy", title: "Copiar entre presupuestos", text: "Varios presupuestos en pestañas: compare, arrastre, copie y pegue capítulos y partidas completos, también desde bases de precios de la web." },
      { icon: "gantt", title: "Programación de obra", text: "Gantt con duraciones por rendimiento, vínculos con desfases, camino crítico, restricciones y calendario con festivos." },
      { icon: "lock", title: "Modo oscuro y PIN", text: "Claro u oscuro, y una pantalla de bloqueo con PIN cifrado (PBKDF2-SHA256) para dejar la obra a salvo cuando se levanta de la mesa." },
    ],
  },
  splits: [
    {
      tag: "Presupuesto",
      title: "Entre en cada partida y vea de dónde sale su precio",
      text: "Con doble clic, la tabla pasa a mostrar el descompuesto de la partida: cada recurso con su rendimiento, su precio y su importe. Cambie una cantidad y todo se recalcula hasta el total de la obra.",
      points: ["Los porcentajes se aplican a las líneas anteriores, como en el programa de origen", "Deshacer y rehacer para todo", "Buscador de toda la obra: código, partida o recurso"],
      image: "inside",
      alt: "Dentro de una partida: sus materiales, mano de obra y medios auxiliares",
    },
    {
      tag: "APU",
      title: "Analice cada precio unitario, con su AIU",
      text: "Con el cálculo APU, cada partida lleva su rendimiento y cada cuadrilla da las horas de su mano de obra y sus equipos. La descomposición se ordena por grupos con sus subtotales, y el cierre suma administración, imprevistos y utilidad, con el IVA sobre la utilidad.",
      points: ["Cantidad = cuadrilla × jornada ÷ rendimiento", "Herramienta menor como % de la mano de obra", "Informes APU y Presupuesto en formato estándar, en PDF y Excel"],
      image: "apu",
      alt: "La descomposición de una partida en el cálculo APU, por grupos y con la cuadrilla",
    },
    {
      tag: "Programación",
      title: "Del presupuesto al Gantt sin volver a escribir nada",
      text: "Cada partida es una barra. La duración sale de las horas de su mano de obra; escriba las predecesoras como 02.001FC+7dt o 01.001CC+2 y el camino crítico sale en rojo. Arrastre una barra para moverla.",
      points: ["Vínculos fin-comienzo, comienzo-comienzo, fin-fin y comienzo-fin", "Desfases en días laborables, naturales o porcentaje", "Restricciones, fechas límite y festivos"],
      image: "gantt",
      alt: "La programación de obra con el diagrama de Gantt y el camino crítico",
    },
    {
      tag: "Seguimiento",
      title: "Sepa cómo va la obra con la curva S y el valor ganado",
      text: "Guarde la línea base, ponga la fecha de estado y el avance de cada partida, y compare lo previsto con lo hecho y lo gastado. SPI y CPI dicen si va a tiempo y en coste; EAC, cuánto costará al final.",
      points: ["Línea base y fecha de estado", "Histograma de recursos y redistribución", "Exportar e importar la programación en XML"],
      image: "scurve",
      alt: "La curva S con los indicadores de plazo y de coste",
    },
    {
      tag: "Certificación",
      title: "Certifique cada mes lo ejecutado y sepa lo que va a cobrar",
      text: "Cada certificación guarda lo hecho en su periodo, y BIM30 calcula lo anterior, lo actual y lo a origen de cada partida al precio del presupuesto. El resumen sigue el cierre de la obra y descuenta la retención de garantía hasta el líquido a percibir.",
      points: ["Escriba lo actual, lo a origen o el %", "Según el avance de la programación o todo lo pendiente", "Informe de la certificación en PDF y Excel"],
      image: "cert",
      alt: "La certificación de obra con anterior, actual y a origen",
    },
    {
      tag: "Asistente IA",
      title: "Pregunte a la IA por su obra",
      text: "La pestaña IA abre un chat con Claude que conoce la obra abierta: capítulos, partidas, precios, el cierre y la partida elegida con su descompuesto. Pídale un resumen, una revisión del presupuesto, la explicación de un precio, ideas para ahorrar o la memoria para el cliente.",
      points: ["Respuesta en directo, con sugerencias para empezar", "Explica la partida elegida con su descompuesto", "Su clave API de Anthropic, guardada en el Llavero"],
      image: "ai",
      alt: "El asistente IA resumiendo la obra con sus capítulos e importes",
    },
  ],
  formats: {
    tag: "Formatos",
    title: "Abre lo que ya tiene y entrega lo que le piden",
    text: "Las obras de verdad entran y salen por cada formato con los mismos capítulos y el mismo total, al céntimo.",
    head: ["Formato", "Importar", "Exportar", "Qué lleva"],
    rows: [
      ["BC3 (FIEBDC-3)", "Sí", "Sí", "Conceptos, descompuestos, porcentajes, mediciones y textos; también bases de precios enteras"],
      ["Excel BIM30", "Sí", "Sí", "Código, naturaleza, unidad, resumen, cantidades, precios, márgenes, venta y mediciones"],
      ["Plantilla 2000", "Sí", "Sí", "La tabla PARTIDA, NAT, UNIDAD, DESCRIPCIÓN, MEDICIÓN, PRECIO e IMPORTE, con fórmulas"],
      ["SQLite", "Sí", "Sí", "La obra entera en un archivo para compartir, con la programación y el seguimiento"],
      ["XML de programación", "Sí", "Sí", "Tareas, duraciones, vínculos, restricciones, avance y línea base"],
      ["Informes PDF y Excel", "—", "Sí", "APU formato estándar, Presupuesto formato estándar y Certificación, listos para imprimir o seguir en Excel"],
    ],
  },
  screens: {
    tag: "Capturas",
    title: "Así se ve BIM30",
    text: "Capturas de la app tal cual, con la obra de ejemplo que trae dentro.",
    items: [
      { name: "window", label: "Presupuesto" },
      { name: "decomposition", label: "Descomposición" },
      { name: "bank", label: "Banco de precios" },
      { name: "compare", label: "Comparar presupuestos" },
      { name: "gantt-resources", label: "Recursos" },
      { name: "summary", label: "Resumen" },
      { name: "dark", label: "Modo oscuro" },
      { name: "apu", label: "APU" },
      { name: "apu-report", label: "Informe APU (PDF)" },
      { name: "cert", label: "Certificación" },
      { name: "cert-report", label: "Certificación (PDF)" },
      { name: "ai", label: "Asistente IA" },
      { name: "lock", label: "Bloqueo con PIN" },
    ],
  },
  steps: {
    tag: "Empezar",
    title: "En marcha en tres pasos",
    items: [
      { title: "Descargue e instale", text: "Elija macOS o Windows, descomprima el archivo y abra la app. En macOS, arrástrela a Aplicaciones." },
      { title: "Abra una obra", text: "Pruebe con el ejemplo (un edificio de 12 viviendas), importe un BC3 o un Excel, o empiece una nueva." },
      { title: "Guárdela y compártala", text: "Toda la obra va en un archivo SQLite: envíelo o déjelo en una carpeta compartida, o exporte a BC3 y Excel." },
    ],
  },
  faq: {
    tag: "Preguntas",
    title: "Preguntas frecuentes",
    items: [
      { q: "¿Cuánto cuesta?", a: "Nada. Se descarga y se usa sin cuentas, sin suscripción y sin conexión a internet." },
      { q: "¿En qué sistemas funciona?", a: "En macOS (Apple Silicon e Intel) y en Windows 10 y 11 de 64 bits. Es una app nativa: abre al momento y ocupa unos pocos megas." },
      { q: "¿Puedo abrir mis presupuestos de otros programas?", a: "Sí, si los exporta en BC3 (FIEBDC-3), el formato estándar del sector, o en Excel. BIM30 recalcula todo desde los recursos con el mismo redondeo y el total sale al céntimo." },
      { q: "¿Cómo comparto una obra con mi equipo?", a: "Guárdela: es un solo archivo SQLite con todo, también la programación y el seguimiento. Quien lo abra con BIM30 ve lo mismo." },
      { q: "¿Puedo traer partidas de una base de precios?", a: "Sí. Abra la base de precios en BC3, o use «Copiar BC3» en la web de la base y pegue la partida en un capítulo: entra con su descompuesto y su texto." },
      { q: "¿Hace análisis de precios unitarios (APU)?", a: "Sí. Cada presupuesto se calcula en estándar o en APU: rendimiento por partida, cuadrilla por línea, herramienta menor y AIU (administración, imprevistos y utilidad). Saca los informes APU y Presupuesto en formato estándar, en PDF o Excel." },
      { q: "¿Puedo certificar la obra?", a: "Sí. En la pestaña Certificación, cada certificación guarda lo ejecutado en su periodo (a mano, según el avance de la programación o todo lo pendiente) y calcula anterior, actual y a origen, con la retención de garantía y el líquido a percibir. Se imprime en PDF o Excel." },
      { q: "¿Qué hace el asistente IA?", a: "Es un chat con Claude, la IA de Anthropic, que ve un resumen de la obra abierta (capítulos, partidas, precios y cierre) y la partida elegida. Resume, revisa el presupuesto, explica precios, propone ahorros y redacta textos. Necesita su propia clave API de Anthropic, que se guarda en el Llavero de macOS; el uso se cobra en esa cuenta." },
      { q: "¿Está en inglés?", a: "Sí. La app trae español e inglés; el menú Idioma / Language cambia de uno a otro." },
    ],
  },
  cta: {
    title: "Descargue BIM30",
    text: "La misma app en español y en inglés. Gratis.",
    mac: "macOS",
    win: "Windows",
    macNote: "Apple Silicon e Intel · macOS 11 o posterior",
    winNote: "Windows 10 y 11 de 64 bits",
    manualTitle: "El manual completo",
    manualText: "Cada pestaña, cada panel y cada formato, paso a paso y con capturas: 33 páginas.",
    manualEs: "Manual en español (PDF)",
    manualEn: "Manual in English (PDF)",
  },
  footer: { made: "Hecho con DMarlon Studio", rights: "BIM30", lang: "English" },
};

const en: Content = {
  meta: {
    title: "BIM30 · Construction budgets and scheduling for macOS and Windows",
    description:
      "BIM30 budgets a construction project and schedules it: chapters, items, breakdowns, BIM measurements, margins, Gantt, critical path and earned value. It imports and exports BC3, BIM30 Excel and Template 2000, with the project in SQLite. Free for macOS and Windows.",
  },
  nav: {
    features: "Features",
    schedule: "Scheduling",
    formats: "Formats",
    screens: "Screenshots",
    faq: "FAQ",
    manual: "Manual",
    download: "Download",
  },
  hero: {
    badge: "Version 1.0.161 · macOS and Windows",
    title: "Your construction budget and schedule, in one app",
    lead: "Chapters, items and breakdowns, measurements with BIM links, margins and sale price, a Gantt chart with the critical path and tracking with earned value. It reads and writes BC3, Excel and Template 2000, to the cent.",
    mac: "Download for macOS",
    win: "Download for Windows",
    manual: "Read the manual (PDF)",
    note: "Free · Spanish and English · No accounts, no connection needed",
    alt: "BIM30 with a 12-home building open: the chapter tree, the item table, the BIM viewer and the measurements",
  },
  stats: [
    { value: "BC3", label: "FIEBDC-3, both ways" },
    { value: "0.00 €", label: "difference in the totals" },
    { value: "44,000+", label: "concepts in one price database" },
    { value: "ES · EN", label: "the app in two languages" },
  ],
  features: {
    tag: "Features",
    title: "Everything a construction budget needs",
    text: "A ribbon like an office suite's, with everything in its tab, and panels that fold away to leave room for the table.",
    items: [
      { icon: "tree", title: "Chapters and items", text: "The project tree with chapters in green, items in yellow and each resource with its icon. Double-click to go into an item." },
      { icon: "layers", title: "Breakdowns", text: "Materials, labor, equipment, subcontracts and auxiliary means in percent, with their yield and price." },
      { icon: "ruler", title: "BIM measurements", text: "Units, length, width, height and formulas, with the IFC identifier of each element and the building highlighted." },
      { icon: "percent", title: "Standard or APU", text: "Overheads, profit and VAT, or unit price analysis with yield, crew, minor tools and AIU. Margin and sale per item." },
      { icon: "database", title: "Price bank", text: "Every resource in the project: change a price and it changes in every item; raise or lower a whole kind by a percentage." },
      { icon: "copy", title: "Copy between budgets", text: "Several budgets in tabs: compare, drag, copy and paste whole chapters and items, also from web price databases." },
      { icon: "gantt", title: "Construction scheduling", text: "Gantt with durations from yield, links with lags, critical path, constraints and a calendar with holidays." },
      { icon: "lock", title: "Dark mode and PIN", text: "Light or dark, and a lock screen with an encrypted PIN (PBKDF2-SHA256) to keep the project safe when you step away from your desk." },
    ],
  },
  splits: [
    {
      tag: "Budget",
      title: "Go into each item and see where its price comes from",
      text: "With a double-click, the table shows the item's breakdown: each resource with its yield, price and amount. Change a quantity and everything is recalculated up to the project total.",
      points: ["Percentages apply to the previous lines, as in the source program", "Undo and redo for everything", "Search the whole project: code, item or resource"],
      image: "inside",
      alt: "Inside an item: its materials, labor and auxiliary means",
    },
    {
      tag: "APU",
      title: "Analyze every unit price, with its AIU",
      text: "With the APU calculation, each item has its yield and each crew gives the hours of its labor and equipment. The breakdown is grouped with subtotals, and the closing adds administration, contingencies and profit, with VAT on the profit.",
      points: ["Quantity = crew × working day ÷ yield", "Minor tools as a % of labor", "APU and Budget reports in standard format, as PDF and Excel"],
      image: "apu",
      alt: "An item's breakdown in the APU calculation, grouped and with the crew",
    },
    {
      tag: "Scheduling",
      title: "From the budget to the Gantt chart without retyping anything",
      text: "Each item is a bar. The duration comes from the hours of its labor; type predecessors as 02.001FS+7dt or 01.001SS+2 and the critical path shows in red. Drag a bar to move it.",
      points: ["Finish-to-start, start-to-start, finish-to-finish and start-to-finish links", "Lags in working days, calendar days or percent", "Constraints, deadlines and holidays"],
      image: "gantt",
      alt: "The construction schedule with the Gantt chart and the critical path",
    },
    {
      tag: "Tracking",
      title: "Know how the project is going with the S-curve and earned value",
      text: "Save the baseline, set the status date and the progress of each item, and compare what was planned with what was done and spent. SPI and CPI tell you if it is on time and on cost; EAC, what it will cost in the end.",
      points: ["Baseline and status date", "Resource histogram and leveling", "Export and import the schedule as XML"],
      image: "scurve",
      alt: "The S-curve with the time and cost indicators",
    },
    {
      tag: "Certification",
      title: "Certify the work done each month and know what you will be paid",
      text: "Each certification stores what was done in its period, and BIM30 works out the previous, current and to-date amounts of each item at the budget price. The summary follows the project closing and takes off the retention down to the net amount payable.",
      points: ["Type the current amount, the amount to date or the %", "From the schedule progress or all that remains", "Certification report as PDF and Excel"],
      image: "cert",
      alt: "Work certification with previous, current and to date",
    },
    {
      tag: "AI assistant",
      title: "Ask the AI about your project",
      text: "The AI tab opens a chat with Claude that knows the open project: chapters, items, prices, the closing and the selected item with its breakdown. Ask it for a summary, a review of the budget, the explanation of a price, ways to save or the report for the client.",
      points: ["Answers streamed live, with suggestions to start", "Explains the selected item with its breakdown", "Your own Anthropic API key, saved in the Keychain"],
      image: "ai",
      alt: "The AI assistant summarizing the project with its chapters and amounts",
    },
  ],
  formats: {
    tag: "Formats",
    title: "Open what you already have and deliver what you are asked for",
    text: "Real projects go in and out of every format with the same chapters and the same total, to the cent.",
    head: ["Format", "Import", "Export", "What it holds"],
    rows: [
      ["BC3 (FIEBDC-3)", "Yes", "Yes", "Concepts, breakdowns, percentages, measurements and texts; whole price databases too"],
      ["BIM30 Excel", "Yes", "Yes", "Code, nature, unit, summary, quantities, prices, margins, sale and measurements"],
      ["Template 2000", "Yes", "Yes", "The PARTIDA, NAT, UNIDAD, DESCRIPCIÓN, MEDICIÓN, PRECIO and IMPORTE table, with formulas"],
      ["SQLite", "Yes", "Yes", "The whole project in one file to share, with the schedule and the tracking"],
      ["Schedule XML", "Yes", "Yes", "Tasks, durations, links, constraints, progress and baseline"],
      ["PDF and Excel reports", "—", "Yes", "APU standard format, Budget standard format and Certification, ready to print or to keep working in Excel"],
    ],
  },
  screens: {
    tag: "Screenshots",
    title: "This is BIM30",
    text: "Screenshots of the app as it is, with the sample project it comes with.",
    items: [
      { name: "window", label: "Budget" },
      { name: "decomposition", label: "Breakdown" },
      { name: "bank", label: "Price bank" },
      { name: "compare", label: "Compare budgets" },
      { name: "gantt-resources", label: "Resources" },
      { name: "summary", label: "Summary" },
      { name: "dark", label: "Dark mode" },
      { name: "apu", label: "APU" },
      { name: "apu-report", label: "APU report (PDF)" },
      { name: "cert", label: "Certification" },
      { name: "cert-report", label: "Certification (PDF)" },
      { name: "ai", label: "AI assistant" },
      { name: "lock", label: "PIN lock" },
    ],
  },
  steps: {
    tag: "Get started",
    title: "Up and running in three steps",
    items: [
      { title: "Download and install", text: "Choose macOS or Windows, unzip the file and open the app. On macOS, drag it to Applications." },
      { title: "Open a project", text: "Try the sample (a building with 12 homes), import a BC3 or Excel file, or start a new one." },
      { title: "Save it and share it", text: "The whole project goes into a SQLite file: send it or leave it in a shared folder, or export to BC3 and Excel." },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Frequently asked questions",
    items: [
      { q: "How much does it cost?", a: "Nothing. Download it and use it with no account, no subscription and no internet connection." },
      { q: "Which systems does it run on?", a: "macOS (Apple Silicon and Intel) and 64-bit Windows 10 and 11. It is a native app: it opens at once and takes a few megabytes." },
      { q: "Can I open my budgets from other programs?", a: "Yes, if you export them as BC3 (FIEBDC-3), the industry standard format, or as Excel. BIM30 recalculates everything from the resources with the same rounding and the total comes out to the cent." },
      { q: "How do I share a project with my team?", a: "Save it: it is a single SQLite file with everything, the schedule and tracking included. Anyone who opens it with BIM30 sees the same." },
      { q: "Can I bring in items from a price database?", a: "Yes. Open the price database as BC3, or use “Copiar BC3” on the database's website and paste the item into a chapter: it comes in with its breakdown and its text." },
      { q: "Does it do unit price analysis (APU)?", a: "Yes. Each budget is calculated as standard or APU: yield per item, crew per line, minor tools and AIU (administration, contingencies and profit). It produces the APU and Budget reports in standard format, as PDF or Excel." },
      { q: "Can I certify the work?", a: "Yes. On the Certification tab, each certification stores what was done in its period (by hand, from the schedule progress or all that remains) and works out previous, current and to date, with the retention and the net amount payable. It prints to PDF or Excel." },
      { q: "What does the AI assistant do?", a: "It is a chat with Claude, Anthropic's AI, which sees a summary of the open project (chapters, items, prices and closing) and the selected item. It summarizes, reviews the budget, explains prices, suggests savings and writes texts. It needs your own Anthropic API key, which is saved in the macOS Keychain; usage is billed to that account." },
      { q: "Is it in English?", a: "Yes. The app comes in Spanish and English; the Idioma / Language menu switches between them." },
    ],
  },
  cta: {
    title: "Download BIM30",
    text: "The same app in Spanish and English. Free.",
    mac: "macOS",
    win: "Windows",
    macNote: "Apple Silicon and Intel · macOS 11 or later",
    winNote: "64-bit Windows 10 and 11",
    manualTitle: "The full manual",
    manualText: "Every tab, every panel and every format, step by step and with screenshots: 33 pages.",
    manualEs: "Manual en español (PDF)",
    manualEn: "Manual in English (PDF)",
  },
  footer: { made: "Made with DMarlon Studio", rights: "BIM30", lang: "Español" },
};

export const CONTENT: Record<Lang, Content> = { es, en };
