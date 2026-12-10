import { notFound } from "next/navigation";
import { BlogPost, postMeta } from "@/components/blog-page";
import { POSTS, postOf } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug.es }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = postOf("es", slug);
  return p ? postMeta("es", p) : {};
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = postOf("es", slug);
  if (!p) notFound();
  return <BlogPost lang="es" p={p} />;
}
