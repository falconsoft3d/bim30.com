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
export const VERSION = "1.0.190";
/** La página de la licencia y cómo pedir la profesional. */
export const LICENSE_PAGE: Record<Lang, string> = { es: "/licencia", en: "/en/license" };
export const NEWS_PAGE: Record<Lang, string> = { es: "/novedades", en: "/en/news" };
/** Las preguntas frecuentes, en su propia página. */
export const FAQ_PAGE: Record<Lang, string> = { es: "/preguntas-frecuentes", en: "/en/faq" };
export const LICENSE_TEXT = "/LICENSE.md";
export const LICENSE_CONTACT =
  "https://github.com/falconsoft3d/bim30.com/issues/new?title=Licencia%20profesional%20BIM30&body=Titular%3A%0AEmpresa%3A%0APuestos%3A%0A";

type Feature = { icon: string; title: string; text: string };
type Split = { tag: string; title: string; text: string; points: string[]; image: string; alt: string };

export type Content = {
  meta: { title: string; description: string };
  nav: { features: string; schedule: string; formats: string; screens: string; faq: string; license: string; news: string; manual: string; download: string };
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
  faq: { tag: string; title: string; lead: string; back: string; more: string; items: { q: string; a: string }[] };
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
  license: {
    tag: string;
    title: string;
    text: string;
    plans: { name: string; price: string; who: string; items: string[]; cta: string; primary: boolean }[];
    more: string;
    page: { title: string; lead: string; how: string[]; howTitle: string; termsTitle: string; terms: string[]; fullTitle: string; fullNote: string; back: string; buy: string };
  };
  news: { tag: string; title: string; lead: string; back: string; items: { version: string; date: string; text: string }[] };
};

