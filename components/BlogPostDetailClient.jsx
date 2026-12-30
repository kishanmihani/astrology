"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarDays,
  Check,
  Clock,
  Flower2,
  FolderOpen,
  User,
} from "lucide-react";
import SiteContentProvider, { useSiteContent } from "./SiteContentProvider";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

function BlogPostDetailContent({ post, recentPosts }) {
  const siteContent = useSiteContent();

  return (
    <>
      <SiteHeader />
      <main className="blog-page">
        <section className="blog-hero">
          <div className="blog-hero-bg" aria-hidden="true" />
          <div className="blog-hero-inner">
            <div className="blog-hero-left">
              <div className="blog-detail-breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog">Blog</Link>
                <span aria-hidden="true">/</span>
                <span>{post.category}</span>
              </div>
              <h1 className="blog-detail-hero-title">{post.title}</h1>
              <p className="blog-hero-subtitle">
                By {post.author} · {post.dateDisplay} · {post.readTime}
              </p>
            </div>
            <div className="blog-hero-right">
              <div className="blog-hero-portrait-wrap">
                <img
                  src="/about-pandit-krishna.jpg"
                  alt={siteContent.brand.name}
                  className="blog-hero-portrait"
                />
              </div>
              <blockquote className="blog-hero-quote">
                <p>“Wisdom from the stars, clarity for your life.”</p>
                <footer>— {siteContent.brand.name}</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="blog-main">
          <div className="blog-layout">
            <div className="blog-posts-col">
              <article className="blog-card blog-detail-card">
                <div className="blog-detail-back-row">
                  <Link href="/blog" className="blog-back-link">
                    <ArrowLeft size={15} aria-hidden="true" />
                    Back to All Blogs
                  </Link>
                </div>

                <header className="blog-card-header">
                  <div className="blog-date-badge" aria-label={post.dateDisplay}>
                    <span className="blog-date-day">{post.day}</span>
                    <span className="blog-date-month">{post.month}</span>
                    <span className="blog-date-year">{post.year}</span>
                  </div>
                  <div className="blog-card-heading">
                    <h2 className="blog-card-title">{post.title}</h2>
                    <div className="blog-card-meta">
                      <span>
                        <User size={14} aria-hidden="true" />
                        By {post.author}
                      </span>
                      <span className="blog-meta-sep" aria-hidden="true">
                        |
                      </span>
                      <span>
                        <FolderOpen size={14} aria-hidden="true" />
                        {post.category}
                      </span>
                      <span className="blog-meta-sep" aria-hidden="true">
                        |
                      </span>
                      <span>
                        <Clock size={14} aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </header>

                <div className="blog-banner-wrap">
                  <img
                    src={post.bannerImage}
                    alt={post.bannerAlt || post.title}
                    className="blog-banner-img"
                  />
                </div>

                <p className="blog-excerpt">{post.excerpt}</p>

                {((post.tips && post.tips.length > 0) || post.secondaryImage) && (
                  <div className="blog-tips-grid">
                    {post.tips && post.tips.length > 0 && (
                      <div className="blog-tips-box">
                        <div className="blog-tips-header">
                          <Flower2 size={18} aria-hidden="true" />
                          <h3>{post.tipsTitle || "Key Insights & Remedies"}</h3>
                        </div>
                        <ul className="blog-tips-list">
                          {post.tips.map((tip) => (
                            <li key={tip}>
                              <span className="blog-tip-check" aria-hidden="true">
                                <Check size={12} strokeWidth={3} />
                              </span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {post.secondaryImage && (
                      <div className="blog-secondary-img-wrap">
                        <img
                          src={post.secondaryImage}
                          alt={post.secondaryAlt || post.title}
                          className="blog-secondary-img"
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="blog-full-content blog-detail-full-content">
                  {(post.fullContent || []).map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <div className="blog-article-cta">
                    <span>
                      Need personalized guidance on <strong>{post.category}</strong>?
                    </span>
                    <Link href="/contact" className="blog-article-cta-link">
                      Book a Consultation <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>

            <aside className="blog-sidebar" aria-label="Related blog posts">
              <div className="blog-widget">
                <div className="blog-widget-header">
                  <Calendar size={17} aria-hidden="true" />
                  <h3>Recent Posts</h3>
                </div>
                <div className="blog-recent-list">
                  {recentPosts.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${encodeURIComponent(item.slug)}`}
                      className="blog-recent-item"
                    >
                      <img
                        src={item.bannerImage}
                        alt={item.title}
                        className="blog-recent-thumb"
                      />
                      <div className="blog-recent-info">
                        <span className="blog-recent-title">{item.title}</span>
                        <span className="blog-recent-date">
                          <Calendar size={12} aria-hidden="true" />
                          {item.dateDisplay}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="blog-cta-card">
                <div className="blog-cta-overlay" aria-hidden="true" />
                <div className="blog-cta-inner">
                  <div className="blog-cta-icon" aria-hidden="true">
                    <CalendarDays size={32} />
                  </div>
                  <div className="blog-cta-copy">
                    <h3>Book Your Consultation Today</h3>
                    <p>Get expert guidance from {siteContent.brand.name}</p>
                    <Link href="/contact" className="blog-cta-btn">
                      Book Now <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function BlogPostDetailClient({ post, recentPosts }) {
  return (
    <SiteContentProvider>
      <BlogPostDetailContent post={post} recentPosts={recentPosts} />
    </SiteContentProvider>
  );
}
