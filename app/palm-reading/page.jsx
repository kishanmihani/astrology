import ServiceDetailPage from "../../components/ServiceDetailPage";
import { safeReadServicePageContent } from "../../lib/page-content-store";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const data = await safeReadServicePageContent("palm-reading");
  return {
    title: data.metaTitle,
    description: data.metaDescription,
  };
}

export default async function PalmReadingPage() {
  const data = await safeReadServicePageContent("palm-reading");
  return <ServiceDetailPage data={data} />;
}