const es: Content = {
  meta: {
    title: "BIM30 · Presupuestos y programación de obra para macOS y Windows",
    description:
      "BIM30 hace el presupuesto de una obra y la programa: capítulos, partidas, descompuestos, mediciones BIM, márgenes, Gantt, camino crítico y valor ganado. Importa y exporta BC3, Excel BIM30 y Plantilla 2000, con la obra en su archivo .b30. Gratis para aprender; licencia profesional para el uso en empresas. Para macOS y Windows.",
  },
  nav: {
    features: "Funciones",
    schedule: "Programación",
    formats: "Formatos",
    screens: "Capturas",
    faq: "Preguntas",
    license: "Licencia",
    news: "Novedades",
    manual: "Manual",
    download: "Descargar",
  },
  hero: {
    badge: `Versión ${VERSION} · macOS y Windows`,
    title: "El presupuesto y la programación de su obra, en una sola app",
    lead: "Capítulos, partidas y descompuestos, mediciones con enlaces BIM, márgenes y venta, Gantt con camino crítico y el seguimiento con valor ganado. Lee y escribe BC3, Excel y Plantilla 2000.",
    mac: "Descargar para macOS",
    win: "Descargar para Windows",
    manual: "Leer el manual (PDF)",
    note: "Gratis para aprender · Licencia profesional para empresas · Español e inglés",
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
      { icon: "ruler", title: "Mediciones BIM y CAD", text: "Unidades, largo, ancho, alto y fórmulas, con el identificador IFC de cada elemento, o medidas directamente desde los objetos del plano." },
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
      tag: "Base de precios",
      title: "Una base de conceptos para copiar al presupuesto",
      text: "Abra una obra o un BC3 como base de precios, busque por código o descripción y vea la ficha de cada partida: su precio por unidad, la mano de obra por unidad, lo que rinde en una jornada y su descompuesto por grupos. Copiar al presupuesto la lleva al capítulo que tenga a la vista, con todos sus recursos.",
      points: ["Al lado del presupuesto: arrastre las partidas a cualquier capítulo", "Varias bases a la vez, que se vuelven a abrir solas", "Los recursos que ya están iguales se usan, no se repiten"],
      image: "pdb",
      alt: "La pestaña Base de precios con la ficha de una zapata de hormigón y su descompuesto",
    },
    {
      tag: "Plano",
      title: "Dibuje el plano y deje que mida las partidas",
      text: "Un CAD dentro de la obra: dibuje y edite en 2D con línea de órdenes, forzado a puntos y capas, o abra un DXF, un DWG o un JSON. Elija una partida, elija los objetos y vincúlelos: la medición sale de su longitud, su área o la superficie de los muros, y se pone al día sola al cambiar el plano.",
      points: ["El visor de la derecha es el plano, con lo de la partida resaltado", "DXF, DWG (con un conversor gratuito) y JSON; exporta DXF y JSON", "Una IA puede dibujar con el formato JSON"],
      image: "cad",
      alt: "La pestaña Plano con la planta del ejemplo y la fachada de la partida resaltada",
    },
    {
      tag: "3D",
      title: "Vea la obra en 3D, entera o cortada",
      text: "Vista 3D enseña el mismo plano en tres dimensiones: los muros con su altura y sus huecos, las puertas con su hoja, las ventanas con su vidrio y los forjados y las zapatas a su cota. Gire, acerque y elija un objeto con un clic para vincularlo a una partida; con el corte a 1,5 m se ve la planta por dentro, como una maqueta.",
      points: ["Sale del mismo plano: lo que cambia en planta cambia en 3D", "La partida elegida se resalta también en 3D", "Corte a 1,5 m con lo cortado en gris, como una sección"],
      image: "cad-3d",
      alt: "La planta tipo del ejemplo en 3D, con las fachadas y las ventanas de sus cuatro plantas",
    },
    {
      tag: "Render",
      title: "Materiales y una foto realista con IA",
      text: "Ponga a cada objeto su material (ladrillo, bloque, hormigón, piedra, madera, vidrio, teja…) y la vista 3D lo enseña con sus juntas. Render con IA manda esa vista a Google Gemini o a OpenAI, con su clave, y devuelve una foto realista del edificio con la misma geometría y los mismos huecos, con la luz, el jardín, el coche o las personas que pida.",
      points: ["La foto se guarda junto a la obra y va a las fotos de la partida", "La descripción nombra el material de cada elemento", "La clave de cada servicio se guarda en el Llavero"],
      image: "cad-mat",
      alt: "Una fachada de ladrillo elegida en la vista 3D, con su material a la derecha",
    },
    {
      tag: "Arquitectura",
      title: "Muros, puertas y ventanas que se descuentan solos",
      text: "La pestaña Arquitectura dibuja muros con espesor y altura, habitaciones enteras de una vez y las puertas y ventanas que van dentro de los muros, con un clic sobre el muro. Al medir, la cara del muro sale sin sus huecos y las partidas de puertas o ventanas los cuentan.",
      points: ["Puertas de una hoja, de dos, correderas o de garaje, y ventanas con su antepecho", "Los huecos se mueven, copian y deshacen con su muro; se voltean o se quitan con un clic", "Los muros van en JSON (una IA puede dibujarlos), en DXF y en la obra"],
      image: "arch",
      alt: "La planta tipo de cerca: muros con espesor, las puertas de las viviendas y las ventanas de la fachada",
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
      text: "La pestaña IA abre un chat con la IA que elija (Claude, GPT, Gemini, OpenRouter, DeepSeek, Mistral, Groq, u Ollama y LM Studio en su equipo) que conoce la obra abierta: capítulos, partidas, precios, el cierre y la partida elegida con su descompuesto. Pídale un resumen, una revisión del presupuesto, la explicación de un precio, ideas para ahorrar o la memoria para el cliente.",
      points: ["Respuesta en directo, con sugerencias para empezar", "Explica la partida elegida con su descompuesto", "Su clave API de Anthropic, guardada en el Llavero"],
      image: "ai",
      alt: "El asistente IA resumiendo la obra con sus capítulos e importes",
    },
    {
      tag: "MCP",
      title: "La IA, conectada a sus herramientas",
      text: "Con servidores MCP, la IA consulta lo que no está en la obra: la tarifa de un proveedor, su ERP, una base de precios o las carpetas de las obras. Los de internet se conectan con una URL; los de su equipo son programas, como en Claude Desktop, y la app pregunta antes de cada llamada.",
      points: ["Servidores en internet (https) o en su equipo (un programa)", "Probar cada servidor e importar los de Claude Desktop y Claude Code", "Permiso antes de cada herramienta de su equipo"],
      image: "ai-mcp",
      alt: "El asistente IA comparando el precio de una partida con la tarifa de un proveedor a través de un servidor MCP",
    },
    {
      tag: "API para una IA",
      title: "Claude, ChatGPT u otra IA trabajando en su obra",
      text: "Active la API y copie la guía: péguela en el chat de su IA y desde ahí dibuja los planos, crea el presupuesto, lo programa y escribe la documentación en Word y Excel. Cada cambio sale al momento en la app y se deshace como lo suyo.",
      points: ["API REST y servidor MCP con 29 herramientas, solo en su equipo", "Tokens con nombre, caducidad y solo lectura", "Claude Code, Claude Desktop, ChatGPT y otros"],
      image: "api",
      alt: "La pestaña IA con una partida que acaba de añadir un asistente por la API",
    },
    {
      tag: "Carpetas",
      title: "La carpeta de la obra, enlazada a la partida",
      text: "Enlace a cada partida la carpeta de la obra, la de las fotos de un tramo o cualquier archivo (un plano DWG, una oferta en PDF). Sin copiarlos: se ven en su pestaña con lo que dice cada uno, las páginas de un PDF o un Word, las hojas de un Excel o la fecha de cada foto, y se busca en todos a la vez.",
      points: ["Busca una palabra en todos los documentos, sin tildes", "La fecha de cada foto (la de la cámara) y las hojas de cada Excel", "Lo que dicen los archivos, a la IA con su pregunta"],
      image: "folder",
      alt: "La carpeta de una obra en su pestaña, con las páginas, palabras, hojas y fecha de las fotos de cada archivo",
    },
    {
      tag: "PDF",
      title: "Anote los planos y las ofertas en PDF",
      text: "Resalte una partida de una oferta, deje una nota con su comentario en un plano o rodee una cota con un recuadro. Las notas se guardan dentro del mismo PDF, como las de cualquier lector, así que quien lo reciba las ve en Acrobat, Vista Previa o el navegador.",
      points: ["Resaltar al arrastrar sobre el texto, en cuatro colores", "Notas con comentario y recuadros, con deshacer", "Copiar todas las notas para un correo o un acta"],
      image: "pdf-notes",
      alt: "Un presupuesto en PDF con una partida resaltada, una fila en un recuadro verde y una nota con su comentario",
    },
    {
      tag: "Documentos",
      title: "Sus Excel en pestañas, junto a la obra",
      text: "Abra los libros de Excel que le mandan (xlsx, xls o CSV) en su propia pestaña, edítelos con sus fórmulas, también en español, y lleve la suma de unas celdas a la medición de una partida. Si el libro cambia, la medición se pone al día.",
      points: ["Barra de fórmulas, autosuma y copiar y pegar con Excel", "Las fórmulas de los Excel de obras reales dan lo mismo que en Excel", "Mediciones vinculadas a unas celdas, guardadas con la obra"],
      image: "book",
      alt: "Un libro de Excel abierto en su pestaña con cuatro celdas elegidas y su suma",
    },
    {
      tag: "Fotos de obra",
      title: "Cada partida con sus fotos y planos",
      text: "Abra fotos y planos en su pestaña, gírelos, recórtelos o cambie su tamaño, y añádalos a la partida: abajo, en la pestaña Imágenes y documentos, quedan en miniatura y se abren con doble clic. Viajan con la obra en SQLite y en BC3.",
      points: ["PNG, JPEG, BMP y GIF, derechas como las hizo el móvil", "Recortar, girar, voltear y cambiar el tamaño, con deshacer", "Guardar en PNG o JPEG"],
      image: "item-pics",
      alt: "La pestaña Imágenes y documentos de una partida con el presupuesto en PDF y una foto de la obra",
    },
    {
      tag: "PDF",
      title: "Lea los PDF sin salir de la obra",
      text: "Fichas técnicas, planos, pliegos u ofertas: ábralos en su pestaña, busque una palabra en todo el PDF, copie el texto de la página y añádalos a la partida, junto a sus fotos.",
      points: ["Buscar sin mayúsculas ni tildes, con lo encontrado recuadrado", "Copiar el texto de una página para la memoria o un correo", "El PDF viaja con la obra en su .b30 y en BC3"],
      image: "pdf",
      alt: "El presupuesto en PDF abierto en su pestaña con una palabra buscada recuadrada",
    },
    {
      tag: "Word",
      title: "La memoria y las cartas, en Word y junto a la obra",
      text: "Abra, edite y cree documentos de Word en su pestaña, con las páginas como al imprimirlas. Presupuesto en Word le da el documento con los capítulos y el cierre de la obra, listo para completar la memoria o la oferta.",
      points: ["docx y docm; los .doc de Word 97-2003 se leen y se guardan como .docx", "Negrita, títulos, alineación, listas, tablas y saltos de página, con deshacer", "Lo que no se toca (encabezados, campos, gráficos) se guarda tal cual"],
      image: "word",
      alt: "El presupuesto de la obra en un documento de Word abierto en su pestaña",
    },
    {
      tag: "PowerPoint",
      title: "La presentación de la oferta, sin salir de la obra",
      text: "Abra presentaciones de PowerPoint en su pestaña, preséntelas a pantalla completa y cambie el texto de los cuadros y de las tablas. Presupuesto en PowerPoint le da la presentación de la obra con la portada, los capítulos y el resumen, lista para la reunión con el cliente.",
      points: ["pptx, pptm y ppsx: ver, presentar y cambiar los textos, con deshacer", "Los .ppt y .pps de PowerPoint 97-2003 se ven, se buscan y se presentan", "Lo que no se toca (animaciones, gráficos, transiciones) se guarda tal cual"],
      image: "slides",
      alt: "El presupuesto de la obra en una presentación de PowerPoint abierta en su pestaña",
    },
  ],
  formats: {
    tag: "Formatos",
    title: "Abre lo que ya tiene y entrega lo que le piden",
    text: "Las obras de verdad entran y salen por cada formato con los mismos capítulos y el mismo total.",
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
      { name: "license", label: "Licencia" },
      { name: "lock", label: "Bloqueo con PIN" },
    ],
  },
  steps: {
    tag: "Empezar",
    title: "En marcha en tres pasos",
    items: [
      { title: "Descargue e instale", text: "Elija macOS o Windows, descomprima el archivo y abra la app. En macOS, arrástrela a Aplicaciones." },
      { title: "Abra una obra", text: "Pruebe con el ejemplo (un edificio de 12 viviendas), importe un BC3 o un Excel, o empiece una nueva." },
      { title: "Guárdela y compártala", text: "Toda la obra va en un archivo .b30 (por dentro, SQLite): envíelo o déjelo en una carpeta compartida, o exporte a BC3 y Excel." },
    ],
  },
  faq: {
    tag: "Preguntas",
    title: "Preguntas frecuentes",
    lead: "Lo que más se pregunta sobre BIM30: precio, sistemas, formatos, licencia y cómo empezar. Si no encuentra su respuesta, el manual en PDF lo explica todo paso a paso.",
    back: "Volver a BIM30",
    more: "¿Otra pregunta? El manual lo explica paso a paso.",
    items: [
      { q: "¿Cuánto cuesta?", a: "Para aprender y para uso no comercial, nada: se descarga y se usa sin cuentas, sin suscripción y sin conexión a internet. El uso profesional necesita la licencia profesional (vea Licencia)." },
      { q: "¿En qué sistemas funciona?", a: "En macOS (Apple Silicon e Intel) y en Windows 10 y 11 de 64 bits. Es una app nativa: abre al momento y ocupa unos pocos megas." },
      { q: "¿Puedo abrir mis presupuestos de otros programas?", a: "Sí, si los exporta en BC3 (FIEBDC-3), el formato estándar del sector, o en Excel. BIM30 recalcula todo desde los recursos con el mismo redondeo, y el total sale igual." },
      { q: "¿Cómo comparto una obra con mi equipo?", a: "Guárdela: es un solo archivo .b30 con todo, también la programación y el seguimiento. Quien lo abra con BIM30 ve lo mismo." },
      { q: "¿Puedo conectar BIM30 a Claude, ChatGPT u otra IA?", a: "Sí. En la pestaña IA pulse API para una IA, actívela y pulse Copiar la guía para la IA: lleva un token y todo lo que la IA necesita saber. Péguela en su chat (o use la línea de Claude Code) y la IA podrá dibujar los planos, crear el presupuesto, programarlo, escribir la documentación en Word y Excel y exportar. La API solo escucha en su equipo; para ChatGPT en la web hace falta un túnel HTTPS. Revoque el token cuando quiera." },
      { q: "¿Puedo traer partidas de una base de precios?", a: "Sí. En la pestaña Base de precios abra la base (un BC3, una obra .b30 o un Excel), busque la partida, vea su ficha con el precio, la mano de obra y el descompuesto, y pulse Copiar al presupuesto: entra en el capítulo que tenga a la vista con su descompuesto y su texto. También puede usar «Copiar BC3» en la web de una base y pegar la partida en un capítulo." },
      { q: "¿Puedo arrastrar partidas de la base al presupuesto?", a: "Sí. Pulse Base al lado (en Presupuesto o Vista): la base sale a la derecha del presupuesto. Arrastre una partida a un capítulo del árbol (entra al final), sobre otra partida (entra detrás) o a la tabla; un recurso, sobre una partida. El destino se marca mientras arrastra y Deshacer lo quita." },
      { q: "¿Qué dice la ficha de una partida en la base de precios?", a: "Su código, su descripción y su precio por unidad; las horas de mano de obra por unidad; lo que hace el oficio principal en una jornada de 8 horas (8 ÷ horas por unidad, por ejemplo 20 m³/jornada con 0,4 h/m³); y el descompuesto por grupos (mano de obra, equipo, materiales, otros) con sus subtotales y el coste directo." },
      { q: "¿Hace análisis de precios unitarios (APU)?", a: "Sí. Cada presupuesto se calcula en estándar o en APU: rendimiento por partida, cuadrilla por línea, herramienta menor y AIU (administración, imprevistos y utilidad). Saca los informes APU y Presupuesto en formato estándar, en PDF o Excel." },
      { q: "¿Puedo certificar la obra?", a: "Sí. En la pestaña Certificación, cada certificación guarda lo ejecutado en su periodo (a mano, según el avance de la programación o todo lo pendiente) y calcula anterior, actual y a origen, con la retención de garantía y el líquido a percibir. Se imprime en PDF o Excel." },
      { q: "¿Qué hace el asistente IA?", a: "Es un chat con la IA que elija (Claude de Anthropic, GPT de OpenAI, Gemini de Google, OpenRouter, DeepSeek, Mistral, Groq, o un modelo en su equipo con Ollama o LM Studio, sin que la obra salga de él), con su propia clave, que ve un resumen de la obra abierta (capítulos, partidas, precios y cierre) y la partida elegida. Resume, revisa el presupuesto, explica precios, propone ahorros y redacta textos. Necesita la clave del servicio elegido (Ollama y LM Studio no la piden), que se guarda en el Llavero; el uso se cobra en esa cuenta." },
      { q: "¿Se puede conectar la IA a otras herramientas (MCP)?", a: "Sí. En IA → Servidores MCP añada servidores MCP: los de internet con su URL https (y su token, si lo pide), que conecta la API de Anthropic, o programas de su equipo como en Claude Desktop (también se importan de su configuración). La app pregunta antes de usar cada herramienta de su equipo." },
      { q: "¿Puedo anotar un PDF y que las notas se vean en otros programas?", a: "Sí. Abra el PDF en su pestaña y use Resaltar, Nota o Recuadro en la cinta de Documentos. Al guardar, las notas quedan dentro del mismo PDF como anotaciones normales: se ven en Acrobat, Vista Previa, Edge o Chrome, y lo que ya tenía el PDF (firmas, formularios) no se toca." },
      { q: "¿Puedo enlazar una partida con una carpeta de mi equipo?", a: "Sí. Elija la partida y pulse Documentos → Enlazar carpeta (o Enlazar archivo). La carpeta no se copia: se abre en su pestaña con lo que dice cada archivo (PDF, Word, PowerPoint, Excel, fotos), se busca en todos sin tildes y, con «Preguntar a la IA», lo que dicen va con su pregunta. El enlace se guarda en la obra y en el BC3." },
      { q: "¿Puedo usar mis Excel?", a: "Sí. En la pestaña Documentos se abren libros xlsx, xls y CSV en su propia pestaña, para editarlos o crear otros. Elija unas celdas y pulse Mediciones → Desde Excel: su suma pasa a la medición de la partida y se pone al día si el libro cambia." },
      { q: "¿Tiene CAD?", a: "Sí. La obra lleva sus planos dentro, en el mismo archivo .b30. En las pestañas Plano y Arquitectura se dibuja como en un CAD (línea de órdenes, forzado a puntos, ORTO, rejilla y capas) con líneas, polilíneas, círculos, cotas y también muros con su espesor y su altura, puertas y ventanas. El visor de la derecha del presupuesto es ese plano." },
      { q: "¿Las mediciones pueden salir del plano?", a: "Sí. Elija la partida en el árbol, elija los objetos en el plano y pulse Vincular a la partida: se añade una línea de medición con su longitud (m), su área o la cara de los muros sin puertas ni ventanas (m²), su volumen (m³) o cuántos hay (ud). Si el plano cambia, la medición y el importe cambian con él." },
      { q: "¿Abre planos DWG y DXF?", a: "Sí. Abre DXF con sus capas, bloques, colores y unidades, y exporta DXF que lee cualquier programa de CAD. El DWG es un formato cerrado: se abre con un conversor gratuito instalado, ODA File Converter o LibreDWG, y si no hay ninguno la app dice cuál instalar. También lee y escribe JSON, el formato con el que puede dibujar una IA." },
      { q: "¿Abre PDF?", a: "Sí. Documentos → Abrir documento abre un PDF en su pestaña para leerlo con zoom, buscar en él, copiar el texto de una página y añadirlo a una partida. No hace falta tener instalado ningún lector de PDF." },
      { q: "¿Abre documentos de Word?", a: "Sí. Abre, edita y crea .docx en su pestaña (negrita, títulos, listas, tablas…), y lee los .doc de Word 97-2003, que se guardan como .docx. Informes → Presupuesto en Word hace el documento de la obra. No hace falta tener Word instalado." },
      { q: "¿Abre presentaciones de PowerPoint?", a: "Sí. Abre .pptx, .pptm y .ppsx en su pestaña para verlas, presentarlas a pantalla completa y cambiar el texto de sus cuadros y tablas, y lee los .ppt y .pps de PowerPoint 97-2003 para verlos y presentarlos. Informes → Presupuesto en PowerPoint hace la presentación de la obra. No hace falta tener PowerPoint instalado." },
      { q: "¿Es gratis?", a: "Para aprender, enseñar, investigar y uso no comercial, sí, con todas las funciones. Para el trabajo profesional (presupuestos para clientes, su empresa o como autónomo) necesita la licencia profesional, que se activa con una clave en Ayuda → Licencia…." },
      { q: "¿Está en inglés?", a: "Sí. La app trae español e inglés; el menú Idioma / Language cambia de uno a otro." },
    ],
  },
  cta: {
    title: "Descargue BIM30",
    text: "La misma app en español y en inglés. Gratis para aprender; para el trabajo profesional, active su licencia en Ayuda → Licencia….",
    mac: "macOS",
    win: "Windows",
    macNote: "Apple Silicon e Intel · macOS 11 o posterior",
    winNote: "Windows 10 y 11 de 64 bits",
    manualTitle: "El manual completo",
    manualText: "Cada pestaña, cada panel y cada formato, paso a paso y con capturas: 87 páginas.",
    manualEs: "Manual en español (PDF)",
    manualEn: "Manual in English (PDF)",
  },
  footer: { made: "Hecho con DMarlon Studio", rights: "BIM30", lang: "English" },
  license: {
    tag: "Licencia",
    title: "Gratis para aprender. De pago para trabajar.",
    text: "El código de BIM30 es público. Para aprender, enseñar e investigar es gratis; para hacer presupuestos de trabajo, necesita la licencia profesional. Las dos traen todas las funciones.",
    plans: [
      {
        name: "Educativa",
        price: "Gratis",
        who: "Estudiantes, profesores, centros educativos, entidades sin ánimo de lucro, administraciones públicas y uso personal sin fines comerciales.",
        items: ["Todas las funciones", "Sin clave ni registro", "Los PDF llevan «Licencia educativa · uso no comercial» al pie"],
        cta: "Descargar",
        primary: false,
      },
      {
        name: "Profesional",
        price: "Consúltenos",
        who: "Presupuestos, mediciones, certificaciones y programación de obra para clientes, para su empresa o como autónomo.",
        items: ["Todas las funciones", "Informes sin marca", "Una clave a su nombre, con los puestos que necesite", "Se activa sin conexión: no se envía ningún dato"],
        cta: "Pedir la licencia profesional",
        primary: true,
      },
    ],
    more: "Leer la licencia completa",
    page: {
      title: "La licencia de BIM30",
      lead: "El código fuente de BIM30 es público y se distribuye con la licencia PolyForm Noncommercial 1.0.0: gratis para cualquier fin no comercial. El uso comercial o profesional necesita una licencia profesional de BIM30.",
      howTitle: "Cómo se consigue la licencia profesional",
      how: [
        "Pídala con el botón de abajo, con el titular, la empresa y cuántos puestos necesita.",
        "Recibirá una clave que empieza por BIM30-, firmada con sus datos.",
        "En la app, abra Ayuda → Licencia…, pegue la clave y pulse Activar. Se comprueba en el equipo, sin conexión.",
      ],
      termsTitle: "Qué incluye la licencia profesional",
      terms: [
        "El uso comercial y profesional de BIM30 por el titular, en tantos equipos a la vez como puestos tenga la licencia.",
        "Las versiones nuevas que salgan mientras la licencia esté vigente (si tiene fecha de caducidad).",
        "La licencia es nominativa: no se puede ceder ni revender.",
        "Al caducar, la app vuelve a la licencia educativa (con la marca en los PDF); sus obras no cambian.",
      ],
      fullTitle: "El texto de la licencia",
      fullNote: "El texto que vale es el de la licencia PolyForm Noncommercial 1.0.0, en inglés. Va también dentro de cada descarga:",
      back: "Volver a BIM30",
      buy: "Pedir la licencia profesional",
    },
  },
  news: {
    tag: "Novedades",
    title: "Qué cambia en cada versión",
    lead: "BIM30 sale con una versión nueva cada vez que mejora algo. Aquí está lo que trae cada una, de la más reciente a la más antigua; la app y el manual de la descarga siempre son los de la última.",
    back: "Volver a BIM30",
    items: [
      { version: "1.0.190", date: "10 dic 2026", text: "API para una IA: Claude, ChatGPT u otro asistente se conecta a la app con un token y dibuja los planos, crea el presupuesto, lo programa y escribe la documentación en Word y Excel. Copie la guía y péguela en el chat de su IA." },
      { version: "1.0.189", date: "10 dic 2026", text: "La base de precios al lado del presupuesto: muéstrela u ocúltela con un botón y arrastre sus partidas a cualquier capítulo del árbol (o detrás de otra partida), y sus recursos a una partida." },
      { version: "1.0.188", date: "10 dic 2026", text: "Nueva pestaña Base de precios: abra una obra o un BC3 como base de conceptos, busque, vea la ficha de cada partida (precio por unidad, mano de obra, rendimiento por jornada y descompuesto) y cópiela al presupuesto con un clic." },
      { version: "1.0.187", date: "10 dic 2026", text: "El asistente IA con cualquier servicio: Claude, OpenAI, Gemini, OpenRouter, DeepSeek, Mistral, Groq u Ollama y LM Studio en su equipo, cada uno con su clave y su modelo, con herramientas MCP. Importar de Claude lee también los servidores de Claude Code." },
      { version: "1.0.186", date: "10 dic 2026", text: "Materiales en el CAD (ladrillo, bloque, hormigón, piedra, madera, vidrio, teja…) con sus juntas en la vista 3D, y render con IA: la vista 3D convertida en una foto realista con Google Gemini u OpenAI, guardada junto a la obra y en las fotos de la partida." },
      { version: "1.0.185", date: "10 dic 2026", text: "Vista 3D del plano: los muros con sus huecos, las puertas con su hoja, las ventanas con su vidrio y los forjados y zapatas a su cota; se gira, se acerca y se elige con un clic, y el corte a 1,5 m deja ver la planta por dentro. Los avisos salen centrados sobre la ventana." },
      { version: "1.0.184", date: "10 dic 2026", text: "Muros, puertas y ventanas en el CAD: la pestaña Arquitectura dibuja muros con espesor y altura, habitaciones, puertas y ventanas con un clic sobre el muro; las mediciones descuentan los huecos y las partidas de puertas o ventanas los cuentan." },
      { version: "1.0.183", date: "10 dic 2026", text: "Un CAD dentro de la obra: la pestaña Plano para dibujar y editar en 2D, abrir DXF, DWG y JSON y vincular los objetos a las mediciones de las partidas, que se ponen al día al cambiar el plano. El visor de la derecha es ahora el plano." },
      { version: "1.0.182", date: "10 dic 2026", text: "Acerca de, rehecho: una pantalla con la versión, su licencia, lo que hace la app en ocho tarjetas y enlaces a la licencia, a la web y al manual." },
      { version: "1.0.181", date: "9 dic 2026", text: "La obra se guarda en su propio archivo .b30 (por dentro, SQLite); en Mac, doble clic en el Finder para abrirla. Los .sqlite de antes se siguen abriendo." },
      { version: "1.0.180", date: "9 dic 2026", text: "Nuevo pregunta qué crear: presupuesto, documento de Word, hoja de cálculo, PDF en blanco, imagen o presentación, cada uno en su pestaña." },
      { version: "1.0.179", date: "9 dic 2026", text: "Clic derecho en el árbol con su menú (abrir, nuevo, copiar, cortar, pegar, subir, bajar, eliminar…) y sin la barra del buscador: el candado y el usuario, junto a las pestañas de la cinta." },
      { version: "1.0.178", date: "9 dic 2026", text: "Ya no abre presupuestos por su cuenta: al arrancar o al cerrar el último, una pantalla de inicio para crear uno, abrir uno, el ejemplo o un documento." },
      { version: "1.0.177", date: "9 dic 2026", text: "La tabla nunca cambia de columnas: las mismas y con los mismos títulos en capítulos y partidas. La cantidad, abajo en la cabecera del panel de mediciones." },
      { version: "1.0.176", date: "9 dic 2026", text: "Dentro de una partida, las mismas columnas que en un capítulo: el margen de la partida con el precio y el importe de venta de cada recurso." },
      { version: "1.0.175", date: "9 dic 2026", text: "Editar una celda se ve: el cuadro aparece encima con lo que se escribe y el teclado ya no salta al buscador. Dentro de una partida, su cantidad a la vista para cambiarla. Árbol con + y −." },
      { version: "1.0.174", date: "9 dic 2026", text: "Anotar un PDF: resaltar el texto al arrastrar, notas con comentario y recuadros en cuatro colores, guardados en el mismo PDF para verlos en cualquier lector; copiar todas las notas." },
      { version: "1.0.173", date: "9 dic 2026", text: "Partidas enlazadas con carpetas y archivos del equipo: la carpeta en su pestaña con lo que dice cada archivo (páginas, palabras, hojas, fecha de las fotos), buscar en todos sin tildes y pasárselo a la IA." },
      { version: "1.0.172", date: "9 dic 2026", text: "Servidores MCP en el asistente IA: herramientas de internet (con el conector de la API) y de su equipo (como en Claude Desktop, con permiso para cada llamada); probar e importar de Claude Desktop." },
      { version: "1.0.171", date: "9 dic 2026", text: "PowerPoint en pestañas: ver, presentar y cambiar el texto de .pptx y .ppsx (y leer .ppt y .pps de 97-2003); Presupuesto en PowerPoint con la portada, los capítulos y el resumen de la obra." },
      { version: "1.0.170", date: "9 dic 2026", text: "Word en pestañas: abrir, editar y crear .docx (y leer .doc), con formato, títulos, listas, tablas y saltos de página; Presupuesto en Word con los capítulos y el cierre de la obra." },
      { version: "1.0.169", date: "9 dic 2026", text: "PDF en pestañas: leerlos con zoom, buscar sin mayúsculas ni tildes, copiar el texto de la página y añadirlos a la partida, también en BC3." },
      { version: "1.0.168", date: "9 dic 2026", text: "Imágenes en pestañas: ver con zoom, girar, voltear, recortar, cambiar el tamaño y guardar en PNG o JPEG; fotos y planos en cada partida, también en BC3." },
      { version: "1.0.167", date: "9 dic 2026", text: "Documentos: libros de Excel (xlsx, xls y CSV) en pestañas junto a la obra, para abrirlos, editarlos y crearlos, y mediciones vinculadas a la suma de unas celdas que se ponen al día si cambia el libro." },
      { version: "1.0.166", date: "9 dic 2026", text: "Licencia: gratis para aprender y uso no comercial; licencia profesional con una clave firmada que se activa en Ayuda → Licencia…, sin conexión. La versión de la app se ve entre paréntesis en el título." },
      { version: "1.0.165", date: "9 dic 2026", text: "Asistente IA: un chat con Claude que conoce la obra abierta para resumirla, revisarla, explicar partidas, proponer ahorros y redactar la memoria." },
      { version: "1.0.164", date: "9 dic 2026", text: "Certificación de obra por periodos (anterior, actual y a origen) con retención de garantía e informe en PDF y Excel." },
      { version: "1.0.163", date: "9 dic 2026", text: "Preferencias locales: idioma, cálculo por defecto (Estándar o APU) y PIN de bloqueo cifrado." },
    ],
  },
};

