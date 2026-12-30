"use client";

import { useState } from "react";
import { ArrowRight, Film, Image as ImageIcon, Play, Sparkles, X } from "lucide-react";
import SiteContentProvider, { useSiteContent } from "../../components/SiteContentProvider";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const shortVideos = [
  {
    id: "hrz7nCw7VmY",
    title: "Astrology Tips for Career Growth",
    category: "Short Video",
    embedUrl: "https://www.youtube.com/embed/hrz7nCw7VmY",
  },
  {
    id: "iUdN2QS6GmA",
    title: "Vastu Remedies for Home Prosperity",
    category: "Short Video",
    embedUrl: "https://www.youtube.com/embed/iUdN2QS6GmA",
  },
  {
    id: "-5wRjJ8wDBs",
    title: "Vedic Guidance & Daily Remedies",
    category: "Short Video",
    embedUrl: "https://www.youtube.com/embed/-5wRjJ8wDBs",
  },
  {
    id: "Tz_PL7AmCys",
    title: "Palm Reading & Life Insights",
    category: "Short Video",
    embedUrl: "https://www.youtube.com/embed/Tz_PL7AmCys",
  },
];

const featuredVideos = [
  {
    id: "Zvt97BtYXgM",
    title: "Vedic Astrology, Vastu & Palmistry — Featured Session",
    category: "TV Interview & Media Talk",
    embedUrl: "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m",
  },
];

const galleryImages = [
  {
    src: "/home.webp",
    title: "Pandit Krishna Sharma — Vedic Astrologer",
    category: "Portrait",
  },
  {
    src: "/about-pandit-krishna.jpg",
    title: "Traditional Temple Blessing",
    category: "Portrait",
  },
  {
    src: "/services/astrology-hero-bg.jpg",
    title: "Vedic Astrology & Kundli Consultation",
    category: "Astrology",
  },
  {
    src: "/services/vastu-hero-bg.jpg",
    title: "Vastu Shastra Consultation",
    category: "Vastu",
  },
  {
    src: "/services/palm-hero-bg.jpg",
    title: "Palm Reading & Hastrekha",
    category: "Palmistry",
  },
  {
    src: "/IIVC-XN-2026-00051-basic-17-certificate (1).jpg.jpeg",
    title: "Foundation Certification in Vastu Shastra (IIVC)",
    category: "Certificate",
  },
  {
    src: "/IIVC-XN-2026-00051-advanced-74-certificate (1).jpg.jpeg",
    title: "Vastu Visharad — Advanced Certification (IIVC)",
    category: "Certificate",
  },
  {
    src: "/IIVC-XN-2026-00051-professional-129-certificate.jpg.jpeg",
    title: "Professional Vastu Course",
    category: "Certificate",
  },
  {
    src: "/IIVC-XN-2026-00051-remedial-certificate.jpg",
    title: "Professional Remedial Certification (IIVC)",
    category: "Certificate",
  },
];

