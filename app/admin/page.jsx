"use client";

import { useEffect, useMemo, useState } from "react";
import { adminUi } from "../../data/content";
import AdminVisualEditor from "../../components/AdminVisualEditor";
import BlogEditorModal from "../../components/BlogEditorModal";
import SeoSectionModal from "../../components/SeoSectionModal";

const PAGE_TABS = [
  { id: "site", label: "Home & Site" },
  { id: "blogs", label: "Blog Posts" },
  { id: "seo", label: "SEO Sections" },
  { id: "service:astrology", label: "Astrology Page" },
  { id: "service:vastu", label: "Vastu Page" },
  { id: "service:palm-reading", label: "Palm Reading Page" },
  { id: "location:astrology", label: "Astrology Locations" },
  { id: "location:vastu", label: "Vastu Locations" },
  { id: "location:palm-reading", label: "Palm Reading Locations" },
];

const initialSection = adminUi.sections[0].key;

export default function AdminPage() {
  const [status, setStatus] = useState("checking");
  const [siteContent, setSiteContent] = useState(null);
  const [pagesMeta, setPagesMeta] = useState(null);
  const [activeTab, setActiveTab] = useState("site");
  const [section, setSection] = useState(initialSection);
  const [selectedCity, setSelectedCity] = useState("noida");
  const [pageData, setPageData] = useState(null);
  const [loadingTarget, setLoadingTarget] = useState(false);
  const [editorMode, setEditorMode] = useState("form"); // "form" | "json"
  const [jsonDraft, setJsonDraft] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [blogsList, setBlogsList] = useState([]);
  const [blogModalState, setBlogModalState] = useState(null);
  const [blogDeletingId, setBlogDeletingId] = useState("");
  const [seoList, setSeoList] = useState([]);
  const [seoModalState, setSeoModalState] = useState(null);
  const [seoDeletingId, setSeoDeletingId] = useState("");

  const activeCities = useMemo(() => {
    if (!pagesMeta || !activeTab.startsWith("location:")) return [];
    const service = activeTab.split(":")[1];
    return pagesMeta.locations?.[service] || [];
  }, [pagesMeta, activeTab]);

  const previewHref = useMemo(() => {
    if (activeTab === "site") return "/";
    if (activeTab === "blogs") return "/blog";
    if (activeTab === "seo") return "/";
    if (activeTab.startsWith("service:")) return `/${activeTab.split(":")[1]}`;
    if (activeTab.startsWith("location:")) {
      const service = activeTab.split(":")[1];
      return `/${service}/${selectedCity}`;
    }
    return "/";
  }, [activeTab, selectedCity]);

  const activeTitle = useMemo(() => {
    if (activeTab === "site") {
      return adminUi.sections.find((item) => item.key === section)?.label || "Home & Site";
    }
    if (activeTab.startsWith("service:")) {
      return PAGE_TABS.find((t) => t.id === activeTab)?.label || "Service Page";
    }
    if (activeTab.startsWith("location:")) {
      const serviceLabel = PAGE_TABS.find((t) => t.id === activeTab)?.label || "Location Page";
      const cityName =
        activeCities.find((c) => c.slug === selectedCity)?.name || selectedCity;
      return `${serviceLabel} — ${cityName}`;
    }
    return "Website Content";
  }, [activeTab, section, selectedCity, activeCities]);

  async function bootstrapAdmin() {
    const [contentRes, pagesRes] = await Promise.all([
      fetch("/api/admin/content", { cache: "no-store" }),
      fetch("/api/admin/pages", { cache: "no-store" }),
    ]);

    if (contentRes.status === 401 || pagesRes.status === 401) {
      setStatus("signedOut");
      return;
    }

    if (!contentRes.ok || !pagesRes.ok) {
      throw new Error(adminUi.errors.sessionFailed);
    }

    const [{ content }, { pages }] = await Promise.all([
      contentRes.json(),
      pagesRes.json(),
    ]);

    setSiteContent(content);
    setPagesMeta(pages);
    setJsonDraft(JSON.stringify(content[initialSection], null, 2));
    setStatus("signedIn");
  }

  useEffect(() => {
    let active = true;
    bootstrapAdmin().catch((loadError) => {
      if (active) {
        setError(loadError.message || adminUi.errors.sessionFailed);
        setStatus("error");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function fetchTargetPage(tab, citySlug) {
    setLoadingTarget(true);
    setError("");
    setSaved(false);
    try {
      let url = "";
      if (tab.startsWith("service:")) {
        const slug = tab.split(":")[1];
        url = `/api/admin/pages?type=service&slug=${encodeURIComponent(slug)}`;
      } else if (tab.startsWith("location:")) {
        const service = tab.split(":")[1];
        url = `/api/admin/pages?type=location&service=${encodeURIComponent(
          service,
        )}&slug=${encodeURIComponent(citySlug)}`;
      }
      const response = await fetch(url, { cache: "no-store" });
      if (response.status === 401) {
        setStatus("signedOut");
        return;
      }
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || adminUi.errors.loadFailed);
      }
      setPageData(result.data);
      setJsonDraft(JSON.stringify(result.data, null, 2));
    } catch (loadError) {
      setError(loadError.message || adminUi.errors.loadFailed);
    } finally {
      setLoadingTarget(false);
    }
  }

  async function fetchBlogsForAdmin() {
    setLoadingTarget(true);
    setError("");
    try {
      const res = await fetch("/api/blogs", { cache: "no-store" });
      if (!res.ok) throw new Error("Could not load blogs.");
      const data = await res.json();
      setBlogsList(Array.isArray(data.blogs) ? data.blogs : []);
    } catch (err) {
      setError(err.message || "Could not load blogs.");
    } finally {
      setLoadingTarget(false);
    }
  }

  async function fetchSeoForAdmin() {
    setLoadingTarget(true);
    setError("");
    try {
      const res = await fetch("/api/seo-sections?path=all", { cache: "no-store" });
      if (!res.ok) throw new Error("Could not load SEO sections.");
      const data = await res.json();
      setSeoList(Array.isArray(data.sections) ? data.sections : []);
    } catch (err) {
      setError(err.message || "Could not load SEO sections.");
    } finally {
      setLoadingTarget(false);
    }
  }

  function handleTabChange(nextTab) {
    setActiveTab(nextTab);
    setSaved(false);
    setError("");

    if (nextTab === "site") {
      setPageData(null);
      if (siteContent) {
        setJsonDraft(JSON.stringify(siteContent[section], null, 2));
      }
      return;
    }

    if (nextTab === "blogs") {
      fetchBlogsForAdmin();
      return;
    }

    if (nextTab === "seo") {
      fetchSeoForAdmin();
      return;
    }

    if (nextTab.startsWith("location:")) {
      const service = nextTab.split(":")[1];
      const list = pagesMeta?.locations?.[service] || [];
      const fallbackCity = list.some((c) => c.slug === selectedCity)
        ? selectedCity
        : list[0]?.slug || "noida";
      setSelectedCity(fallbackCity);
      fetchTargetPage(nextTab, fallbackCity);
      return;
    }

    fetchTargetPage(nextTab, selectedCity);
  }

  function handleCityChange(event) {
    const nextCity = event.target.value;
    setSelectedCity(nextCity);
    fetchTargetPage(activeTab, nextCity);
  }

  function handleSectionChange(event) {
    const nextSection = event.target.value;
    setSection(nextSection);
    if (siteContent) {
      setJsonDraft(JSON.stringify(siteContent[nextSection], null, 2));
    }
    setSaved(false);
    setError("");
  }

  function handleVisualChange(nextValue) {
    setSaved(false);
    if (activeTab === "site") {
      setSiteContent((prev) => ({ ...prev, [section]: nextValue }));
    } else {
      setPageData(nextValue);
    }
    setJsonDraft(JSON.stringify(nextValue, null, 2));
  }

  function handleToggleMode(nextMode) {
    if (nextMode === "form" && editorMode === "json") {
      try {
        const parsed = JSON.parse(jsonDraft);
        if (activeTab === "site") {
          setSiteContent((prev) => ({ ...prev, [section]: parsed }));
        } else {
          setPageData(parsed);
        }
        setError("");
      } catch {
        setError(adminUi.errors.invalidJson);
        return;
      }
    } else if (nextMode === "json" && editorMode === "form") {
      const current = activeTab === "site" ? siteContent?.[section] : pageData;
      if (current !== undefined && current !== null) {
        setJsonDraft(JSON.stringify(current, null, 2));
      }
    }
    setEditorMode(nextMode);
  }

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || adminUi.errors.loginFailed);
      }

      setPassword("");
      await bootstrapAdmin();
    } catch (loginError) {
      setError(loginError.message || adminUi.errors.loginFailed);
    }
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setSaved(false);

    let payloadValue;
    if (editorMode === "json") {
      try {
        payloadValue = JSON.parse(jsonDraft);
      } catch {
        setError(adminUi.errors.invalidJson);
        return;
      }
    } else {
      payloadValue = activeTab === "site" ? siteContent?.[section] : pageData;
    }

    setSaving(true);
    try {
      if (activeTab === "site") {
        const response = await fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section, value: payloadValue }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || adminUi.errors.saveFailed);
        }
        setSiteContent(result.content);
        setJsonDraft(JSON.stringify(result.content[section], null, 2));
      } else {
        const isService = activeTab.startsWith("service:");
        const body = isService
          ? { type: "service", slug: activeTab.split(":")[1], data: payloadValue }
          : {
              type: "location",
              service: activeTab.split(":")[1],
              slug: selectedCity,
              data: payloadValue,
            };

        const response = await fetch("/api/admin/pages", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || adminUi.errors.saveFailed);
        }
        setPageData(result.data);
        setJsonDraft(JSON.stringify(result.data, null, 2));
      }

      setSaved(true);
    } catch (saveError) {
      setError(saveError.message || adminUi.errors.saveFailed);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    setError("");
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) {
        throw new Error(adminUi.errors.sessionFailed);
      }
      setSiteContent(null);
      setPageData(null);
      setStatus("signedOut");
    } catch (logoutError) {
      setError(logoutError.message || adminUi.errors.sessionFailed);
    }
  }

  const currentData = activeTab === "site" ? siteContent?.[section] : pageData;

  return (
    <main className="admin-page">
      <div className={`admin-container${status === "signedIn" ? " admin-container--wide" : ""}`}>
        <div className="admin-topbar">
          <a className="admin-back-link" href="/">
            ← {adminUi.previewAction}
          </a>
          {status === "signedIn" && (
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <a className="button button--gold" href="/dashboard">
                Open Dashboard
              </a>
              <button
                className="button admin-button-secondary"
                type="button"
                onClick={handleLogout}
              >
                {adminUi.logoutAction}
              </button>
            </div>
          )}
        </div>

        {status === "checking" && (
          <div className="admin-card admin-status" role="status">
            {adminUi.checking}
          </div>
        )}

        {status === "signedOut" && (
          <section className="admin-card">
            <h1>{adminUi.title}</h1>
            <p>{adminUi.subtitle}</p>
            <form className="admin-form" onSubmit={handleLogin}>
              <label>
                {adminUi.usernameLabel}
                <input
                  autoComplete="username"
                  name="username"
                  required
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </label>
              <label>
                {adminUi.passwordLabel}
                <input
                  autoComplete="current-password"
                  name="password"
                  required
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>
              {error && <p className="admin-error" role="alert">{error}</p>}
              <button className="button button--gold" type="submit">
                {adminUi.loginAction}
              </button>
            </form>
          </section>
        )}

        {status === "signedIn" && siteContent && (
          <section className="admin-card">
            <h1>{adminUi.dashboardTitle}</h1>
            <p>
              Select any page below — Home, Astrology, Vastu, Palm Reading, or any city
              location page — to edit its content and upload images straight to MongoDB.
            </p>

            {/* Page Navigation Tabs */}
            <div className="admin-tabs" role="tablist" aria-label="Website pages">
              {PAGE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`admin-tab${activeTab === tab.id ? " admin-tab--active" : ""}`}
                  onClick={() => handleTabChange(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {error && <p className="admin-error" role="alert">{error}</p>}
            {saved && <p className="admin-success" role="status">{adminUi.savedMessage}</p>}

            {activeTab === "blogs" ? (
              <div className="admin-blog-manager">
                <div className="admin-editing-bar">
                  <span>
                    Managing: <strong>Blog Posts ({blogsList.length})</strong>
                  </span>
                  <div className="admin-blog-bar-actions">
                    <button
                      type="button"
                      className="button button--gold"
                      onClick={() => setBlogModalState({ post: null, mode: "edit" })}
                    >
                      + Add New Blog
                    </button>
                    <a
                      href="/blog"
                      target="_blank"
                      rel="noreferrer"
                      className="admin-back-link"
                    >
                      Open /blog ↗
                    </a>
                  </div>
                </div>

                {loadingTarget ? (
                  <div className="admin-status" role="status">
                    Loading blog posts from MongoDB…
                  </div>
                ) : blogsList.length === 0 ? (
                  <div className="admin-status">
                    No blog posts yet. Click &ldquo;+ Add New Blog&rdquo; to create one.
                  </div>
                ) : (
                  <div className="admin-blog-list">
                    {blogsList.map((post) => {
                      const postId = post.id || post.slug;
                      return (
                        <div key={postId} className="admin-blog-row">
                          <img
                            src={post.bannerImage}
                            alt={post.title}
                            className="admin-blog-thumb"
                          />
                          <div className="admin-blog-info">
                            <div className="admin-blog-title-line">
                              <strong>{post.title}</strong>
                              <span
                                className={
                                  post.status === "draft"
                                    ? "blog-draft-badge"
                                    : "blog-published-badge"
                                }
                              >
                                {post.status === "draft" ? "Draft" : "Published"}
                              </span>
                            </div>
                            <small>
                              {post.category} • {post.dateDisplay} • {post.readTime}
                            </small>
                          </div>
                          <div className="admin-blog-row-actions">
                            <button
                              type="button"
                              className="blog-action-btn"
                              onClick={() =>
                                setBlogModalState({ post, mode: "preview" })
                              }
                            >
                              Preview
                            </button>
                            <button
                              type="button"
                              className="blog-action-btn"
                              onClick={() =>
                                setBlogModalState({ post, mode: "edit" })
                              }
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="blog-action-btn blog-action-btn--danger"
                              disabled={blogDeletingId === postId}
                              onClick={async () => {
                                if (!window.confirm(`Delete "${post.title}"?`)) {
                                  return;
                                }
                                setBlogDeletingId(postId);
                                try {
                                  const res = await fetch(
                                    `/api/blogs/${encodeURIComponent(postId)}`,
                                    { method: "DELETE" },
                                  );
                                  if (!res.ok) {
                                    const d = await res.json();
                                    throw new Error(d.error || "Delete failed.");
                                  }
                                  await fetchBlogsForAdmin();
                                } catch (err) {
                                  setError(err.message || "Delete failed.");
                                } finally {
                                  setBlogDeletingId("");
                                }
                              }}
                            >
                              {blogDeletingId === postId ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {blogModalState && (
                  <BlogEditorModal
                    initialPost={blogModalState.post}
                    initialMode={blogModalState.mode}
                    onClose={() => setBlogModalState(null)}
                    onSaved={async () => {
                      setBlogModalState(null);
                      setSaved(true);
                      await fetchBlogsForAdmin();
                    }}
                  />
                )}
              </div>
            ) : activeTab === "seo" ? (
              <div className="admin-blog-manager">
                <div className="admin-editing-bar">
                  <span>
                    Managing: <strong>Page SEO Headings &amp; Paragraphs ({seoList.length})</strong>
                  </span>
                  <div className="admin-blog-bar-actions">
                    <button
                      type="button"
                      className="button button--gold"
                      onClick={() => setSeoModalState({ section: null, mode: "edit" })}
                    >
                      + Add SEO Section
                    </button>
                  </div>
                </div>

                {loadingTarget ? (
                  <div className="admin-status" role="status">
                    Loading SEO sections from MongoDB…
                  </div>
                ) : seoList.length === 0 ? (
                  <div className="admin-status">
                    No SEO sections yet. Click &ldquo;+ Add SEO Section&rdquo; or add one directly on any page.
                  </div>
                ) : (
                  <div className="admin-blog-list">
                    {seoList.map((item) => (
                      <div key={item.id} className="admin-blog-row">
                        <div className="admin-blog-info">
                          <div className="admin-blog-title-line">
                            <strong>{item.heading}</strong>
                            <span className="seo-path-pill">{item.pagePath}</span>
                            <span
                              className={
                                item.status === "draft"
                                  ? "blog-draft-badge"
                                  : "blog-published-badge"
                              }
                            >
                              {item.status === "draft" ? "Draft" : "Published"}
                            </span>
                          </div>
                          <small>
                            {(item.paragraphs?.[0] || "").slice(0, 120)}
                            {(item.paragraphs?.[0] || "").length > 120 ? "…" : ""}
                          </small>
                        </div>
                        <div className="admin-blog-row-actions">
                          <a
                            href={item.pagePath}
                            target="_blank"
                            rel="noreferrer"
                            className="blog-action-btn"
                          >
                            Open Page ↗
                          </a>
                          <button
                            type="button"
                            className="blog-action-btn"
                            onClick={() =>
                              setSeoModalState({ section: item, mode: "preview" })
                            }
                          >
                            Preview
                          </button>
                          <button
                            type="button"
                            className="blog-action-btn"
                            onClick={() =>
                              setSeoModalState({ section: item, mode: "edit" })
                            }
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="blog-action-btn blog-action-btn--danger"
                            disabled={seoDeletingId === item.id}
                            onClick={async () => {
                              if (!window.confirm(`Delete "${item.heading}"?`)) {
                                return;
                              }
                              setSeoDeletingId(item.id);
                              try {
                                const res = await fetch(
                                  `/api/seo-sections/${encodeURIComponent(item.id)}`,
                                  { method: "DELETE" },
                                );
                                if (!res.ok) {
                                  const d = await res.json();
                                  throw new Error(d.error || "Delete failed.");
                                }
                                await fetchSeoForAdmin();
                              } catch (err) {
                                setError(err.message || "Delete failed.");
                              } finally {
                                setSeoDeletingId("");
                              }
                            }}
                          >
                            {seoDeletingId === item.id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {seoModalState && (
                  <SeoSectionModal
                    initialSection={seoModalState.section}
                    defaultPagePath={seoModalState.section?.pagePath || "/"}
                    allowPathEdit
                    initialMode={seoModalState.mode}
                    onClose={() => setSeoModalState(null)}
                    onSaved={async () => {
                      setSeoModalState(null);
                      setSaved(true);
                      await fetchSeoForAdmin();
                    }}
                  />
                )}
              </div>
            ) : (
            <form className="admin-form" onSubmit={handleSave}>
              <div className="admin-toolbar">
                {activeTab === "site" && (
                  <label className="admin-toolbar-select">
                    {adminUi.sectionLabel}
                    <select value={section} onChange={handleSectionChange}>
                      {adminUi.sections.map((item) => (
                        <option key={item.key} value={item.key}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {activeTab.startsWith("location:") && (
                  <label className="admin-toolbar-select">
                    Select City Location
                    <select value={selectedCity} onChange={handleCityChange}>
                      {activeCities.map((city) => (
                        <option key={city.slug} value={city.slug}>
                          {city.name} ({city.href})
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <div className="admin-mode-toggle" role="group" aria-label="Editor mode">
                  <button
                    type="button"
                    className={`admin-mode-btn${editorMode === "form" ? " admin-mode-btn--active" : ""}`}
                    onClick={() => handleToggleMode("form")}
                  >
                    Form &amp; Images
                  </button>
                  <button
                    type="button"
                    className={`admin-mode-btn${editorMode === "json" ? " admin-mode-btn--active" : ""}`}
                    onClick={() => handleToggleMode("json")}
                  >
                    JSON Editor
                  </button>
                </div>
              </div>

              <div className="admin-editing-bar">
                <span>
                  Editing: <strong>{activeTitle}</strong>
                </span>
                <a href={previewHref} target="_blank" rel="noreferrer" className="admin-back-link">
                  Open live page ({previewHref}) ↗
                </a>
              </div>

              {loadingTarget ? (
                <div className="admin-status" role="status">
                  Loading page content from MongoDB…
                </div>
              ) : editorMode === "json" ? (
                <label>
                  {activeTitle} (JSON)
                  <textarea
                    className="admin-json-textarea"
                    aria-label={adminUi.editorLabel}
                    spellCheck="false"
                    value={jsonDraft}
                    onChange={(event) => {
                      setJsonDraft(event.target.value);
                      setSaved(false);
                    }}
                  />
                </label>
              ) : (
                <AdminVisualEditor
                  data={currentData}
                  rootKey={activeTab === "site" ? section : activeTab}
                  readOnlySlug={activeTab !== "site"}
                  onChange={handleVisualChange}
                />
              )}

              <div className="admin-actions admin-sticky-actions">
                <button
                  className="button button--gold"
                  type="submit"
                  disabled={saving || loadingTarget}
                >
                  {saving ? adminUi.savingAction : "Save to MongoDB"}
                </button>
                <a
                  className="button admin-button-secondary"
                  href={previewHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Preview {previewHref}
                </a>
              </div>
            </form>
            )}
          </section>
        )}

        {status === "error" && (
          <div className="admin-card admin-error" role="alert">
            {error || adminUi.errors.sessionFailed}
          </div>
        )}
      </div>
    </main>
  );
}