const en: Content = {
  meta: {
    title: "BIM30 · Construction budgets and scheduling for macOS and Windows",
    description:
      "BIM30 budgets a construction project and schedules it: chapters, items, breakdowns, BIM measurements, margins, Gantt, critical path and earned value. It imports and exports BC3, BIM30 Excel and Template 2000, with the project in its .b30 file. Free for learning; a professional license for business use. For macOS and Windows.",
  },
  nav: {
    features: "Features",
    schedule: "Scheduling",
    formats: "Formats",
    screens: "Screenshots",
    faq: "FAQ",
    license: "License",
    news: "What's new",
    manual: "Manual",
    download: "Download",
  },
  hero: {
    badge: `Version ${VERSION} · macOS and Windows`,
    title: "Your construction budget and schedule, in one app",
    lead: "Chapters, items and breakdowns, measurements with BIM links, margins and sale price, a Gantt chart with the critical path and tracking with earned value. It reads and writes BC3, Excel and Template 2000.",
    mac: "Download for macOS",
    win: "Download for Windows",
    manual: "Read the manual (PDF)",
    note: "Free for learning · Professional license for companies · Spanish and English",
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
      { icon: "ruler", title: "BIM and CAD measurements", text: "Units, length, width, height and formulas, with the IFC identifier of each element, or measured straight from the objects in the plan." },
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
      tag: "Price database",
      title: "A concept database to copy into the budget",
      text: "Open a project or a BC3 file as a price database, search by code or description and see each item's card: its unit price, the labor per unit, what it yields in a day and its breakdown by group. Copy to budget brings it into the chapter you are looking at, with all its resources.",
      points: ["Alongside the budget: drag items onto any chapter", "Several databases at once, which open again by themselves", "Resources already there with the same price are reused, not repeated"],
      image: "pdb",
      alt: "The Price database tab with the card of a concrete footing and its breakdown",
    },
    {
      tag: "Plan",
      title: "Draw the plan and let it measure the items",
      text: "A CAD inside the project: draw and edit in 2D with a command line, object snap and layers, or open a DXF, a DWG or a JSON file. Pick an item, pick the objects and link them: the measurement comes from their length, their area or the area of the walls, and it updates by itself when the plan changes.",
      points: ["The viewer on the right is the plan, with the item highlighted", "DXF, DWG (with a free converter) and JSON; exports DXF and JSON", "An AI can draw with the JSON format"],
      image: "cad",
      alt: "The Plan tab with the sample floor and the item's facade highlighted",
    },
    {
      tag: "3D",
      title: "See the project in 3D, whole or cut",
      text: "3D view shows the same plan in three dimensions: walls with their height and openings, doors with their leaf, windows with their glass, and slabs and footings at their elevation. Orbit, zoom and select an object with a click to link it to an item; the cut at 1.5 m shows the floor inside, like a model.",
      points: ["It comes from the same plan: what changes in plan changes in 3D", "The selected item is highlighted in 3D too", "Cut at 1.5 m with what is cut in grey, like a section"],
      image: "cad-3d",
      alt: "The sample typical floor in 3D, with the facades and the windows of their four floors",
    },
    {
      tag: "Render",
      title: "Materials and a photorealistic AI image",
      text: "Give each object its material (brick, block, concrete, stone, wood, glass, roof tile…) and the 3D view shows it with its joints. AI render sends that view to Google Gemini or OpenAI, with your key, and returns a photorealistic image of the building with the same geometry and the same openings, with the light, garden, car or people you ask for.",
      points: ["The photo is saved next to the project and goes to the item's photos", "The description names each element's material", "Each service's key is kept in the keychain"],
      image: "cad-mat",
      alt: "A brick facade selected in the 3D view, with its material on the right",
    },
    {
      tag: "Architecture",
      title: "Walls, doors and windows that subtract themselves",
      text: "The Architecture tab draws walls with a thickness and a height, whole rooms at once and the doors and windows that sit inside the walls, with a click on the wall. When measuring, the wall's face comes out without its openings and door or window items count them.",
      points: ["Single, double, sliding or garage doors, and windows with their sill", "Openings move, copy and undo with their wall; flip or remove them with a click", "Walls go into JSON (an AI can draw them), DXF and the project"],
      image: "arch",
      alt: "The typical floor up close: walls with a thickness, the flats' doors and the facade windows",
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
      text: "The AI tab opens a chat with the AI you choose (Claude, GPT, Gemini, OpenRouter, DeepSeek, Mistral, Groq, or Ollama and LM Studio on your computer) that knows the open project: chapters, items, prices, the closing and the selected item with its breakdown. Ask it for a summary, a review of the budget, the explanation of a price, ways to save or the report for the client.",
      points: ["Answers streamed live, with suggestions to start", "Explains the selected item with its breakdown", "Your own Anthropic API key, saved in the Keychain"],
      image: "ai",
      alt: "The AI assistant summarizing the project with its chapters and amounts",
    },
    {
      tag: "MCP",
      title: "The AI, connected to your tools",
      text: "With MCP servers, the AI checks what is not in the project: a supplier's price list, your ERP, a price database or the project folders. Internet ones connect with a URL; the ones on your computer are programs, as in Claude Desktop, and the app asks before each call.",
      points: ["Servers on the internet (https) or on your computer (a program)", "Test each server and import the ones from Claude Desktop and Claude Code", "Permission before each tool on your computer"],
      image: "ai-mcp",
      alt: "The AI assistant comparing an item's price with a supplier's price list through an MCP server",
    },
    {
      tag: "API for AI",
      title: "Claude, ChatGPT or another AI working on your project",
      text: "Turn on the API and copy the guide: paste it into your AI's chat and from there it draws the plans, builds the budget, schedules it and writes the documents in Word and Excel. Every change shows up in the app at once and undoes like your own.",
      points: ["REST API and MCP server with 29 tools, on your computer only", "Tokens with a name, an expiry and read-only", "Claude Code, Claude Desktop, ChatGPT and others"],
      image: "api",
      alt: "The AI tab with an item an assistant just added through the API",
    },
    {
      tag: "Folders",
      title: "The job folder, linked to the item",
      text: "Link each item to the job folder, the photos of a section or any file (a DWG drawing, a PDF quote). Without copying them: they show in their tab with what each one says, the pages of a PDF or Word file, the sheets of an Excel workbook or the date of each photo, and you search them all at once.",
      points: ["Search a word in every document, ignoring accents", "The date of each photo (the camera's) and the sheets of each workbook", "What the files say, to the AI with your question"],
      image: "folder",
      alt: "A job folder in its tab, with the pages, words, sheets and photo dates of each file",
    },
    {
      tag: "PDF",
      title: "Mark up drawings and quotes in PDF",
      text: "Highlight an item in a quote, leave a note with a comment on a drawing or draw a box around a dimension. The notes are saved inside the same PDF, like any reader's, so whoever receives it sees them in Acrobat, Preview or the browser.",
      points: ["Highlight by dragging over the text, in four colors", "Notes with comments and boxes, with undo", "Copy all the notes for an email or meeting minutes"],
      image: "pdf-notes",
      alt: "A budget as a PDF with one item highlighted, one row in a green box and a note with its comment",
    },
    {
      tag: "Documents",
      title: "Your Excel files in tabs, next to the project",
      text: "Open the Excel workbooks you are sent (xlsx, xls or CSV) in their own tab, edit them with their formulas, in Spanish too, and take the sum of some cells to an item's measurement. If the workbook changes, the measurement updates.",
      points: ["Formula bar, AutoSum and copy and paste with Excel", "Formulas in the Excel files of real projects give the same results as in Excel", "Measurements linked to cells, saved with the project"],
      image: "book",
      alt: "An Excel workbook open in its tab with four cells selected and their sum",
    },
    {
      tag: "Site photos",
      title: "Each item with its photos and drawings",
      text: "Open photos and drawings in their tab, rotate, crop or resize them, and add them to the item: at the bottom, on the Pictures and documents tab, they stay as thumbnails and open with a double-click. They travel with the project in SQLite and in BC3.",
      points: ["PNG, JPEG, BMP and GIF, upright as the phone took them", "Crop, rotate, flip and resize, with undo", "Save as PNG or JPEG"],
      image: "item-pics",
      alt: "An item's Pictures and documents tab with the budget as a PDF and a site photo",
    },
    {
      tag: "PDF",
      title: "Read PDFs without leaving the project",
      text: "Data sheets, drawings, specifications or quotes: open them in their tab, search a word in the whole PDF, copy the page's text and add them to the item, next to its photos.",
      points: ["Search ignoring case and accents, with the matches boxed", "Copy a page's text for the report or an email", "The PDF travels with the project in its .b30 file and in BC3"],
      image: "pdf",
      alt: "The budget as a PDF open in its tab with a searched word boxed",
    },
    {
      tag: "Word",
      title: "The project report and letters, in Word next to the project",
      text: "Open, edit and create Word documents in their tab, with the pages as they print. Budget in Word gives you the document with the project's chapters and closing, ready to finish the report or the quote.",
      points: ["docx and docm; Word 97-2003 .doc files are read and saved as .docx", "Bold, headings, alignment, lists, tables and page breaks, with undo", "What you don't touch (headers, fields, charts) is saved as it was"],
      image: "word",
      alt: "The project's budget as a Word document open in its tab",
    },
    {
      tag: "PowerPoint",
      title: "The bid presentation, without leaving the project",
      text: "Open PowerPoint presentations in their tab, present them full screen and change the text of boxes and tables. Budget in PowerPoint gives you the project's presentation with a cover, the chapters and the summary, ready for the meeting with the client.",
      points: ["pptx, pptm and ppsx: view, present and change the text, with undo", "PowerPoint 97-2003 .ppt and .pps files are viewed, searched and presented", "What you don't touch (animations, charts, transitions) is saved as it was"],
      image: "slides",
      alt: "The project's budget as a PowerPoint presentation open in its tab",
    },
  ],
  formats: {
    tag: "Formats",
    title: "Open what you already have and deliver what you are asked for",
    text: "Real projects go in and out of every format with the same chapters and the same total.",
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
      { name: "license", label: "License" },
      { name: "lock", label: "PIN lock" },
    ],
  },
  steps: {
    tag: "Get started",
    title: "Up and running in three steps",
    items: [
      { title: "Download and install", text: "Choose macOS or Windows, unzip the file and open the app. On macOS, drag it to Applications." },
      { title: "Open a project", text: "Try the sample (a building with 12 homes), import a BC3 or Excel file, or start a new one." },
      { title: "Save it and share it", text: "The whole project goes into a .b30 file (SQLite inside): send it or leave it in a shared folder, or export to BC3 and Excel." },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Frequently asked questions",
    lead: "The most common questions about BIM30: price, systems, formats, license and how to start. If your answer is not here, the PDF manual explains everything step by step.",
    back: "Back to BIM30",
    more: "Another question? The manual explains it step by step.",
    items: [
      { q: "How much does it cost?", a: "For learning and non-commercial use, nothing: download it and use it with no account, no subscription and no internet connection. Professional use needs the professional license (see License)." },
      { q: "Which systems does it run on?", a: "macOS (Apple Silicon and Intel) and 64-bit Windows 10 and 11. It is a native app: it opens at once and takes a few megabytes." },
      { q: "Can I open my budgets from other programs?", a: "Yes, if you export them as BC3 (FIEBDC-3), the industry standard format, or as Excel. BIM30 recalculates everything from the resources with the same rounding, and the total comes out the same." },
      { q: "How do I share a project with my team?", a: "Save it: it is a single .b30 file with everything, the schedule and tracking included. Anyone who opens it with BIM30 sees the same." },
      { q: "Can I connect BIM30 to Claude, ChatGPT or another AI?", a: "Yes. On the AI tab click API for AI, turn it on and click Copy the guide for the AI: it carries a token and everything the AI needs to know. Paste it into its chat (or use the Claude Code line) and the AI can draw the plans, build the budget, schedule it, write the documents in Word and Excel and export. The API only listens on your computer; ChatGPT on the web needs an HTTPS tunnel. Revoke the token whenever you want." },
      { q: "Can I bring in items from a price database?", a: "Yes. On the Price database tab open the database (a BC3 file, a .b30 project or an Excel workbook), find the item, see its card with the price, the labor and the breakdown, and click Copy to budget: it goes into the chapter you are looking at with its breakdown and its text. You can also use “Copiar BC3” on a database's website and paste the item into a chapter." },
      { q: "Can I drag items from the database into the budget?", a: "Yes. Click Database alongside (on Budget or View): the database shows on the right of the budget. Drag an item onto a chapter of the tree (it goes at the end), onto another item (it goes after it) or onto the table; a resource, onto an item. The target is highlighted while you drag and Undo removes it." },
      { q: "What does an item's card in the price database show?", a: "Its code, description and unit price; the labor hours per unit; what the main trade does in an 8-hour day (8 ÷ hours per unit, for example 20 m³/day with 0.4 h/m³); and the breakdown by group (labor, equipment, materials, others) with subtotals and the direct cost." },
      { q: "Does it do unit price analysis (APU)?", a: "Yes. Each budget is calculated as standard or APU: yield per item, crew per line, minor tools and AIU (administration, contingencies and profit). It produces the APU and Budget reports in standard format, as PDF or Excel." },
      { q: "Can I certify the work?", a: "Yes. On the Certification tab, each certification stores what was done in its period (by hand, from the schedule progress or all that remains) and works out previous, current and to date, with the retention and the net amount payable. It prints to PDF or Excel." },
      { q: "What does the AI assistant do?", a: "It is a chat with the AI you choose (Anthropic's Claude, OpenAI's GPT, Google's Gemini, OpenRouter, DeepSeek, Mistral, Groq, or a model on your computer with Ollama or LM Studio, without the project leaving it), with your own key, which sees a summary of the open project (chapters, items, prices and closing) and the selected item. It summarizes, reviews the budget, explains prices, suggests savings and writes texts. It needs the key of the chosen service (Ollama and LM Studio need none), which is saved in the keychain; usage is billed to that account." },
      { q: "Can the AI connect to other tools (MCP)?", a: "Yes. In AI → MCP servers add MCP servers: internet ones with their https URL (and token, if required), which the Anthropic API connects, or programs on your computer as in Claude Desktop (they can also be imported from its configuration). The app asks before using each tool on your computer." },
      { q: "Can I annotate a PDF and have the notes show in other programs?", a: "Yes. Open the PDF in its tab and use Highlight, Note or Box on the Documents ribbon. When you save, the notes stay inside the same PDF as standard annotations: they show in Acrobat, Preview, Edge or Chrome, and what the PDF already had (signatures, forms) is not touched." },
      { q: "Can I link an item to a folder on my computer?", a: "Yes. Select the item and press Documents → Link folder (or Link file). The folder is not copied: it opens in its tab with what each file says (PDF, Word, PowerPoint, Excel, photos), you can search them all ignoring accents and, with «Ask the AI», what they say goes with your question. The link is saved in the project and in BC3." },
      { q: "Can I use my Excel files?", a: "Yes. The Documents tab opens xlsx, xls and CSV workbooks in their own tab, to edit them or create new ones. Select some cells and press Measurements → From Excel: their sum goes to the item's measurement and updates if the workbook changes." },
      { q: "Does it have a CAD?", a: "Yes. The project carries its plans inside, in the same .b30 file. On the Plan and Architecture tabs you draw as in a CAD (command line, object snap, ORTHO, grid and layers) with lines, polylines, circles, dimensions and also walls with their thickness and height, doors and windows. The viewer on the right of the budget is that plan." },
      { q: "Can the measurements come from the plan?", a: "Yes. Choose the item in the tree, choose the objects on the plan and press Link to item: a measurement line is added with their length (m), their area or the wall face without doors and windows (m²), their volume (m³) or how many there are (u). If the plan changes, the measurement and the amount change with it." },
      { q: "Does it open DWG and DXF drawings?", a: "Yes. It opens DXF with its layers, blocks, colours and units, and exports DXF that any CAD program reads. DWG is a closed format: it opens with a free converter installed, ODA File Converter or LibreDWG, and if there is none the app says which one to install. It also reads and writes JSON, the format an AI can draw with." },
      { q: "Does it open PDFs?", a: "Yes. Documents → Open document opens a PDF in its tab to read it with zoom, search it, copy a page's text and add it to an item. No PDF reader needs to be installed." },
      { q: "Does it open Word documents?", a: "Yes. It opens, edits and creates .docx files in their tab (bold, headings, lists, tables…), and reads Word 97-2003 .doc files, which are saved as .docx. Reports → Budget in Word makes the project's document. Word does not need to be installed." },
      { q: "Does it open PowerPoint presentations?", a: "Yes. It opens .pptx, .pptm and .ppsx files in their tab to view them, present them full screen and change the text of their boxes and tables, and it reads PowerPoint 97-2003 .ppt and .pps files to view and present them. Reports → Budget in PowerPoint makes the project's presentation. PowerPoint does not need to be installed." },
      { q: "Is it free?", a: "For learning, teaching, research and non-commercial use, yes, with every feature. For professional work (budgets for clients, your company or as a freelancer) you need the professional license, activated with a key in Help → License…." },
      { q: "Is it in English?", a: "Yes. The app comes in Spanish and English; the Idioma / Language menu switches between them." },
    ],
  },
  cta: {
    title: "Download BIM30",
    text: "The same app in Spanish and English. Free for learning; for professional work, activate your license in Help → License….",
    mac: "macOS",
    win: "Windows",
    macNote: "Apple Silicon and Intel · macOS 11 or later",
    winNote: "64-bit Windows 10 and 11",
    manualTitle: "The full manual",
    manualText: "Every tab, every panel and every format, step by step and with screenshots: 87 pages.",
    manualEs: "Manual en español (PDF)",
    manualEn: "Manual in English (PDF)",
  },
  footer: { made: "Made with DMarlon Studio", rights: "BIM30", lang: "Español" },
  license: {
    tag: "License",
    title: "Free for learning. Paid for work.",
    text: "BIM30's source code is public. It is free for learning, teaching and research; to budget real jobs, you need the professional license. Both come with every feature.",
    plans: [
      {
        name: "Educational",
        price: "Free",
        who: "Students, teachers, schools, non-profits, public administrations and personal non-commercial use.",
        items: ["Every feature", "No key, no sign-up", "PDFs carry «Educational license · non-commercial use» in the footer"],
        cta: "Download",
        primary: false,
      },
      {
        name: "Professional",
        price: "Ask us",
        who: "Budgets, measurements, certifications and construction schedules for clients, for your company or as a freelancer.",
        items: ["Every feature", "Reports without the mark", "A key in your name, with the seats you need", "Activated offline: no data is sent"],
        cta: "Request the professional license",
        primary: true,
      },
    ],
    more: "Read the full license",
    page: {
      title: "The BIM30 license",
      lead: "BIM30's source code is public and distributed under the PolyForm Noncommercial 1.0.0 license: free for any non-commercial purpose. Commercial or professional use needs a BIM30 professional license.",
      howTitle: "How to get the professional license",
      how: [
        "Request it with the button below, with the licensee, the company and how many seats you need.",
        "You get a key that starts with BIM30-, signed with your details.",
        "In the app, open Help → License…, paste the key and press Activate. It is checked on the computer, offline.",
      ],
      termsTitle: "What the professional license includes",
      terms: [
        "Commercial and professional use of BIM30 by the licensee, on as many computers at once as the license has seats.",
        "New versions released while the license is valid (if it has an expiry date).",
        "The license is personal: it cannot be transferred or resold.",
        "When it expires, the app goes back to the educational license (with the mark on PDFs); your projects do not change.",
      ],
      fullTitle: "The license text",
      fullNote: "The binding text is the PolyForm Noncommercial 1.0.0 license, in English. It is also inside every download:",
      back: "Back to BIM30",
      buy: "Request the professional license",
    },
  },
  news: {
    tag: "What's new",
    title: "What changes in each version",
    lead: "BIM30 gets a new version every time something improves. Here is what each one brings, newest first; the app and the manual you download are always the latest.",
    back: "Back to BIM30",
    items: [
      { version: "1.0.190", date: "Dec 10, 2026", text: "API for AI: Claude, ChatGPT or another assistant connects to the app with a token and draws the plans, builds the budget, schedules it and writes the documents in Word and Excel. Copy the guide and paste it into your AI's chat." },
      { version: "1.0.189", date: "Dec 10, 2026", text: "The price database alongside the budget: show or hide it with one button and drag its items onto any chapter of the tree (or after another item), and its resources onto an item." },
      { version: "1.0.188", date: "Dec 10, 2026", text: "New Price database tab: open a project or a BC3 file as a concept database, search it, see each item's card (unit price, labor, output per day and breakdown) and copy it into the budget with one click." },
      { version: "1.0.187", date: "Dec 10, 2026", text: "The AI assistant with any service: Claude, OpenAI, Gemini, OpenRouter, DeepSeek, Mistral, Groq or Ollama and LM Studio on your computer, each with its key and model, with MCP tools. Import from Claude also reads Claude Code's servers." },
      { version: "1.0.186", date: "Dec 10, 2026", text: "Materials in the CAD (brick, block, concrete, stone, wood, glass, roof tile…) with their joints in the 3D view, and AI render: the 3D view turned into a photorealistic image with Google Gemini or OpenAI, saved next to the project and in the item's photos." },
      { version: "1.0.185", date: "Dec 10, 2026", text: "3D view of the plan: walls with their openings, doors with their leaf, windows with their glass and slabs and footings at their elevation; orbit, zoom and select with a click, and the cut at 1.5 m shows the floor inside. Dialogs now appear centred on the window." },
      { version: "1.0.184", date: "Dec 10, 2026", text: "Walls, doors and windows in the CAD: the Architecture tab draws walls with a thickness and a height, rooms, and doors and windows with a click on the wall; measurements subtract the openings and door or window items count them." },
      { version: "1.0.183", date: "Dec 10, 2026", text: "A CAD inside the project: the Plan tab to draw and edit in 2D, open DXF, DWG and JSON and link objects to the items' measurements, which update when the plan changes. The viewer on the right is now the plan." },
      { version: "1.0.182", date: "Dec 10, 2026", text: "About, redone: a screen with the version, your license, what the app does in eight cards and links to the license, the website and the manual." },
      { version: "1.0.181", date: "Dec 9, 2026", text: "Projects are saved in their own .b30 file (SQLite inside); on Mac, double-click it in the Finder to open it. Older .sqlite files still open." },
      { version: "1.0.180", date: "Dec 9, 2026", text: "New asks what to create: budget, Word document, spreadsheet, blank PDF, image or presentation, each in its own tab." },
      { version: "1.0.179", date: "Dec 9, 2026", text: "Right-click menu in the tree (open, new, copy, cut, paste, move, delete…) and no search bar: the padlock and the user sit next to the ribbon tabs." },
      { version: "1.0.178", date: "Dec 9, 2026", text: "It no longer opens budgets on its own: on startup or after closing the last one, a start screen to create one, open one, the sample or a document." },
      { version: "1.0.177", date: "Dec 9, 2026", text: "The table never changes its columns: the same ones with the same titles in chapters and items. The quantity, below in the header of the measurements panel." },
      { version: "1.0.176", date: "Dec 9, 2026", text: "Inside an item, the same columns as in a chapter: the item margin with the sale price and sale amount of each resource." },
      { version: "1.0.175", date: "Dec 9, 2026", text: "Editing a cell shows: the box appears on top with what you type and keystrokes no longer jump to the search box. Inside an item, its quantity in sight to change it. Tree with + and −." },
      { version: "1.0.174", date: "Dec 9, 2026", text: "Annotate a PDF: highlight text by dragging, notes with comments and boxes in four colors, saved in the same PDF so any reader shows them; copy all the notes." },
      { version: "1.0.173", date: "Dec 9, 2026", text: "Items linked to folders and files on your computer: the folder in its tab with what each file says (pages, words, sheets, photo dates), search them all ignoring accents and give them to the AI." },
      { version: "1.0.172", date: "Dec 9, 2026", text: "MCP servers in the AI assistant: tools on the internet (through the API connector) and on your computer (as in Claude Desktop, with permission for each call); test them and import from Claude Desktop." },
      { version: "1.0.171", date: "Dec 9, 2026", text: "PowerPoint in tabs: view, present and change the text of .pptx and .ppsx files (and read 97-2003 .ppt and .pps); Budget in PowerPoint with the project's cover, chapters and summary." },
      { version: "1.0.170", date: "Dec 9, 2026", text: "Word in tabs: open, edit and create .docx (and read .doc), with formatting, headings, lists, tables and page breaks; Budget in Word with the project's chapters and closing." },
      { version: "1.0.169", date: "Dec 9, 2026", text: "PDFs in tabs: read them with zoom, search ignoring case and accents, copy the page's text and add them to the item, in BC3 too." },
      { version: "1.0.168", date: "Dec 9, 2026", text: "Images in tabs: zoom, rotate, flip, crop, resize and save as PNG or JPEG; photos and drawings on each item, in BC3 too." },
      { version: "1.0.167", date: "Dec 9, 2026", text: "Documents: Excel workbooks (xlsx, xls and CSV) in tabs next to the project, to open, edit and create them, and measurements linked to the sum of some cells that update when the workbook changes." },
      { version: "1.0.166", date: "Dec 9, 2026", text: "License: free for learning and non-commercial use; a professional license with a signed key, activated offline in Help → License…. The app version shows in brackets in the title." },
      { version: "1.0.165", date: "Dec 9, 2026", text: "AI assistant: a chat with Claude that knows the open project to summarize it, review it, explain items, suggest savings and write the report." },
      { version: "1.0.164", date: "Dec 9, 2026", text: "Work certification by periods (previous, current and to date) with retention, and a PDF and Excel report." },
      { version: "1.0.163", date: "Dec 9, 2026", text: "Local preferences: language, default calculation (Standard or APU) and an encrypted lock PIN." },
    ],
  },
};

export const CONTENT: Record<Lang, Content> = { es, en };
