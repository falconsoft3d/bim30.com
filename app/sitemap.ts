import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/en", "/licencia", "/en/license", "/novedades", "/en/news", "/preguntas-frecuentes", "/en/faq", "/ejemplos", "/en/examples"].map((p) => ({ url: `https://www.bim30.com${p}`, lastModified: new Date() }));
}
