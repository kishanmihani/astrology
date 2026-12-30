"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Brain,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  Coins,
  DoorOpen,
  Flower2,
  GraduationCap,
  Heart,
  HeartHandshake,
  Home,
  MapPin,
  MessageCircle,
  Minus,
  Orbit,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { FaAngleLeft, FaAngleRight, FaWhatsapp } from "react-icons/fa6";
import { PiStarFill } from "react-icons/pi";
import SiteContentProvider, { useSiteContent } from "./SiteContentProvider";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { getAstrologyLocationHref } from "../data/astrology-locations";
import { getVastuLocationHref } from "../data/vastu-locations";
import { getPalmReadingLocationHref } from "../data/palm-reading-locations";

const serviceIconMap = {
  home: Home,
  building: Building2,
  utensils: UtensilsCrossed,
  door: DoorOpen,
  bed: BedDouble,
  lotus: Flower2,
  brain: Brain,
  briefcase: Briefcase,
  hearts: HeartHandshake,
  heart: Heart,
  coins: Coins,
  sun: Sun,
  chart: Orbit,
  graduation: GraduationCap,
};

const processIconMap = {
  calendar: CalendarDays,
  message: MessageCircle,
  star: Star,
};

function ServiceDetailContent({ data }) {
  const siteContent = useSiteContent();
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const testimonials = data.testimonials.items;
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

  function openBooking(city = "") {
    setSelectedCity(city);
    setBookingSubmitted(false);
    setBookingOpen(true);
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const city = formData.get("city") || "Online / Not specified";
    const message = formData.get("message");
    const text = `Hello Pandit Krishna Sharma ji, my name is ${name}.\nI would like to book a ${data.topicName}.\nCity: ${city}\nPhone: ${phone}\n\n${message}`;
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

  const whatsappTopicUrl = `${siteContent.contact.whatsappLink}?text=${encodeURIComponent(
    `Hello Pandit Krishna Sharma ji, I would like guidance on ${data.topicName}.`,
  )}`;

  const cardCount = data.servicesSection.items.length;

  return (
    <div className="svc-page">
      <SiteHeader />

      <main>
        {/* HERO SECTION */}
        <section className={`svc-hero svc-hero--${data.slug}`}>
          <div className="svc-hero-media" aria-hidden="true">
            <img
              src={data.hero.image}
              alt={data.hero.imageAlt}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = `/services/${data.slug === "palm-reading" ? "palm" : data.slug}-hero-bg.jpg`;
              }}
            />
          </div>
          <div className="svc-hero-scrim" aria-hidden="true" />

          <div className="svc-container svc-hero-inner">
            <div className="svc-hero-copy">
              <p className="svc-hero-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                <span>{data.hero.eyebrow}</span>
                <Sparkles size={14} aria-hidden="true" />
              </p>
              <h1 className="svc-hero-title">{data.hero.title}</h1>
              <p className="svc-hero-subtitle">
                {data.hero.subtitle.split("\n").map((line, idx) => (
                  <span key={`${line}-${idx}`}>
                    {line}
                    {idx === 0 && <br />}
                  </span>
                ))}
              </p>
              <p className="svc-hero-description">{data.hero.description}</p>
              <div className="svc-hero-actions">
                <button
                  type="button"
                  className="svc-btn-gold"
                  onClick={() => openBooking()}
                >
                  <span>{data.hero.primaryAction}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                <a
                  className="svc-btn-whatsapp"
                  href={whatsappTopicUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  <span>{data.hero.secondaryAction}</span>
                </a>
              </div>
            </div>
          </div>

          <aside className="svc-hero-quote" aria-label="Quote by Pandit Krishna Sharma">
            <blockquote>
              <span className="svc-quote-mark" aria-hidden="true">“</span>
              {data.hero.quote.split("\n").map((line, idx, arr) => (
                <span key={`${line}-${idx}`}>
                  {line}
                  {idx < arr.length - 1 && <br />}
                </span>
              ))}
              <span className="svc-quote-close" aria-hidden="true">”</span>
            </blockquote>
            <cite>{data.hero.quoteAuthor}</cite>
          </aside>
        </section>

        {/* PARCHMENT BODY WRAPPER */}
        <div className="svc-parchment-band">
          {/* OUR SERVICES ROW */}
          <section className="svc-services" aria-labelledby="svc-services-heading">
            <div className="svc-container">
              <div className="svc-ornate-heading">
                <span className="svc-ornate-line svc-ornate-line--left" aria-hidden="true" />
                <h2 id="svc-services-heading">{data.servicesSection.title}</h2>
                <span className="svc-ornate-line svc-ornate-line--right" aria-hidden="true" />
              </div>

              <div
                className="svc-tile-grid"
                style={{ "--svc-cols": cardCount }}
              >
                {data.servicesSection.items.map((item) => {
                  const Icon = serviceIconMap[item.icon] || Sparkles;
                  const cleanLabel = item.label.replace(/\n/g, " ");
                  return (
                    <div
                      className="svc-tile"
                      key={cleanLabel}
                    >
                      <span className="svc-tile-icon" aria-hidden="true">
                        <Icon size={34} strokeWidth={1.65} />
                      </span>
                      <span className="svc-tile-label">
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

          {/* WHY CHOOSE + CITIES TWO-COLUMN DARK PANEL */}
          <section className="svc-feature-duo" aria-label="Why choose us and service locations">
            <div className="svc-container svc-duo-grid">
              {/* Left card: Why Choose */}
              <article className="svc-dark-card svc-why-card">
                <div className="svc-dark-card-bg" aria-hidden="true">
                  <img src={data.whyChoose.image} alt={data.whyChoose.imageAlt} />
                </div>
                <div className="svc-dark-card-scrim" aria-hidden="true" />
                <div className="svc-dark-card-content">
                  <h2>{data.whyChoose.title}</h2>
                  <ul className="svc-check-list">
                    {data.whyChoose.points.map((point) => (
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

              {/* Right card: Cities Across India */}
              <article className="svc-dark-card svc-cities-card">
                <div className="svc-cities-heading">
                  <span className="svc-cities-line" aria-hidden="true" />
                  <h2>{data.citiesSection.title}</h2>
                  <span className="svc-cities-line" aria-hidden="true" />
                </div>
                <div className="svc-city-pills">
                  {data.citiesSection.cities.map((city) => {
                    const href =
                      data.slug === "astrology"
                        ? getAstrologyLocationHref(city)
                        : data.slug === "vastu"
                          ? getVastuLocationHref(city)
                          : data.slug === "palm-reading"
                            ? getPalmReadingLocationHref(city)
                            : null;

                    return href ? (
                      <Link
                        href={href}
                        className="svc-city-pill"
                        key={city}
                      >
                        <MapPin size={14} aria-hidden="true" />
                        <span>{city}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="svc-city-pill"
                        key={city}
                        onClick={() => openBooking(city)}
                      >
                        <MapPin size={14} aria-hidden="true" />
                        <span>{city}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="svc-btn-gold svc-cities-cta"
                  onClick={() => openBooking("")}
                >
                  <span>{data.citiesSection.buttonLabel}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </article>
            </div>
          </section>

          {/* PROCESS + TESTIMONIALS + FAQ THREE-COLUMN ROW */}
          <section className="svc-info-trio" aria-label="Process, testimonials and FAQs">
            <div className="svc-container svc-trio-grid">
              {/* Consultation Process */}
              <article className="svc-cream-panel">
                <h2 className="svc-panel-title">{data.process.title}</h2>
                <div className="svc-process-steps">
                  {data.process.steps.map((step, idx) => {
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
                        {idx < data.process.steps.length - 1 && (
                          <span className="svc-step-arrow" aria-hidden="true">
                            <ArrowRight size={16} />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>

              {/* Video & Text Testimonials */}
              <article className="svc-cream-panel svc-testimonial-panel">
                <h2 className="svc-panel-title">{data.testimonials.title}</h2>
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
                          <PiStarFill size={17} key={i} aria-hidden="true" />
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
                  {testimonials.map((t, idx) => (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={idx === testimonialIndex}
                      aria-label={`Testimonial ${idx + 1}: ${t.author}`}
                      className={`svc-t-dot${idx === testimonialIndex ? " svc-t-dot--active" : ""}`}
                      key={t.author}
                      onClick={() => setTestimonialIndex(idx)}
                    />
                  ))}
                </div>
              </article>

              {/* Frequently Asked Questions */}
              <article className="svc-cream-panel svc-faq-panel">
                <h2 className="svc-panel-title">{data.faq.title}</h2>
                <div className="svc-faq-list">
                  {data.faq.items.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        className={`svc-faq-item${isOpen ? " svc-faq-item--open" : ""}`}
                        key={item.question}
                      >
                        <button
                          type="button"
                          className="svc-faq-q"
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
                        <div className="svc-faq-a" aria-hidden={!isOpen}>
                          <div className="svc-faq-a-inner">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            </div>
          </section>
        </div>

        {/* CLOSING CTA BANNER */}
        <section className="svc-closing">
          <img
            src={data.closing.image || "/astrology-banner-background.png"}
            alt=""
            className="svc-closing-bg"
            aria-hidden="true"
          />
          <div className="svc-closing-scrim" aria-hidden="true" />
          <div className="svc-container svc-closing-inner">
            <div className="svc-closing-copy">
              <h2>{data.closing.title}</h2>
              <p>{data.closing.subtitle}</p>
            </div>
            <button
              type="button"
              className="svc-btn-gold svc-closing-btn"
              onClick={() => openBooking("")}
            >
              <span>{data.closing.buttonLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </section>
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
          aria-labelledby="svc-booking-title"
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
              <Sparkles size={13} aria-hidden="true" />
              {data.topicName}
            </span>
            <h2 id="svc-booking-title">
              {selectedCity
                ? `Book Consultation in ${selectedCity}`
                : `Book Your ${data.topicName}`}
            </h2>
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
                  City
                  <input
                    type="text"
                    name="city"
                    defaultValue={selectedCity}
                    placeholder="e.g. Noida / Online"
                  />
                </label>
              </div>
              <label>
                Your Question / Requirement
                <textarea
                  name="message"
                  rows={3}
                  placeholder={`Share briefly what you need help with for ${data.topicName}`}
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

export default function ServiceDetailPage({ data }) {
  return (
    <SiteContentProvider>
      <ServiceDetailContent data={data} />
    </SiteContentProvider>
  );
}
