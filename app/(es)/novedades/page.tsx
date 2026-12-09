import { NewsPage, newsMeta } from "@/components/news-page";

export const metadata = newsMeta("es");

export default function Page() {
  return <NewsPage lang="es" />;
}
