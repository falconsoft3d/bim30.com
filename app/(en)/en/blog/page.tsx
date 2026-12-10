import { BlogPage, blogMeta } from "@/components/blog-page";

export const metadata = blogMeta("en");

export default function Page() {
  return <BlogPage lang="en" />;
}
