"use client";

import { ArrowRight, ShieldCheck, Sparkles, Star, UsersRound } from "lucide-react";
import { PiStarFill } from "react-icons/pi";
import SiteContentProvider, { useSiteContent } from "../../components/SiteContentProvider";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const testimonialImages = {
  "Rahul Mehta": "/rahul_Mehta.jpg",
  "Priya Sharma": "/priya_sharma.jpg",
  "Amit Verma": "/Amit_Verma.jpg",
};

function TestimonialsPageContent() {
  const siteContent = useSiteContent();
  const items = siteContent.testimonials.items || [];

  return (
    <>
      <SiteHeader />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="subpage-hero-inner">
            <span className="eyebrow">Client Stories</span>
            <h1 className="subpage-title">
              What Our <span className="heading-accent-gold">Clients Say</span>
            </h1>
            <p className="subpage-subtitle">
              {siteContent.testimonials.description} — discover how Vedic Astrology, Vastu
              Shastra, and Palmistry have helped individuals and families find clarity.
            </p>
            <div className="subpage-trust-row">
              <span>
                <UsersRound size={16} /> 10,000+ Happy Clients
              </span>
              <span>
                <Star size={16} /> 5.0 Client Rating
              </span>
              <span>
                <ShieldCheck size={16} /> 100% Confidential
              </span>
            </div>
          </div>
        </section>

        <section className="subpage-section section-pad">
          <div className="testimonials-page-grid">
            {items.map((item) => {
              const image = item.image || testimonialImages[item.name];
              return (
                <article className="testimonial-card testimonial-card--page" key={item.name}>
                  <div className="testimonial-head">
                    {image ? (
                      <img className="avatar" src={image} alt={item.name} />
                    ) : (
                      <span className="avatar">{item.initials}</span>
                    )}
                    <span className="client-name">
                      <strong>{item.name}</strong>
                      <small>{item.city}</small>
                    </span>
                    <span
                      className="stars flex"
                      aria-label={`${item.rating} ${siteContent.ui.starRating}`}
                    >
                      {Array.from({ length: item.rating }, (_, index) => (
                        <PiStarFill size={18} key={index} aria-hidden="true" />
                      ))}
                    </span>
                  </div>
                  <blockquote>“{item.quote}”</blockquote>
                </article>
              );
            })}
          </div>
        </section>

        <section className="media-page-cta section-pad">
          <div className="media-page-cta-box">
            <div>
              <h2>Ready for Personalised Guidance?</h2>
              <p>
                Book your Astrology, Vastu, or Palm Reading consultation with Pandit Krishna Sharma.
              </p>
            </div>
            <a className="button button--gold" href="/contact">
              <Sparkles size={16} /> Book Consultation <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function TestimonialsPage() {
  return (
    <SiteContentProvider>
      <TestimonialsPageContent />
    </SiteContentProvider>
  );
}
