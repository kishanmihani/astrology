import ServiceDetailPage from "../../components/ServiceDetailPage";
import { servicePages } from "../../data/service-pages";

export const metadata = {
  title: servicePages.astrology.metaTitle,
  description: servicePages.astrology.metaDescription,
};

export default function AstrologyPage() {
  return <ServiceDetailPage data={servicePages.astrology} />;
}
