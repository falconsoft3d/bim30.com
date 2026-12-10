import { BlogPage, blogMeta } from "@/components/blog-page";

export const metadata = blogMeta("es");

export default function Page() {
  return <BlogPage lang="es" />;
}
