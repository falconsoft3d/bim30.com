import { NewsPage, newsMeta } from "@/components/news-page";

export const metadata = newsMeta("en");

export default function Page() {
  return <NewsPage lang="en" />;
}
