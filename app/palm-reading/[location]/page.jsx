import { notFound } from "next/navigation";
import PalmReadingLocationPage from "../../../components/PalmReadingLocationPage";
import { palmReadingLocations } from "../../../data/palm-reading-locations";
import { safeReadLocationPageContent } from "../../../lib/page-content-store";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return palmReadingLocations.map((loc) => ({
    location: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { location: slug } = await params;
  const location = await safeReadLocationPageContent("palm-reading", slug);

  if (!location) {
    return {
      title: "Palm Reading Expert | Pandit Krishna Sharma",
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
  };
}

export default async function PalmReadingCityPage({ params }) {
  const { location: slug } = await params;
  const location = await safeReadLocationPageContent("palm-reading", slug);

  if (!location) {
    notFound();
  }

  return <PalmReadingLocationPage location={location} />;
}
