import type { Lang } from "@/lib/content";

/** El blog: artículos sobre cómo trabajar con BIM30, con capturas de la app hechas por su API (POST /api/v1/screenshot). */
export const BLOG_PAGE: Record<Lang, string> = { es: "/blog", en: "/en/blog" };

export const BLOG_UI = {
  es: {
    nav: "Blog",
    tag: "Blog",
    title: "Cómo trabajar con BIM30",
    lead: "Guías paso a paso con capturas de la app: la IA, la API, las mediciones desde los planos y la programación de la obra.",
    back: "Volver al blog",
    home: "Volver a BIM30",
    read: "Leer el artículo",
    shots: "capturas",
    minutes: "min de lectura",
    made: "Todas las capturas de este artículo se hicieron con la propia API de la app (POST /api/v1/screenshot), con el guion scripts/blog/blog_shots.py.",
    more: "Más artículos",
    example: "Ver la obra de ejemplo",
  },
  en: {
    nav: "Blog",
    tag: "Blog",
    title: "How to work with BIM30",
    lead: "Step-by-step guides with screenshots of the app: AI, the API, measuring from the drawings and scheduling the work.",
    back: "Back to the blog",
    home: "Back to BIM30",
    read: "Read the article",
    shots: "screenshots",
    minutes: "min read",
    made: "Every screenshot in this article was taken through the app's own API (POST /api/v1/screenshot), with the script scripts/blog/blog_shots.py.",
    more: "More articles",
    example: "See the sample project",
  },
} satisfies Record<Lang, unknown>;

/**
 * Un bloque del artículo. En el texto, **negrita** y `código`. Las imágenes: "b:<nombre>" es una captura
 * del artículo (public/blog/<artículo>/<idioma>/<nombre>.webp) y "s:<nombre>" una de la web (public/shots/<idioma>/<nombre>.jpg).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "img"; src: string; caption: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; code: string };

type PostText = { title: string; summary: string; blocks: Block[] };

export type Post = {
  /** La carpeta de sus capturas, en public/blog. */
  key: string;
  slug: Record<Lang, string>;
  date: string;
  /** La imagen de la tarjeta y de las metas. */
  cover: string;
  /** La obra de ejemplo de la que salen sus capturas, si es una. */
  example?: string;
  text: Record<Lang, PostText>;
};

export function postImage(p: Post, lang: Lang, src: string): string {
  if (src.startsWith("s:")) return `/shots/${lang}/${src.slice(2)}.jpg`;
  return `/blog/${p.key}/${lang}/${src.replace(/^b:/, "")}.webp`;
}
export function postAlternates(p: Post): Record<Lang, string> {
  return { es: `${BLOG_PAGE.es}/${p.slug.es}`, en: `${BLOG_PAGE.en}/${p.slug.en}` };
}
export function postOf(lang: Lang, slug: string): Post | undefined {
  return POSTS.find((p) => p.slug[lang] === slug);
}
export function wordCount(t: PostText): number {
  const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
  return t.blocks.reduce((n, b) => n + (b.type === "p" || b.type === "h" ? words(b.text) : b.type === "ul" ? b.items.reduce((m, i) => m + words(i), 0) : 0), 0);
}
export function shotCount(t: PostText): number {
  return t.blocks.filter((b) => b.type === "img").length;
}

