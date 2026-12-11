/**
 * El dossier comercial de BIM30: ocho hojas A4 apaisadas, como un folleto abierto (una mitad a cada
 * lado), para verlo en la web y bajarlo en PDF (public/dossier/, hecho con scripts/dossier-pdf.mjs).
 */
import type { Lang } from "@/lib/content";

export const DOSSIER_PAGE: Record<Lang, string> = { es: "/dossier", en: "/en/dossier" };
export const DOSSIER_PDF: Record<Lang, string> = { es: "/dossier/BIM30-Dossier-es.pdf", en: "/dossier/BIM30-Dossier-en.pdf" };

type Group = { title: string; items: string[] };

export type DossierText = {
  nav: string;
  title: string;
  description: string;
  download: string;
  print: string;
  cover: { eyebrow: string; title: string; lead: string; tab: string; tabSub: string; chips: string[]; badges: { value: string; label: string }[] };
  offer: { tab: string; tabSub: string; title: string; lead: string; groupsLabel: string; groups: Group[]; note: string };
  journey: { title: string; steps: string[]; text: string; stages: { title: string; text: string }[] };
  plans: { eyebrow: string; title: string; text: string; points: string[]; note: string; tabs: { name: string; text: string }[] };
  schedule: { eyebrow: string; title: string; text: string; points: string[]; stats: { value: string; label: string }[] };
  ai: { eyebrow: string; title: string; text: string; points: string[]; code: string; providers: string };
  examples: { eyebrow: string; title: string; text: string; items: { slug: string; name: string; fact: string }[] };
  license: {
    eyebrow: string;
    title: string;
    formatsTitle: string;
    formats: { name: string; what: string }[];
    plans: { name: string; price: string; who: string; items: string[] }[];
    contactTitle: string;
    contact: string;
    site: string;
  };
};

