import { notFound } from "next/navigation";
import { BlogPost, postMeta } from "@/components/blog-page";
import { POSTS, postOf } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug.en }));
}

export async function generateMetadata({ params }: PageProps<"/en/blog/[slug]">) {
  const { slug } = await params;
  const p = postOf("en", slug);
  return p ? postMeta("en", p) : {};
}

export default async function Page({ params }: PageProps<"/en/blog/[slug]">) {
  const { slug } = await params;
  const p = postOf("en", slug);
  if (!p) notFound();
  return <BlogPost lang="en" p={p} />;
}
