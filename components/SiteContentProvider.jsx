"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { siteContent } from "../data/content";

const SiteContentContext = createContext(siteContent);

export function useSiteContent() {
  return useContext(SiteContentContext);
}

export default function SiteContentProvider({ children }) {
  const [content, setContent] = useState(siteContent);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/site-content", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Site content request failed: ${response.status}`);
        }

        return response.json();
      })
      .then(({ content: savedContent }) => {
        if (active) {
          setContent(savedContent);
        }
      })
      .catch((error) => {
        console.error("Could not load saved site content.", error);
        if (active) {
          setLoadError(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const { theme } = content;
  const themeStyle = {
    "--ink": theme.ink,
    "--brown": theme.brand,
    "--wine": theme.brandDark,
    "--wine-light": theme.brandLight,
    "--gold": theme.accent,
    "--gold-soft": theme.accentSoft,
    "--cream": theme.background,
    "--muted": theme.muted,
    "--surface": theme.surface,
    "--surface-warm": theme.surfaceWarm,
    "--theme-border": theme.border,
    "--accent-text": theme.accentText,
    "--text-on-dark": theme.textOnDark,
    "--text-on-dark-muted": theme.textOnDarkMuted,
  };

  return (
    <SiteContentContext.Provider value={content}>
      <div className="site-content-root" style={themeStyle}>
        {loadError && (
          <div className="content-load-error" role="alert">
            {siteContent.ui.contentLoadError}
          </div>
        )}
        {children}
      </div>
    </SiteContentContext.Provider>
  );
}
