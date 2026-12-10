import { FaqPage, faqMeta } from "@/components/faq-page";

export const metadata = faqMeta("en");

export default function Page() {
  return <FaqPage lang="en" />;
}
