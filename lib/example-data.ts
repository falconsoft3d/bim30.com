/**
 * Obras de ejemplo de la app de presupuestos (BIM30): cada una, hecha entera con la app por su
 * API (scripts/examples/<obra>.py), con sus planos, su vista 3D, su presupuesto, su programación
 * y sus documentos, que se descargan en un .zip. Los archivos están en public/ejemplos/<slug>/<idioma>/
 * y los datos que enseña la página, en content/examples/<slug>.json (scripts/examples/publish_example.py).
 */
import casa from "./examples/casa-mediterranea.json";
import nave from "./examples/nave-industrial.json";
import electrica from "./examples/casa-electrica.json";
import puente from "./examples/puente-bailey.json";
import lancha from "./examples/lancha-flybridge.json";
import tierras from "./examples/movimiento-tierras.json";
import carretera from "./examples/carretera-10-km.json";
import brazo from "./examples/brazo-robotico.json";
import alumbrado from "./examples/alumbrado-arbolado-barrio.json";
import cascada from "./examples/casa-cascada.json";
import type { Lang } from "@/lib/content";

type Alternates = Record<Lang, string>;

type Base = (typeof casa)["es"];
type CalcSummary = { bars: number; nodes: number; n_max: number; n_min: number; v_max: number; m_max: number; deflection_max_mm: number; steel_ratio_max?: number };
/** El cálculo de la estructura (pestaña Estructura, por la API): combinaciones, barras por sección y las láminas de los diagramas. */
export type Analysis = {
  combos: { id: string; name: string; formula: string; classification: string; summary: CalcSummary }[];
  groups: { name: string; section: string; ratio: number; combo: string; n_max: number; n_min: number; m_max: number }[];
  deflection_limit_mm: number;
  /** Las cargas de la nave (por m² y pórtico); otras obras dan su texto en loads_text. */
  loads?: { g: number; s: number; w: number; bay: number };
  loads_text?: string;
  reactions: { at: number[]; rx: number; ry: number; rm?: number }[];
  sheets: number[];
};
/** El cálculo eléctrico (ITC-BT-25): cada circuito con su previsión, su protección, su sección y su caída de tensión. */
export type Electrical = {
  power_w: number;
  voltage: number;
  main_breaker_a: number;
  circuits: {
    code: string; name: string; points: number; ia_w: number; fs: number; fu: number; power_w: number; current_a: number; breaker_a: number;
    section_mm2: number; tube_mm: number; iz_a: number; length_m: number; far_m: number; drop_pct: number; rcd: string; afdd: boolean; ok: boolean;
  }[];
  rcds: { id: string; type: string; circuits: string[] }[];
  service: { section_mm2: number; length_m: number; drop_pct: number; current_a: number };
  earth: { rho: number; ring_m: number; rods: number; r_ring: number; r_rod: number; r_total: number };
  counts: { lights: number; receptacles: number; switches: number };
  sheets: number[];
};
/** El movimiento de tierras (pestaña Tierras, por la API): el balance, cada plataforma y los perfiles. */
export type Earthworks = {
  summary: { cut: number; fill: number; balance: number; haul: number; borrow: number; area: number; cut_area: number; fill_area: number; triangles: number; cell: number };
  points: number;
  swell: number;
  cut_slope: number;
  fill_slope: number;
  topsoil: number;
  pads: { name: string; level: number; area: number; cut: number; fill: number }[];
  sections: { name: string; length: number; cut_area: number; fill_area: number; z_min: number; z_max: number }[];
  sheets: number[];
};
/** La carretera (un eje con su rasante, en la pestaña Tierras): las alineaciones, los vértices y los perfiles cada 500 m. */
export type Road = {
  length: number;
  width: number;
  paved: number;
  crossfall: number;
  step: number;
  cut: number;
  fill: number;
  alignment: { kind: string; start: number; end: number; radius: number; angle: number }[];
  pvis: { pk: number; level: number; curve: number; grade: number | null }[];
  stations: { pk: number; ground: number; grade: number; diff: number; cut_area: number; fill_area: number; mass: number }[];
  culverts: number[];
  mass_max: number;
  mass_min: number;
};
/** Un aparato de piezas impresas en 3D (las piezas medidas por la app sobre sus STL, las bandejas y lo que se compra). */
export type Robot = {
  parts: { code: string; name: string; qty: number; grams: number; hours: number; volume_cm3: number; size_mm: number[] }[];
  beds: { parts: string[]; grams: number; hours: number }[];
  bought: { code: string; qty: number; name: string }[];
  kg: number;
  reach_mm: number;
  export_triangles: number;
  sheets: number[];
};
/** El SIG (pestaña SIG, por la API): el inventario de puntos con datos sobre el mapa y las láminas coloreadas por un dato. */
export type Gis = {
  center: number[];
  origin: number[];
  size_m: number[];
  lamps: number;
  lamp_actions: Record<string, number>;
  trees: number;
  tree_actions: Record<string, number>;
  species: { name: string; count: number }[];
  benches: number;
  bins: number;
  panels: number;
  duct_m: number;
  kw_before: number;
  kw_after: number;
  kwh_saved: number;
  eur_saved: number;
  geojson?: string;
  sheets: { name: string; base: string; color_by: string; legend: { label: string; color: string; count: number }[] }[];
};
export type ExampleData = Omit<Base, "rooms" | "built"> & {
  rooms?: Base["rooms"] | null;
  built: { ground: number; upper?: number };
  areas?: (string | number)[][] | null;
  analysis?: Analysis | null;
  electrical?: Electrical | null;
  earthworks?: Earthworks | null;
  road?: Road | null;
  robot?: Robot | null;
  gis?: Gis | null;
};

/** La cifra de cabecera cuando no son metros construidos (la eslora de una lancha). */
export type Headline = { value: string; label: string };

type ExampleText = {
  /** Una línea, para la lista y las metas. */
  summary: string;
  /** El párrafo de arriba de la página. */
  intro: string;
  /** De dónde sale la obra. */
  source: string;
  /** Lo que tiene, en pocas palabras. */
  facts: string[];
  /** El texto para el render con IA. */
  renderNote: string;
  /** El título de la sección de la imagen, si no es la vista 3D (la pestaña SIG, por ejemplo). */
  viewTitle?: string;
  /** Qué es la obra, para la diapositiva de las superficies («La casa»). */
  what: string;
  /** El presupuesto: de dónde salen las mediciones. */
  budgetText: string;
  /** Cómo se hizo: el guion y sus llamadas. */
  how: string;
  /** El texto de la sección del cálculo (si la obra lo tiene). */
  analysisText?: string;
  /** El texto de la sección del cálculo eléctrico (si la obra lo tiene). */
  electricalText?: string;
  /** El texto de la sección del movimiento de tierras (si la obra lo tiene). */
  earthworksText?: string;
  /** El texto de la sección de la carretera (si la obra lo tiene). */
  roadText?: string;
  /** El texto de la sección de las piezas impresas (si la obra las tiene). */
  robotText?: string;
  /** El texto de la sección del SIG (si la obra lo tiene). */
  gisText?: string;
  /** La primera cifra de la obra en vez de los m² construidos (y sin el precio por m²). */
  headline?: Headline;
};

export type Example = {
  slug: string;
  /** El guion de scripts/examples que construye la obra. */
  script: string;
  data: Record<Lang, ExampleData>;
  text: Record<Lang, ExampleText>;
  /** La partida medida en los planos que se enseña primero (y en la presentación). */
  featuredItem?: string;
};

