"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Eye, Pencil, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import SeoSectionModal from "./SeoSectionModal";

export default function PageSeoSection() {
  const pathname = usePathname() || "/";
  const [sections, setSections] = useState([]);
  const [authenticated, setAuthenticated] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [modalState, setModalState] = useState(null); // { section, mode }
  const [deletingId, setDeletingId] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function loadSections(targetPath) {
    try {
      const res = await fetch(
        `/api/seo-sections?path=${encodeURIComponent(targetPath)}`,
        { cache: "no-store" },
      );
      if (!res.ok) return;
      const data = await res.json();
      setSections(Array.isArray(data.sections) ? data.sections : []);
      setAuthenticated(Boolean(data.authenticated));
    } catch {
      // Fail quietly on public pages
    } finally {
      setLoaded(true);
    }
  }

  useEffect(() => {
    setLoaded(false);
    loadSections(pathname);
  }, [pathname]);

  async function handleDelete(section) {
    if (!window.confirm(`Delete SEO section "${section.heading}"?`)) {
      return;
    }
    setError("");
    setNotice("");
    setDeletingId(section.id);
    try {
      const res = await fetch(
        `/api/seo-sections/${encodeURIComponent(section.id)}`,
        { method: "DELETE" },
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not delete SEO section.");
      }
      await loadSections(pathname);
      setNotice(`Deleted SEO section "${section.heading}".`);
    } catch (err) {
      setError(err.message || "Could not delete SEO section.");
    } finally {
      setDeletingId("");
    }
  }

  if (!loaded || (!authenticated && sections.length === 0)) {
    return null;
  }

  return (
    <section
      className="page-seo-section"
      aria-label="Additional information and guides"
    >
      <div className="page-seo-inner">
        {authenticated && (
          <div className="seo-admin-bar">
            <div className="seo-admin-bar-left">
              <span className="blog-admin-badge">
                <ShieldCheck size={14} aria-hidden="true" />
                SEO Content Manager
              </span>
              <span className="seo-admin-path">
                Page: <code>{pathname}</code> ({sections.length}{" "}
                {sections.length === 1 ? "section" : "sections"})
              </span>
            </div>
            <button
              type="button"
              className="blog-admin-add-btn"
              onClick={() => setModalState({ section: null, mode: "edit" })}
            >
              <Plus size={15} aria-hidden="true" />
              Add SEO Heading &amp; Paragraph
            </button>
          </div>
        )}

        {notice && (
          <div className="blog-notice blog-notice--success" role="status">
            <span>{notice}</span>
            <button
              type="button"
              aria-label="Dismiss notice"
              onClick={() => setNotice("")}
            >
              <X size={14} />
            </button>
          </div>
        )}

        {error && (
          <div className="blog-notice blog-notice--error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setError("")}
            >
              <X size={14} />
            </button>
          </div>
        )}

        {sections.length > 0 && (
          <div className="seo-cards-stack">
            {sections.map((section) => (
              <article key={section.id} className="seo-card">
                {authenticated && (
                  <div className="blog-card-admin-actions">
                    <div className="blog-card-status-wrap">
                      {section.status === "draft" ? (
                        <span className="blog-draft-badge">Draft</span>
                      ) : (
                        <span className="blog-published-badge">Published</span>
                      )}
                      <span className="seo-order-tag">Order #{section.order ?? 1}</span>
                    </div>
                    <div className="blog-card-action-btns">
                      <button
                        type="button"
                        className="blog-action-btn"
                        onClick={() =>
                          setModalState({ section, mode: "preview" })
                        }
                      >
                        <Eye size={14} aria-hidden="true" />
                        Preview
                      </button>
                      <button
                        type="button"
                        className="blog-action-btn"
                        onClick={() =>
                          setModalState({ section, mode: "edit" })
                        }
                      >
                        <Pencil size={14} aria-hidden="true" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="blog-action-btn blog-action-btn--danger"
                        disabled={deletingId === section.id}
                        onClick={() => handleDelete(section)}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        {deletingId === section.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                )}

                {section.eyebrow && (
                  <span className="seo-card-eyebrow">{section.eyebrow}</span>
                )}
                <h2 className="seo-card-heading">{section.heading}</h2>
                <div className="seo-card-paragraphs">
                  {(section.paragraphs || []).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {modalState && (
        <SeoSectionModal
          initialSection={modalState.section}
          defaultPagePath={pathname}
          initialMode={modalState.mode}
          onClose={() => setModalState(null)}
          onSaved={async (saved, action) => {
            setModalState(null);
            await loadSections(pathname);
            setNotice(
              action === "created"
                ? `Added SEO section "${saved.heading}".`
                : `Updated SEO section "${saved.heading}".`,
            );
          }}
        />
      )}
    </section>
  );
}
