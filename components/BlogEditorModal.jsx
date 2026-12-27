"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Eye,
  Flower2,
  FolderOpen,
  ImagePlus,
  Pencil,
  Save,
  User,
  X,
} from "lucide-react";
import { blogCategories } from "../data/blogs";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getDateParts(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ""));
  if (!match) {
    return { day: "21", month: "Dec", year: "2026" };
  }
  const monthIdx = Number(match[2]) - 1;
  return {
    day: match[3],
    month: MONTH_NAMES[monthIdx] || "Dec",
    year: match[1],
  };
}

function buildInitialForm(initialPost) {
  if (!initialPost) {
    return {
      title: "",
      category: blogCategories[0],
      publishedDate: getTodayIso(),
      author: "Pandit Krishna Sharma",
      readTime: "5 min read",
      status: "published",
      bannerImage: "/services/astrology-hero-bg.jpg",
      secondaryImage: "/services/astrology-why-art.jpg",
      excerpt: "",
      tipsTitle: "Key Takeaways",
      tipsText: "",
      fullContentText: "",
    };
  }

  let publishedDate = initialPost.publishedDate;
  if (!publishedDate) {
    const mIdx = MONTH_NAMES.indexOf(initialPost.month);
    const mNum = mIdx >= 0 ? String(mIdx + 1).padStart(2, "0") : "12";
    const dNum = String(initialPost.day || "01").padStart(2, "0");
    publishedDate = `${initialPost.year || "2026"}-${mNum}-${dNum}`;
  }

  return {
    title: initialPost.title || "",
    category: initialPost.category || blogCategories[0],
    publishedDate,
    author: initialPost.author || "Pandit Krishna Sharma",
    readTime: initialPost.readTime || "5 min read",
    status: initialPost.status || "published",
    bannerImage: initialPost.bannerImage || "/services/astrology-hero-bg.jpg",
    secondaryImage: initialPost.secondaryImage || "/services/astrology-why-art.jpg",
    excerpt: initialPost.excerpt || "",
    tipsTitle: initialPost.tipsTitle || "Key Takeaways",
    tipsText: Array.isArray(initialPost.tips) ? initialPost.tips.join("\n") : "",
    fullContentText: Array.isArray(initialPost.fullContent)
      ? initialPost.fullContent.join("\n\n")
      : "",
  };
}

