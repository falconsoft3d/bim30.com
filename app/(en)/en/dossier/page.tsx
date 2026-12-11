import { DossierPage, dossierMeta } from "@/components/dossier-page";

export const metadata = dossierMeta("en");

export default function Page() {
  return <DossierPage lang="en" />;
}
