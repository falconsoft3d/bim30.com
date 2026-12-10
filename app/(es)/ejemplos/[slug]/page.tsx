import { notFound } from "next/navigation";
import { ExampleDetail } from "@/components/example-detail";
import { EXAMPLES, exampleAlternates, exampleFile, exampleOf } from "@/lib/example-data";
import { pageMetadata } from "@/lib/example-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return EXAMPLES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ejemplos/[slug]">) {
  const { slug } = await params;
  const e = exampleOf(slug);
  if (!e) return {};
  const d = e.data.es;
  return pageMetadata("es", { title: d.name, description: e.text.es.summary, paths: exampleAlternates(slug), image: exampleFile(slug, "es", d.view3d) });
}

export default async function Page({ params }: PageProps<"/ejemplos/[slug]">) {
  const { slug } = await params;
  if (!exampleOf(slug)) notFound();
  return <ExampleDetail lang="es" slug={slug} />;
}
