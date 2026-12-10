import type { Lang } from "@/lib/content";

/** Las obras de ejemplo: su página completa, la presentación y las descargas están en dmarlonstudio.com. */
export const EXAMPLES_PAGE: Record<Lang, string> = { es: "/ejemplos", en: "/en/examples" };
const SITE = "https://www.dmarlonstudio.com";

type Example = {
  slug: string;
  name: string;
  summary: string;
  facts: string[];
  stats: [string, string][];
  images: { src: string; alt: string }[];
  page: string;
  presentation: string;
  zip: string;
};

const casa = (lang: Lang): Example =>
  lang === "es"
    ? {
        slug: "casa-mediterranea",
        name: "Casa mediterránea de dos plantas",
        summary:
          "Una vivienda de dos plantas con tres dormitorios y tres baños, hecha entera con BIM30 por su API: diez láminas A3, la vista 3D, el presupuesto medido desde los planos (cada partida con su lámina resaltada), la programación, la memoria en Word y los cuadros en Excel.",
        facts: ["2 plantas", "3 dormitorios", "3 baños", "Porche, terraza y galería"],
        stats: [["132 m²", "construidos"], ["10", "planos"], ["73.721 €", "presupuesto"], ["122", "días laborables"]],
        images: [
          { src: "/ejemplos/casa-mediterranea/es/vista-3d.jpg", alt: "Vista 3D del modelo de la casa, con sus tejados a cuatro aguas" },
          { src: "/ejemplos/casa-mediterranea/es/plano-01.jpg", alt: "Lámina 01: planta baja, con su cajetín" },
          { src: "/ejemplos/casa-mediterranea/es/enlazado.jpg", alt: "La partida de fábrica de bloque: los muros que la miden, resaltados en naranja" },
        ],
        page: `${SITE}/ejemplos/casa-mediterranea`,
        presentation: `${SITE}/ejemplos/casa-mediterranea/presentacion`,
        zip: `${SITE}/ejemplos/casa-mediterranea/es/casa-mediterranea-es.zip`,
      }
    : {
        slug: "casa-mediterranea",
        name: "Two-storey Mediterranean house",
        summary:
          "A two-storey house with three bedrooms and three bathrooms, made entirely with BIM30 through its API: ten A3 sheets, the 3D view, the budget measured from the drawings (each item with its highlighted sheet), the schedule, the project description in Word and the tables in Excel.",
        facts: ["2 storeys", "3 bedrooms", "3 bathrooms", "Porch, terrace and service yard"],
        stats: [["132 m²", "built"], ["10", "drawings"], ["€73,721", "budget"], ["122", "working days"]],
        images: [
          { src: "/ejemplos/casa-mediterranea/en/vista-3d.jpg", alt: "3D view of the house model, with its hipped roofs" },
          { src: "/ejemplos/casa-mediterranea/en/plano-01.jpg", alt: "Sheet 01: ground floor, with its title block" },
          { src: "/ejemplos/casa-mediterranea/en/enlazado.jpg", alt: "The block masonry item: the walls that measure it, highlighted in orange" },
        ],
        page: `${SITE}/en/examples/casa-mediterranea`,
        presentation: `${SITE}/en/examples/casa-mediterranea/presentation`,
        zip: `${SITE}/ejemplos/casa-mediterranea/en/casa-mediterranea-en.zip`,
      };

export const examplesOf = (lang: Lang): Example[] => [casa(lang)];

export const EXAMPLES_TEXT = {
  es: {
    nav: "Ejemplos",
    tag: "Obras de ejemplo",
    title: "Obras completas hechas con BIM30",
    lead: "Cada ejemplo es una obra entera hecha con la app por su API, con las mismas llamadas que puede hacer cualquier IA: los planos, el presupuesto, la programación y los documentos. Se descarga todo en una carpeta y la obra se abre con BIM30.",
    open: "Ver la obra completa",
    presentation: "Presentación",
    zip: "Descargar la carpeta (.zip)",
    back: "Volver a BIM30",
  },
  en: {
    nav: "Examples",
    tag: "Sample projects",
    title: "Complete projects made with BIM30",
    lead: "Each example is a whole project made with the app through its API, with the same calls any AI can make: the drawings, the budget, the schedule and the documents. Everything downloads in one folder and the project opens in BIM30.",
    open: "See the full project",
    presentation: "Presentation",
    zip: "Download the folder (.zip)",
    back: "Back to BIM30",
  },
} satisfies Record<Lang, unknown>;