export const EXAMPLES: Example[] = [
  {
    slug: casa.slug,
    script: "casa_mediterranea.py",
    data: { es: casa.es, en: casa.en },
    featuredItem: "04.001",
    text: {
      es: {
        summary: "Vivienda de dos plantas con tres dormitorios y tres baños: diez planos, vista 3D, presupuesto, programación y memoria.",
        intro:
          "Una vivienda unifamiliar aislada de estilo mediterráneo, de dos plantas, con tres dormitorios y tres baños. Toda la obra se ha hecho con BIM30 por su API, con las mismas llamadas que puede hacer cualquier IA: los planos, el modelo 3D, el presupuesto medido desde los planos, la programación con sus vínculos, la memoria en Word y los cuadros en Excel.",
        source:
          "La casa se ha redibujado a partir de la planta comercial de un modelo de casa publicado en internet: la distribución es la misma, las medidas son aproximadas y los planos, el presupuesto y la programación son propios.",
        facts: ["2 plantas", "3 dormitorios", "3 baños", "Porche, terraza y galería de servicio"],
        renderNote:
          "La vista 3D sale del modelo de la obra, sin retocar. Con una clave de OpenAI o de Google Gemini, la app la convierte en una foto realista (Plano › Render con IA, o POST /api/v1/render).",
        what: "La casa",
        budgetText: "Las partidas se miden desde los planos: los muros, los suelos, las puertas y las ventanas, con su vínculo al plano.",
        how: "Un guion en Python escribe las llamadas a la API de la app (unas 290) y la app las hace una tras otra: crea la obra, dibuja los once planos, crea los capítulos, las partidas y sus recursos, mide desde los planos, programa la obra, la guarda y exporta todo. Una IA conectada a la app puede hacer lo mismo con las mismas llamadas.",
      },
      en: {
        summary: "Two-storey house with three bedrooms and three bathrooms: ten drawings, 3D view, budget, schedule and project description.",
        intro:
          "A detached two-storey Mediterranean-style family house with three bedrooms and three bathrooms. The whole project was made with BIM30 through its API, with the same calls any AI can make: the drawings, the 3D model, the budget measured from the drawings, the schedule with its links, the project description in Word and the tables in Excel.",
        source:
          "The house was redrawn from the published sales plan of a house model: the layout is the same, the measurements are approximate, and the drawings, budget and schedule are our own.",
        facts: ["2 storeys", "3 bedrooms", "3 bathrooms", "Porch, terrace and service yard"],
        renderNote:
          "The 3D view comes straight from the project's model. With an OpenAI or Google Gemini key, the app turns it into a realistic photo (Plan › Render with AI, or POST /api/v1/render).",
        what: "The house",
        budgetText: "The items are measured from the drawings: walls, floors, doors and windows, each linked to its plan.",
        how: "A Python script writes the calls to the app's API (about 290) and the app makes them one after another: it creates the project, draws the eleven plans, creates the chapters, the items and their resources, measures from the plans, schedules the work, saves it and exports everything. An AI connected to the app can do the same with the same calls.",
      },
    },
  },
  {
    slug: nave.slug,
    script: "nave_industrial.py",
    data: { es: nave.es as unknown as ExampleData, en: nave.en as unknown as ExampleData },
    featuredItem: "03.001",
    text: {
      es: {
        summary: "Nave de 20 × 36 m con pórticos de cerchas Pratt: diez planos, el cálculo de la estructura (axiles, cortantes y flectores), presupuesto, programación y memoria.",
        intro:
          "Una nave industrial diáfana de 720 m² con siete pórticos de acero de cerchas Pratt, cerramiento y cubierta de panel sándwich y solera de hormigón. Toda la obra se ha hecho con BIM30 por su API: los planos, el cálculo del pórtico tipo con sus cargas y combinaciones (los diagramas de axiles, cortantes y flectores salen como láminas), el modelo 3D, el presupuesto medido desde los planos, la programación y la memoria de cálculo.",
        source:
          "La nave se ha diseñado para este ejemplo a partir de una imagen de referencia de una nave con cerchas Pratt: los planos, el cálculo, el presupuesto y la programación son propios. El cálculo es un predimensionado.",
        facts: ["720 m²", "7 pórticos cada 6 m", "Cercha Pratt de 20 m", "Acero S275", "Cálculo por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: el panel sándwich de fachada y la cubierta a dos aguas, con la puerta seccional y las ventanas. Con una clave de OpenAI o de Google Gemini, la app la convierte en una foto realista.",
        what: "La nave",
        budgetText: "Las partidas se miden desde los planos: el acero, por la longitud de las barras de cada sección en el pórtico tipo por su peso y por los siete pórticos; la cubierta, en verdadera magnitud; las fachadas, sin sus huecos; las zapatas y vigas de atado, por su volumen.",
        how: "Un guion en Python escribe las llamadas a la API de la app (unas 300) y la app las hace una tras otra: dibuja los planos, dibuja las barras del pórtico en capas con su sección, pone los apoyos y las cargas de cada combinación, calcula, dibuja los diagramas como láminas, crea el presupuesto midiendo desde los planos, programa la obra, la guarda, exporta todo y escribe la memoria con los resultados del cálculo.",
        analysisText:
          "El pórtico tipo se calcula con la pestaña Estructura de la app (método de la rigidez, primer orden): pilares HEB 240 empotrados, cercha Pratt de angulares dobles con los nudos articulados, las correas cargando en los nudos. Tres combinaciones de estado límite último y una de servicio, todas puestas y calculadas por la API.",
      },
      en: {
        summary: "20 × 36 m shed with Pratt truss frames: ten drawings, the structural analysis (axial, shear and bending), budget, schedule and report.",
        intro:
          "An open-plan 720 m² industrial shed with seven steel frames with Pratt trusses, sandwich panel walls and roof and a concrete slab. The whole project was made with BIM30 through its API: the drawings, the analysis of the typical frame with its loads and combinations (the axial, shear and bending diagrams come out as sheets), the 3D model, the budget measured from the drawings, the schedule and the calculation report.",
        source:
          "The shed was designed for this example from a reference image of a shed with Pratt trusses: the drawings, analysis, budget and schedule are our own. The analysis is a preliminary design.",
        facts: ["720 m²", "7 frames every 6 m", "20 m Pratt truss", "S275 steel", "Analysed through the API"],
        renderNote:
          "The 3D view comes from the project's model: the wall sandwich panels and the gabled roof, with the sectional door and the windows. With an OpenAI or Google Gemini key, the app turns it into a realistic photo.",
        what: "The shed",
        budgetText: "The items are measured from the drawings: the steel, from the length of each section's bars in the typical frame times its weight and the seven frames; the roof, in true area; the walls, less their openings; footings and tie beams, by volume.",
        how: "A Python script writes the calls to the app's API (about 300) and the app makes them one after another: it draws the plans, draws the frame's bars on layers named after their section, sets the supports and loads of each combination, analyses it, draws the diagrams as sheets, builds the budget measuring from the plans, schedules the work, saves it, exports everything and writes the report with the analysis results.",
        analysisText:
          "The typical frame is analysed with the app's Structure tab (stiffness method, first order): HEB 240 columns fixed at the base, a Pratt truss of double angles with pinned joints, the purlins loading the nodes. Three ultimate limit state combinations and one serviceability one, all set and analysed through the API.",
      },
    },
  },
  {
    slug: electrica.slug,
    script: "casa_electrica.py",
    data: { es: electrica.es as unknown as ExampleData, en: electrica.en as unknown as ExampleData },
    featuredItem: "03.001",
    text: {
      es: {
        summary: "Casa de una planta de 160 m² con su instalación eléctrica: siete planos (alumbrado, tomas, canalizaciones, unifilar y tierra), el cálculo de los circuitos, presupuesto y programación.",
        intro:
          "El proyecto eléctrico de una casa de una planta de 160 m², con tres dormitorios, dos baños, salón comedor, cocina, despacho y lavadero. Toda la obra se ha hecho con BIM30 por su API: los planos de alumbrado y de tomas con sus símbolos, las líneas de los once circuitos, el esquema unifilar del cuadro, la derivación individual y la puesta a tierra, el presupuesto medido desde los planos, la programación y la memoria técnica con el cálculo eléctrico.",
        source:
          "La casa y su instalación se han diseñado para este ejemplo a partir de un plano eléctrico de referencia (tomas, tomas protegidas de zonas húmedas, luminarias de techo, colgantes, empotradas y apliques, interruptores, cuadro, bomba de calor, termo, detectores de humo y extractor): los planos, el cálculo, el presupuesto y la programación son propios. El cálculo sigue el REBT.",
        facts: ["160 m²", "11 circuitos", "Electrificación elevada 9.200 W", "40 puntos de luz · 35 tomas", "Hecha por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: los muros con sus huecos, el tejado a cuatro aguas y la unidad exterior de la bomba de calor. Con una clave de OpenAI o de Google Gemini, la app la convierte en una foto realista.",
        what: "La casa",
        budgetText: "Las partidas se miden desde los planos: los mecanismos, las luminarias, los detectores y los aparatos del cuadro se cuentan por su nombre BIM en los planos de alumbrado, de tomas y en el unifilar; los cables, por la longitud de la línea de cada circuito; la tierra y la derivación individual, por la longitud de sus capas.",
        how: "Un guion en Python escribe las llamadas a la API de la app (unas 260) y la app las hace una tras otra: dibuja los planos con cada símbolo con su nombre BIM, traza las líneas de los circuitos, dibuja el unifilar, crea el presupuesto midiendo desde los planos, programa la obra, la guarda, exporta todo y escribe la memoria con el cálculo de los circuitos.",
        electricalText:
          "Cada circuito se calcula con la previsión de la ITC-BT-25 (P = n · Ia · Fs · Fu) y se comprueba su protección (I ≤ In ≤ Iz) y su caída de tensión tramo a tramo por la línea dibujada en el plano 04. Tres diferenciales de 30 mA, detección de arco (AFDD) en los circuitos de los dormitorios y protector de sobretensiones.",
      },
      en: {
        summary: "Single-storey 160 m² house with its electrical installation: seven drawings (lighting, receptacles, conduit runs, single-line diagram and earthing), the circuit calculations, budget and schedule.",
        intro:
          "The electrical design of a single-storey 160 m² house, with three bedrooms, two bathrooms, living and dining room, kitchen, study and laundry. The whole project was made with BIM30 through its API: the lighting and receptacle plans with their symbols, the runs of the eleven circuits, the single-line diagram of the board, the service cable and the earthing, the budget measured from the drawings, the schedule and the design report with the electrical calculations.",
        source:
          "The house and its installation were designed for this example from a reference electrical plan (receptacles, GFCI-protected wet-area receptacles, ceiling, pendant, recessed and wall lights, switches, panel, heat pump, water heater, smoke alarms and exhaust fan): the drawings, calculations, budget and schedule are our own. The calculations follow the Spanish Low Voltage Regulations (REBT).",
        facts: ["160 m²", "11 circuits", "High electrification 9,200 W", "40 lighting points · 35 receptacles", "Built through the API"],
        renderNote:
          "The 3D view comes from the project's model: the walls with their openings, the hipped roof and the heat pump's outdoor unit. With an OpenAI or Google Gemini key, the app turns it into a realistic photo.",
        what: "The house",
        budgetText: "The items are measured from the drawings: switches, fittings, smoke alarms and board devices are counted by their BIM name on the lighting and receptacle plans and the single-line diagram; the cables, from each circuit's run length; the earthing and service cable, from their layers' lengths.",
        how: "A Python script writes the calls to the app's API (about 260) and the app makes them one after another: it draws the plans with every symbol carrying its BIM name, traces the circuit runs, draws the single-line diagram, builds the budget measuring from the plans, schedules the work, saves it, exports everything and writes the report with the circuit calculations.",
        electricalText:
          "Each circuit is calculated with the ITC-BT-25 demand method (P = n · Ia · Fs · Fu) and checked for protection (I ≤ In ≤ Iz) and for voltage drop run by run along the route drawn on plan 04. Three 30 mA RCDs (GFCI), arc-fault detection (AFDD, the European AFCI) on the bedroom circuits and a surge protector.",
      },
    },
  },
  {
    slug: puente.slug,
    script: "puente_bailey.py",
    data: { es: puente.es as unknown as ExampleData, en: puente.en as unknown as ExampleData },
    featuredItem: "03.001",
    text: {
      es: {
        summary: "Puente de paneles tipo Bailey de 30,48 m sobre un río: diez planos, el cálculo de la celosía (axiles, cortantes y flectores), estribos, presupuesto y programación.",
        intro:
          "Un puente de paneles tipo Bailey de 30,48 m de luz y 3,28 m de calzada sobre un río, con dos celosías de dos pisos a cada lado y cordones de refuerzo (doble-doble reforzado), apoyado en dos estribos de hormigón armado. Toda la obra se ha hecho con BIM30 por su API: la planta y el emplazamiento, el alzado, la sección, el cálculo de la celosía con el peso propio, la sobrecarga y un camión de 30 t en dos posiciones (los diagramas salen como láminas), los estribos, el modelo 3D, el presupuesto medido desde los planos, la programación con el lanzamiento del puente y la memoria de cálculo.",
        source:
          "El puente se ha diseñado para este ejemplo a partir de una imagen de referencia de un puente de paneles: los planos, el cálculo, el presupuesto y la programación son propios. El cálculo es un predimensionado; un puente real lo firma un ingeniero con las tablas del fabricante de los paneles.",
        facts: ["30,48 m de luz", "Doble-doble reforzado", "80 paneles", "Camión de 30 t", "Hecho por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: las cuatro celosías con sus diagonales, el tablero de madera, las orillas en bancales de escollera y el cauce con el agua. Con una clave de OpenAI o de Google Gemini, la app la convierte en una foto realista.",
        what: "El puente",
        budgetText: "Las partidas se miden desde los planos: los paneles, postes, cordones de refuerzo, traviesas, bastidores y tirantes se cuentan por su nombre BIM en la planta y el alzado; el tablero y los largueros, por su superficie y su longitud; las zapatas, los alzados y las aletas de los estribos, por su volumen.",
        how: "Un guion en Python escribe las llamadas a la API de la app (unas 300) y la app las hace una tras otra: dibuja los planos, dibuja las barras de la celosía en capas con su sección (8UPN100 son ocho UPN juntos), pone los pasadores, los apoyos y las cargas de cada combinación, calcula, dibuja los diagramas como láminas, crea el presupuesto midiendo desde los planos, programa la obra, la guarda, exporta todo y escribe la memoria con los resultados del cálculo.",
        analysisText:
          "La celosía de un lado se calcula con la pestaña Estructura de la app (método de la rigidez, primer orden): cada barra representa las dos celosías del lado, los cordones son continuos dentro de cada panel y los pasadores de las uniones son rótulas. Dos combinaciones de estado límite último (el camión en el centro y junto al apoyo) y una de servicio para la flecha, todas puestas y calculadas por la API.",
      },
      en: {
        summary: "30.48 m Bailey-type panel bridge over a river: ten drawings, the truss analysis (axial, shear and bending), abutments, budget and schedule.",
        intro:
          "A Bailey-type panel bridge with a 30.48 m span and a 3.28 m roadway over a river, with two two-storey trusses on each side and chord reinforcement (double-double reinforced), resting on two reinforced concrete abutments. The whole project was made with BIM30 through its API: the plan and site, the elevation, the cross section, the truss analysis with self-weight, live load and a 30 t truck in two positions (the diagrams come out as sheets), the abutments, the 3D model, the budget measured from the drawings, the schedule with the bridge launch and the calculation report.",
        source:
          "The bridge was designed for this example from a reference image of a panel bridge: the drawings, analysis, budget and schedule are our own. The analysis is a preliminary design; a real bridge is signed by an engineer using the panel manufacturer's tables.",
        facts: ["30.48 m span", "Double-double reinforced", "80 panels", "30 t truck", "Built through the API"],
        renderNote:
          "The 3D view comes from the project's model: the four trusses with their diagonals, the timber deck, the banks in riprap terraces and the riverbed with the water. With an OpenAI or Google Gemini key, the app turns it into a realistic photo.",
        what: "The bridge",
        budgetText: "The items are measured from the drawings: panels, end posts, chord reinforcement, transoms, bracing frames and sway braces are counted by their BIM name on the plan and the elevation; the deck and stringers, by area and length; the abutment footings, walls and wing walls, by volume.",
        how: "A Python script writes the calls to the app's API (about 300) and the app makes them one after another: it draws the plans, draws the truss bars on layers named after their section (8UPN100 is eight UPN together), sets the pins, supports and loads of each combination, analyses it, draws the diagrams as sheets, builds the budget measuring from the plans, schedules the work, saves it, exports everything and writes the report with the analysis results.",
        analysisText:
          "One side's truss is analysed with the app's Structure tab (stiffness method, first order): each bar stands for the side's two trusses, the chords are continuous within each panel and the pins at the joints are hinges. Two ultimate limit state combinations (the truck at midspan and near the bearing) and one serviceability one for deflection, all set and analysed through the API.",
      },
    },
  },
  {
    slug: lancha.slug,
    script: "lancha_flybridge.py",
    data: { es: lancha.es as unknown as ExampleData, en: lancha.en as unknown as ExampleData },
    featuredItem: "01.002",
    text: {
      es: {
        summary: "Lancha de 12,40 m con flybridge y dos motores de 370 kW: diez planos (perfil, cubiertas, distribución, formas, estructura, máquinas e instalaciones), pesos y velocidad, presupuesto y programación de la construcción.",
        intro:
          "Una lancha de recreo de 12,40 m de casco con flybridge, casco planeador en V de fibra de vidrio y dos motores diésel de 370 kW con línea de ejes: salón con cocina y gobierno interior, dos camarotes y aseo en la cubierta inferior, bañera de popa con plataforma de baño y flybridge con puesto de gobierno, solárium y hardtop. Toda la obra se ha hecho con BIM30 por su API: el perfil, las cubiertas y la distribución interior, el plano de formas, la sección maestra y la estructura, la cámara de máquinas, las instalaciones, el cuadro de pesos con la estabilidad y la curva de velocidad, el modelo 3D, el presupuesto medido desde los planos, la programación de la construcción y la memoria.",
        source:
          "La lancha se ha diseñado para este ejemplo a partir de una imagen de referencia de una lancha con flybridge, redibujada con dibujos propios: las formas, los planos, los cálculos, el presupuesto y la programación son propios. Los cálculos de arquitectura naval (carena, estabilidad inicial y velocidad por la fórmula de Crouch) son un predimensionado.",
        facts: ["12,40 m de casco", "Manga 4,05 m", "2 × 370 kW", "29,6 nudos", "Hecha por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: el casco con sus formas curvas, la obra viva y la línea de flotación, la superestructura con sus ventanas, el flybridge con el hardtop y la tarima de teca de la bañera. Con una clave de OpenAI o de Google Gemini, la app la convierte en una foto realista.",
        what: "La lancha",
        budgetText: "Las partidas se miden desde los planos: el gelcoat y el laminado del casco, por la planta del casco medida en el plano de la cubierta por el factor que sale de las formas (1,70 m² de casco por m² de planta); la cubierta, la superestructura y el flybridge, por su superficie en planta; los motores, las hélices, los timones, los depósitos, los puntos de luz y los equipos, por su nombre BIM en los planos; los largueros, el cableado y las tuberías, por la longitud de sus capas.",
        how: "Un guion en Python calcula las formas del casco (la carena, el centro de carena, la estabilidad inicial y la superficie mojada salen de integrar sus secciones) y escribe las llamadas a la API de la app (unas 310): la app dibuja los once planos y el modelo 3D, crea el presupuesto midiendo desde los planos, programa la construcción, la guarda, exporta todo y escribe la memoria con el cuadro de pesos y las prestaciones.",
        headline: { value: "12,40 m", label: "de eslora de casco" },
      },
      en: {
        summary: "12.40 m flybridge motor yacht with two 370 kW engines: ten drawings (profile, decks, layout, lines, structure, engine room and systems), weights and speed, budget and build schedule.",
        intro:
          "A 12.40 m (hull) flybridge motor yacht with a planing GRP deep-V hull and two 370 kW diesel engines on shafts: a saloon with galley and lower helm, two cabins and a head on the lower deck, an aft cockpit with a swim platform and a flybridge with helm, sunpad and hardtop. The whole project was made with BIM30 through its API: the profile, the decks and the interior layout, the lines plan, the midship section and structure, the engine room, the systems, the weight schedule with stability and the speed curve, the 3D model, the budget measured from the drawings, the build schedule and the report.",
        source:
          "The boat was designed for this example from a reference image of a flybridge motor yacht, redrawn with our own drawings: the hull lines, drawings, calculations, budget and schedule are our own. The naval architecture calculations (displacement, initial stability and speed by Crouch's formula) are a preliminary design.",
        facts: ["12.40 m hull", "4.05 m beam", "2 × 370 kW", "29.6 knots", "Built through the API"],
        renderNote:
          "The 3D view comes from the project's model: the hull with its curved lines, the antifouling and boot top, the deckhouse with its windows, the flybridge with the hardtop and the teak cockpit sole. With an OpenAI or Google Gemini key, the app turns it into a realistic photo.",
        what: "The boat",
        budgetText: "The items are measured from the drawings: the hull gelcoat and lamination, from the hull's plan area on the deck plan times a factor worked out from the hull lines (1.70 m² of hull per m² of plan); the deck, deckhouse and flybridge, from their plan area; engines, propellers, rudders, tanks, lights and equipment, by their BIM name on the drawings; stringers, cable runs and pipes, from their layers' lengths.",
        how: "A Python script works out the hull lines (displacement, centre of buoyancy, initial stability and wetted surface come from integrating its sections) and writes the calls to the app's API (about 310): the app draws the eleven plans and the 3D model, builds the budget measuring from the plans, schedules the build, saves it, exports everything and writes the report with the weight schedule and the performance.",
        headline: { value: "12.40 m", label: "hull length" },
      },
    },
  },
  {
    slug: tierras.slug,
    script: "movimiento_tierras.py",
    data: { es: tierras.es as unknown as ExampleData, en: tierras.en as unknown as ExampleData },
    featuredItem: "02.001",
    text: {
      es: {
        summary: "Explanación de una parcela de 5 ha para una nave logística, su patio y una balsa: levantamiento de 546 puntos, desmonte y terraplén, perfiles, presupuesto y programación.",
        intro:
          "La explanación de una parcela de 250 × 200 m (5 ha) con un cerro al noreste, una loma y una vaguada al sur, para implantar una nave logística, su patio de maniobras y aparcamiento y una balsa de laminación. Toda la obra se ha hecho con BIM30 por su API: el levantamiento topográfico de 546 puntos, las tres plataformas a su cota con sus taludes, el cálculo del desmonte y del terraplén (también por plataforma), los perfiles longitudinales y transversales con su guitarra, el replanteo, la circulación de las tierras, el presupuesto medido desde el terreno, la programación y la memoria.",
        source:
          "La parcela se ha diseñado para este ejemplo: el terreno, las plataformas, el cálculo de volúmenes, el presupuesto y la programación son propios. Es un cálculo de proyecto sobre una malla de 10 m; la obra se liquida con los perfiles medidos en el terreno.",
        facts: ["5 ha (250 × 200 m)", "546 puntos", "3 plataformas", "23.617 m³ de desmonte", "Hecha por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: el terreno acabado, con el desmonte en naranjas y el terraplén en verdes por profundidades, y los taludes alrededor de cada plataforma.",
        what: "La parcela",
        budgetText:
          "Las partidas se miden desde el terreno: la excavación y el terraplén de cada plataforma, por su desmonte y su terraplén con sus taludes; el transporte a vertedero, por lo que sobra esponjado; el desbroce y la tierra vegetal, por la superficie afectada; el refino, la hidrosiembra y las cunetas, por las plataformas y sus bordes. Si cambia la cota de una plataforma, todo se pone al día.",
        how: "Un guion en Python genera el levantamiento y escribe las llamadas a la API de la app (unas 200): la app triangula el terreno, pone las plataformas y los taludes, calcula los volúmenes, dibuja los perfiles en láminas, crea el presupuesto midiendo desde el terreno, programa la obra con duraciones que salen de los volúmenes, la guarda, exporta todo y escribe la memoria con el balance de tierras.",
        earthworksText:
          "La pestaña Tierras de la app triangula los puntos del levantamiento y, con las plataformas a su cota, calcula el desmonte y el terraplén de cada una con sus taludes, lo que sobra esponjado y la superficie afectada. Los perfiles los dibuja la app desde el terreno, con el rayado del desmonte y del terraplén y la guitarra de distancias, cotas y diferencias.",
        headline: { value: "5 ha", label: "de parcela explanada" },
      },
      en: {
        summary: "Grading of a 5 ha site for a logistics warehouse, its yard and a pond: a 546-point survey, cut and fill, sections, budget and schedule.",
        intro:
          "The grading of a 250 × 200 m (5 ha) site with a hill to the north-east, a ridge and a swale to the south, for a logistics warehouse, its yard and parking and a stormwater detention pond. The whole project was made with BIM30 through its API: the 546-point topographic survey, the three pads at their level with their slopes, the cut and fill calculation (per pad too), the long and cross sections with their tables, the setting out, the earth haulage, the budget measured from the terrain, the schedule and the report.",
        source:
          "The site was designed for this example: the terrain, the pads, the volume calculation, the budget and the schedule are our own. It is a design calculation on a 10 m grid; the job is settled with the sections measured on site.",
        facts: ["5 ha (250 × 200 m)", "546 points", "3 pads", "23,617 m³ of cut", "Built through the API"],
        renderNote:
          "The 3D view comes from the project's model: the finished ground, with cut in oranges and fill in greens by depth, and the slopes around each pad.",
        what: "The site",
        budgetText:
          "The items are measured from the terrain: the excavation and embankment of each pad, from its cut and fill with its slopes; haulage to the tip, from the swollen surplus; clearing and topsoil, from the affected area; trimming, hydroseeding and ditches, from the pads and their edges. If a pad's level changes, everything updates.",
        how: "A Python script generates the survey and writes the calls to the app's API (about 200): the app triangulates the ground, sets the pads and slopes, calculates the volumes, draws the sections on sheets, builds the budget measuring from the terrain, schedules the work with durations that come from the volumes, saves it, exports everything and writes the report with the earth balance.",
        earthworksText:
          "The app's Earthworks tab triangulates the survey points and, with the pads at their level, calculates each one's cut and fill with its slopes, the swollen surplus and the affected area. The app draws the sections from the terrain, with the cut and fill hatching and the table of distances, levels and differences.",
        headline: { value: "5 ha", label: "site graded" },
      },
    },
  },
  {
    slug: carretera.slug,
    script: "carretera.py",
    data: { es: carretera.es as unknown as ExampleData, en: carretera.en as unknown as ExampleData },
    featuredItem: "01.004",
    text: {
      es: {
        summary: "Carretera convencional de 10 km entre dos núcleos: trazado en planta y rasante, perfiles cada 20 m, desmonte y terraplén, diagrama de masas, catorce láminas, presupuesto y programación.",
        intro:
          "Una carretera convencional de 10 km entre dos núcleos, con una calzada de dos carriles de 3,50 m, arcenes de 1,50 m y bermas, que cruza un arroyo y rodea un cerro. Toda la obra se ha hecho con BIM30 por su API: el levantamiento del pasillo (6.953 puntos), el eje con sus rectas y sus curvas, la rasante con sus acuerdos, un perfil cada 20 m con los taludes hasta cortar el terreno, el desmonte, el terraplén y el diagrama de masas, cuatro obras de drenaje transversal, catorce láminas (planta general, planta por tramos, perfiles longitudinales, transversales, sección tipo, diagrama de masas y esquema de la obra), el presupuesto medido desde el eje, la programación y la memoria.",
        source:
          "La carretera se ha diseñado para este ejemplo: el terreno, el trazado, la rasante, el cálculo de volúmenes, el presupuesto y la programación son propios. Es un cálculo de proyecto con una sección tipo simétrica, sin peraltes; la obra se liquida con los perfiles medidos en el terreno.",
        facts: ["10 km de eje", "Plataforma de 11,50 m", "Un perfil cada 20 m", "257.351 m³ de desmonte", "Hecha por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: el paso del arroyo, con la carretera en terraplén sobre la vaguada, los taludes coloreados por su altura y el terreno natural alrededor.",
        what: "La carretera",
        budgetText:
          "Las partidas se miden desde el eje de la carretera: el desmonte (en tierra y en roca), el terraplén, el transporte a vertedero de lo que sobra, el desbroce y la tierra vegetal por la superficie afectada, el refino y la hidrosiembra de los taludes, y el firme y las marcas viales por la longitud del eje y los anchos de la sección tipo. Las cunetas, las obras de drenaje, la barrera y las bajantes salen de la tabla de perfiles. Si cambia la rasante, todo se pone al día.",
        how: "Un guion en Python traza el eje, genera el levantamiento del pasillo y escribe las llamadas a la API de la app (unas 300): la app dibuja el eje, triangula el terreno, calcula la carretera perfil a perfil, dibuja la planta por tramos, los perfiles y el diagrama de masas en láminas, crea el presupuesto midiendo desde el eje, programa la obra con duraciones que salen de los volúmenes, la guarda, exporta todo y escribe la memoria con el balance de tierras.",
        earthworksText:
          "La carretera se calcula en la pestaña Tierras de la app: el levantamiento se triangula y, en cada perfil, la plataforma con su bombeo y los taludes de desmonte (1:1) y de terraplén (1,5:1) bajan hasta cortar el terreno. Los volúmenes salen de la media de las áreas entre perfiles.",
        roadText:
          "El eje tiene cuatro curvas de 850 a 1.100 m de radio y la rasante, trece vértices (los dos extremos incluidos) con acuerdos parabólicos. La tabla de perfiles (por la API, GET /plans/{n}/earth/road) da en cada PK el terreno, la rasante, las áreas y las masas; aquí, cada 500 m.",
        headline: { value: "10 km", label: "de carretera" },
      },
      en: {
        summary: "A 10 km two-lane road between two villages: horizontal alignment and grade line, sections every 20 m, cut and fill, mass haul, fourteen sheets, budget and schedule.",
        intro:
          "A 10 km two-lane road between two villages, with 3.50 m lanes, 1.50 m shoulders and verges, crossing a stream and skirting a hill. The whole project was made with BIM30 through its API: the corridor survey (6,953 points), the centre line with its tangents and curves, the grade line with its vertical curves, a section every 20 m with the slopes down to the ground, the cut, fill and mass haul diagram, four culverts, fourteen sheets (general plan, plans by stretch, long profiles, cross sections, typical section, mass haul diagram and works layout), the budget measured from the centre line, the schedule and the report.",
        source:
          "The road was designed for this example: the terrain, the alignment, the grade line, the volume calculation, the budget and the schedule are our own. It is a design calculation with a symmetrical typical section, without superelevation; the job is settled with the sections measured on site.",
        facts: ["10 km centre line", "11.50 m formation", "A section every 20 m", "257,351 m³ of cut", "Built through the API"],
        renderNote:
          "The 3D view comes from the project's model: the stream crossing, with the road on embankment over the valley, the slopes coloured by height and the natural ground around it.",
        what: "The road",
        budgetText:
          "The items are measured from the road's centre line: the cut (in soil and in rock), the embankment, the haulage of the surplus to the tip, clearing and topsoil from the affected area, slope trimming and hydroseeding, and the pavement and road markings from the centre line length and the typical section widths. Ditches, culverts, barrier and down drains come from the table of sections. If the grade line changes, everything updates.",
        how: "A Python script lays out the centre line, generates the corridor survey and writes the calls to the app's API (about 300): the app draws the centre line, triangulates the ground, works out the road section by section, draws the plans by stretch, the profiles and the mass haul diagram on sheets, builds the budget measuring from the centre line, schedules the work with durations that come from the volumes, saves it, exports everything and writes the report with the earth balance.",
        earthworksText:
          "The road is worked out on the app's Earthworks tab: the survey is triangulated and, at each section, the formation with its crossfall and the cut (1:1) and fill (1.5:1) slopes run down to the ground. The volumes come from the average end areas between sections.",
        roadText:
          "The centre line has four curves of 850 to 1,100 m radius and the grade line, thirteen vertices (both ends included) with parabolic vertical curves. The table of sections (through the API, GET /plans/{n}/earth/road) gives the ground, grade, areas and mass haul at each chainage; here, every 500 m.",
        headline: { value: "10 km", label: "of road" },
      },
    },
  },
  {
    slug: brazo.slug,
    script: "brazo_robotico.py",
    data: { es: brazo.es as unknown as ExampleData, en: brazo.en as unknown as ExampleData },
    featuredItem: "01.001",
    text: {
      es: {
        summary: "Brazo robótico de escritorio de cuatro ejes y pinza, con sus piezas impresas en 3D: las piezas en STL, nueve láminas, el presupuesto con el filamento medido desde el modelo y la programación.",
        intro:
          "Un brazo robótico de escritorio de cuatro ejes (giro de la base, hombro, codo y muñeca) y pinza, para docencia y pequeñas tareas de manipulación: 340 mm de alcance, 250 g de carga, cinco servos y ocho piezas impresas en PETG. Todo se ha hecho con BIM30 por su API: las piezas se importan desde STL y la app las dibuja en planta, alzado, lateral e isométrica con las aristas ocultas quitadas, mide su volumen y lo lleva al presupuesto; nueve láminas (conjunto, despiece, cada pieza acotada, bandejas de impresión, esquema eléctrico, alcance y lista de piezas), el modelo 3D montado con sus servos, el presupuesto, la programación, la memoria y el conjunto exportado otra vez a STL por la app.",
        source:
          "El brazo se ha diseñado para este ejemplo: las piezas, los planos, el presupuesto y la programación son propios. Los precios de los componentes son orientativos.",
        facts: ["4 ejes y pinza", "340 mm de alcance", "8 piezas en STL", "712 g de PETG", "Hecho por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: las piezas importadas desde STL en su posición de montaje, con los cinco servos en gris.",
        what: "El brazo",
        budgetText:
          "La partida del filamento se mide desde el modelo 3D: la app suma el volumen de las mallas de la capa de piezas y lo pasa a kilos de PETG (densidad y relleno en el factor). Los servos se cuentan en el modelo por su nombre BIM. Si se cambia una pieza y se vuelve a importar su STL, el presupuesto se pone al día.",
        how: "Un guion en Python genera las piezas en STL y escribe las llamadas a la API de la app (167): la app importa cada STL en sus cuatro vistas, dibuja las láminas, monta el modelo 3D, crea el presupuesto midiendo desde las mallas, programa el trabajo, lo guarda, exporta todo (también el conjunto en STL) y escribe la memoria con la tabla de piezas.",
        robotText:
          "Cada pieza es un STL que la app mide: su tamaño, su superficie y su volumen. El peso es el volumen por la densidad del PETG y por lo que pesa una pieza con tres perímetros, cuatro capas arriba y abajo y relleno del 25 %; el tiempo, unos 11 g por hora. Las piezas caben en tres bandejas de 220 × 220 mm.",
        headline: { value: "712 g", label: "de PETG en 8 piezas" },
      },
      en: {
        summary: "A four-axis desktop robot arm with a gripper and 3D-printed parts: the parts as STL, nine sheets, the budget with the filament measured from the model, and the schedule.",
        intro:
          "A four-axis desktop robot arm (base rotation, shoulder, elbow and wrist) with a gripper, for teaching and light handling: 340 mm reach, 250 g payload, five servos and eight parts printed in PETG. Everything was made with BIM30 through its API: the parts are imported from STL and the app draws them in top, front, side and isometric views with hidden edges removed, measures their volume and takes it to the budget; nine sheets (assembly, exploded view, every part dimensioned, print beds, wiring, reach and parts list), the assembled 3D model with its servos, the budget, the schedule, the report and the assembly exported back to STL by the app.",
        source:
          "The arm was designed for this example: the parts, the drawings, the budget and the schedule are our own. Component prices are indicative.",
        facts: ["4 axes and gripper", "340 mm reach", "8 parts as STL", "712 g of PETG", "Built through the API"],
        renderNote:
          "The 3D view comes from the project's model: the parts imported from STL in their assembled position, with the five servos in grey.",
        what: "The arm",
        budgetText:
          "The filament item is measured from the 3D model: the app adds up the volume of the meshes on the parts layer and turns it into kilos of PETG (density and infill in the factor). The servos are counted in the model by their BIM name. If a part changes and its STL is imported again, the budget updates.",
        how: "A Python script generates the parts as STL and writes the calls to the app's API (167): the app imports each STL in its four views, draws the sheets, assembles the 3D model, builds the budget measuring from the meshes, schedules the work, saves it, exports everything (the assembly as STL too) and writes the report with the parts table.",
        robotText:
          "Each part is an STL the app measures: its size, surface and volume. The weight is the volume times the density of PETG and what a part with three perimeters, four top and bottom layers and 25 % infill weighs; the time, about 11 g per hour. The parts fit on three 220 × 220 mm beds.",
        headline: { value: "712 g", label: "of PETG in 8 parts" },
      },
    },
  },
  {
    slug: alumbrado.slug,
    script: "alumbrado_barrio.py",
    data: { es: alumbrado.es as unknown as ExampleData, en: alumbrado.en as unknown as ExampleData },
    featuredItem: "01.001",
    text: {
      es: {
        summary: "Renovación del alumbrado público y el arbolado de unas manzanas de Madrid, en el SIG de BIM30: 239 farolas y 236 árboles con sus datos sobre el mapa, ocho láminas y el presupuesto medido por datos.",
        intro:
          "La renovación del alumbrado público y el arbolado de unas manzanas de Chamberí (Madrid), alrededor de la plaza de Olavide. Todo se ha hecho con BIM30 por su API, en la pestaña SIG: el plano se ubica con su latitud y su longitud sobre OpenStreetMap, las calles son las de verdad y cada farola, árbol, banco y cuadro es un punto con sus datos (tipo, potencia, especie, circuito, actuación). Ocho láminas A3 sobre el mapa colorean el inventario por un dato cada una; el presupuesto mide cada partida contando los puntos con unos datos; hay programación, memoria y el inventario en Excel y en GeoJSON.",
        source:
          "Las calles son las de OpenStreetMap (© colaboradores de OpenStreetMap, ODbL); el inventario de farolas, árboles y mobiliario, los cuadros, el presupuesto y la programación son inventados para el ejemplo.",
        facts: ["239 farolas", "236 árboles", "3 cuadros de mando", "8 láminas sobre el mapa", "Hecho por la API"],
        renderNote:
          "La pestaña SIG de la app con la obra abierta: el plano sobre OpenStreetMap, las farolas y los árboles con su color y la leyenda, tal como la sacó la propia app (POST /api/v1/screenshot con la vista gis).",
        viewTitle: "La pestaña SIG",
        what: "El barrio",
        budgetText:
          "Cada partida se mide en el plano contando los puntos con unos datos: las farolas que se sustituyen, las nuevas, los árboles que se podan o se plantan. La medición por la API lleva un filtro data ({\"actuación\": \"sustituir\"}): si se cambia un dato en el plano, el presupuesto se pone al día.",
        how: "Un guion en Python lee las calles de OpenStreetMap (un GeoJSON), reparte en ellas las farolas y los árboles y escribe las llamadas a la API de la app (205): la app ubica el plano, añade los puntos con sus datos (POST /plans/{n}/gis/points), dibuja los cuadros y las zanjas, colorea cada lámina por un dato, crea el presupuesto midiendo por datos, programa el trabajo, lo guarda y lo exporta todo, también el inventario en GeoJSON.",
        gisText:
          "Cada punto lleva sus datos como pares clave = valor; la app colorea las láminas por uno de ellos (textos, un color por valor; números, en cinco intervalos) y saca la leyenda con cuántos hay de cada. Las farolas de vapor de sodio se sustituyen por LED y las calles de coexistencia y la plaza reciben columnas nuevas; la potencia y el ahorro salen de los datos de cada farola, con 4.100 horas de encendido al año.",
        headline: { value: "475", label: "farolas y árboles sobre el mapa" },
      },
      en: {
        summary: "Renewal of the street lighting and trees of a few blocks in Madrid, in BIM30's GIS: 239 lamps and 236 trees with their data on the map, eight sheets and the budget measured by data.",
        intro:
          "The renewal of the street lighting and trees of a few blocks of Chamberí (Madrid), around Plaza de Olavide. Everything was made with BIM30 through its API, on the GIS tab: the plan is located with its latitude and longitude on OpenStreetMap, the streets are the real ones, and every lamp, tree, bench and control panel is a point with its data (type, power, species, circuit, action). Eight A3 sheets on the map each colour the inventory by one field; the budget measures each item by counting the points with given data; there is a schedule, a report and the inventory in Excel and GeoJSON.",
        source:
          "The streets come from OpenStreetMap (© OpenStreetMap contributors, ODbL); the inventory of lamps, trees and furniture, the control panels, the budget and the schedule are made up for the example.",
        facts: ["239 street lamps", "236 trees", "3 control panels", "8 sheets on the map", "Built through the API"],
        renderNote:
          "The app's GIS tab with the project open: the plan on OpenStreetMap, the lamps and trees in their colours with the legend, exactly as the app itself captured it (POST /api/v1/screenshot with the gis view).",
        viewTitle: "The GIS tab",
        what: "The neighbourhood",
        budgetText:
          "Each item is measured on the plan by counting the points with given data: the lamps being replaced, the new ones, the trees to prune or plant. The API measurement carries a data filter ({\"action\": \"replace\"}): if a value changes on the plan, the budget updates.",
        how: "A Python script reads the streets from OpenStreetMap (a GeoJSON), lays out the lamps and trees along them and writes the calls to the app's API (205): the app locates the plan, adds the points with their data (POST /plans/{n}/gis/points), draws the panels and trenches, colours each sheet by one field, builds the budget measuring by data, schedules the work, saves it and exports everything, the inventory as GeoJSON included.",
        gisText:
          "Each point carries its data as key = value pairs; the app colours the sheets by one of them (texts, one colour per value; numbers, in five intervals) and draws the legend with how many of each. The sodium lamps are replaced by LED and the shared streets and the square get new columns; the power and the savings come from each lamp's data, with 4,100 burning hours a year.",
        headline: { value: "475", label: "lamps and trees on the map" },
      },
    },
  },
  {
    slug: cascada.slug,
    script: "casa_cascada.py",
    data: { es: cascada.es as unknown as ExampleData, en: cascada.en as unknown as ExampleData },
    featuredItem: "03.001",
    text: {
      es: {
        summary: "Casa de tres niveles sobre una cascada, con terrazas en voladizo: veinte láminas con plantas, alzados, secciones, el terreno, la estructura calculada y las instalaciones, presupuesto, programación y memoria.",
        intro:
          "Una casa de 395 m² en tres niveles, anclada a la roca sobre una cascada de 4,50 m: un núcleo de piedra sube por la orilla y las losas de hormigón vuelan sobre el agua en terrazas. Todo se ha hecho con BIM30 por su API: veinte láminas A3 (emplazamiento con las curvas del terreno, plantas, cubiertas, alzados, secciones, perfiles del arroyo, la estructura con sus dos voladizos calculados y las instalaciones de electricidad, fontanería, saneamiento y climatización), el modelo 3D con el terreno y el agua, el presupuesto medido desde los planos, la programación y la memoria con el cálculo.",
        source:
          "La casa se inspira en la Casa de la Cascada de Frank Lloyd Wright (1936-1939), a partir de imágenes de sus planos y vistas, pero se ha redibujado para este ejemplo con planos propios y aproximados: la distribución, las medidas, la estructura, las instalaciones, el presupuesto y la programación son del ejemplo, no de la casa real. El cálculo es un predimensionado.",
        facts: ["395 m² y 190 m² de terrazas", "Voladizo de 5,50 m", "20 láminas", "Cascada de 4,50 m", "Cálculo por la API"],
        renderNote:
          "La vista 3D sale del modelo de la obra: los muros de piedra, los vidrios, las losas y los antepechos, los machones en el cauce y el terreno de la app con el arroyo, la cascada y la poza. Con una clave de OpenAI o de Google Gemini, la app la convierte en una foto realista.",
        what: "La casa",
        budgetText:
          "Las partidas se miden desde los planos: el hormigón de las vigas por el volumen de su capa en la planta de estructura, las losas por su área, los muros de piedra y los vidrios por su cara sin los huecos, los antepechos por la longitud de los bordes libres de las terrazas, los suelos por el área de los recintos, los aparatos y las luminarias por su nombre BIM y las tuberías por la longitud de sus capas.",
        how: "Un guion en Python escribe las llamadas a la API de la app (322 en la primera pasada) y la app las hace una tras otra: dibuja las veinte láminas y el modelo 3D, pone los 613 puntos del terreno y traza las curvas y los perfiles, dibuja las vigas en capas con su sección, pone los apoyos y las cargas de cada combinación, calcula, dibuja los diagramas como láminas, crea el presupuesto midiendo desde los planos, programa la obra, la guarda, exporta todo y escribe la memoria con el cálculo y el armado.",
        analysisText:
          "Los dos voladizos se calculan con la pestaña Estructura de la app (método de la rigidez): la viga V1 de 40×120 apoya en dos machones y vuela 5,50 m sobre la cascada; la V2 de 40×100, bajo la terraza alta, vuela 5,00 m. Tres combinaciones (todo cargado, vuelco y servicio), puestas y calculadas por la API; el aprovechamiento es el del armado a flexión o cortante con HA-30 y B 500 S, que calcula el guion con los esfuerzos de la app.",
      },
      en: {
        summary: "Three-level house over a waterfall with cantilevered terraces: twenty sheets with plans, elevations, sections, the ground, the analysed structure and the building services, budget, schedule and report.",
        intro:
          "A 395 m² house on three levels, anchored to the rock above a 4.50 m waterfall: a stone core rises from the bank and the concrete slabs fly over the water as terraces. Everything was made with BIM30 through its API: twenty A3 sheets (site plan with the ground contours, floor plans, roofs, elevations, sections, stream profiles, the structure with its two cantilevers analysed, and the electrical, plumbing, drainage and HVAC services), the 3D model with the ground and the water, the budget measured from the drawings, the schedule and the report with the analysis.",
        source:
          "The house is inspired by Frank Lloyd Wright's Fallingwater (1936-1939), from images of its plans and views, but it has been redrawn for this example with our own approximate drawings: the layout, dimensions, structure, services, budget and schedule belong to the example, not to the real house. The analysis is a preliminary design.",
        facts: ["395 m² plus 190 m² of terraces", "5.50 m cantilever", "20 sheets", "4.50 m waterfall", "Analysed through the API"],
        renderNote:
          "The 3D view comes from the project's model: the stone walls, the glazing, the slabs and parapets, the piers in the stream bed and the app's terrain with the stream, the waterfall and the pool. With an OpenAI or Google Gemini key, the app turns it into a realistic photo.",
        what: "The house",
        budgetText:
          "The items are measured from the drawings: the beams' concrete from the volume of their layer on the structure plan, the slabs by area, the stone walls and the glazing by their face less the openings, the parapets by the length of the terraces' free edges, the floors by room area, the fixtures and lights by their BIM name and the pipes by the length of their layers.",
        how: "A Python script writes the calls to the app's API (322 in the first pass) and the app makes them one after another: it draws the twenty sheets and the 3D model, sets the 613 ground points and draws the contours and profiles, draws the beams on layers named after their section, sets the supports and loads of each combination, analyses them, draws the diagrams as sheets, builds the budget measuring from the plans, schedules the work, saves it, exports everything and writes the report with the analysis and the reinforcement.",
        analysisText:
          "The two cantilevers are analysed with the app's Structure tab (stiffness method): beam V1, 40×120, bears on two piers and cantilevers 5.50 m over the waterfall; V2, 40×100, under the upper terrace, cantilevers 5.00 m. Three combinations (fully loaded, overturning and serviceability), set and analysed through the API; utilisation is that of the bending or shear reinforcement with C30 and B500S, which the script works out from the app's forces.",
      },
    },
  },
];

export function exampleOf(slug: string): Example | undefined {
  return EXAMPLES.find((e) => e.slug === slug);
}

export function exampleAlternates(slug: string): Alternates {
  return { es: `/ejemplos/${slug}`, en: `/en/examples/${slug}` };
}

export function presentationAlternates(slug: string): Alternates {
  return { es: `/ejemplos/${slug}/presentacion`, en: `/en/examples/${slug}/presentation` };
}

/** La URL de un archivo de la obra (con espacios y tildes). */
export function exampleFile(slug: string, lang: Lang, path: string): string {
  return `/ejemplos/${slug}/${lang}/${path.split("/").map(encodeURIComponent).join("/")}`;
}

/** Los textos de las páginas de ejemplos. */
export const EXAMPLES_UI = {
  es: {
    title: "Obras de ejemplo",
    description:
      "Obras completas hechas con BIM30, la app de presupuestos de obra: planos, vista 3D, presupuesto, programación y documentos, para descargar en una carpeta.",
    eyebrow: "Ejemplos",
    lead: "Cada ejemplo es una obra entera hecha con la app de presupuestos por su API: diez planos, la vista 3D, el presupuesto, la programación y los documentos. Todo se descarga en una carpeta y la obra se abre con BIM30.",
    open: "Ver la obra",
    presentation: "Presentación",
    downloadAll: "Descargar la carpeta (.zip)",
    openB30: "La obra para BIM30 (.b30)",
    built: "construidos",
    plansN: "planos",
    weeks: "semanas",
    budget: "Presupuesto",
    sections: {
      plans: "Planos",
      plansText: "{n} láminas A3 con su cajetín, su escala y su barra de escala, sacadas de los planos de la obra. Están en un PDF, y cada una en PNG y en DXF.",
      allPdf: "Todas en PDF",
      view3d: "Vista 3D",
      budget: "Presupuesto",
      budgetText: "Las partidas se miden desde los planos: los muros, los suelos, las puertas y las ventanas, con su vínculo al plano.",
      linked: "Presupuesto enlazado con los planos",
      linkedText:
        "Estas partidas no se escriben a mano: se miden en los planos. Cada línea de medición guarda el plano, la capa y la medida (superficie, longitud, volumen, cara de los muros o puertas), y si cambia el dibujo cambia la cantidad. Elija una partida: en naranja, los objetos del plano que la miden.",
      linkedItems: "partidas medidas en los planos",
      measuredOn: "Medida en",
      objects: "objetos",
      line: "Línea de medición",
      quantity: "Cantidad",
      price: "Precio",
      measures: { count: "número", length: "longitud", area: "superficie", side: "cara de los muros", volume: "volumen", doors: "puertas", windows: "ventanas", cut: "desmonte", fill: "terraplén", haul: "transporte", borrow: "préstamo", "earth-area": "superficie afectada" },
      openSheet: "Abrir la lámina",
      chapter: "Capítulo",
      amount: "Importe",
      items: "partidas",
      cost: "Presupuesto de ejecución material",
      sale: "Presupuesto de contrata (con gastos generales y beneficio)",
      perM2: "por m² construido",
      schedule: "Programación",
      scheduleText: "Cada partida con su duración y sus vínculos (fin-comienzo y comienzo-comienzo, con esperas para el fraguado). En rojo, el camino crítico.",
      from: "del",
      to: "al",
      workingDays: "días laborables",
      rooms: "Superficies",
      room: "Recinto",
      area: "m²",
      ground: "Planta baja",
      upper: "Planta alta",
      outdoor: "Exterior",
      porch: "Porche",
      terrace: "Terraza",
      files: "Archivos",
      filesText: "Lo mismo que hay en el .zip, uno por uno.",
      how: "Cómo se hizo",
      howText:
        "Un guion en Python escribe las llamadas a la API de la app (unas 290) y la app las hace una tras otra: crea la obra, dibuja los once planos, crea los capítulos, las partidas y sus recursos, mide desde los planos, programa la obra, la guarda y exporta todo. Una IA conectada a la app puede hacer lo mismo con las mismas llamadas.",
      script: "El guion, en GitHub",
      analysis: "Cálculo de la estructura",
      combos: "Combinaciones",
      combo: "Combinación",
      tension: "Tracción máx.",
      compression: "Compresión máx.",
      shear: "Cortante máx.",
      moment: "Flector máx.",
      deflection: "Flecha",
      utilisation: "Aprovechamiento",
      members: "Barras",
      section: "Sección",
      governing: "Manda",
      allowable: "admisible",
      diagrams: "Los diagramas, dibujados por la app",
      loadsLine: "Cargas: permanente {g} kN/m², nieve {s} kN/m², viento {w} kN/m²; pórticos cada {bay} m.",
      apiManual: "La API en el manual",
      electrical: "Cálculo eléctrico",
      circuit: "Circuito",
      points: "Puntos",
      current: "Intensidad",
      breaker: "Protección",
      cable: "Cable",
      runLength: "Línea",
      drop: "Caída de tensión",
      rcds: "Diferenciales de 30 mA",
      electricalLine: "Electrificación elevada: {p} W a {u} V, interruptor general de {a} A · derivación individual de {s} mm², {l} m, caída {d} % · puesta a tierra {r} Ω ({ring} m de anillo y {rods} picas).",
      electricalSheets: "Los planos de la instalación",
      earthworks: "Movimiento de tierras",
      pad: "Plataforma",
      level: "Cota",
      padArea: "Superficie",
      cut: "Desmonte",
      fill: "Terraplén",
      section2: "Perfil",
      length: "Longitud",
      cutArea: "Área en desmonte",
      fillArea: "Área en terraplén",
      earthTotal: "Total, con los taludes",
      earthLine: "{n} puntos del levantamiento y {t} triángulos · taludes {c}:1 en desmonte y {f}:1 en terraplén · esponjamiento {s} · sobran {b} m³ en banco, {h} m³ esponjados a vertedero · superficie afectada {a} m².",
      earthSheets: "Las láminas del movimiento de tierras",
      road: "La carretera",
      roadLine: "{l} km de eje · {p} m de calzada y arcenes en una plataforma de {w} m · bombeo {c} % · un perfil cada {e} m · {o} obras de drenaje transversal · diagrama de masas entre {mn} y {mx} m³.",
      stations: "Los perfiles, cada 500 m",
      pk: "PK",
      groundLevel: "Terreno",
      grade: "Rasante",
      diff: "Diferencia",
      mass: "Masas",
      alignment: "La planta: rectas y curvas",
      kind: "Alineación",
      tangent: "Recta",
      curve: "Curva",
      fromPk: "Desde",
      toPk: "Hasta",
      radius: "Radio",
      angle: "Ángulo",
      vertical: "El alzado: vértices de la rasante",
      vcurve: "Acuerdo",
      slope: "Pendiente",
      robot: "Las piezas impresas",
      robotLine: "{k} kg de PETG · {r} mm de alcance · el conjunto exportado por la app a STL: {t} triángulos.",
      part: "Pieza",
      qty: "Cant.",
      sizeMm: "Tamaño (mm)",
      volume: "Volumen",
      weight: "Peso",
      printTime: "Impresión",
      beds: "Las bandejas de impresión",
      bed: "Bandeja",
      bought: "Lo que se compra",
      robotSheets: "Las láminas de las piezas",
      gis: "El inventario sobre el mapa",
      gisLine: "{l} farolas · {t} árboles · {f} bancos y papeleras · {c} cuadros · {m} m de canalización · de {a} kW a {b} kW: {e} kWh y {s} € menos al año.",
      gisLamps: "Las farolas, por actuación",
      gisTreeActions: "Los árboles, por actuación",
      gisSpecies: "Los árboles, por especie",
      gisSheets: "Las láminas sobre el mapa, con su leyenda",
      gisAction: "Actuación",
      gisSpeciesCol: "Especie",
      gisCount: "Ud.",
      gisGeojson: "El inventario en GeoJSON, para abrirlo en QGIS o en cualquier SIG",
      total: "Total",
    },
    slides: {
      house: "La casa",
      plans: "Planos",
      budget: "Presupuesto",
      schedule: "Programación",
      linked: "Presupuesto y planos",
      linkedText: "Cada línea se mide en el plano: en naranja, los objetos que la miden. Si cambia el dibujo, cambia la cantidad.",
      docs: "Todo en una carpeta",
      made: "Hecha con BIM30",
      madeText: "Planos, modelo 3D, presupuesto, programación y documentos: una sola app, y una API para que cualquier IA trabaje con ella.",
      back: "Volver a la obra",
      print: "Para imprimir o guardar en PDF: Archivo › Imprimir (apaisado).",
    },
  },
  en: {
    title: "Sample projects",
    description:
      "Complete projects made with BIM30, the construction budget app: drawings, 3D view, budget, schedule and documents, to download in one folder.",
    eyebrow: "Examples",
    lead: "Each example is a whole project made with the budget app through its API: ten drawings, the 3D view, the budget, the schedule and the documents. Everything downloads in one folder and the project opens in BIM30.",
    open: "See the project",
    presentation: "Presentation",
    downloadAll: "Download the folder (.zip)",
    openB30: "The project for BIM30 (.b30)",
    built: "built",
    plansN: "drawings",
    weeks: "weeks",
    budget: "Budget",
    sections: {
      plans: "Drawings",
      plansText: "{n} A3 sheets with title block, scale and scale bar, made from the project's plans. They come as one PDF, and each one as PNG and DXF.",
      allPdf: "All as PDF",
      view3d: "3D view",
      budget: "Budget",
      budgetText: "The items are measured from the drawings: walls, floors, doors and windows, each linked to its plan.",
      linked: "Budget linked to the drawings",
      linkedText:
        "These items are not typed in: they are measured on the drawings. Each measurement line keeps the plan, the layer and the measure (area, length, volume, wall faces or doors), and when the drawing changes the quantity changes. Pick an item: the plan objects that measure it are in orange.",
      linkedItems: "items measured on the drawings",
      measuredOn: "Measured on",
      objects: "objects",
      line: "Measurement line",
      quantity: "Quantity",
      price: "Price",
      measures: { count: "count", length: "length", area: "area", side: "wall faces", volume: "volume", doors: "doors", windows: "windows", cut: "cut", fill: "fill", haul: "haul", borrow: "borrow", "earth-area": "affected area" },
      openSheet: "Open the sheet",
      chapter: "Chapter",
      amount: "Amount",
      items: "items",
      cost: "Construction cost",
      sale: "Contract price (with overheads and profit)",
      perM2: "per built m²",
      schedule: "Schedule",
      scheduleText: "Each item with its duration and links (finish-to-start and start-to-start, with waits for the concrete to cure). The critical path is in red.",
      from: "from",
      to: "to",
      workingDays: "working days",
      rooms: "Areas",
      room: "Room",
      area: "m²",
      ground: "Ground floor",
      upper: "Upper floor",
      outdoor: "Outdoor",
      porch: "Porch",
      terrace: "Terrace",
      files: "Files",
      filesText: "The same as in the .zip, one by one.",
      how: "How it was made",
      howText:
        "A Python script writes the calls to the app's API (about 290) and the app makes them one after another: it creates the project, draws the eleven plans, creates the chapters, the items and their resources, measures from the plans, schedules the work, saves it and exports everything. An AI connected to the app can do the same with the same calls.",
      script: "The script, on GitHub",
      analysis: "Structural analysis",
      combos: "Combinations",
      combo: "Combination",
      tension: "Max. tension",
      compression: "Max. compression",
      shear: "Max. shear",
      moment: "Max. moment",
      deflection: "Deflection",
      utilisation: "Utilisation",
      members: "Members",
      section: "Section",
      governing: "Governing",
      allowable: "allowable",
      diagrams: "The diagrams, drawn by the app",
      loadsLine: "Loads: permanent {g} kN/m², snow {s} kN/m², wind {w} kN/m²; frames every {bay} m.",
      apiManual: "The API in the manual",
      electrical: "Electrical calculations",
      circuit: "Circuit",
      points: "Points",
      current: "Current",
      breaker: "Protection",
      cable: "Cable",
      runLength: "Run",
      drop: "Voltage drop",
      rcds: "30 mA RCDs",
      electricalLine: "High electrification: {p} W at {u} V, {a} A main breaker · {s} mm² service cable, {l} m, {d} % drop · earthing {r} Ω ({ring} m ring and {rods} rods).",
      electricalSheets: "The installation drawings",
      earthworks: "Earthworks",
      pad: "Pad",
      level: "Level",
      padArea: "Area",
      cut: "Cut",
      fill: "Fill",
      section2: "Section",
      length: "Length",
      cutArea: "Cut area",
      fillArea: "Fill area",
      earthTotal: "Total, with the slopes",
      earthLine: "{n} survey points and {t} triangles · slopes {c}:1 in cut and {f}:1 in fill · swell {s} · {b} m³ surplus in situ, {h} m³ swollen to the tip · affected area {a} m².",
      earthSheets: "The earthworks sheets",
      road: "The road",
      roadLine: "{l} km of centre line · {p} m of carriageway and shoulders on a {w} m formation · {c} % crossfall · a section every {e} m · {o} culverts · mass haul between {mn} and {mx} m³.",
      stations: "The sections, every 500 m",
      pk: "Chainage",
      groundLevel: "Ground",
      grade: "Grade line",
      diff: "Difference",
      mass: "Mass haul",
      alignment: "The plan: tangents and curves",
      kind: "Element",
      tangent: "Tangent",
      curve: "Curve",
      fromPk: "From",
      toPk: "To",
      radius: "Radius",
      angle: "Angle",
      vertical: "The profile: grade line vertices",
      vcurve: "Vertical curve",
      slope: "Grade",
      robot: "The printed parts",
      robotLine: "{k} kg of PETG · {r} mm reach · the assembly exported by the app to STL: {t} triangles.",
      part: "Part",
      qty: "Qty",
      sizeMm: "Size (mm)",
      volume: "Volume",
      weight: "Weight",
      printTime: "Printing",
      beds: "The print beds",
      bed: "Bed",
      bought: "Bought components",
      robotSheets: "The parts sheets",
      gis: "The inventory on the map",
      gisLine: "{l} street lamps · {t} trees · {f} benches and bins · {c} control panels · {m} m of ducts · from {a} kW to {b} kW: {e} kWh and €{s} less a year.",
      gisLamps: "Street lamps, by action",
      gisTreeActions: "Trees, by action",
      gisSpecies: "Trees, by species",
      gisSheets: "The sheets on the map, with their legend",
      gisAction: "Action",
      gisSpeciesCol: "Species",
      gisCount: "No.",
      gisGeojson: "The inventory as GeoJSON, to open in QGIS or any GIS",
      total: "Total",
    },
    slides: {
      house: "The house",
      plans: "Drawings",
      budget: "Budget",
      schedule: "Schedule",
      linked: "Budget and drawings",
      linkedText: "Each line is measured on the drawing: the objects that measure it are in orange. When the drawing changes, the quantity changes.",
      docs: "Everything in one folder",
      made: "Made with BIM30",
      madeText: "Drawings, 3D model, budget, schedule and documents: one app, and an API so any AI can work with it.",
      back: "Back to the project",
      print: "To print or save as PDF: File › Print (landscape).",
    },
  },
} satisfies Record<Lang, unknown>;

export type ExamplesUi = (typeof EXAMPLES_UI)["es"];

export function money(lang: Lang, v: number, currency = "EUR"): string {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(v);
}

export function num(lang: Lang, v: number, d = 2): string {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
}

export function date(lang: Lang, iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

export function fileSize(lang: Lang, n: number): string {
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KB`;
  return `${num(lang, n / 1024 / 1024, 1)} MB`;
}