export default function BlogEditorModal({
  initialPost = null,
  initialMode = "edit",
  onClose,
  onSaved,
}) {
  const isEditing = Boolean(initialPost && (initialPost.id || initialPost.slug));
  const [form, setForm] = useState(() => buildInitialForm(initialPost));
  const [mode, setMode] = useState(initialMode); // "edit" | "preview"
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState("");
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleImageUpload(field, file) {
    if (!file) return;
    setError("");
    setUploadingField(field);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Image upload failed.");
      }
      updateField(field, data.url);
    } catch (err) {
      setError(err.message || "Could not upload image.");
    } finally {
      setUploadingField("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const payload = {
        title: form.title,
        category: form.category,
        publishedDate: form.publishedDate,
        author: form.author,
        readTime: form.readTime,
        status: form.status,
        bannerImage: form.bannerImage,
        secondaryImage: form.secondaryImage,
        excerpt: form.excerpt,
        tipsTitle: form.tipsTitle,
        tips: form.tipsText
          .split("\n")
          .map((t) => t.trim())
          .filter(Boolean),
        fullContent: form.fullContentText
          .split(/\n\s*\n|\n/)
          .map((p) => p.trim())
          .filter(Boolean),
      };

      const targetId = initialPost?.id || initialPost?.slug;
      const url = isEditing
        ? `/api/blogs/${encodeURIComponent(targetId)}`
        : "/api/blogs";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save blog post.");
      }

      onSaved(data.blog, isEditing ? "updated" : "created");
    } catch (err) {
      setError(err.message || "Could not save blog post.");
    } finally {
      setSaving(false);
    }
  }

  const previewDate = getDateParts(form.publishedDate);
  const previewTips = form.tipsText
    .split("\n")
    .map((t) => t.trim())
    .filter(Boolean);
  const previewParagraphs = form.fullContentText
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="blog-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
    >
      <div className="blog-modal">
        <div className="blog-modal-header">
          <div>
            <h2 id="blog-modal-title">
              {mode === "preview"
                ? "Blog Preview"
                : isEditing
                  ? "Edit Blog Post"
                  : "Add New Blog Post"}
            </h2>
            <p className="blog-modal-subtitle">
              {mode === "preview"
                ? "Live preview of how this article appears on the Blog page."
                : "Changes are saved directly to your MongoDB database."}
            </p>
          </div>
          <div className="blog-modal-header-actions">
            <div className="blog-modal-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "edit"}
                className={`blog-modal-tab${mode === "edit" ? " is-active" : ""}`}
                onClick={() => setMode("edit")}
              >
                <Pencil size={14} aria-hidden="true" />
                Edit
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "preview"}
                className={`blog-modal-tab${mode === "preview" ? " is-active" : ""}`}
                onClick={() => setMode("preview")}
              >
                <Eye size={14} aria-hidden="true" />
                Preview
              </button>
            </div>
            <button
              type="button"
              className="blog-modal-close"
              aria-label="Close modal"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {error && (
          <div className="blog-modal-error" role="alert">
            {error}
          </div>
        )}

        {mode === "preview" ? (
          <div className="blog-modal-preview-body">
            <article className="blog-card blog-card--preview">
              <header className="blog-card-header">
                <div className="blog-date-badge">
                  <span className="blog-date-day">{previewDate.day}</span>
                  <span className="blog-date-month">{previewDate.month}</span>
                  <span className="blog-date-year">{previewDate.year}</span>
                </div>
                <div className="blog-card-heading">
                  <div className="blog-card-title-row">
                    <h2 className="blog-card-title">
                      {form.title || "Untitled Blog Post"}
                    </h2>
                    {form.status === "draft" && (
                      <span className="blog-draft-badge">Draft</span>
                    )}
                  </div>
                  <div className="blog-card-meta">
                    <span>
                      <User size={14} aria-hidden="true" />
                      By {form.author || "Pandit Krishna Sharma"}
                    </span>
                    <span className="blog-meta-sep" aria-hidden="true">
                      |
                    </span>
                    <span>
                      <FolderOpen size={14} aria-hidden="true" />
                      {form.category}
                    </span>
                    <span className="blog-meta-sep" aria-hidden="true">
                      |
                    </span>
                    <span>
                      <Clock size={14} aria-hidden="true" />
                      {form.readTime || "5 min read"}
                    </span>
                  </div>
                </div>
              </header>

              {form.bannerImage && (
                <div className="blog-banner-wrap">
                  <img
                    src={form.bannerImage}
                    alt={form.title || "Blog banner"}
                    className="blog-banner-img"
                  />
                </div>
              )}

              <p className="blog-excerpt">
                {form.excerpt || "Your article summary will appear here."}
              </p>

              <div className="blog-tips-grid">
                <div className="blog-tips-box">
                  <div className="blog-tips-header">
                    <Flower2 size={18} aria-hidden="true" />
                    <h3>{form.tipsTitle || "Key Takeaways"}</h3>
                  </div>
                  <ul className="blog-tips-list">
                    {(previewTips.length > 0
                      ? previewTips
                      : ["Add bullet tips in the editor to display here."]
                    ).map((tip, index) => (
                      <li key={index}>
                        <span className="blog-tip-check" aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="blog-read-more-btn">
                    Read More <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>

                {form.secondaryImage && (
                  <div className="blog-secondary-img-wrap">
                    <img
                      src={form.secondaryImage}
                      alt={form.title || "Secondary image"}
                      className="blog-secondary-img"
                    />
                  </div>
                )}
              </div>

              {previewParagraphs.length > 0 && (
                <div className="blog-full-content">
                  {previewParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </article>

            <div className="blog-modal-footer">
              <button
                type="button"
                className="blog-btn-secondary"
                onClick={() => setMode("edit")}
              >
                <Pencil size={15} aria-hidden="true" />
                Back to Edit
              </button>
              <button
                type="button"
                className="blog-btn-primary"
                disabled={saving}
                onClick={handleSubmit}
              >
                <Save size={15} aria-hidden="true" />
                {saving
                  ? "Saving..."
                  : isEditing
                    ? "Save Changes"
                    : "Publish Blog"}
              </button>
            </div>
          </div>
        ) : (
          <form className="blog-modal-form" onSubmit={handleSubmit}>
            <div className="blog-form-grid">
              <label className="blog-form-field blog-form-field--full">
                <span>Blog Title *</span>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="e.g. Vastu Tips for a Happy and Prosperous Home"
                />
              </label>

              <label className="blog-form-field">
                <span>Category</span>
                <select
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                >
                  {blogCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              <label className="blog-form-field">
                <span>Publish Date</span>
                <input
                  type="date"
                  value={form.publishedDate}
                  onChange={(e) => updateField("publishedDate", e.target.value)}
                />
              </label>

              <label className="blog-form-field">
                <span>Author</span>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) => updateField("author", e.target.value)}
                />
              </label>

              <label className="blog-form-field">
                <span>Read Time</span>
                <input
                  type="text"
                  value={form.readTime}
                  onChange={(e) => updateField("readTime", e.target.value)}
                  placeholder="5 min read"
                />
              </label>

              <label className="blog-form-field">
                <span>Status</span>
                <select
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value)}
                >
                  <option value="published">Published (Public)</option>
                  <option value="draft">Draft (Logged-in Only)</option>
                </select>
              </label>

              <label className="blog-form-field">
                <span>Tips Box Heading</span>
                <input
                  type="text"
                  value={form.tipsTitle}
                  onChange={(e) => updateField("tipsTitle", e.target.value)}
                  placeholder="Top Vastu Tips"
                />
              </label>

              <div className="blog-form-field">
                <span>Banner Image</span>
                <div className="blog-image-input-row">
                  <input
                    type="text"
                    value={form.bannerImage}
                    onChange={(e) => updateField("bannerImage", e.target.value)}
                    placeholder="/vastuconsulaton.png"
                  />
                  <label className="blog-upload-btn">
                    <ImagePlus size={15} aria-hidden="true" />
                    {uploadingField === "bannerImage" ? "Uploading..." : "Upload"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      hidden
                      disabled={Boolean(uploadingField)}
                      onChange={(e) =>
                        handleImageUpload("bannerImage", e.target.files?.[0])
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="blog-form-field">
                <span>Secondary Side Image</span>
                <div className="blog-image-input-row">
                  <input
                    type="text"
                    value={form.secondaryImage}
                    onChange={(e) => updateField("secondaryImage", e.target.value)}
                    placeholder="/services/vastu-why-art.jpg"
                  />
                  <label className="blog-upload-btn">
                    <ImagePlus size={15} aria-hidden="true" />
                    {uploadingField === "secondaryImage" ? "Uploading..." : "Upload"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      hidden
                      disabled={Boolean(uploadingField)}
                      onChange={(e) =>
                        handleImageUpload("secondaryImage", e.target.files?.[0])
                      }
                    />
                  </label>
                </div>
              </div>

              <label className="blog-form-field blog-form-field--full">
                <span>Short Excerpt / Summary *</span>
                <textarea
                  rows={3}
                  required
                  value={form.excerpt}
                  onChange={(e) => updateField("excerpt", e.target.value)}
                  placeholder="Write a concise introduction for the blog card..."
                />
              </label>

              <label className="blog-form-field blog-form-field--full">
                <span>Checklist Tips (one per line)</span>
                <textarea
                  rows={4}
                  value={form.tipsText}
                  onChange={(e) => updateField("tipsText", e.target.value)}
                  placeholder={
                    "Keep the North-East corner clean and open.\nUse light colours in the home for positive energy."
                  }
                />
              </label>

              <label className="blog-form-field blog-form-field--full">
                <span>Full Article Content (separate paragraphs with a blank line)</span>
                <textarea
                  rows={6}
                  value={form.fullContentText}
                  onChange={(e) => updateField("fullContentText", e.target.value)}
                  placeholder="Write the full article paragraphs here..."
                />
              </label>
            </div>

            <div className="blog-modal-footer">
              <button
                type="button"
                className="blog-btn-secondary"
                onClick={() => setMode("preview")}
              >
                <Eye size={15} aria-hidden="true" />
                Preview
              </button>
              <div className="blog-modal-footer-right">
                <button
                  type="button"
                  className="blog-btn-ghost"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="blog-btn-primary"
                  disabled={saving}
                >
                  <Save size={15} aria-hidden="true" />
                  {saving
                    ? "Saving..."
                    : isEditing
                      ? "Save Changes"
                      : "Save Blog"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
