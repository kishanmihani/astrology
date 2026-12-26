import { notFound } from "next/navigation";
import AstrologyLocationPage from "../../../components/AstrologyLocationPage";
import { astrologyLocations } from "../../../data/astrology-locations";
import { safeReadLocationPageContent } from "../../../lib/page-content-store";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return astrologyLocations.map((loc) => ({
    location: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { location: slug } = await params;
  const location = await safeReadLocationPageContent("astrology", slug);

  if (!location) {
    return {
      title: "Astrology Consultation | Pandit Krishna Sharma",
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
  };
}

export default async function AstrologyCityPage({ params }) {
  const { location: slug } = await params;
  const location = await safeReadLocationPageContent("astrology", slug);

  if (!location) {
    notFound();
  }

  return <AstrologyLocationPage location={location} />;
}
