"use client";

import { Check } from "lucide-react";
import SiteContentProvider, { useSiteContent } from "../../components/SiteContentProvider";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

function AboutPageContent() {
  const siteContent = useSiteContent();

  return (
    <>
      <SiteHeader />
      <main className="about-page">
        <section className="about" aria-labelledby="about-page-title">
          <div className="about-photo">
            <img
              className="about-photo-img"
              src={siteContent.images.about.src}
              alt={siteContent.images.about.alt}
            />
            <div className="about-photo-caption">
              <span className="caption-dot" />
              <span>{siteContent.brand.name}</span>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">{siteContent.about.eyebrow}</span>
            <h2 id="about-page-title">
              {siteContent.about.title.startsWith("Meet ") ? (
                <>
                  Meet{" "}
                  <span className="heading-accent-maroon">
                    {siteContent.about.title.slice(5)}
                  </span>
                </>
              ) : (
                siteContent.about.title
              )}
            </h2>
            <p className="about-role">{siteContent.about.role}</p>
            <p className="about-description">{siteContent.about.description}</p>
            <ul className="about-highlights">
              {siteContent.about.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={14} strokeWidth={2.5} />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <figure className="quote-card">
            <img
              className="quote-card-image"
              src="/template.png"
              alt={siteContent.about.quote}
            />
          </figure>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function AboutPage() {
  return (
    <SiteContentProvider>
      <AboutPageContent />
    </SiteContentProvider>
  );
}
