"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, FolderOpen } from "lucide-react";
import { blogPosts as fallbackBlogPosts } from "../data/blogs";

export default function HomeBlogSection() {
  const [topBlogs, setTopBlogs] = useState(() => fallbackBlogPosts.slice(0, 3));

  useEffect(() => {
    let active = true;
    fetch("/api/blogs", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (!active || !data || !Array.isArray(data.blogs)) return;
        const published = data.blogs.filter((post) => post.status !== "draft");
        if (published.length > 0) {
          setTopBlogs(published.slice(0, 3));
        }
      })
      .catch(() => {
        // Keep fallback top 3 blogs on error
      });

    return () => {
      active = false;
    };
  }, []);

  if (topBlogs.length === 0) return null;

  return (
    <section id="blogs" className="home-blogs section-pad" aria-labelledby="home-blogs-title">
      <div className="section-heading">
        <span className="eyebrow">Our Blog</span>
        <h2 id="home-blogs-title" className="section-heading-title-h2">
          Latest Astrology &amp; Vastu Insights
        </h2>
        <p>
          Explore practical wisdom on Vedic astrology, Vastu Shastra, and spiritual living.
        </p>
      </div>

      <div className="home-blogs-grid">
        {topBlogs.map((post) => (
          <article key={post.id || post.slug} className="home-blog-card">
            <Link
              href={`/blog?post=${encodeURIComponent(post.slug)}`}
              className="home-blog-thumb-wrap"
            >
              <img
                src={post.bannerImage}
                alt={post.bannerAlt || post.title}
                className="home-blog-thumb"
              />
              <span className="home-blog-date-pill">
                <Calendar size={12} aria-hidden="true" />
                {post.dateDisplay}
              </span>
            </Link>

            <div className="home-blog-body">
              <div className="home-blog-meta">
                <span>
                  <FolderOpen size={13} aria-hidden="true" />
                  {post.category}
                </span>
                <span>
                  <Clock size={13} aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="home-blog-title">
                <Link href={`/blog?post=${encodeURIComponent(post.slug)}`}>
                  {post.title}
                </Link>
              </h3>

              <p className="home-blog-excerpt">{post.excerpt}</p>

              <Link
                href={`/blog?post=${encodeURIComponent(post.slug)}`}
                className="home-blog-read-link"
              >
                Read More <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="home-blogs-footer">
        <Link href="/blog" className="button button--gold home-blogs-all-btn">
          View All Blogs <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
