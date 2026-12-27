import DashboardClient from "../../components/DashboardClient";
import { isAdminAuthenticated } from "../../lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | Pandit Krishna Sharma",
  description:
    "Manage website bookings, users, services, locations, testimonials, and content from the Admin Dashboard.",
};

export default async function DashboardPage() {
  const authenticated = await isAdminAuthenticated();
  return <DashboardClient initialAuthenticated={authenticated} />;
}
