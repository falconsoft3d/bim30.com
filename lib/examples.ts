import type { Lang } from "@/lib/content";

/** La página de las obras de ejemplo (la lista); cada obra tiene la suya en /ejemplos/<obra>. */
export const EXAMPLES_PAGE: Record<Lang, string> = { es: "/ejemplos", en: "/en/examples" };

export const EXAMPLES_TEXT = {
  es: {
    nav: "Ejemplos",
    tag: "Obras de ejemplo",
    title: "Obras completas hechas con BIM30",
    lead: "Cada ejemplo es una obra entera hecha con la app por su API, con las mismas llamadas que puede hacer cualquier IA: los planos, el presupuesto, la programación y los documentos. Se descarga todo en una carpeta y la obra se abre con BIM30.",
    presentation: "Presentación",
    zip: "Descargar la carpeta (.zip)",
    back: "Volver a BIM30",
  },
  en: {
    nav: "Examples",
    tag: "Sample projects",
    title: "Complete projects made with BIM30",
    lead: "Each example is a whole project made with the app through its API, with the same calls any AI can make: the drawings, the budget, the schedule and the documents. Everything downloads in one folder and the project opens in BIM30.",
    presentation: "Presentation",
    zip: "Download the folder (.zip)",
    back: "Back to BIM30",
  },
} satisfies Record<Lang, unknown>;
