import { notFound } from "next/navigation";
import VastuLocationPage from "../../../components/VastuLocationPage";
import { vastuLocations } from "../../../data/vastu-locations";
import { safeReadLocationPageContent } from "../../../lib/page-content-store";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return vastuLocations.map((loc) => ({
    location: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { location: slug } = await params;
  const location = await safeReadLocationPageContent("vastu", slug);

  if (!location) {
    return {
      title: "Vastu Consultation | Pandit Krishna Sharma",
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
  };
}

export default async function VastuCityPage({ params }) {
  const { location: slug } = await params;
  const location = await safeReadLocationPageContent("vastu", slug);

  if (!location) {
    notFound();
  }

  return <VastuLocationPage location={location} />;
}
