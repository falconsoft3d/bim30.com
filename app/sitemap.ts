import type { MetadataRoute } from "next";
import { POSTS, postAlternates } from "@/lib/blog";
import { EXAMPLES, exampleAlternates } from "@/lib/example-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/en", "/licencia", "/en/license", "/novedades", "/en/news", "/preguntas-frecuentes", "/en/faq", "/ejemplos", "/en/examples", "/blog", "/en/blog", "/dossier", "/en/dossier"];
  for (const e of EXAMPLES) pages.push(...Object.values(exampleAlternates(e.slug)));
  for (const p of POSTS) pages.push(...Object.values(postAlternates(p)));
  return pages.map((p) => ({ url: `https://www.bim30.com${p}`, lastModified: new Date() }));
}
