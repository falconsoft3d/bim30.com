import "../globals.css";
import { metaFor, Root } from "@/components/root";

export const metadata = metaFor("es");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root lang="es">{children}</Root>;
}