function toYouTubeEmbedUrl(url) {
  if (!url) return "";
  if (url.includes("youtube.com/shorts/")) {
    const id = url.split("youtube.com/shorts/")[1].split(/[?#]/)[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
}

function MediaPageContent() {
  const siteContent = useSiteContent();
  const [activeTab, setActiveTab] = useState("all");
  const [lightboxImage, setLightboxImage] = useState(null);

  const extraVideos = (siteContent.media?.items || [])
    .filter((item) => item.videoUrl)
    .map((item, idx) => ({
      id: `cms-${idx}`,
      title: item.title,
      category: item.type || "Media",
      embedUrl: toYouTubeEmbedUrl(item.videoUrl),
    }))
    .filter(
      (item) =>
        !shortVideos.some((s) => item.embedUrl.includes(s.id)) &&
        !featuredVideos.some((f) => item.embedUrl.includes(f.id)),
    );

  const allFeaturedVideos = [...featuredVideos, ...extraVideos];

  return (
    <>
      <SiteHeader />
      <main className="media-page">
        <section className="media-page-hero">
          <div className="media-page-hero-inner">
            <span className="eyebrow">Media &amp; Gallery</span>
            <h1 className="media-page-title">
              Videos &amp; <span className="heading-accent-gold">Media Appearances</span>
            </h1>
            <p className="media-page-subtitle">
              Watch Pandit Krishna Sharma&apos;s YouTube Shorts, TV interviews, consultation
              highlights, and explore our photo &amp; certificate gallery.
            </p>
            <div className="media-page-tabs" role="tablist" aria-label="Filter media">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "all"}
                className={`media-tab${activeTab === "all" ? " media-tab--active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                <Sparkles size={14} /> All Media
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "shorts"}
                className={`media-tab${activeTab === "shorts" ? " media-tab--active" : ""}`}
                onClick={() => setActiveTab("shorts")}
              >
                <Play size={14} /> Short Videos ({shortVideos.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "videos"}
                className={`media-tab${activeTab === "videos" ? " media-tab--active" : ""}`}
                onClick={() => setActiveTab("videos")}
              >
                <Film size={14} /> Featured Videos ({allFeaturedVideos.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "images"}
                className={`media-tab${activeTab === "images" ? " media-tab--active" : ""}`}
                onClick={() => setActiveTab("images")}
              >
                <ImageIcon size={14} /> Images &amp; Certificates ({galleryImages.length})
              </button>
            </div>
          </div>
        </section>

        {(activeTab === "all" || activeTab === "shorts") && (
          <section className="media-page-section section-pad">
            <div className="section-heading">
              <span className="eyebrow">YouTube Shorts</span>
              <h2 className="section-heading-title-h2">
                Short <span className="heading-accent-gold">Guidance Videos</span>
              </h2>
              <p>Quick Vedic insights on Astrology, Vastu remedies, and Palm Reading</p>
            </div>
            <div className="media-shorts-grid">
              {shortVideos.map((video) => (
                <article className="media-short-card" key={video.id}>
                  <div className="media-short-frame">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="media-short-meta">
                    <h3>{video.title}</h3>
                    <span>{video.category}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {(activeTab === "all" || activeTab === "videos") && (
          <section className="media-page-section section-pad">
            <div className="section-heading">
              <span className="eyebrow">Featured Sessions</span>
              <h2 className="section-heading-title-h2">
                TV Interviews &amp; <span className="heading-accent-maroon">Media Talks</span>
              </h2>
              <p>In-depth discussions and media appearances by Pandit Krishna Sharma</p>
            </div>
            <div className="media-featured-grid">
              {allFeaturedVideos.map((video) => (
                <article className="media-featured-card" key={video.id}>
                  <div className="media-featured-frame">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="media-short-meta">
                    <h3>{video.title}</h3>
                    <span>{video.category}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {(activeTab === "all" || activeTab === "images") && (
          <section className="media-page-section section-pad">
            <div className="section-heading">
              <span className="eyebrow">Photo &amp; Certificate Gallery</span>
              <h2 className="section-heading-title-h2">
                Images &amp; <span className="heading-accent-gold">Achievements</span>
              </h2>
              <p>Click any image to view it in full size</p>
            </div>
            <div className="media-gallery-grid">
              {galleryImages.map((img) => (
                <button
                  type="button"
                  className="media-gallery-card"
                  key={img.src}
                  onClick={() => setLightboxImage(img)}
                >
                  <div className="media-gallery-thumb">
                    <img src={img.src} alt={img.title} loading="lazy" />
                  </div>
                  <div className="media-gallery-caption">
                    <span className="media-gallery-tag">{img.category}</span>
                    <strong>{img.title}</strong>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="media-page-cta section-pad">
          <div className="media-page-cta-box">
            <div>
              <h2>Need Personalised Guidance?</h2>
              <p>Book a one-on-one consultation with Pandit Krishna Sharma for Astrology, Vastu, or Palm Reading.</p>
            </div>
            <a className="button button--gold" href="/#contact">
              Book Consultation <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>

      {lightboxImage && (
        <div
          className="video-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
        >
          <div className="video-dialog-card media-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="video-dialog-close"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
            >
              <X size={21} />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="media-lightbox-img"
            />
            <h3>{lightboxImage.title}</h3>
            <p>{lightboxImage.category}</p>
          </div>
        </div>
      )}

      <SiteFooter />
    </>
  );
}

export default function MediaPage() {
  return (
    <SiteContentProvider>
      <MediaPageContent />
    </SiteContentProvider>
  );
}
