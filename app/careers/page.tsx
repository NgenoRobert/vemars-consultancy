import { pageMetadata } from "@/lib/seo";
import { CareersSection } from "@/components/careers-section";

export const metadata = pageMetadata("/careers");

export default function CareersPage() {
  return <CareersSection />;
}
