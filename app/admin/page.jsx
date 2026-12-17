"use client";

import { useEffect, useState } from "react";
import { adminUi } from "../../data/content";

const initialSection = adminUi.sections[0].key;

export default function AdminPage() {
  const [status, setStatus] = useState("checking");
  const [content, setContent] = useState(null);
  const [section, setSection] = useState(initialSection);
  const [draft, setDraft] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/admin/content", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) {
          if (active) {
            setStatus("signedOut");
          }
          return null;
        }
        if (!response.ok) {
          throw new Error(adminUi.errors.sessionFailed);
        }
        return response.json();
      })
      .then((result) => {
        if (active && result) {
          setContent(result.content);
          setDraft(JSON.stringify(result.content[initialSection], null, 2));
          setStatus("signedIn");
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError.message);
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function loadContent() {
    const response = await fetch("/api/admin/content", { cache: "no-store" });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || adminUi.errors.loadFailed);
    }

    setContent(result.content);
    setDraft(JSON.stringify(result.content[section], null, 2));
    setStatus("signedIn");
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
      await loadContent();
    } catch (loginError) {
      setError(loginError.message || adminUi.errors.loginFailed);
    }
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setSaved(false);

    let value;
    try {
      value = JSON.parse(draft);
    } catch {
      setError(adminUi.errors.invalidJson);
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, value }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || adminUi.errors.saveFailed);
      }

      setContent(result.content);
      setDraft(JSON.stringify(result.content[section], null, 2));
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
      setContent(null);
      setStatus("signedOut");
    } catch (logoutError) {
      setError(logoutError.message || adminUi.errors.sessionFailed);
    }
  }

  function handleSectionChange(event) {
    const nextSection = event.target.value;
    setSection(nextSection);
    setDraft(JSON.stringify(content[nextSection], null, 2));
    setSaved(false);
    setError("");
  }

  const selectedSection = adminUi.sections.find((item) => item.key === section);

  return (
    <main className="admin-page">
      <div className="admin-container">
        <div className="admin-topbar">
          <a className="admin-back-link" href="/">
            ← {adminUi.previewAction}
          </a>
          {status === "signedIn" && (
            <button
              className="button admin-button-secondary"
              type="button"
              onClick={handleLogout}
            >
              {adminUi.logoutAction}
            </button>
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

        {status === "signedIn" && content && (
          <section className="admin-card">
            <h1>{adminUi.dashboardTitle}</h1>
            <p>{adminUi.dashboardDescription}</p>
            {error && <p className="admin-error" role="alert">{error}</p>}
            {saved && <p className="admin-success" role="status">{adminUi.savedMessage}</p>}
            <form className="admin-form" onSubmit={handleSave}>
              <label>
                {adminUi.sectionLabel}
                <select value={section} onChange={handleSectionChange}>
                  {adminUi.sections.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {selectedSection?.label || adminUi.editorLabel}
                <textarea
                  aria-label={adminUi.editorLabel}
                  spellCheck="false"
                  value={draft}
                  onChange={(event) => {
                    setDraft(event.target.value);
                    setSaved(false);
                  }}
                />
              </label>
              <div className="admin-actions">
                <button className="button button--gold" type="submit" disabled={saving}>
                  {saving ? adminUi.savingAction : adminUi.saveAction}
                </button>
                <a
                  className="button admin-button-secondary"
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {adminUi.previewAction}
                </a>
              </div>
            </form>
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
