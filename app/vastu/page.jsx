import ServiceDetailPage from "../../components/ServiceDetailPage";
import { servicePages } from "../../data/service-pages";

export const metadata = {
  title: servicePages.vastu.metaTitle,
  description: servicePages.vastu.metaDescription,
};

export default function VastuPage() {
  return <ServiceDetailPage data={servicePages.vastu} />;
}
