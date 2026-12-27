"use client";

import { useState } from "react";
import { Eye, Pencil, Save, X } from "lucide-react";

function buildInitialForm(initialSection, defaultPagePath) {
  if (!initialSection) {
    return {
      pagePath: defaultPagePath || "/",
      eyebrow: "",
      heading: "",
      paragraphsText: "",
      order: 1,
      status: "published",
    };
  }

  return {
    pagePath: initialSection.pagePath || defaultPagePath || "/",
    eyebrow: initialSection.eyebrow || "",
    heading: initialSection.heading || "",
    paragraphsText: Array.isArray(initialSection.paragraphs)
      ? initialSection.paragraphs.join("\n\n")
      : "",
    order: Number.isFinite(Number(initialSection.order))
      ? Number(initialSection.order)
      : 1,
    status: initialSection.status === "draft" ? "draft" : "published",
  };
}

export default function SeoSectionModal({
  initialSection = null,
  defaultPagePath = "/",
  allowPathEdit = false,
  initialMode = "edit",
  onClose,
  onSaved,
}) {
  const isEditing = Boolean(initialSection && initialSection.id);
  const [form, setForm] = useState(() =>
    buildInitialForm(initialSection, defaultPagePath),
  );
  const [mode, setMode] = useState(initialMode); // "edit" | "preview"
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const payload = {
        pagePath: form.pagePath,
        eyebrow: form.eyebrow,
        heading: form.heading,
        paragraphs: form.paragraphsText
          .split(/\n\s*\n|\n/)
          .map((p) => p.trim())
          .filter(Boolean),
        order: Number(form.order) || 1,
        status: form.status,
      };

      const url = isEditing
        ? `/api/seo-sections/${encodeURIComponent(initialSection.id)}`
        : "/api/seo-sections";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save SEO section.");
      }

      onSaved(data.section, isEditing ? "updated" : "created");
    } catch (err) {
      setError(err.message || "Could not save SEO section.");
    } finally {
      setSaving(false);
    }
  }

  const previewParagraphs = form.paragraphsText
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="blog-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seo-modal-title"
    >
      <div className="blog-modal">
        <div className="blog-modal-header">
          <div>
            <h2 id="seo-modal-title">
              {mode === "preview"
                ? "SEO Content Preview"
                : isEditing
                  ? "Edit SEO Section"
                  : "Add SEO Section"}
            </h2>
            <p className="blog-modal-subtitle">
              {mode === "preview"
                ? `Live preview for page: ${form.pagePath || "/"}`
                : `Add or update SEO heading and paragraphs for ${form.pagePath || "/"}.`}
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
            <div className="seo-card seo-card--preview">
              {form.status === "draft" && (
                <span className="blog-draft-badge">Draft</span>
              )}
              {form.eyebrow && (
                <span className="seo-card-eyebrow">{form.eyebrow}</span>
              )}
              <h2 className="seo-card-heading">
                {form.heading || "Your SEO Heading Here"}
              </h2>
              <div className="seo-card-paragraphs">
                {(previewParagraphs.length > 0
                  ? previewParagraphs
                  : ["Your SEO paragraph content will appear here."]
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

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
                    : "Publish SEO Section"}
              </button>
            </div>
          </div>
        ) : (
          <form className="blog-modal-form" onSubmit={handleSubmit}>
            <div className="blog-form-grid">
              <label className="blog-form-field">
                <span>Page Path</span>
                <input
                  type="text"
                  value={form.pagePath}
                  readOnly={!allowPathEdit}
                  onChange={(e) => updateField("pagePath", e.target.value)}
                  placeholder="/ or /about or /astrology/noida"
                />
              </label>

              <label className="blog-form-field">
                <span>Eyebrow / Tag (optional)</span>
                <input
                  type="text"
                  value={form.eyebrow}
                  onChange={(e) => updateField("eyebrow", e.target.value)}
                  placeholder="e.g. Vedic Astrology Guide"
                />
              </label>

              <label className="blog-form-field blog-form-field--full">
                <span>SEO Heading *</span>
                <input
                  type="text"
                  required
                  value={form.heading}
                  onChange={(e) => updateField("heading", e.target.value)}
                  placeholder="e.g. Trusted Astrology & Vastu Consultation Services"
                />
              </label>

              <label className="blog-form-field blog-form-field--full">
                <span>SEO Paragraphs * (separate paragraphs with a blank line)</span>
                <textarea
                  rows={6}
                  required
                  value={form.paragraphsText}
                  onChange={(e) => updateField("paragraphsText", e.target.value)}
                  placeholder="Write keyword-rich, helpful paragraphs for this page..."
                />
              </label>

              <label className="blog-form-field">
                <span>Display Order</span>
                <input
                  type="number"
                  min={1}
                  value={form.order}
                  onChange={(e) => updateField("order", e.target.value)}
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
                      : "Save SEO Section"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
