"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CalendarDays,
  Check,
  Clock,
  Eye,
  Flower2,
  FolderOpen,
  LayoutGrid,
  Pencil,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  User,
  X,
} from "lucide-react";
import SiteContentProvider, { useSiteContent } from "./SiteContentProvider";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import BlogEditorModal from "./BlogEditorModal";
import { blogCategories, blogPosts as fallbackBlogPosts } from "../data/blogs";

function BlogPageContent({ initialBlogs, initialAuthenticated }) {
  const siteContent = useSiteContent();
  const [blogs, setBlogs] = useState(
    initialBlogs && initialBlogs.length > 0 ? initialBlogs : fallbackBlogPosts,
  );
  const [authenticated, setAuthenticated] = useState(Boolean(initialAuthenticated));
  const [selectedSlug, setSelectedSlug] = useState(
    (initialBlogs && initialBlogs[0]?.slug) || fallbackBlogPosts[0].slug,
  );
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedSlug, setExpandedSlug] = useState(null);
  const [modalState, setModalState] = useState(null); // { post, mode }
  const [deletingId, setDeletingId] = useState("");
  const [statusNotice, setStatusNotice] = useState("");
  const [actionError, setActionError] = useState("");
  const articleTopRef = useRef(null);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const requestedPost = params.get("post");
    if (requestedPost) {
      setSelectedSlug(requestedPost);
      setExpandedSlug(requestedPost);
    }

    fetch("/api/blogs", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.blogs) && data.blogs.length > 0) {
          setBlogs(data.blogs);
          if (
            requestedPost &&
            data.blogs.some((item) => item.slug === requestedPost)
          ) {
            setSelectedSlug(requestedPost);
            setExpandedSlug(requestedPost);
          }
        }
        setAuthenticated(Boolean(data.authenticated));
      })
      .catch(() => {
        // Keep initial SSR data on transient error
      });

    return () => {
      active = false;
    };
  }, []);

  const recentBlogs = useMemo(() => {
    if (blogs.length <= 3) return blogs;
    const others = blogs.filter((b) => b.slug !== selectedSlug);
    return (others.length >= 3 ? others : blogs).slice(0, 3);
  }, [blogs, selectedSlug]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of blogCategories) {
      counts[cat] = blogs.filter((post) => post.category === cat).length;
    }
    return counts;
  }, [blogs]);

  const filteredPosts = useMemo(() => {
    const query = activeSearch.trim().toLowerCase();
    return blogs.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        (Array.isArray(post.tips) &&
          post.tips.some((tip) => tip.toLowerCase().includes(query)))
      );
    });
  }, [blogs, activeCategory, activeSearch]);

  const isFiltered = activeCategory !== "All" || activeSearch.trim() !== "";

  const displayedPosts = useMemo(() => {
    if (isFiltered) {
      return filteredPosts;
    }
    const found = blogs.find((p) => p.slug === selectedSlug);
    return found ? [found] : blogs.length > 0 ? [blogs[0]] : [];
  }, [blogs, filteredPosts, isFiltered, selectedSlug]);

  function scrollToArticles() {
    if (articleTopRef.current) {
      articleTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setActiveSearch(searchInput);
    scrollToArticles();
  }

  function handleSelectCategory(category) {
    setActiveCategory((prev) => (prev === category ? "All" : category));
    scrollToArticles();
  }

  function handleSelectRecentBlog(slug) {
    setActiveCategory("All");
    setActiveSearch("");
    setSearchInput("");
    setSelectedSlug(slug);
    setExpandedSlug(slug);
    scrollToArticles();
  }

  function handleResetFilters() {
    setActiveCategory("All");
    setActiveSearch("");
    setSearchInput("");
    if (blogs[0]) {
      setSelectedSlug(blogs[0].slug);
    }
  }

  async function refreshBlogs(selectSlug) {
    const res = await fetch("/api/blogs", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.blogs)) {
      setBlogs(data.blogs);
      if (selectSlug) {
        setSelectedSlug(selectSlug);
      } else if (data.blogs[0]) {
        setSelectedSlug(data.blogs[0].slug);
      }
    }
    setAuthenticated(Boolean(data.authenticated));
  }

  async function handleDeletePost(post) {
    const targetId = post.id || post.slug;
    const confirmed = window.confirm(
      `Delete "${post.title}"? This action cannot be undone.`,
    );
    if (!confirmed) return;

    setActionError("");
    setStatusNotice("");
    setDeletingId(targetId);

    try {
      const res = await fetch(`/api/blogs/${encodeURIComponent(targetId)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not delete blog post.");
      }
      await refreshBlogs();
      setStatusNotice(`Deleted "${post.title}".`);
    } catch (err) {
      setActionError(err.message || "Could not delete blog post.");
    } finally {
      setDeletingId("");
    }
  }

  async function handleModalSaved(savedBlog, action) {
    setModalState(null);
    setActionError("");
    await refreshBlogs(savedBlog?.slug);
    setActiveCategory("All");
    setActiveSearch("");
    setSearchInput("");
    setExpandedSlug(savedBlog?.slug || null);
    setStatusNotice(
      action === "created"
        ? `Published "${savedBlog?.title || "new blog"}".`
        : `Updated "${savedBlog?.title || "blog"}".`,
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="blog-page">
        {/* Hero Banner */}
        <section className="blog-hero" aria-labelledby="blog-hero-title">
          <div className="blog-hero-bg" aria-hidden="true" />
          <div className="blog-hero-inner">
            <div className="blog-hero-copy">
              <h1 id="blog-hero-title" className="blog-hero-title">
                Our Blog
              </h1>
              <p className="blog-hero-subtitle">
                Explore insights on astrology, Vastu, and spiritual life for a
                better tomorrow.
              </p>
            </div>

            <div className="blog-hero-right">
              <div className="blog-hero-portrait-wrap">
                <img
                  src={siteContent.images.about.src}
                  alt={siteContent.brand.name}
                  className="blog-hero-portrait"
                />
              </div>
              <blockquote className="blog-hero-quote">
                <p>“Knowledge brings peace and positivity.”</p>
                <footer>– {siteContent.brand.name}</footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Main 2-Column Content */}
        <section className="blog-main" ref={articleTopRef}>
          {authenticated && (
            <div className="blog-admin-bar">
              <div className="blog-admin-bar-left">
                <span className="blog-admin-badge">
                  <ShieldCheck size={15} aria-hidden="true" />
                  Logged in as Admin
                </span>
                <span className="blog-admin-count">
                  {blogs.length} {blogs.length === 1 ? "article" : "articles"} in database
                </span>
              </div>
              <div className="blog-admin-bar-actions">
                <button
                  type="button"
                  className="blog-admin-add-btn"
                  onClick={() => setModalState({ post: null, mode: "edit" })}
                >
                  <Plus size={16} aria-hidden="true" />
                  Add New Blog
                </button>
                <a href="/admin" className="blog-admin-portal-link">
                  <Settings size={15} aria-hidden="true" />
                  Admin Panel
                </a>
              </div>
            </div>
          )}

          {statusNotice && (
            <div className="blog-notice blog-notice--success" role="status">
              <span>{statusNotice}</span>
              <button
                type="button"
                aria-label="Dismiss notice"
                onClick={() => setStatusNotice("")}
              >
                <X size={14} />
              </button>
            </div>
          )}

          {actionError && (
            <div className="blog-notice blog-notice--error" role="alert">
              <span>{actionError}</span>
              <button
                type="button"
                aria-label="Dismiss error"
                onClick={() => setActionError("")}
              >
                <X size={14} />
              </button>
            </div>
          )}

          <div className="blog-layout">
            {/* Left Column: Featured / Filtered Articles */}
            <div className="blog-articles-col">
              {isFiltered && (
                <div className="blog-filter-bar">
                  <p className="blog-filter-status">
                    Showing <strong>{displayedPosts.length}</strong>{" "}
                    {displayedPosts.length === 1 ? "article" : "articles"}
                    {activeCategory !== "All" && (
                      <>
                        {" "}
                        in <span>{activeCategory}</span>
                      </>
                    )}
                    {activeSearch.trim() && (
                      <>
                        {" "}
                        matching “<span>{activeSearch.trim()}</span>”
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    className="blog-filter-reset"
                    onClick={handleResetFilters}
                  >
                    <X size={14} aria-hidden="true" />
                    Clear filters
                  </button>
                </div>
              )}

              {displayedPosts.length === 0 ? (
                <div className="blog-empty-card">
                  <h2>No matching articles found</h2>
                  <p>
                    Try searching with a different keyword or browse all
                    astrology, Vastu, and palmistry articles.
                  </p>
                  <button
                    type="button"
                    className="blog-read-more-btn"
                    onClick={handleResetFilters}
                  >
                    View All Articles <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                displayedPosts.map((post) => {
                  const isExpanded = expandedSlug === post.slug;
                  const postId = post.id || post.slug;
                  return (
                    <article key={postId} className="blog-card">
                      {/* Logged-in Admin Actions Row */}
                      {authenticated && (
                        <div className="blog-card-admin-actions">
                          <div className="blog-card-status-wrap">
                            {post.status === "draft" ? (
                              <span className="blog-draft-badge">Draft</span>
                            ) : (
                              <span className="blog-published-badge">Published</span>
                            )}
                          </div>
                          <div className="blog-card-action-btns">
                            <button
                              type="button"
                              className="blog-action-btn"
                              onClick={() =>
                                setModalState({ post, mode: "preview" })
                              }
                            >
                              <Eye size={14} aria-hidden="true" />
                              Preview
                            </button>
                            <button
                              type="button"
                              className="blog-action-btn"
                              onClick={() =>
                                setModalState({ post, mode: "edit" })
                              }
                            >
                              <Pencil size={14} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              className="blog-action-btn blog-action-btn--danger"
                              disabled={deletingId === postId}
                              onClick={() => handleDeletePost(post)}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                              {deletingId === postId ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Article Header with Date Badge */}
                      <header className="blog-card-header">
                        <div className="blog-date-badge" aria-label={post.dateDisplay}>
                          <span className="blog-date-day">{post.day}</span>
                          <span className="blog-date-month">{post.month}</span>
                          <span className="blog-date-year">{post.year}</span>
                        </div>
                        <div className="blog-card-heading">
                          <h2 className="blog-card-title">
                            <Link href={`/blog/${encodeURIComponent(post.slug)}`}>
                              {post.title}
                            </Link>
                          </h2>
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

                      {/* Featured Banner Image */}
                      <Link
                        href={`/blog/${encodeURIComponent(post.slug)}`}
                        className="blog-banner-wrap blog-banner-link"
                      >
                        <img
                          src={post.bannerImage}
                          alt={post.bannerAlt || post.title}
                          className="blog-banner-img"
                        />
                      </Link>

                      {/* Excerpt */}
                      <p className="blog-excerpt">{post.excerpt}</p>

                      {/* Tips Box + Secondary Image Grid */}
                      <div className="blog-tips-grid">
                        <div className="blog-tips-box">
                          <div className="blog-tips-header">
                            <Flower2 size={18} aria-hidden="true" />
                            <h3>{post.tipsTitle}</h3>
                          </div>
                          <ul className="blog-tips-list">
                            {(post.tips || []).map((tip) => (
                              <li key={tip}>
                                <span className="blog-tip-check" aria-hidden="true">
                                  <Check size={12} strokeWidth={3} />
                                </span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={`/blog/${encodeURIComponent(post.slug)}`}
                            className="blog-read-more-btn"
                          >
                            Read More
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="blog-secondary-img-wrap">
                          <img
                            src={post.secondaryImage}
                            alt={post.secondaryAlt || post.title}
                            className="blog-secondary-img"
                          />
                        </div>
                      </div>

                      {/* Expanded Full Article Content */}
                      {isExpanded && (
                        <div className="blog-full-content">
                          {(post.fullContent || []).map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                          <div className="blog-article-cta">
                            <span>
                              Need personalized guidance on{" "}
                              <strong>{post.category}</strong>?
                            </span>
                            <a href="/#contact" className="blog-article-cta-link">
                              Book a Consultation <ArrowRight size={14} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>

            {/* Right Column: Sidebar */}
            <aside className="blog-sidebar" aria-label="Blog sidebar">
              {/* Search Box */}
              <form className="blog-search-form" onSubmit={handleSearchSubmit}>
                <label htmlFor="blog-search-input" className="sr-only">
                  Search Blogs
                </label>
                <input
                  id="blog-search-input"
                  type="search"
                  placeholder="Search Blogs..."
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    if (e.target.value === "") {
                      setActiveSearch("");
                    }
                  }}
                />
                <button type="submit" aria-label="Search blogs">
                  <Search size={18} aria-hidden="true" />
                </button>
              </form>

              {/* Recent Blogs */}
              <div className="blog-widget">
                <div className="blog-widget-header">
                  <Flower2 size={17} aria-hidden="true" />
                  <h3>Recent Blogs</h3>
                </div>
                <div className="blog-recent-list">
                  {recentBlogs.map((item) => {
                    const isCurrent =
                      !isFiltered && selectedSlug === item.slug;
                    return (
                      <button
                        key={item.id || item.slug}
                        type="button"
                        className={`blog-recent-item${
                          isCurrent ? " blog-recent-item--active" : ""
                        }`}
                        onClick={() => handleSelectRecentBlog(item.slug)}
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
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Categories */}
              <div className="blog-widget">
                <div className="blog-widget-header">
                  <LayoutGrid size={17} aria-hidden="true" />
                  <h3>Categories</h3>
                </div>
                <ul className="blog-category-list">
                  {blogCategories.map((category) => {
                    const isSelected = activeCategory === category;
                    return (
                      <li key={category}>
                        <button
                          type="button"
                          className={`blog-category-btn${
                            isSelected ? " blog-category-btn--active" : ""
                          }`}
                          onClick={() => handleSelectCategory(category)}
                        >
                          <span className="blog-category-name">
                            <ArrowRight size={13} aria-hidden="true" />
                            {category} ({categoryCounts[category] || 0})
                          </span>
                          <ArrowRight
                            size={14}
                            className="blog-category-arrow"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Book Your Consultation Today Card */}
              <div className="blog-cta-card">
                <div className="blog-cta-overlay" aria-hidden="true" />
                <div className="blog-cta-inner">
                  <div className="blog-cta-icon" aria-hidden="true">
                    <CalendarDays size={32} />
                  </div>
                  <div className="blog-cta-copy">
                    <h3>Book Your Consultation Today</h3>
                    <p>Get expert guidance from {siteContent.brand.name}</p>
                    <a href="/#contact" className="blog-cta-btn">
                      Book Now <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {modalState && (
        <BlogEditorModal
          initialPost={modalState.post}
          initialMode={modalState.mode}
          onClose={() => setModalState(null)}
          onSaved={handleModalSaved}
        />
      )}

      <SiteFooter />
    </>
  );
}

export default function BlogPageClient({ initialBlogs, initialAuthenticated }) {
  return (
    <SiteContentProvider>
      <BlogPageContent
        initialBlogs={initialBlogs}
        initialAuthenticated={initialAuthenticated}
      />
    </SiteContentProvider>
  );
}