export const POSTS: Post[] = [
  // ------------------------------------------------------------------ 1. la IA
  {
    key: "ia",
    slug: { es: "como-integrar-la-ia-en-sus-presupuestos", en: "how-to-integrate-ai-into-your-budgets" },
    date: "2026-12-11",
    cover: "b:lancha-3d",
    example: "lancha-flybridge",
    text: {
      es: {
        title: "Cómo integrar la IA en sus presupuestos de obra",
        summary:
          "Tres maneras de trabajar con inteligencia artificial en BIM30: el asistente dentro de la app, los servidores MCP que le dan herramientas de fuera y la API que deja a Claude, ChatGPT u otro asistente hacer la obra entera, y ahora también verla.",
        blocks: [
          { type: "p", text: "La inteligencia artificial ya no es solo un chat al que se le pregunta. En un presupuesto de obra puede leer las partidas, comparar precios, redactar la memoria, dibujar los planos y medir desde ellos. BIM30 la integra de tres maneras, y conviene saber cuál usar en cada caso: el **asistente IA** dentro de la app, los **servidores MCP** que le dan herramientas de fuera y la **API para una IA**, que abre la app a un asistente externo como Claude Code, Claude Desktop o ChatGPT." },
          { type: "h", text: "1. El asistente IA, dentro de la app" },
          { type: "p", text: "La pestaña **IA** de la cinta abre un chat sobre la obra que tenga abierta. Usted elige el servicio: **Claude** de Anthropic, **OpenAI**, **Google Gemini** o cualquier API compatible con OpenAI (OpenRouter, DeepSeek, Mistral, Groq) e incluso modelos que corren en su propio equipo con **Ollama** o **LM Studio**. Cada servicio guarda su clave en el Llavero del sistema, su dirección y su modelo, y todos contestan en directo." },
          { type: "img", src: "s:ai-empty", caption: "La pestaña IA vacía, con sugerencias para empezar: resumir la obra, revisar partidas, buscar ahorros o redactar la memoria." },
          { type: "p", text: "Al preguntar, la app manda al servicio un resumen de la obra en texto: los capítulos y las partidas con sus cantidades, precios e importes, la partida elegida con su descompuesto y lo certificado. No manda archivos. Por eso la IA puede contestar con los números de su presupuesto y no con generalidades." },
          { type: "img", src: "s:ai", caption: "Una respuesta del asistente hecha con los números de la obra: dónde se va el dinero y qué partidas pesan más." },
          { type: "h", text: "2. Servidores MCP: herramientas de fuera para la IA" },
          { type: "p", text: "El **Model Context Protocol** (MCP) es el estándar abierto con el que una IA usa herramientas. En BIM30 puede conectar servidores MCP de internet (una URL) o programas de su equipo (por ejemplo, las carpetas de sus obras). Así puede pedir «compara el precio de esta partida con la tarifa del proveedor» y la IA consulta la herramienta antes de contestar. Las herramientas de su equipo piden permiso antes de cada llamada." },
          { type: "img", src: "s:ai-mcp", caption: "La IA usó dos herramientas del servidor «proveedor» (en gris, arriba de la respuesta) para comparar el precio de una partida con la tarifa." },
          { type: "h", text: "3. La API para una IA: un asistente de fuera trabaja en la app" },
          { type: "p", text: "La tercera manera es la más potente. La **API para una IA** abre en su ordenador (`127.0.0.1`) una API REST y un servidor MCP con **36 herramientas**: dibujar planos, crear capítulos y partidas, añadir recursos, medir desde los planos, calcular estructuras, programar la obra, escribir documentos en Word y Excel, exportar y guardar. Cada asistente entra con su token, que puede caducar o ser de solo lectura, y cada cambio se ve al momento en la app." },
          { type: "img", src: "s:api", caption: "Una partida que acaba de añadir un asistente por la API: sale elegida en el árbol y en la tabla, y la barra de estado dice qué llamada la hizo." },
          { type: "p", text: "Con el botón **Copiar la guía para la IA** se crea un token y se copia una guía en inglés con todas las rutas, los errores, ejemplos y cómo conectarse desde Claude Code, Claude Desktop y ChatGPT. Se pega en el chat del asistente y ya puede trabajar. Para Claude Code basta una línea:" },
          { type: "code", code: 'claude mcp add --transport http bim30 http://127.0.0.1:7130/mcp \\\n  --header "Authorization: Bearer b30_…"' },
          { type: "h", text: "Lo que puede hacer: obras enteras" },
          { type: "p", text: "Las cinco obras de ejemplo de esta web se hicieron enteras por la API, con las mismas llamadas que puede hacer cualquier IA. La lancha con flybridge, por ejemplo: diez láminas, el modelo 3D, 49 partidas medidas desde los planos y la programación de la construcción salen de unas 310 llamadas." },
          { type: "img", src: "b:lancha-presupuesto", caption: "La lancha de 12,40 m en la app: siete capítulos y 442.260 € de coste, todo creado por la API." },
          { type: "img", src: "b:lancha-perfil", caption: "El perfil exterior de la lancha, dibujado con la ruta POST /plans/{n}/draw a partir de las formas que calcula el guion." },
          { type: "img", src: "b:lancha-3d", caption: "El modelo 3D de la lancha: casco, obra viva, superestructura, flybridge y hardtop." },
          { type: "img", src: "b:lancha-motores", caption: "La cámara de máquinas con los dos motores elegidos: son los objetos que miden la partida 03.001 por su nombre BIM." },
          { type: "img", src: "b:lancha-resumen", caption: "El resumen de la obra: en qué se va el dinero y el coste y la venta de cada capítulo." },
          { type: "p", text: "La IA también calcula estructuras. En la nave industrial puso las barras del pórtico con su sección, los apoyos y las cargas de cada combinación, y pidió el cálculo por el método de la rigidez. En el puente Bailey hizo lo mismo con 142 barras de celosía." },
          { type: "img", src: "b:nave-flectores", caption: "El pórtico tipo de la nave con su cercha Pratt, calculado: los flectores sobre los pilares HEB 240." },
          { type: "img", src: "b:nave-3d", caption: "La nave de 720 m² en 3D, con el panel sándwich de fachada y la cubierta a dos aguas." },
          { type: "img", src: "b:puente-axiles", caption: "La celosía de cálculo del puente de paneles con sus cargas, en la pestaña Estructura." },
          { type: "img", src: "b:puente-3d", caption: "El puente de 30,48 m sobre el cauce, con los estribos y las orillas en bancales." },
          { type: "img", src: "b:electrica-alumbrado", caption: "El plano de alumbrado de la casa eléctrica con los downlights elegidos: los 19 que miden su partida." },
          { type: "img", src: "b:electrica-partida", caption: "Dentro de una partida creada por la IA: la toma de corriente con su descompuesto de mano de obra y materiales." },
          { type: "img", src: "b:casa-3d", caption: "La casa mediterránea en 3D, con sus materiales y el tejado de teja." },
          { type: "img", src: "b:casa-gantt", caption: "Y la programación de la casa, con los vínculos y la ruta crítica que puso la IA." },
          { type: "h", text: "Nuevo: la IA ve la app" },
          { type: "p", text: "Desde la versión 1.0.197, la API tiene la ruta `POST /screenshot` y la herramienta MCP `screenshot`: el asistente pide una vista (el presupuesto en una partida, un plano con los objetos que miden una partida, la vista 3D, el Gantt, el resumen…) y recibe la imagen. Así comprueba lo que ha hecho igual que usted, mirando la pantalla. Todas las capturas de este artículo se hicieron así." },
          { type: "h", text: "Y el render con IA" },
          { type: "p", text: "Por último, la vista 3D de cualquier plano se puede convertir en una foto realista con una clave de OpenAI o de Google Gemini (**Plano › Render con IA** o `POST /render`). La app manda la vista sin retocar y pide la misma geometría y el mismo encuadre." },
          { type: "img", src: "s:cad-render-view", caption: "Lo que se manda al render: el edificio con sus materiales y sus ventanas, sobre el cielo." },
          { type: "p", text: "Si empieza, el orden natural es este: pruebe el asistente IA con una obra suya, conecte después un servidor MCP si tiene datos fuera de la app, y cuando quiera que la IA haga trabajo de verdad (medir, programar, redactar), active la API y dele la guía. Sus presupuestos siguen en su equipo: solo sale lo que la IA necesita para contestar." },
        ],
      },
      en: {
        title: "How to integrate AI into your construction budgets",
        summary:
          "Three ways to work with artificial intelligence in BIM30: the assistant inside the app, MCP servers that give it outside tools, and the API that lets Claude, ChatGPT or another assistant build a whole project, and now see it too.",
        blocks: [
          { type: "p", text: "Artificial intelligence is no longer just a chat you ask questions. In a construction budget it can read the items, compare prices, write the report, draw the plans and measure from them. BIM30 brings it in three ways, and it helps to know which to use when: the **AI assistant** inside the app, **MCP servers** that give it outside tools, and the **API for an AI**, which opens the app to an external assistant such as Claude Code, Claude Desktop or ChatGPT." },
          { type: "h", text: "1. The AI assistant, inside the app" },
          { type: "p", text: "The **AI** ribbon tab opens a chat about the project you have open. You choose the service: Anthropic's **Claude**, **OpenAI**, **Google Gemini** or any OpenAI-compatible API (OpenRouter, DeepSeek, Mistral, Groq), and even models that run on your own computer with **Ollama** or **LM Studio**. Each service keeps its key in the system Keychain, its URL and its model, and all of them answer live." },
          { type: "img", src: "s:ai-empty", caption: "The empty AI tab, with suggestions to start: summarise the project, review items, look for savings or write the report." },
          { type: "p", text: "When you ask, the app sends the service a text summary of the project: the chapters and items with their quantities, prices and amounts, the selected item with its breakdown, and what has been certified. It sends no files. That is why the AI can answer with your budget's numbers instead of generalities." },
          { type: "img", src: "s:ai", caption: "An answer from the assistant built from the project's numbers: where the money goes and which items weigh most." },
          { type: "h", text: "2. MCP servers: outside tools for the AI" },
          { type: "p", text: "The **Model Context Protocol** (MCP) is the open standard an AI uses to call tools. In BIM30 you can connect MCP servers on the internet (a URL) or programs on your computer (your project folders, for example). Then you can ask “compare this item's price with the supplier's price list” and the AI checks the tool before answering. Tools on your computer ask for permission before every call." },
          { type: "img", src: "s:ai-mcp", caption: "The AI used two tools from the “supplier” server (in grey, above the answer) to compare an item's price with the price list." },
          { type: "h", text: "3. The API for an AI: an outside assistant works in the app" },
          { type: "p", text: "The third way is the most powerful. The **API for an AI** opens a REST API and an MCP server with **36 tools** on your computer (`127.0.0.1`): draw plans, create chapters and items, add resources, measure from the plans, analyse structures, schedule the work, write Word and Excel documents, export and save. Each assistant gets its own token, which can expire or be read-only, and every change shows up in the app at once." },
          { type: "img", src: "s:api", caption: "An item an assistant has just added through the API: it is selected in the tree and the table, and the status bar says which call made it." },
          { type: "p", text: "The **Copy the guide for the AI** button creates a token and copies a guide with every route, the errors, examples and how to connect from Claude Code, Claude Desktop and ChatGPT. Paste it into the assistant's chat and it can start working. For Claude Code one line is enough:" },
          { type: "code", code: 'claude mcp add --transport http bim30 http://127.0.0.1:7130/mcp \\\n  --header "Authorization: Bearer b30_…"' },
          { type: "h", text: "What it can do: whole projects" },
          { type: "p", text: "The five sample projects on this site were built entirely through the API, with the same calls any AI can make. The flybridge motor yacht, for example: ten sheets, the 3D model, 49 items measured from the drawings and the build schedule come from about 310 calls." },
          { type: "img", src: "b:lancha-presupuesto", caption: "The 12.40 m motor yacht in the app: seven chapters and €442,260 of cost, all created through the API." },
          { type: "img", src: "b:lancha-perfil", caption: "The yacht's outboard profile, drawn with POST /plans/{n}/draw from the hull lines the script works out." },
          { type: "img", src: "b:lancha-3d", caption: "The yacht's 3D model: hull, antifouling, deckhouse, flybridge and hardtop." },
          { type: "img", src: "b:lancha-motores", caption: "The engine room with both engines selected: they are the objects that measure item 03.001 by their BIM name." },
          { type: "img", src: "b:lancha-resumen", caption: "The project summary: where the money goes, and each chapter's cost and sale price." },
          { type: "p", text: "The AI also analyses structures. In the industrial shed it laid out the frame's bars with their sections, the supports and the loads of each combination, and asked for the stiffness-method analysis. In the Bailey bridge it did the same with 142 truss bars." },
          { type: "img", src: "b:nave-flectores", caption: "The shed's typical frame with its Pratt truss, analysed: bending moments on the HEB 240 columns." },
          { type: "img", src: "b:nave-3d", caption: "The 720 m² shed in 3D, with the sandwich-panel walls and the gabled roof." },
          { type: "img", src: "b:puente-axiles", caption: "The panel bridge's analysis truss with its loads, on the Structure tab." },
          { type: "img", src: "b:puente-3d", caption: "The 30.48 m bridge over the riverbed, with the abutments and the terraced banks." },
          { type: "img", src: "b:electrica-alumbrado", caption: "The electrical house's lighting plan with the downlights selected: the 19 that measure their item." },
          { type: "img", src: "b:electrica-partida", caption: "Inside an item the AI created: the receptacle with its labour and material breakdown." },
          { type: "img", src: "b:casa-3d", caption: "The Mediterranean house in 3D, with its materials and the tiled roof." },
          { type: "img", src: "b:casa-gantt", caption: "And the house's schedule, with the links and the critical path the AI set." },
          { type: "h", text: "New: the AI sees the app" },
          { type: "p", text: "Since version 1.0.197 the API has the `POST /screenshot` route and the `screenshot` MCP tool: the assistant asks for a view (the budget at an item, a plan with the objects that measure an item, the 3D view, the Gantt chart, the summary…) and gets the image back. So it checks its work the way you do, by looking at the screen. Every screenshot in this article was taken that way." },
          { type: "h", text: "And the AI render" },
          { type: "p", text: "Finally, any plan's 3D view can be turned into a photorealistic image with an OpenAI or Google Gemini key (**Plan › Render with AI** or `POST /render`). The app sends the view untouched and asks for the same geometry and the same framing." },
          { type: "img", src: "s:cad-render-view", caption: "What is sent to the render: the building with its materials and windows, against the sky." },
          { type: "p", text: "If you are starting out, this is the natural order: try the AI assistant on one of your projects, then connect an MCP server if you keep data outside the app, and when you want the AI to do real work (measure, schedule, write), turn on the API and give it the guide. Your budgets stay on your computer: only what the AI needs to answer leaves it." },
        ],
      },
    },
  },
  // ------------------------------------------------------------------ 2. la API
  {
    key: "api",
    slug: { es: "como-usar-la-api-de-bim30", en: "how-to-use-the-bim30-api" },
    date: "2026-12-11",
    cover: "b:11-cubierta-en-3d",
    text: {
      es: {
        title: "Cómo usar la API de BIM30: una obra entera, llamada a llamada",
        summary:
          "Una caseta de jardín de 4 × 3 m hecha solo con la API: el plano con sus muros, puerta y ventanas, los capítulos y partidas con su descompuesto, las mediciones desde el plano, la programación y el resumen, con una captura después de cada paso.",
        blocks: [
          { type: "p", text: "La API de BIM30 deja que un programa haga en la app lo mismo que usted: abrir o crear una obra, dibujar los planos, crear el presupuesto, medir desde los planos, programar y exportar. Sirve para automatizar trabajo repetido, para conectar la app con otros sistemas y, sobre todo, para que un asistente de IA trabaje en sus presupuestos. En este artículo construimos una obra pequeña, una caseta de jardín de 4 × 3 m, solo con llamadas a la API, y vemos la app después de cada paso." },
          { type: "h", text: "Activar la API y crear un token" },
          { type: "p", text: "En la cinta **IA**, el botón **API para una IA** abre su ventana: **Activar la API en este equipo** arranca el servidor en `127.0.0.1:7130` (solo su ordenador puede entrar) y **Nuevo token** crea una clave `b30_…` con nombre, caducidad y, si quiere, solo lectura. Cada llamada lleva la cabecera `Authorization: Bearer b30_…`. `GET /api/v1` devuelve la lista de rutas." },
          { type: "img", src: "s:api", caption: "La API en marcha: la última partida la añadió un asistente con una llamada, y la barra de estado lo dice." },
          { type: "p", text: "También se puede trabajar sin servidor: la app lee un **guion**, un JSON con una lista de llamadas, y las hace una tras otra sin abrir ninguna ventana (`DMS_BUDGET_SCRIPT=guion.json`). Así se hicieron las obras de ejemplo de esta web y las capturas de este artículo." },
          { type: "h", text: "Paso 1: la obra nueva" },
          { type: "code", code: 'POST /api/v1/projects\n{"new": "Caseta de jardín"}' },
          { type: "img", src: "b:01-obra-nueva", caption: "La obra recién creada: el árbol solo tiene la raíz y la tabla está vacía." },
          { type: "h", text: "Paso 2: el plano, con JSON" },
          { type: "p", text: "`POST /plans/0/draw` dibuja un plano a partir de una lista de operaciones: crear capas y añadir objetos. Un **muro** lleva su eje, su espesor (`th`), su altura (`hz`) y sus huecos (`ops`): una puerta de 0,90 m y dos ventanas, cada una a su distancia sobre el eje. La **solera** es una polilínea cerrada con 15 cm de altura y material hormigón, y la **cubierta** otra con pendiente (`pt: -18`, a dos aguas) y material teja." },
          { type: "code", code: '{"t": "wall", "p": [[0,0],[4,0],[4,3],[0,3]], "cl": true, "hz": 2.4, "z": 0.15,\n "l": "Muros", "mt": "block", "xd": {"th": 0.15, "ops": [\n   {"k": "door", "at": 1.0, "w": 0.9, "h": 2.0},\n   {"k": "window", "at": 5.5, "w": 1.0, "h": 0.8, "sill": 1.1}]}}' },
          { type: "img", src: "b:02-plano", caption: "El plano dibujado por la API: los muros con la puerta y las ventanas, las cotas y el título." },
          { type: "img", src: "b:03-vista-3d", caption: "El mismo plano en 3D: los muros de bloque con sus huecos, la puerta y la cubierta de teja a dos aguas." },
          { type: "h", text: "Paso 3: capítulos y partidas" },
          { type: "code", code: 'POST /api/v1/chapters  {"code": "01", "name": "Cimentación y solera"}\nPOST /api/v1/items     {"chapter": "01", "code": "01.001", "unit": "m2",\n                        "name": "Solera de hormigón HA-25 de 15 cm con mallazo"}' },
          { type: "img", src: "b:04-capitulos", caption: "Los cuatro capítulos de la caseta, todavía a cero." },
          { type: "p", text: "Una partida sin precio no sirve de mucho. `POST /items/{código}/resources` le añade sus recursos (mano de obra, materiales y equipos) con su rendimiento; la primera vez que aparece un recurso se manda también su nombre, unidad y precio, y queda en el banco de precios de la obra." },
          { type: "img", src: "b:05-partida", caption: "La solera con su precio: 29,42 € por m² de coste directo, con el reparto de costes a la derecha." },
          { type: "img", src: "b:06-descompuesto", caption: "Dentro de la partida: oficial, peón, hormigón, mallazo y hormigonera con su rendimiento." },
          { type: "h", text: "Paso 4: medir desde el plano" },
          { type: "p", text: "Aquí está lo mejor de BIM30: la cantidad no se escribe, se mide en el plano y queda vinculada. Si el plano cambia, la medición cambia con él." },
          { type: "code", code: 'POST /api/v1/items/01.001/measurements\n{"plan": 0, "layer": "Solera", "measure": "area",\n "comment": "Superficie de la solera (plano 01)"}' },
          { type: "img", src: "b:07-medicion", caption: "La línea de medición que sale del plano: 13,44 m² (4,20 × 3,20 m de solera)." },
          { type: "img", src: "b:08-medicion-en-el-plano", caption: "En el plano, la solera elegida: es el objeto que mide la partida." },
          { type: "p", text: "Las demás partidas se miden igual: la fábrica de bloque por la cara de los muros sin los huecos (`side`), la cubierta por su área en verdadera magnitud, y la puerta y las ventanas contándolas en los muros (`doors` y `windows`)." },
          { type: "img", src: "b:09-presupuesto", caption: "La fábrica de bloque medida desde el plano: 30,04 m² de cara exterior, descontados la puerta y las ventanas." },
          { type: "img", src: "b:10-muros-en-el-plano", caption: "Los muros que miden la fábrica, elegidos en el plano, con sus datos en el panel de la derecha." },
          { type: "img", src: "b:11-cubierta-en-3d", caption: "La cubierta que mide su partida, elegida en la vista 3D: 18,28 m² en verdadera magnitud." },
          { type: "h", text: "Paso 5: programar la obra" },
          { type: "code", code: 'PATCH /api/v1/schedule        {"start": "2027-04-05", "week": "1111100", "crew": 2}\nPATCH /api/v1/schedule/02.001 {"duration": 4,\n  "predecessors": [{"code": "01.001", "type": "FS", "lag": 2}]}' },
          { type: "img", src: "b:12-gantt", caption: "El Gantt de la caseta: 11 días laborables, con la espera de fraguado de la solera y la ruta crítica en rojo." },
          { type: "img", src: "b:13-recursos", caption: "Las horas de cada recurso por día, con el pico del oficial." },
          { type: "img", src: "b:14-curva-s", caption: "La curva S del coste previsto a lo largo de la obra." },
          { type: "img", src: "b:15-resumen", caption: "El resumen: 3.620,30 € de ejecución material y 4.163,35 € de venta con los márgenes." },
          { type: "img", src: "b:16-banco", caption: "El banco de precios de la obra con los once recursos que se crearon por la API." },
          { type: "h", text: "Paso 6: exportar, guardar y comprobar" },
          { type: "p", text: "`POST /export` saca el presupuesto en PDF, Excel, BC3, Word o PowerPoint, las láminas de los planos en PDF y PNG, y el DXF de cada plano. `POST /save` guarda la obra en un archivo .b30. Y `POST /screenshot` devuelve una captura de la app en la vista que se pida, para comprobar el resultado: es la ruta con la que se hicieron todas las imágenes de este artículo." },
          { type: "img", src: "s:cad-json", caption: "El mismo JSON se puede escribir a mano en la app: Plano › Dibujar con JSON." },
          { type: "p", text: "El guion completo de cada obra de ejemplo está en GitHub, en `scripts/examples`, y el de estas capturas en `scripts/blog/blog_shots.py`. Son Python sencillo: escriben la lista de llamadas y la app las hace. Un asistente de IA hace lo mismo, llamada a llamada, por la API o por MCP." },
        ],
      },
      en: {
        title: "How to use the BIM30 API: a whole project, call by call",
        summary:
          "A 4 × 3 m garden shed made only with the API: the plan with its walls, door and windows, the chapters and items with their breakdown, the measurements from the plan, the schedule and the summary, with a screenshot after every step.",
        blocks: [
          { type: "p", text: "The BIM30 API lets a program do in the app what you do: open or create a project, draw the plans, build the budget, measure from the plans, schedule and export. It is useful to automate repetitive work, to connect the app with other systems and, above all, to let an AI assistant work on your budgets. In this article we build a small project, a 4 × 3 m garden shed, only with API calls, and look at the app after every step." },
          { type: "h", text: "Turn on the API and create a token" },
          { type: "p", text: "On the **AI** ribbon tab, the **API for AI** button opens its window: **Turn on the API on this computer** starts the server on `127.0.0.1:7130` (only your computer can reach it) and **New token** creates a `b30_…` key with a name, an expiry and, if you like, read-only access. Every call carries the header `Authorization: Bearer b30_…`. `GET /api/v1` returns the list of routes." },
          { type: "img", src: "s:api", caption: "The API running: the last item was added by an assistant with one call, and the status bar says so." },
          { type: "p", text: "You can also work without the server: the app reads a **script**, a JSON file with a list of calls, and runs them one after another without opening any window (`DMS_BUDGET_SCRIPT=script.json`). That is how the sample projects on this site and the screenshots in this article were made." },
          { type: "h", text: "Step 1: the new project" },
          { type: "code", code: 'POST /api/v1/projects\n{"new": "Garden shed"}' },
          { type: "img", src: "b:01-obra-nueva", caption: "The newly created project: the tree only has the root and the table is empty." },
          { type: "h", text: "Step 2: the plan, in JSON" },
          { type: "p", text: "`POST /plans/0/draw` draws a plan from a list of operations: create layers and add objects. A **wall** carries its axis, its thickness (`th`), its height (`hz`) and its openings (`ops`): a 0.90 m door and two windows, each at its distance along the axis. The **slab** is a closed polyline 15 cm high in concrete, and the **roof** another with a pitch (`pt: -18`, a gable roof) in clay tile." },
          { type: "code", code: '{"t": "wall", "p": [[0,0],[4,0],[4,3],[0,3]], "cl": true, "hz": 2.4, "z": 0.15,\n "l": "Walls", "mt": "block", "xd": {"th": 0.15, "ops": [\n   {"k": "door", "at": 1.0, "w": 0.9, "h": 2.0},\n   {"k": "window", "at": 5.5, "w": 1.0, "h": 0.8, "sill": 1.1}]}}' },
          { type: "img", src: "b:02-plano", caption: "The plan drawn by the API: the walls with the door and windows, the dimensions and the title." },
          { type: "img", src: "b:03-vista-3d", caption: "The same plan in 3D: the block walls with their openings, the door and the tiled gable roof." },
          { type: "h", text: "Step 3: chapters and items" },
          { type: "code", code: 'POST /api/v1/chapters  {"code": "01", "name": "Foundation and slab"}\nPOST /api/v1/items     {"chapter": "01", "code": "01.001", "unit": "m2",\n                        "name": "15 cm HA-25 concrete slab with mesh"}' },
          { type: "img", src: "b:04-capitulos", caption: "The shed's four chapters, still at zero." },
          { type: "p", text: "An item with no price is not much use. `POST /items/{code}/resources` adds its resources (labour, materials and equipment) with their yield; the first time a resource appears, its name, unit and price go with it, and it stays in the project's price bank." },
          { type: "img", src: "b:05-partida", caption: "The slab with its price: €29.42 per m² of direct cost, with the cost split on the right." },
          { type: "img", src: "b:06-descompuesto", caption: "Inside the item: skilled builder, laborer, concrete, mesh and mixer with their yields." },
          { type: "h", text: "Step 4: measure from the plan" },
          { type: "p", text: "This is the best part of BIM30: the quantity is not typed in, it is measured on the plan and stays linked to it. If the plan changes, the measurement changes with it." },
          { type: "code", code: 'POST /api/v1/items/01.001/measurements\n{"plan": 0, "layer": "Slab", "measure": "area",\n "comment": "Slab area (plan 01)"}' },
          { type: "img", src: "b:07-medicion", caption: "The measurement line that comes from the plan: 13.44 m² (a 4.20 × 3.20 m slab)." },
          { type: "img", src: "b:08-medicion-en-el-plano", caption: "On the plan, the slab is selected: it is the object that measures the item." },
          { type: "p", text: "The other items are measured the same way: the blockwork from the face of the walls less the openings (`side`), the roof from its true area, and the door and windows by counting them in the walls (`doors` and `windows`)." },
          { type: "img", src: "b:09-presupuesto", caption: "The blockwork measured from the plan: 30.04 m² of outer face, less the door and windows." },
          { type: "img", src: "b:10-muros-en-el-plano", caption: "The walls that measure the blockwork, selected on the plan, with their data in the right-hand panel." },
          { type: "img", src: "b:11-cubierta-en-3d", caption: "The roof that measures its item, selected in the 3D view: 18.28 m² of true area." },
          { type: "h", text: "Step 5: schedule the work" },
          { type: "code", code: 'PATCH /api/v1/schedule        {"start": "2027-04-05", "week": "1111100", "crew": 2}\nPATCH /api/v1/schedule/02.001 {"duration": 4,\n  "predecessors": [{"code": "01.001", "type": "FS", "lag": 2}]}' },
          { type: "img", src: "b:12-gantt", caption: "The shed's Gantt chart: 11 working days, with the slab's curing wait and the critical path in red." },
          { type: "img", src: "b:13-recursos", caption: "Each resource's hours per day, with the skilled builder's peak." },
          { type: "img", src: "b:14-curva-s", caption: "The S-curve of planned cost over the works." },
          { type: "img", src: "b:15-resumen", caption: "The summary: €3,620.30 of material execution and €4,163.35 of sale price with the margins." },
          { type: "img", src: "b:16-banco", caption: "The project's price bank with the eleven resources created through the API." },
          { type: "h", text: "Step 6: export, save and check" },
          { type: "p", text: "`POST /export` produces the budget as PDF, Excel, BC3, Word or PowerPoint, the plan sheets as PDF and PNG, and each plan's DXF. `POST /save` saves the project to a .b30 file. And `POST /screenshot` returns a screenshot of the app in the view you ask for, to check the result: it is the route every image in this article was taken with." },
          { type: "img", src: "s:cad-json", caption: "You can write the same JSON by hand in the app: Plan › Draw with JSON." },
          { type: "p", text: "The full script of every sample project is on GitHub, in `scripts/examples`, and the one for these screenshots in `scripts/blog/blog_shots.py`. They are plain Python: they write the list of calls and the app makes them. An AI assistant does the same, call by call, through the API or MCP." },
        ],
      },
    },
  },
  // ------------------------------------------------------------------ 3. vincular el presupuesto con los planos
  {
    key: "vincular",
    slug: { es: "como-vincular-el-presupuesto-con-los-planos", en: "how-to-link-the-budget-to-the-drawings" },
    date: "2026-12-11",
    cover: "b:casa-04.001-plano",
    example: "casa-mediterranea",
    text: {
      es: {
        title: "Cómo vincular el presupuesto con los planos",
        summary:
          "Mediciones que salen del plano y se ponen al día solas: volúmenes, superficies, caras de muro, puertas, longitudes y unidades contadas por su nombre BIM, con ejemplos de una casa de dos plantas y de un proyecto eléctrico.",
        blocks: [
          { type: "p", text: "En un presupuesto tradicional las cantidades se miden a mano sobre el papel y se copian a la hoja de mediciones. Cuando el plano cambia, alguien tiene que acordarse de volver a medir. En BIM30 cada línea de medición puede salir de los objetos de un plano y quedar **vinculada**: si cambia el plano, cambia la cantidad, cambia el importe y cambia el presupuesto. Este artículo enseña cómo se hace, con dos de las obras de ejemplo: la casa mediterránea de dos plantas y el proyecto eléctrico de una casa de una planta." },
          { type: "h", text: "Cómo se vincula" },
          { type: "p", text: "En el plano, elija los objetos (uno, varios, o todos los de una capa) y pulse **Vincular a la partida**. La app pregunta qué medir: **número** de objetos, **longitud**, **área**, **cara** de los muros (sin los huecos), **volumen**, **puertas** o **ventanas**, y si se multiplica por un factor (una altura, un espesor, un peso por metro). La línea aparece en la partida con su comentario y la marca del plano del que sale. Por la API es una llamada: `POST /items/{código}/measurements` con el plano, la capa o el nombre BIM y la medida." },
          { type: "img", src: "s:item-links", caption: "La pestaña de imágenes y documentos de una partida: además del plano, se le pueden vincular fotos, fichas y archivos." },
          { type: "h", text: "Volumen: la excavación de las zanjas" },
          { type: "p", text: "Las zanjas de la cimentación están dibujadas en el plano 08 con su profundidad. La partida de excavación mide su **volumen**: 20,43 m³ de 21 objetos. En la tabla de abajo se ve la línea y, a la derecha, el visor con el plano en miniatura." },
          { type: "img", src: "b:casa-01.002-partida", caption: "La excavación de zanjas: 20,43 m³ medidos en la planta de cimentación." },
          { type: "img", src: "b:casa-01.002-plano", caption: "Los 21 tramos de zanja elegidos en el plano 08: son los que miden la partida." },
          { type: "h", text: "Área: la solera" },
          { type: "img", src: "b:casa-02.003-partida", caption: "La solera de la planta baja, en dos líneas: los recintos secos (80,62 m²) y los baños (7,48 m²)." },
          { type: "img", src: "b:casa-02.003-plano", caption: "Los recintos de la planta baja que miden la solera, elegidos en el plano 01." },
          { type: "h", text: "Cara de muro: la fábrica de la fachada" },
          { type: "p", text: "Para revestimientos, pinturas y fábricas lo que importa es la **cara** del muro: su longitud por su altura, sin las puertas ni las ventanas. La fachada de la casa suma 152,71 m² en dos líneas, una por planta, cada una vinculada a su plano." },
          { type: "img", src: "b:casa-04.001-partida", caption: "La fábrica de bloque: 95,31 m² en la planta baja y 57,40 m² en la alta, ya sin huecos." },
          { type: "img", src: "b:casa-04.001-plano", caption: "Los muros de fachada de la planta baja elegidos: la partida los mide por su cara." },
          { type: "img", src: "b:casa-3d-fachada", caption: "Los mismos muros en la vista 3D del plano 01, con las puertas y ventanas que se descuentan." },
          { type: "h", text: "Puertas y ventanas" },
          { type: "img", src: "b:casa-07.001-partida", caption: "Las puertas interiores contadas en los tabiques: cuatro en la planta baja y tres en la alta." },
          { type: "img", src: "b:casa-07.001-plano", caption: "Los tabiques con sus puertas, elegidos en la planta baja." },
          { type: "h", text: "Longitud: el canalón" },
          { type: "img", src: "b:casa-05.002-partida", caption: "El canalón de zinc: 72,60 m, el perímetro de los aleros." },
          { type: "img", src: "b:casa-05.002-plano", caption: "Los faldones de la planta de cubierta cuyo perímetro mide el canalón." },
          { type: "h", text: "Unidades por su nombre BIM: el proyecto eléctrico" },
          { type: "p", text: "En un proyecto de instalaciones casi todo se cuenta. Cada símbolo del plano (un downlight, una toma, un interruptor) lleva su **nombre BIM**, y la partida cuenta los objetos con ese nombre. Si se añade una luminaria al plano, la partida la cuenta sola. Los cables, en cambio, se miden por la **longitud** de la línea de cada circuito." },
          { type: "img", src: "b:electrica-05.001-partida", caption: "Los downlights LED de 9 W: 19 unidades contadas en el plano de alumbrado." },
          { type: "img", src: "b:electrica-05.001-plano", caption: "Los 19 downlights elegidos en el plano 02, con su nombre BIM en el panel de la derecha." },
          { type: "img", src: "b:electrica-03.001-partida", caption: "El circuito de 2×1,5+T mm²: las líneas de C1 y C6 medidas en el plano y las bajadas a los mecanismos." },
          { type: "img", src: "b:electrica-03.001-plano", caption: "Las líneas de los circuitos de alumbrado elegidas en el plano de canalizaciones." },
          { type: "img", src: "b:electrica-04.003-partida", caption: "Las tomas de corriente de 16 A: 28 unidades del plano de tomas." },
          { type: "img", src: "b:electrica-04.003-plano", caption: "Las 28 tomas elegidas en el plano 03." },
          { type: "h", text: "Por qué merece la pena" },
          { type: "ul", items: [
            "**Una sola fuente**: el plano manda. No hay una cantidad en el plano y otra en la hoja de mediciones.",
            "**Los cambios se propagan**: mover un muro, quitar una ventana o añadir una toma cambia la medición, el importe y el total.",
            "**Se puede comprobar**: doble clic en la línea abre el plano con sus objetos elegidos; en la web de cada obra de ejemplo, cada partida enseña su lámina resaltada.",
            "**La IA puede hacerlo**: por la API, un asistente mide igual que usted, y con `POST /screenshot` ve qué objetos ha elegido.",
          ] },
          { type: "img", src: "s:cad-viewer", caption: "El visor a la derecha del presupuesto: la partida elegida y el plano del que sale su medición." },
          { type: "p", text: "Un consejo práctico: dibuje en capas con sentido (muros de fachada, tabiques, recintos, cubierta, circuitos) y dé nombre BIM a lo que se cuenta. Medir por capa o por nombre es más robusto que elegir objetos uno a uno, porque lo que se dibuje después en esa capa o con ese nombre entra en la medición sin hacer nada." },
        ],
      },
      en: {
        title: "How to link the budget to the drawings",
        summary:
          "Measurements that come from the plan and update themselves: volumes, areas, wall faces, doors, lengths and units counted by BIM name, with examples from a two-storey house and an electrical design.",
        blocks: [
          { type: "p", text: "In a traditional budget, quantities are taken off by hand from the drawings and copied into the measurement sheet. When the drawing changes, someone has to remember to measure again. In BIM30 each measurement line can come from the objects of a plan and stay **linked**: if the plan changes, the quantity changes, the amount changes and the budget changes. This article shows how, with two of the sample projects: the two-storey Mediterranean house and the electrical design of a single-storey house." },
          { type: "h", text: "How to link" },
          { type: "p", text: "On the plan, select the objects (one, several, or all of a layer) and press **Link to the item**. The app asks what to measure: the **number** of objects, **length**, **area**, wall **face** (less the openings), **volume**, **doors** or **windows**, and whether to multiply by a factor (a height, a thickness, a weight per metre). The line appears in the item with its comment and the mark of the plan it comes from. Through the API it is one call: `POST /items/{code}/measurements` with the plan, the layer or BIM name and the measure." },
          { type: "img", src: "s:item-links", caption: "An item's pictures and documents tab: besides the plan, you can link photos, data sheets and files to it." },
          { type: "h", text: "Volume: digging the trenches" },
          { type: "p", text: "The foundation trenches are drawn on plan 08 with their depth. The excavation item measures their **volume**: 20.43 m³ from 21 objects. The table below shows the line and, on the right, the viewer with the plan in miniature." },
          { type: "img", src: "b:casa-01.002-partida", caption: "Trench excavation: 20.43 m³ measured on the foundation plan." },
          { type: "img", src: "b:casa-01.002-plano", caption: "The 21 trench segments selected on plan 08: they are the ones measuring the item." },
          { type: "h", text: "Area: the ground slab" },
          { type: "img", src: "b:casa-02.003-partida", caption: "The ground floor slab in two lines: the dry rooms (80.62 m²) and the bathrooms (7.48 m²)." },
          { type: "img", src: "b:casa-02.003-plano", caption: "The ground floor rooms that measure the slab, selected on plan 01." },
          { type: "h", text: "Wall face: the facade masonry" },
          { type: "p", text: "For renders, paint and masonry what matters is the wall **face**: its length times its height, less doors and windows. The house's facade adds up to 152.71 m² in two lines, one per floor, each linked to its plan." },
          { type: "img", src: "b:casa-04.001-partida", caption: "The block masonry: 95.31 m² on the ground floor and 57.40 m² upstairs, openings already deducted." },
          { type: "img", src: "b:casa-04.001-plano", caption: "The ground floor facade walls selected: the item measures their face." },
          { type: "img", src: "b:casa-3d-fachada", caption: "The same walls in plan 01's 3D view, with the doors and windows that are deducted." },
          { type: "h", text: "Doors and windows" },
          { type: "img", src: "b:casa-07.001-partida", caption: "The interior doors counted in the partitions: four on the ground floor and three upstairs." },
          { type: "img", src: "b:casa-07.001-plano", caption: "The partitions with their doors, selected on the ground floor." },
          { type: "h", text: "Length: the gutter" },
          { type: "img", src: "b:casa-05.002-partida", caption: "The zinc gutter: 72.60 m, the perimeter of the eaves." },
          { type: "img", src: "b:casa-05.002-plano", caption: "The roof planes on the roof plan whose perimeter measures the gutter." },
          { type: "h", text: "Units by BIM name: the electrical design" },
          { type: "p", text: "In a services project almost everything is counted. Each symbol on the plan (a downlight, a receptacle, a switch) carries its **BIM name**, and the item counts the objects with that name. Add a light fitting to the plan and the item counts it by itself. Cables, on the other hand, are measured by the **length** of each circuit's run." },
          { type: "img", src: "b:electrica-05.001-partida", caption: "The 9 W LED downlights: 19 units counted on the lighting plan." },
          { type: "img", src: "b:electrica-05.001-plano", caption: "The 19 downlights selected on plan 02, with their BIM name in the right-hand panel." },
          { type: "img", src: "b:electrica-03.001-partida", caption: "The 2×1.5+E mm² circuit: the C1 and C6 runs measured on the plan, plus the drops to the switches and outlets." },
          { type: "img", src: "b:electrica-03.001-plano", caption: "The lighting circuit runs selected on the conduit plan." },
          { type: "img", src: "b:electrica-04.003-partida", caption: "The 16 A receptacles: 28 units from the receptacle plan." },
          { type: "img", src: "b:electrica-04.003-plano", caption: "The 28 receptacles selected on plan 03." },
          { type: "h", text: "Why it is worth it" },
          { type: "ul", items: [
            "**One source**: the plan rules. There is no quantity on the drawing and another in the measurement sheet.",
            "**Changes propagate**: moving a wall, removing a window or adding a receptacle changes the measurement, the amount and the total.",
            "**You can check it**: double-click the line to open the plan with its objects selected; on each sample project's page, every item shows its highlighted sheet.",
            "**AI can do it**: through the API an assistant measures the way you do, and with `POST /screenshot` it sees which objects it picked.",
          ] },
          { type: "img", src: "s:cad-viewer", caption: "The viewer on the right of the budget: the selected item and the plan its measurement comes from." },
          { type: "p", text: "A practical tip: draw on meaningful layers (facade walls, partitions, rooms, roof, circuits) and give a BIM name to whatever is counted. Measuring by layer or by name is sturdier than picking objects one by one, because anything drawn later on that layer or with that name joins the measurement with no extra work." },
        ],
      },
    },
  },
  // ------------------------------------------------------------------ 4. la programación
  {
    key: "programacion",
    slug: { es: "del-presupuesto-a-la-programacion-de-obra", en: "from-budget-to-construction-schedule" },
    date: "2026-12-11",
    cover: "b:casa-gantt",
    example: "nave-industrial",
    text: {
      es: {
        title: "Del presupuesto a la programación de obra: Gantt, recursos y curva S",
        summary:
          "Cómo sale la programación del propio presupuesto: cada partida es una tarea, su duración sale del rendimiento de la mano de obra, los vínculos dan la ruta crítica y los recursos y la curva S salen solos. Con las cinco obras de ejemplo.",
        blocks: [
          { type: "p", text: "Presupuesto y programación suelen vivir en programas distintos: el presupuesto en uno, el diagrama de Gantt en otro, y entre los dos una hoja de cálculo que nadie actualiza. En BIM30 son la misma obra. Cada partida del presupuesto es una tarea de la programación, con su cantidad, sus recursos y su coste, así que el plazo, la carga de trabajo y el dinero previsto en cada semana salen de los mismos datos." },
          { type: "h", text: "La duración sale del descompuesto" },
          { type: "p", text: "Si una partida tiene mano de obra en su descompuesto, la app calcula su duración: horas de la cuadrilla por la cantidad, entre las horas del día y el número de cuadrillas. Puede dejarla así o escribir los días a mano cuando la obra lo pide (un fraguado, una espera de material, un oficio que no se puede acelerar). La ficha de la actividad, debajo del Gantt, dice de dónde sale cada dato." },
          { type: "img", src: "b:casa-partida", caption: "Dentro de la fábrica de bloque de la casa: el oficial y el ayudante con su rendimiento por m², de donde sale la duración." },
          { type: "img", src: "b:lancha-partida", caption: "En la lancha, el motor de 370 kW: mecánico naval, ayudante y el travel lift, con 2 unidades medidas en el plano." },
          { type: "h", text: "Vínculos y ruta crítica" },
          { type: "p", text: "Las tareas se encadenan con vínculos fin-comienzo, comienzo-comienzo, fin-fin o comienzo-fin, con desfase en días (`02.001FC+2`: dos días después de acabar la solera). La app calcula las fechas de cada tarea, su holgura y la **ruta crítica**, en rojo: las tareas que retrasan la obra si se retrasan ellas." },
          { type: "img", src: "b:casa-gantt", caption: "La casa mediterránea: 122 días laborables del 1 de marzo al 17 de agosto de 2027, con la ruta crítica en rojo." },
          { type: "img", src: "b:elec-gantt", caption: "El proyecto eléctrico de la casa de una planta: 44 días, de mayo a julio, con los circuitos en paralelo a los mecanismos." },
          { type: "img", src: "b:nave-gantt", caption: "La nave industrial: 58 días, con el montaje de la estructura metálica, la cubierta y los cerramientos encadenados." },
          { type: "img", src: "b:puente-gantt", caption: "El puente Bailey: 37 días, con los estribos, el montaje de los paneles y el lanzamiento del puente." },
          { type: "img", src: "b:lancha-gantt", caption: "La lancha: 66 días de construcción en el astillero, del casco a la botadura y las pruebas." },
          { type: "img", src: "s:gantt", caption: "El Gantt del ejemplo de la app, con la línea base (en gris) y la fecha de estado." },
          { type: "p", text: "Antes de empezar la obra conviene **guardar la línea base**: la programación tal como se aprobó. Desde entonces el Gantt dibuja en gris lo previsto debajo de lo real, y con la **fecha de estado** y el avance de cada tarea se ve qué va adelantado y qué va con retraso. **Actualizar según lo programado** pone el avance que debería llevar cada tarea a esa fecha, para empezar a partir de ahí." },
          { type: "h", text: "Recursos: quién trabaja cada día" },
          { type: "p", text: "La pestaña **Recursos** del seguimiento suma, día a día, las horas de cada recurso en todas las tareas a la vez. Se ve enseguida cuándo hay un pico de oficiales que no se puede cubrir. Si pone un máximo por día, la app marca los días en los que se pasa, y **Redistribuir recursos** mueve las tareas con holgura para que quepan." },
          { type: "img", src: "b:casa-recursos", caption: "Las horas del oficial de primera en la casa, día a día, con su pico en la estructura y la albañilería." },
          { type: "img", src: "b:nave-recursos", caption: "En la nave, el oficial montador concentra sus horas en el montaje de la estructura." },
          { type: "img", src: "b:lancha-recursos", caption: "En la lancha, el laminador trabaja al principio: el casco, la cubierta y el flybridge." },
          { type: "img", src: "s:gantt-resources", caption: "El histograma de las horas de un recurso, día a día, en la obra de ejemplo de la app." },
          { type: "h", text: "La curva S y el valor ganado" },
          { type: "p", text: "La **curva S** suma el coste previsto de las tareas a lo largo del tiempo: es el dinero que la obra necesita cada mes. Con una línea base guardada y el avance de cada tarea, la misma pestaña da el **valor ganado**: lo planificado, lo ganado y lo gastado, el índice de plazo (SPI) y el de coste (CPI), y la previsión al terminar." },
          { type: "img", src: "b:casa-curva-s", caption: "La curva S de la casa: 73.720,75 € de presupuesto repartidos en cinco meses y medio." },
          { type: "img", src: "b:nave-curva-s", caption: "La de la nave sube de golpe con la estructura metálica, que es casi un tercio del coste." },
          { type: "img", src: "b:lancha-curva-s", caption: "La de la lancha tiene su escalón en los motores: 160.800 € en dos partidas." },
          { type: "img", src: "s:scurve", caption: "La curva S y el valor ganado en la obra de ejemplo de la app." },
          { type: "h", text: "Certificar lo hecho" },
          { type: "p", text: "Cuando la obra avanza, la pestaña **Certificación** prepara cada certificación desde el avance de las tareas, partida a partida, con lo certificado antes y lo pendiente. Presupuesto, programación y certificación son la misma obra, así que nada se copia a mano." },
          { type: "img", src: "s:cert", caption: "La segunda certificación de la obra de ejemplo, con lo certificado a origen." },
          { type: "p", text: "La programación se exporta a XML compatible con las herramientas de planificación habituales, y por la API se fija con `PATCH /schedule` (comienzo, semana laborable, horas, cuadrilla y festivos) y `PATCH /schedule/{código}` (duración, vínculos y avance). Así programaron sus obras las cinco del blog: con las mismas llamadas que puede hacer un asistente de IA." },
        ],
      },
      en: {
        title: "From budget to construction schedule: Gantt, resources and S-curve",
        summary:
          "How the schedule comes from the budget itself: each item is a task, its duration comes from the labour yield, the links give the critical path, and resources and the S-curve follow. With the five sample projects.",
        blocks: [
          { type: "p", text: "Budget and schedule usually live in different programs: the budget in one, the Gantt chart in another, and between them a spreadsheet nobody keeps up to date. In BIM30 they are the same project. Each budget item is a schedule task, with its quantity, its resources and its cost, so the duration, the workload and the money needed each week all come from the same data." },
          { type: "h", text: "The duration comes from the breakdown" },
          { type: "p", text: "If an item has labour in its breakdown, the app works out its duration: crew hours times quantity, divided by the hours in a day and the number of crews. You can leave it or type the days by hand when the works call for it (curing time, waiting for material, a trade that cannot be hurried). The activity card under the Gantt chart says where each figure comes from." },
          { type: "img", src: "b:casa-partida", caption: "Inside the house's block masonry: the skilled builder and helper with their yield per m², where the duration comes from." },
          { type: "img", src: "b:lancha-partida", caption: "On the motor yacht, the 370 kW engine: marine mechanic, helper and the travel lift, with 2 units measured on the plan." },
          { type: "h", text: "Links and the critical path" },
          { type: "p", text: "Tasks are chained with finish-to-start, start-to-start, finish-to-finish or start-to-finish links, with a lag in days (`02.001FS+2`: two days after the slab finishes). The app works out every task's dates, its float and the **critical path**, in red: the tasks that delay the works if they are delayed." },
          { type: "img", src: "b:casa-gantt", caption: "The Mediterranean house: 122 working days from 1 March to 17 August 2027, with the critical path in red." },
          { type: "img", src: "b:elec-gantt", caption: "The single-storey house's electrical design: 44 days, May to July, with the circuits running alongside the fittings." },
          { type: "img", src: "b:nave-gantt", caption: "The industrial shed: 58 days, with the steel erection, the roof and the cladding chained together." },
          { type: "img", src: "b:puente-gantt", caption: "The Bailey bridge: 37 days, with the abutments, the panel assembly and the bridge launch." },
          { type: "img", src: "b:lancha-gantt", caption: "The motor yacht: 66 days of building in the yard, from the hull to the launch and sea trials." },
          { type: "img", src: "s:gantt", caption: "The Gantt chart of the app's sample, with the baseline (in grey) and the status date." },
          { type: "p", text: "Before work starts it pays to **save the baseline**: the schedule as it was approved. From then on the Gantt chart draws the plan in grey under the actual bars, and with the **status date** and each task's progress you see what is ahead and what is late. **Update as scheduled** sets the progress each task should have reached by that date, as a starting point." },
          { type: "h", text: "Resources: who works each day" },
          { type: "p", text: "The **Resources** tab of the tracking panel adds up, day by day, each resource's hours across all tasks at once. You see straight away when there is a peak of skilled workers you cannot cover. If you set a daily maximum, the app marks the days that exceed it, and **Level resources** moves the tasks with float so they fit." },
          { type: "img", src: "b:casa-recursos", caption: "The skilled builder's hours on the house, day by day, peaking in the structure and masonry." },
          { type: "img", src: "b:nave-recursos", caption: "On the shed, the steel erector's hours are concentrated in erecting the structure." },
          { type: "img", src: "b:lancha-recursos", caption: "On the motor yacht, the laminator works early on: the hull, the deck and the flybridge." },
          { type: "img", src: "s:gantt-resources", caption: "A resource's hours histogram, day by day, on the app's sample project." },
          { type: "h", text: "The S-curve and earned value" },
          { type: "p", text: "The **S-curve** adds up the planned cost of the tasks over time: it is the money the works need each month. With a saved baseline and each task's progress, the same tab gives the **earned value**: planned, earned and actual cost, the schedule (SPI) and cost (CPI) indices, and the forecast at completion." },
          { type: "img", src: "b:casa-curva-s", caption: "The house's S-curve: a €73,720.75 budget spread over five and a half months." },
          { type: "img", src: "b:nave-curva-s", caption: "The shed's rises sharply with the steel structure, almost a third of the cost." },
          { type: "img", src: "b:lancha-curva-s", caption: "The yacht's has its step at the engines: €160,800 in two items." },
          { type: "img", src: "s:scurve", caption: "The S-curve and earned value on the app's sample project." },
          { type: "h", text: "Certify what is done" },
          { type: "p", text: "As the works progress, the **Certification** tab prepares each progress certificate from the tasks' progress, item by item, with what was certified before and what is pending. Budget, schedule and certification are the same project, so nothing is copied by hand." },
          { type: "img", src: "s:cert", caption: "The sample project's second certificate, with the amounts to date." },
          { type: "p", text: "The schedule exports to XML compatible with the usual planning tools, and through the API it is set with `PATCH /schedule` (start, working week, hours, crew and holidays) and `PATCH /schedule/{code}` (duration, links and progress). That is how the five projects in this blog were scheduled: with the same calls an AI assistant can make." },
        ],
      },
    },
  },
];
