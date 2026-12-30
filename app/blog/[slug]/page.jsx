import { notFound } from "next/navigation";
import BlogPostDetailClient from "../../../components/BlogPostDetailClient";
import { isAdminAuthenticated } from "../../../lib/admin-auth";
import { readBlogs } from "../../../lib/blog-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const authenticated = await isAdminAuthenticated();
  const blogs = await readBlogs({ includeDrafts: authenticated });
  const post = blogs.find((item) => item.slug === decodedSlug);

  if (!post) {
    return { title: "Blog Not Found | Pandit Krishna Sharma" };
  }

  return {
    title: `${post.title} | Pandit Krishna Sharma`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const authenticated = await isAdminAuthenticated();
  const blogs = await readBlogs({ includeDrafts: authenticated });
  const post = blogs.find((item) => item.slug === decodedSlug);

  if (!post) {
    notFound();
  }

  const recentPosts = blogs.filter((item) => item.slug !== post.slug).slice(0, 4);

  return <BlogPostDetailClient post={post} recentPosts={recentPosts} />;
}
