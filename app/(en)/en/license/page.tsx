import { LicensePage, licenseMeta } from "@/components/license-page";

export const metadata = licenseMeta("en");

export default function Page() {
  return <LicensePage lang="en" />;
}