export const DOSSIER: Record<Lang, DossierText> = {
  es: {
    nav: "Dossier",
    title: "Dossier de BIM30",
    description: "BIM30 en ocho hojas: qué ofrece, el recorrido de una obra, del plano al presupuesto, la programación, la IA y la API, las obras de ejemplo, los formatos y la licencia.",
    download: "Descargar el dossier (PDF)",
    print: "Ocho hojas A4 apaisadas, listas para imprimir o enviar.",
    cover: {
      eyebrow: "Dossier",
      title: "Presupuestos de obra, planos y programación",
      lead: "Una sola app para medir, presupuestar, programar y certificar la obra, con los planos dentro y una IA que trabaja con ella.",
      tab: "Gratis para aprender",
      tabSub: "Licencia profesional para empresas",
      chips: ["macOS y Windows", "Español e inglés", "Sus obras, en su equipo"],
      badges: [
        { value: "BC3", label: "de ida y vuelta, sin diferencias" },
        { value: "46", label: "herramientas para la IA" },
        { value: "9", label: "obras de ejemplo completas" },
      ],
    },
    offer: {
      tab: "Para quién",
      tabSub: "Constructoras, estudios y técnicos",
      title: "Qué ofrece BIM30",
      lead: "Todo lo que hace falta para llevar una obra de la medición a la última certificación.",
      groupsLabel: "Funciones",
      groups: [
        { title: "Presupuesto", items: ["Capítulos, partidas y descompuestos", "Mediciones con fórmulas y subtotales", "Gastos generales, beneficio e IVA, o APU con AIU", "Margen y precio de venta por partida", "Banco de precios y bases de precios"] },
        { title: "Planos y BIM", items: ["CAD con muros, puertas y ventanas", "Vista 3D y render con IA", "Cálculo de estructuras", "Movimiento de tierras", "Mediciones enlazadas con el plano"] },
        { title: "Obra", items: ["Gantt con camino crítico", "Recursos, curva S y valor ganado", "Certificaciones a origen", "Láminas A3 con su cajetín"] },
      ],
      note: "Cada partida se puede medir en el plano: si cambia el dibujo, cambia la cantidad, y con ella el presupuesto.",
    },
    journey: {
      title: "El recorrido de una obra",
      steps: ["Descargar", "Abrir o importar", "Dibujar y medir", "Presupuestar", "Programar", "Certificar", "Entregar"],
      text: "Del primer plano a la última certificación sin cambiar de programa, y con la IA a mano en cada paso.",
      stages: [
        { title: "Abrir o importar", text: "Un BC3 o un Excel de otra herramienta, una base de precios o una obra en blanco." },
        { title: "Dibujar y medir", text: "Los planos en el CAD, o un DXF; cada partida se mide en el plano." },
        { title: "Programar y certificar", text: "Gantt, recursos, curva S y certificaciones al precio del presupuesto." },
        { title: "Entregar", text: "PDF, Word, Excel, BC3, PowerPoint y las láminas, para el cliente." },
      ],
    },
    plans: {
      eyebrow: "Del plano al presupuesto",
      title: "Lo que se dibuja, se mide",
      text: "El CAD de BIM30 dibuja la obra con muros que llevan su espesor y su altura, y con las puertas y ventanas dentro. Al vincular una partida con el plano, su medición sale de los objetos: longitudes, superficies, caras de muro sin huecos, volúmenes o unidades.",
      points: ["Vista 3D con materiales y render realista con IA", "DXF, DWG, IFC, 3DS y STL", "Láminas A3 con escala, cajetín y la partida resaltada"],
      note: "Si cambia el plano, el presupuesto se pone al día solo.",
      tabs: [
        { name: "Arquitectura", text: "Muros, habitaciones, puertas y ventanas" },
        { name: "Estructura", text: "Pórticos y cerchas: axiles, cortantes y flectores" },
        { name: "Tierras", text: "Desmonte, terraplén y perfiles desde el terreno" },
      ],
    },
    schedule: {
      eyebrow: "Programación y seguimiento",
      title: "El plazo sale del presupuesto",
      text: "Cada partida es una tarea del Gantt con su duración, sus vínculos y sus recursos. BIM30 calcula el camino crítico, la carga de cada recurso y la curva S, y las certificaciones guardan lo hecho en cada periodo.",
      points: ["Vínculos fin-comienzo, comienzo-comienzo y fin-fin, con desfase", "Calendario laborable y jornada", "Valor ganado: lo previsto, lo hecho y lo gastado", "Certificación anterior, actual y a origen"],
      stats: [
        { value: "Gantt", label: "con camino crítico" },
        { value: "Curva S", label: "y valor ganado" },
        { value: "XML", label: "para otras herramientas de programación" },
      ],
    },
    ai: {
      eyebrow: "IA y API",
      title: "Una IA que conoce la obra",
      text: "La pestaña IA abre un chat con el modelo que elija, que conoce la obra abierta. Y con la API y el servidor MCP, un asistente como Claude puede crear la obra entera: dibujar los planos, medir, presupuestar, programar y sacar los documentos.",
      points: ["Claude, GPT, Gemini, Mistral, DeepSeek u Ollama en su equipo", "Servidores MCP para tarifas, ERP o carpetas de obras", "La IA ve la app: capturas de la ventana por la API", "Las nueve obras de ejemplo se hicieron enteras por la API"],
      code: "curl -X POST localhost:7130/api/v1/items \\\n  -H 'Authorization: Bearer b30_…' \\\n  -d '{\"chapter\":\"02\",\"name\":\"Excavación\",\"unit\":\"m3\"}'",
      providers: "46 herramientas MCP · REST · token de solo lectura",
    },
    examples: {
      eyebrow: "Obras de ejemplo",
      title: "Diez obras completas, para descargar",
      text: "Cada una con sus planos, su vista 3D, su presupuesto medido desde los planos, su programación y sus documentos, en una carpeta que se abre con BIM30.",
      items: [
        { slug: "casa-mediterranea", name: "Casa de dos plantas", fact: "10 planos · 3 dormitorios" },
        { slug: "nave-industrial", name: "Nave con cerchas Pratt", fact: "720 m² · cálculo del pórtico" },
        { slug: "casa-electrica", name: "Proyecto eléctrico", fact: "11 circuitos · unifilar" },
        { slug: "puente-bailey", name: "Puente Bailey", fact: "30,48 m · cálculo de la celosía" },
        { slug: "lancha-flybridge", name: "Lancha con flybridge", fact: "12,40 m · formas y pesos" },
        { slug: "movimiento-tierras", name: "Movimiento de tierras", fact: "5 ha · 23.617 m³ de desmonte" },
        { slug: "carretera-10-km", name: "Carretera de 10 km", fact: "Perfiles cada 20 m · diagrama de masas" },
        { slug: "brazo-robotico", name: "Brazo robótico", fact: "8 piezas en STL · impreso en 3D" },
        { slug: "alumbrado-arbolado-barrio", name: "Alumbrado y arbolado", fact: "475 puntos sobre el mapa · SIG" },
        { slug: "casa-cascada", name: "Casa sobre la cascada", fact: "20 láminas · voladizos calculados" },
      ],
    },
    license: {
      eyebrow: "Formatos y licencia",
      title: "Trabaja con lo que ya usa",
      formatsTitle: "Lee y escribe",
      formats: [
        { name: "BC3", what: "FIEBDC-3, presupuestos y bases de precios" },
        { name: "Excel", what: "Presupuesto, informes y cuadros" },
        { name: "PDF y Word", what: "Presupuesto, memoria y certificaciones" },
        { name: "DXF, DWG, IFC, STL, GeoJSON", what: "Planos, modelo BIM, piezas 3D y mapas" },
        { name: "PowerPoint", what: "La obra en diapositivas" },
        { name: "XML", what: "La programación" },
      ],
      plans: [
        { name: "Educativa", price: "Gratis", who: "Estudiantes, docentes, entidades sin ánimo de lucro y uso personal", items: ["Todas las funciones", "Sin clave ni registro"] },
        { name: "Profesional", price: "Consúltenos", who: "Empresas y autónomos que presupuestan para clientes", items: ["Informes sin marca", "Una clave con los puestos que necesite", "Se activa sin conexión"] },
      ],
      contactTitle: "Pruébelo hoy",
      contact: "Descárguelo gratis para macOS o Windows y pida la licencia profesional cuando la necesite.",
      site: "www.bim30.com",
    },
  },
  en: {
    nav: "Brochure",
    title: "BIM30 brochure",
    description: "BIM30 in eight pages: what it offers, the journey of a project, from drawing to budget, scheduling, AI and the API, the sample projects, formats and licensing.",
    download: "Download the brochure (PDF)",
    print: "Eight landscape A4 pages, ready to print or send.",
    cover: {
      eyebrow: "Brochure",
      title: "Construction budgets, drawings and scheduling",
      lead: "One app to measure, price, schedule and value the work, with the drawings inside and an AI that works with it.",
      tab: "Free for learning",
      tabSub: "Professional license for companies",
      chips: ["macOS and Windows", "English and Spanish", "Your projects stay on your computer"],
      badges: [
        { value: "BC3", label: "round trip, no differences" },
        { value: "46", label: "tools for AI" },
        { value: "9", label: "complete sample projects" },
      ],
    },
    offer: {
      tab: "Who it is for",
      tabSub: "Contractors, design firms and consultants",
      title: "What BIM30 offers",
      lead: "Everything needed to take a project from the take-off to the last valuation.",
      groupsLabel: "Features",
      groups: [
        { title: "Budget", items: ["Chapters, items and breakdowns", "Measurements with formulas and subtotals", "Overheads, profit and VAT, or unit price analysis", "Margin and sale price per item", "Resource bank and price databases"] },
        { title: "Drawings and BIM", items: ["CAD with walls, doors and windows", "3D view and AI render", "Structural analysis", "Earthworks", "Measurements linked to the drawing"] },
        { title: "Site", items: ["Gantt chart with critical path", "Resources, S-curve and earned value", "Cumulative valuations", "A3 sheets with title block"] },
      ],
      note: "Every item can be measured on the drawing: if the drawing changes, the quantity changes, and so does the budget.",
    },
    journey: {
      title: "The journey of a project",
      steps: ["Download", "Open or import", "Draw and measure", "Price", "Schedule", "Value", "Deliver"],
      text: "From the first drawing to the last valuation without switching programs, with AI at hand at every step.",
      stages: [
        { title: "Open or import", text: "A BC3 or Excel file from another tool, a price database or a blank project." },
        { title: "Draw and measure", text: "The drawings in the CAD, or a DXF; each item is measured on the drawing." },
        { title: "Schedule and value", text: "Gantt, resources, S-curve and valuations at the budget prices." },
        { title: "Deliver", text: "PDF, Word, Excel, BC3, PowerPoint and the sheets, for the client." },
      ],
    },
    plans: {
      eyebrow: "From drawing to budget",
      title: "What you draw is measured",
      text: "BIM30's CAD draws the project with walls that have their thickness and height, and the doors and windows inside them. When an item is linked to the drawing, its quantity comes from the objects: lengths, areas, wall faces without openings, volumes or counts.",
      points: ["3D view with materials and realistic AI render", "DXF, DWG, IFC, 3DS and STL", "A3 sheets with scale, title block and the item highlighted"],
      note: "If the drawing changes, the budget updates by itself.",
      tabs: [
        { name: "Architecture", text: "Walls, rooms, doors and windows" },
        { name: "Structure", text: "Frames and trusses: axial, shear and bending" },
        { name: "Earthworks", text: "Cut, fill and sections from the terrain" },
      ],
    },
    schedule: {
      eyebrow: "Scheduling and control",
      title: "The programme comes from the budget",
      text: "Each item is a Gantt task with its duration, links and resources. BIM30 works out the critical path, each resource's load and the S-curve, and the valuations keep what was done in each period.",
      points: ["Finish-start, start-start and finish-finish links, with lag", "Working calendar and hours per day", "Earned value: planned, done and spent", "Previous, current and cumulative valuation"],
      stats: [
        { value: "Gantt", label: "with critical path" },
        { value: "S-curve", label: "and earned value" },
        { value: "XML", label: "for other scheduling tools" },
      ],
    },
    ai: {
      eyebrow: "AI and API",
      title: "An AI that knows the project",
      text: "The AI tab opens a chat with the model you choose, which knows the open project. And with the API and the MCP server, an assistant such as Claude can build the whole project: draw the plans, measure, price, schedule and produce the documents.",
      points: ["Claude, GPT, Gemini, Mistral, DeepSeek or Ollama on your computer", "MCP servers for supplier prices, your ERP or project folders", "The AI sees the app: window screenshots through the API", "All nine sample projects were built entirely through the API"],
      code: "curl -X POST localhost:7130/api/v1/items \\\n  -H 'Authorization: Bearer b30_…' \\\n  -d '{\"chapter\":\"02\",\"name\":\"Excavation\",\"unit\":\"m3\"}'",
      providers: "46 MCP tools · REST · read-only tokens",
    },
    examples: {
      eyebrow: "Sample projects",
      title: "Ten complete projects to download",
      text: "Each with its drawings, 3D view, budget measured from the drawings, schedule and documents, in one folder that opens in BIM30.",
      items: [
        { slug: "casa-mediterranea", name: "Two-storey house", fact: "10 drawings · 3 bedrooms" },
        { slug: "nave-industrial", name: "Shed with Pratt trusses", fact: "720 m² · frame analysis" },
        { slug: "casa-electrica", name: "Electrical design", fact: "11 circuits · single-line diagram" },
        { slug: "puente-bailey", name: "Bailey bridge", fact: "30.48 m · truss analysis" },
        { slug: "lancha-flybridge", name: "Flybridge motor yacht", fact: "12.40 m · lines and weights" },
        { slug: "movimiento-tierras", name: "Earthworks", fact: "5 ha · 23,617 m³ of cut" },
        { slug: "carretera-10-km", name: "10 km road", fact: "Sections every 20 m · mass haul" },
        { slug: "brazo-robotico", name: "Robot arm", fact: "8 parts as STL · 3D-printed" },
        { slug: "alumbrado-arbolado-barrio", name: "Street lighting and trees", fact: "475 points on the map · GIS" },
        { slug: "casa-cascada", name: "House over the waterfall", fact: "20 sheets · cantilevers analysed" },
      ],
    },
    license: {
      eyebrow: "Formats and licensing",
      title: "Works with what you already use",
      formatsTitle: "Reads and writes",
      formats: [
        { name: "BC3", what: "FIEBDC-3 budgets and price databases" },
        { name: "Excel", what: "Budget, reports and tables" },
        { name: "PDF and Word", what: "Budget, report and valuations" },
        { name: "DXF, DWG, IFC, STL, GeoJSON", what: "Drawings, BIM model, 3D parts and maps" },
        { name: "PowerPoint", what: "The project as slides" },
        { name: "XML", what: "The schedule" },
      ],
      plans: [
        { name: "Educational", price: "Free", who: "Students, teachers, non-profits and personal use", items: ["Every feature", "No key, no sign-up"] },
        { name: "Professional", price: "Contact us", who: "Companies and freelancers pricing work for clients", items: ["Reports without watermark", "A key with the seats you need", "Activates offline"] },
      ],
      contactTitle: "Try it today",
      contact: "Download it free for macOS or Windows and ask for the professional license when you need it.",
      site: "www.bim30.com",
    },
  },
};
