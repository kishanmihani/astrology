"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarDays,
  Check,
  Coins,
  Hand,
  Heart,
  HeartPulse,
  MapPin,
  MessageCircle,
  Minus,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { FaAngleLeft, FaAngleRight, FaWhatsapp } from "react-icons/fa6";
import { PiStarFill } from "react-icons/pi";
import SiteContentProvider, { useSiteContent } from "./SiteContentProvider";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import {
  PALM_READING_PROCESS_STEPS,
  PALM_READING_SERVICES_LIST,
  getPalmReadingLocationHref,
  palmReadingLocations,
} from "../data/palm-reading-locations";

const serviceIconMap = {
  hand: Hand,
  briefcase: Briefcase,
  heart: Heart,
  health: HeartPulse,
  coins: Coins,
  sparkles: Sparkles,
};

const processIconMap = {
  calendar: CalendarDays,
  message: MessageCircle,
  star: Star,
};

function PalmReadingLocationContent({ location }) {
  const siteContent = useSiteContent();
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Palm Reading Consultation");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const testimonials = location.testimonials;
  const activeTestimonial = testimonials[testimonialIndex];

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveVideo(null);
        setBookingOpen(false);
      }
    }
    if (activeVideo || bookingOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [activeVideo, bookingOpen]);

  function openBooking(topic = `Palm Reading Consultation in ${location.name}`) {
    setSelectedService(topic);
    setBookingSubmitted(false);
    setBookingOpen(true);
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const city = formData.get("city") || location.name;
    const message = formData.get("message");
    const text = `Hello Pandit Krishna Sharma ji, my name is ${name}.\nI would like to book: ${selectedService}.\nLocation: ${city}\nPhone: ${phone}\n\n${message}`;
    window.open(
      `${siteContent.contact.whatsappLink}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setBookingSubmitted(true);
    event.currentTarget.reset();
  }

  function moveTestimonial(direction) {
    setTestimonialIndex((current) =>
      direction === "prev"
        ? (current + testimonials.length - 1) % testimonials.length
        : (current + 1) % testimonials.length,
    );
  }

  const whatsappUrl = `${siteContent.contact.whatsappLink}?text=${encodeURIComponent(
    `Hello Pandit Krishna Sharma ji, I am looking for a Palm Reading consultation in ${location.name}.`,
  )}`;

  return (
    <div className="loc-page">
      <SiteHeader />

      <main>
        {/* HERO SECTION */}
        <section className="loc-hero">
          <div className="loc-hero-city-layer" aria-hidden="true">
            <img src={location.hero.cityBackdrop} alt="" />
          </div>
          <div className="loc-hero-media" aria-hidden="true">
            <img src={location.hero.image} alt={location.hero.imageAlt} />
          </div>
          <div className="loc-hero-scrim" aria-hidden="true" />

          <div className="svc-container loc-hero-inner">
            <div className="loc-hero-copy">
              <p className="loc-hero-eyebrow">
                <Sparkles size={18} aria-hidden="true" className="loc-hero-pin" />
                <span>{location.hero.eyebrow}</span>
              </p>
              <h1 className="loc-hero-title loc-hero-title--palm">{location.hero.title}</h1>
              <p className="loc-hero-subtitle">
                {location.hero.subtitle.split("\n").map((line, idx, arr) => (
                  <span key={`${line}-${idx}`}>
                    {line}
                    {idx < arr.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p className="loc-hero-description">{location.hero.description}</p>
              <div className="svc-hero-actions">
                <button
                  type="button"
                  className="svc-btn-gold"
                  onClick={() => openBooking(`Palm Reading Consultation in ${location.name}`)}
                >
                  <span>{location.hero.primaryAction}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                <a
                  className="svc-btn-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  <span>{location.hero.secondaryAction}</span>
                </a>
              </div>
            </div>
          </div>

          <aside className="loc-hero-quote" aria-label="Quote by Pandit Krishna Sharma">
            <blockquote>
              <span className="svc-quote-mark" aria-hidden="true">“</span>
              {location.hero.quote.split("\n").map((line, idx, arr) => (
                <span key={`${line}-${idx}`}>
                  {line}
                  {idx < arr.length - 1 && <br />}
                </span>
              ))}
              <span className="svc-quote-close" aria-hidden="true">”</span>
            </blockquote>
            <cite>{location.hero.quoteAuthor}</cite>
          </aside>
        </section>

        {/* PARCHMENT BODY BAND */}
        <div className="loc-parchment-band">
          {/* ROW 1: OUR PALM READING SERVICES */}
          <section className="loc-services" aria-labelledby="loc-services-heading">
            <div className="svc-container">
              <div className="loc-ornate-heading">
                <span className="loc-ornate-arrow loc-ornate-arrow--left" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
                <h2 id="loc-services-heading">{location.servicesTitle}</h2>
                <span className="loc-ornate-arrow loc-ornate-arrow--right" aria-hidden="true">
                  <ArrowLeft size={14} />
                </span>
              </div>

              <div
                className="loc-tile-grid"
                style={{ "--loc-cols": PALM_READING_SERVICES_LIST.length }}
              >
                {PALM_READING_SERVICES_LIST.map((item) => {
                  const Icon = serviceIconMap[item.icon] || Sparkles;
                  return (
                    <div className="loc-tile" key={item.topic}>
                      <span className="loc-tile-icon" aria-hidden="true">
                        <Icon size={32} strokeWidth={1.7} />
                      </span>
                      <span className="loc-tile-label">
                        {item.label.split("\n").map((line, idx, arr) => (
                          <span key={`${line}-${idx}`}>
                            {line}
                            {idx < arr.length - 1 && <br />}
                          </span>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ROW 2: WHY CHOOSE + ABOUT PALM READING */}
          <section className="loc-section" aria-label={`Why choose us and about palm reading in ${location.name}`}>
            <div className="svc-container loc-duo-grid">
              {/* Left dark card: Why Choose */}
              <article className="svc-dark-card loc-why-card">
                <div className="svc-dark-card-bg" aria-hidden="true">
                  <img src={location.whyChoose.image} alt={location.whyChoose.imageAlt} />
                </div>
                <div className="svc-dark-card-scrim" aria-hidden="true" />
                <div className="svc-dark-card-content">
                  <h2>{location.whyChoose.title}</h2>
                  <ul className="svc-check-list loc-why-list">
                    {location.whyChoose.points.map((point) => (
                      <li key={point}>
                        <span className="svc-check-badge" aria-hidden="true">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* Right cream card: About Palm Reading */}
              <article className="loc-about-card">
                <div className="loc-about-art" aria-hidden="true">
                  <img src={location.aboutSection.image} alt={location.aboutSection.imageAlt} />
                </div>
                <div className="loc-about-scrim" aria-hidden="true" />
                <div className="loc-about-content">
                  <h2>{location.aboutSection.title}</h2>
                  <p>{location.aboutSection.description}</p>
                  <ul className="loc-about-list">
                    {location.aboutSection.points.map((point) => (
                      <li key={point}>
                        <span className="svc-check-badge" aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="loc-city-badge">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{location.name}</span>
                </div>
              </article>
            </div>
          </section>

          {/* ROW 3: PALM READING EXPERT ACROSS INDIA (DARK BANNER) */}
          <section className="loc-section" aria-label="Palm reading consultations across India">
            <div className="svc-container">
              <article className="svc-dark-card svc-cities-card loc-cities-banner">
                <div className="svc-cities-heading">
                  <span className="svc-cities-line" aria-hidden="true" />
                  <h2>Palm Reading Expert Across India</h2>
                  <span className="svc-cities-line" aria-hidden="true" />
                </div>
                <div className="svc-city-pills">
                  {palmReadingLocations.map((city) => {
                    const isCurrent = city.slug === location.slug;
                    return (
                      <Link
                        key={city.slug}
                        href={getPalmReadingLocationHref(city.name)}
                        className={`svc-city-pill${isCurrent ? " loc-city-pill--active" : ""}`}
                        aria-current={isCurrent ? "page" : undefined}
                      >
                        <MapPin size={14} aria-hidden="true" />
                        <span>{city.name}</span>
                      </Link>
                    );
                  })}
                </div>
                <div className="loc-cities-actions">
                  <button
                    type="button"
                    className="svc-btn-gold svc-cities-cta"
                    onClick={() => openBooking(`Palm Reading Consultation in ${location.name}`)}
                  >
                    <span>Book Consultation in Your City</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  <Link href="/palm-reading" className="loc-other-pill loc-other-pill--back">
                    <ArrowLeft size={13} aria-hidden="true" />
                    <span>All Palm Reading Services</span>
                  </Link>
                </div>
              </article>
            </div>
          </section>

          {/* ROW 4: CONSULTATION PROCESS + VIDEO & TEXT TESTIMONIALS */}
          <section className="loc-section" aria-label="Consultation process and testimonials">
            <div className="svc-container loc-duo-grid">
              {/* Process */}
              <article className="svc-cream-panel loc-cream-card">
                <h2 className="svc-panel-title">Our Consultation Process</h2>
                <div className="svc-process-steps">
                  {PALM_READING_PROCESS_STEPS.map((step, idx) => {
                    const Icon = processIconMap[step.icon] || Star;
                    return (
                      <div className="svc-process-step-wrap" key={step.number}>
                        <div className="svc-process-step">
                          <span className="svc-step-num">{step.number}</span>
                          <span className="svc-step-icon" aria-hidden="true">
                            <Icon size={24} strokeWidth={1.7} />
                          </span>
                          <h3>{step.title}</h3>
                          <p>{step.description}</p>
                        </div>
                        {idx < PALM_READING_PROCESS_STEPS.length - 1 && (
                          <span className="svc-step-arrow" aria-hidden="true">
                            <ArrowRight size={16} />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>

              {/* Testimonials */}
              <article className="svc-cream-panel loc-cream-card svc-testimonial-panel">
                <h2 className="svc-panel-title">Video & Text Testimonials</h2>
                <div className="svc-t-carousel">
                  <button
                    type="button"
                    className="svc-t-arrow"
                    aria-label="Previous testimonial"
                    onClick={() => moveTestimonial("prev")}
                  >
                    <FaAngleLeft size={14} />
                  </button>

                  <div className="svc-t-body">
                    <button
                      type="button"
                      className="svc-t-thumb"
                      aria-label={`Play testimonial video from ${activeTestimonial.author}`}
                      onClick={() => setActiveVideo(activeTestimonial)}
                    >
                      <img
                        src={activeTestimonial.image}
                        alt={activeTestimonial.author}
                      />
                      <span className="svc-t-play" aria-hidden="true">
                        <Play size={18} fill="currentColor" />
                      </span>
                    </button>

                    <div className="svc-t-copy">
                      <blockquote>“{activeTestimonial.quote}”</blockquote>
                      <p className="svc-t-author">– {activeTestimonial.author}</p>
                      <div
                        className="svc-t-stars"
                        aria-label={`${activeTestimonial.rating} out of 5 stars`}
                      >
                        {Array.from({ length: activeTestimonial.rating }, (_, i) => (
                          <PiStarFill size={18} key={i} aria-hidden="true" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="svc-t-arrow"
                    aria-label="Next testimonial"
                    onClick={() => moveTestimonial("next")}
                  >
                    <FaAngleRight size={14} />
                  </button>
                </div>

                <div className="svc-t-dots" role="tablist" aria-label="Testimonials">
                  {testimonials.map((item, idx) => (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={idx === testimonialIndex}
                      aria-label={`Testimonial ${idx + 1}: ${item.author}`}
                      className={`svc-t-dot${idx === testimonialIndex ? " svc-t-dot--active" : ""}`}
                      key={item.author}
                      onClick={() => setTestimonialIndex(idx)}
                    />
                  ))}
                </div>
              </article>
            </div>
          </section>

          {/* ROW 5: FAQ (DARK CARD) + BOOK CONSULTATION CTA CARD */}
          <section className="loc-section" aria-label="Frequently asked questions and booking">
            <div className="svc-container loc-bottom-grid">
              {/* Left dark FAQ card */}
              <article className="svc-dark-card loc-faq-card">
                <h2>{location.faq.title}</h2>
                <div className="loc-faq-list">
                  {location.faq.items.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        className={`loc-faq-item${isOpen ? " loc-faq-item--open" : ""}`}
                        key={item.question}
                      >
                        <button
                          type="button"
                          className="loc-faq-q"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                        >
                          <span>{item.question}</span>
                          {isOpen ? (
                            <Minus size={15} aria-hidden="true" />
                          ) : (
                            <Plus size={15} aria-hidden="true" />
                          )}
                        </button>
                        <div className="loc-faq-a" aria-hidden={!isOpen}>
                          <div className="loc-faq-a-inner">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>

              {/* Right CTA card */}
              <article className="svc-dark-card loc-cta-card">
                <img
                  src={location.closing.image || "/services/palm-why-art.jpg"}
                  alt=""
                  className="loc-cta-bg"
                  aria-hidden="true"
                />
                <div className="loc-cta-scrim" aria-hidden="true" />
                <div className="loc-cta-content">
                  <h2>{location.closing.title}</h2>
                  <p>{location.closing.subtitle}</p>
                  <button
                    type="button"
                    className="svc-btn-gold loc-cta-btn"
                    onClick={() => openBooking(`Palm Reading Consultation in ${location.name}`)}
                  >
                    <span>{location.closing.buttonLabel}</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />

      {/* VIDEO PREVIEW MODAL */}
      {activeVideo && (
        <div
          className="video-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={`Video testimonial from ${activeVideo.author}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="video-dialog-card">
            <button
              type="button"
              className="video-dialog-close"
              aria-label="Close video"
              onClick={() => setActiveVideo(null)}
            >
              <X size={20} />
            </button>
            <div className="video-dialog-art">
              <iframe
                className="video-player"
                src={activeVideo.videoUrl}
                title={`Testimonial from ${activeVideo.author}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <h3>{activeVideo.author}</h3>
            <p>“{activeVideo.quote}”</p>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {bookingOpen && (
        <div
          className="svc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="palm-loc-booking-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setBookingOpen(false);
          }}
        >
          <div className="svc-modal-card">
            <button
              type="button"
              className="svc-modal-close"
              aria-label="Close booking form"
              onClick={() => setBookingOpen(false)}
            >
              <X size={19} />
            </button>
            <span className="svc-modal-eyebrow">
              <MapPin size={13} aria-hidden="true" />
              Palm Reading Expert in {location.name}
            </span>
            <h2 id="palm-loc-booking-title">{selectedService}</h2>
            <p className="svc-modal-sub">
              Share your details below and we will open WhatsApp with your consultation request ready to send.
            </p>
            <form className="svc-modal-form" onSubmit={handleBookingSubmit}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </label>
              <div className="svc-modal-row">
                <label>
                  Phone / WhatsApp
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                  />
                </label>
                <label>
                  Location
                  <input
                    type="text"
                    name="city"
                    defaultValue={location.name}
                    placeholder="Your city"
                  />
                </label>
              </div>
              <label>
                Your Question / Requirement
                <textarea
                  name="message"
                  rows={3}
                  placeholder={`Share briefly what you need Palm Reading guidance on in ${location.name}`}
                  required
                />
              </label>
              <button type="submit" className="svc-btn-gold svc-modal-submit">
                <FaWhatsapp size={17} aria-hidden="true" />
                <span>
                  {bookingSubmitted ? "WhatsApp Opened — Send Message" : "Continue on WhatsApp"}
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <small className="svc-modal-note">
                <ShieldCheck size={13} aria-hidden="true" />
                100% confidential consultation with Pandit Krishna Sharma.
              </small>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PalmReadingLocationPage({ location }) {
  return (
    <SiteContentProvider>
      <PalmReadingLocationContent location={location} />
    </SiteContentProvider>
  );
}
