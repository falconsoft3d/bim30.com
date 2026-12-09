import "../globals.css";
import { metaFor, Root } from "@/components/root";

export const metadata = metaFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root lang="en">{children}</Root>;
}
