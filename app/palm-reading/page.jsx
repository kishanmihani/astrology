import ServiceDetailPage from "../../components/ServiceDetailPage";
import { servicePages } from "../../data/service-pages";

export const metadata = {
  title: servicePages["palm-reading"].metaTitle,
  description: servicePages["palm-reading"].metaDescription,
};

export default function PalmReadingPage() {
  return <ServiceDetailPage data={servicePages["palm-reading"]} />;
}
