import BlogPageClient from "../../components/BlogPageClient";
import { isAdminAuthenticated } from "../../lib/admin-auth";
import { readBlogs } from "../../lib/blog-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog | Pandit Krishna Sharma — Astrology, Vastu & Palmistry Insights",
  description:
    "Explore insights on Vedic astrology, Vastu Shastra, palm reading, and spiritual living by Pandit Krishna Sharma.",
};

export default async function BlogPage() {
  const authenticated = await isAdminAuthenticated();
  const initialBlogs = await readBlogs({ includeDrafts: authenticated });

  return (
    <BlogPageClient
      initialBlogs={initialBlogs}
      initialAuthenticated={authenticated}
    />
  );
}
