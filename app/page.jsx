"use client";

import { useState } from "react";
import { PiStarFill } from "react-icons/pi";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Flower2,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import SiteContentProvider, { useSiteContent } from "../components/SiteContentProvider";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import HomeBlogSection from "../components/HomeBlogSection";
import { FaCircle, FaWhatsapp } from "react-icons/fa";
import { FaAngleLeft,FaAngleRight } from "react-icons/fa6";
import { PiCalendarDots } from "react-icons/pi";
import { getServiceHref } from "../data/service-pages";
const statIcons = {
  users: UsersRound,
  user: Star,
  star: ShieldCheck,
  sparkles: Flower2,
};
const testimonialImages = {
  "Rahul Mehta": "/rahul_Mehta.jpg",
  "Priya Sharma": "/priya_sharma.jpg",
  "Amit Verma": "/Amit_Verma.jpg",
};

function renderTwoToneTitle(title) {
  if (typeof title !== "string") return title;
  if (title.startsWith("How We ")) {
    return (
      <>
        How We <span className="heading-accent-gold">{title.slice(7)}</span>
      </>
    );
  }
  if (title.startsWith("Meet ")) {
    return (
      <>
        Meet <span className="heading-accent-maroon">{title.slice(5)}</span>
      </>
    );
  }
  return title;
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading--light" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-heading-title-h2">{renderTwoToneTitle(title)}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Hero() {
  const siteContent = useSiteContent();
  const titleLines = siteContent.hero.title.split("\n");

  return (
    <section className="hero">
      <div className="hero-art" aria-hidden="true">
        <img src={siteContent.images.hero.src} alt={siteContent.images.hero.alt} />
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-item">
            <span className="hero-eyebrow-check" aria-hidden="true">
              <Check size={10} strokeWidth={3} />
            </span>
            {siteContent.hero.eyebrowOne}
          </span>
          <span className="hero-eyebrow-item">
            <span className="hero-eyebrow-check" aria-hidden="true">
              <Check size={10} strokeWidth={3} />
            </span>
            {siteContent.hero.eyebrowTwo}
          </span>
          <span className="hero-eyebrow-item">
            <span className="hero-eyebrow-check" aria-hidden="true">
              <Check size={10} strokeWidth={3} />
            </span>
            {siteContent.hero.eyebrowThree}
          </span>
        </p>
        <h1>
          {titleLines.map((line, index) => (
            <span className={index === 1 ? "hero-title-accent" : ""} key={`${line}-${index}`}>
              {line}
            </span>
          ))}
        </h1>
        <p className="hero-description">{siteContent.hero.description}</p>
        <div className="hero-actions">
          <a className="button button--gold" href="#contact">
            <PiCalendarDots size={18} /> {siteContent.hero.primaryAction}
            <ArrowRight size={16} />
          </a>
          <a
            className="button button--outline"
            href={`${siteContent.contact.whatsappLink}?text=${encodeURIComponent(
              "Hello Pandit Krishna Sharma ji, I would like to book a consultation.",
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp size={16} className="hero-wa-icon" /> {siteContent.hero.secondaryAction}
          </a>
        </div>
        <div className="hero-stats">
          {siteContent.hero.stats.map((stat) => {
            const Icon = statIcons[stat.icon];
            return (
              <div className="stat" key={stat.value}>
                <Icon size={22} strokeWidth={1.5} />
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <a className="scroll-cue" href="#services" aria-label={siteContent.ui.scrollToServices}>
        <ArrowDownRight size={16} />
      </a>
    </section>
  );
}

function Services() {
  const siteContent = useSiteContent();

  return (
    <section id="services" className="services section-pad">
      <SectionHeading
        eyebrow={siteContent.services.eyebrow}
        title={siteContent.services.title}
        description={siteContent.services.description}
      />
      <div className="service-grid">
        {siteContent.services.items.map((service) => {
          return (
            <a className="service-card" href={getServiceHref(service.title)} key={service.title}>
              <span className="service-icon">
                <img
                  className="service-icon-image"
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                />
              </span>
              <span className="service-copy">
                {/* <span className="service-number">0{index + 1} / {siteContent.ui.serviceCategory}</span> */}
                <strong className="service-title">{service.title}</strong>
                <span className="service-description">{service.description}</span>
                <span className="service-link">
                  <span className="service-link-text">{service.linkLabel}</span> <ArrowRight size={14} />
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  const siteContent = useSiteContent();

  return (
    <section id="about" className="about">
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
        <h2>{renderTwoToneTitle(siteContent.about.title)}</h2>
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
        {/* <a className="text-link" href="#contact">
          {siteContent.about.action} <ArrowRight size={15} />
        </a> */}
      </div>
      <figure className="quote-card">
        <img
          className="quote-card-image"
          src="/template.png"
          alt={siteContent.about.quote}
        />
      </figure>
    </section>
  );
}

function Achievements() {
  const siteContent = useSiteContent();
  const certificates = [
    {
      src: "/IIVC-XN-2026-00051-basic-17-certificate (1).jpg.jpeg",
      title: "Foundation Certification in Vastu Shastra (IIVC)",
      alt: "Foundation Certification in Vastu Shastra (IIVC) certificate",
    },
    {
      src: "/IIVC-XN-2026-00051-advanced-74-certificate (1).jpg.jpeg",
      title: "Vastu Visharad — Advanced Certification (IIVC)",
      alt: "Vastu Visharad — Advanced Certification (IIVC) certificate",
    },
    {
      src: "/IIVC-XN-2026-00051-professional-129-certificate.jpg.jpeg",
      title: "Professional Vastu Course",
      alt: "Professional Vastu Course certificate",
    },
    {
      src: "/IIVC-XN-2026-00051-remedial-certificate.jpg",
      title: "Professional Certification (IIVC)",
      alt: "Professional Certification (IIVC) certificate",
    },
  ];

  return (
    <section id="achievements" className="achievements section-pad">
      <SectionHeading
        title={siteContent.achievements.title}
        description={siteContent.achievements.description}
        light
      />
      <div className="award-grid">
        {certificates.map((certificate) => (
          <article className="award" key={certificate.src}>
            <div className="award-art">
              <img
                className="award-certificate-image"
                src={certificate.src}
                alt={certificate.alt}
              />
            </div>
            <span className="award-caption">{certificate.title}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Press() {
  const siteContent = useSiteContent();
  const outletLogos = [
    "/aajtak.webp",
    "/Zee_News_Logo_2025.svg",
    "/Indiatv.png",
    "/ndtvlogo.jpg",
    "/ABP_News_logo.svg",
    "/Times_Now_logo.svg.webp",
  ];

  return (
    <section className="press-strip" aria-label={siteContent.press.title}>
      <span className="press-heading">{siteContent.press.title}</span>
      {siteContent.press.outlets.map((outlet, index) => (
        <img
          className="press-logo"
          src={outletLogos[index]}
          alt={outlet}
          key={outlet}
        />
      ))}
    </section>
  );
}

function toYouTubeEmbedUrl(url, autoplay = false) {
  if (!url) return "";
  let embed = url;
  if (url.includes("youtube.com/shorts/")) {
    const id = url.split("youtube.com/shorts/")[1].split(/[?#]/)[0];
    embed = `https://www.youtube.com/embed/${id}`;
  }
  if (autoplay && embed.includes("youtube.com/embed/")) {
    const sep = embed.includes("?") ? "&" : "?";
    return `${embed}${sep}autoplay=1`;
  }
  return embed;
}

function getYouTubeId(url) {
  if (!url) return "";
  if (url.includes("youtube.com/shorts/")) {
    return url.split("youtube.com/shorts/")[1].split(/[?#]/)[0];
  }
  if (url.includes("youtube.com/embed/")) {
    return url.split("youtube.com/embed/")[1].split(/[?#]/)[0];
  }
  if (url.includes("youtu.be/")) {
    return url.split("youtu.be/")[1].split(/[?#]/)[0];
  }
  return "";
}

function Media() {
  const siteContent = useSiteContent();
  const [activeVideo, setActiveVideo] = useState(null);
  const [offset, setOffset] = useState(0);
  const [slideDirection, setSlideDirection] = useState(null);
  const items = siteContent.media.items;
  const visibleItems = [...items.slice(offset), ...items.slice(0, offset)];

  function moveCarousel(direction) {
    setSlideDirection(direction);
    setOffset((currentOffset) =>
      direction === "previous"
        ? (currentOffset + items.length - 1) % items.length
        : (currentOffset + 1) % items.length,
    );
  }

  return (
    <section id="media" className="media-section section-pad">
      <SectionHeading
        eyebrow="Media & Videos"
        title={siteContent.media.title}
        description={siteContent.media.description}
      />
      <div className="carousel-shell">
        <button
          className="circle-arrow"
          aria-label={siteContent.ui.previousVideos}
          onClick={() => moveCarousel("previous")}
        >
          <FaAngleLeft size={17} />
        </button>
        <div
          className={`media-grid${slideDirection ? ` media-grid--${slideDirection}` : ""}`}
          key={offset}
        >
          {visibleItems.map((item, index) => {
            const image = siteContent.images.media[(offset + index) % items.length];
            const videoIndex = (offset + index) % items.length;
            const ytId = getYouTubeId(item.videoUrl);
            const thumbSrc = ytId
              ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
              : image.src;

            return (
              <button
                type="button"
                className="media-card"
                key={`${item.title}-${item.type}-${videoIndex}`}
                onClick={() => setActiveVideo(videoIndex)}
              >
                <span className="media-thumbnail media-thumbnail--portrait">
                  <img
                    className="media-image"
                    src={thumbSrc}
                    alt={item.title}
                    style={ytId ? undefined : { objectPosition: image.position }}
                  />
                  <span className="media-badge">{item.type}</span>
                  <span className="play-button">
                    <Play size={18} fill="currentColor" />
                  </span>
                </span>
                <span className="media-card-copy">
                  <span className="media-title">{item.title}</span>
                  <span className="media-watch-cue">
                    Watch Short <ArrowRight size={13} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <button
          className="circle-arrow"
          aria-label={siteContent.ui.nextVideos}
          onClick={() => moveCarousel("next")}
        >
          <FaAngleRight size={17} />
        </button>
      </div>
      <div className="carousel-dots" aria-label={`${siteContent.ui.videoSet} ${offset + 1} of ${items.length}`}>
        {items.map((_, index) => (
          <button
            className={index === offset ? "dot dot--active" : "dot"}
            key={index}
            aria-label={`${siteContent.ui.videoSet} ${index + 1}`}
            onClick={() => {
              setSlideDirection(index < offset ? "previous" : "next");
              setOffset(index);
            }}
          />
        ))}
      </div>
      <div className="media-view-all">
        <a className="button button--gold" href="/media">
          View All Videos &amp; Media <ArrowRight size={16} />
        </a>
      </div>
      {activeVideo !== null && (
        <div className="video-dialog" role="dialog" aria-modal="true" aria-label={siteContent.ui.videoPreview}>
          <div className="video-dialog-card">
            <button
              className="video-dialog-close"
              onClick={() => setActiveVideo(null)}
              aria-label={siteContent.ui.closeVideo}
            >
              <X size={21} />
            </button>
            <div className="video-dialog-art video-dialog-art--short">
              {items[activeVideo].videoUrl ? (
                toYouTubeEmbedUrl(items[activeVideo].videoUrl, true).includes("youtube.com/embed/") ||
                toYouTubeEmbedUrl(items[activeVideo].videoUrl, true).includes("youtube-nocookie.com/embed/") ? (
                  <iframe
                    className="video-player"
                    src={toYouTubeEmbedUrl(items[activeVideo].videoUrl, true)}
                    title={items[activeVideo].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <video
                    className="video-player"
                    controls
                    autoPlay
                    playsInline
                    src={items[activeVideo].videoUrl}
                  />
                )
              ) : (
                <>
                  <img
                    className="video-preview-image"
                    src={siteContent.images.media[activeVideo].src}
                    alt={siteContent.images.media[activeVideo].alt}
                    style={{ objectPosition: siteContent.images.media[activeVideo].position }}
                  />
                  <span className="play-button play-button--large">
                    <Play size={25} fill="currentColor" />
                  </span>
                </>
              )}
            </div>
            <h3>{items[activeVideo].title}</h3>
            <p>
              {items[activeVideo].type}
              {!items[activeVideo].videoUrl && ` · ${siteContent.ui.videoLinksNote}`}
            </p>
            <a href="#contact" className="text-link" onClick={() => setActiveVideo(null)}>
              {siteContent.ui.askAboutSession} <ArrowRight size={15} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

function Testimonials() {
  const siteContent = useSiteContent();
  const [offset, setOffset] = useState(0);
  const [slideDirection, setSlideDirection] = useState(null);
  const items = siteContent.testimonials.items;
  const visibleTestimonials = [...items.slice(offset), ...items.slice(0, offset)];

  function moveCarousel(direction) {
    setSlideDirection(direction);
    setOffset((currentOffset) =>
      direction === "previous"
        ? (currentOffset + items.length - 1) % items.length
        : (currentOffset + 1) % items.length,
    );
  }

  return (
    <section id="testimonials" className="testimonials section-pad">
      <SectionHeading
        title={siteContent.testimonials.title}
        description={siteContent.testimonials.description}
      />
      <div className="testimonial-grid">
        <button
          className="circle-arrow testimonial-arrow"
          aria-label={siteContent.ui.previousTestimonials}
          onClick={() => moveCarousel("previous")}
        >
          <FaAngleLeft size={16} />
        </button>
        {visibleTestimonials.map((item) => {
          const image = item.image || testimonialImages[item.name];
          return (
            <article
              className={`testimonial-card${slideDirection ? ` testimonial-card--${slideDirection}` : ""}`}
              key={`${item.name}-${offset}`}
            >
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
                <span className="stars flex" aria-label={`${item.rating} ${siteContent.ui.starRating}`}>
                  {Array.from({ length: item.rating }, (_, index) => (
                    <PiStarFill size={18} key={index} aria-hidden="true" />
                  ))}
                </span>
              </div>
              <blockquote>“{item.quote}”</blockquote>
            </article>
          );
        })}
        <button
          className="circle-arrow testimonial-arrow"
          aria-label={siteContent.ui.nextTestimonials}
          onClick={() => moveCarousel("next")}
        >
          <FaAngleRight size={16} />
        </button>
      </div>
      <div className="carousel-dots">
        {items.map((item, index) => (
          <button
            className={index === offset ? "dot dot--active" : "dot"}
            key={item.name}
            aria-label={`${siteContent.ui.reviewLabel} ${index + 1}`}
            onClick={() => {
              setSlideDirection(index < offset ? "previous" : "next");
              setOffset(index);
            }}
          />
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const faqItems = [
    {
      question: "What services does Pandit Krishna Sharma offer?",
      answer:
        "Pandit Krishna Sharma offers Astrology Consultation, Vastu Consultation and Palm Reading services.",
    },
    {
      question: "Can I book an online astrology consultation?",
      answer:
        "Yes. Contact us through WhatsApp or the booking button to arrange an online consultation.",
    },
    {
      question: "What details are required for an astrology consultation?",
      answer:
        "Please share your date, time and place of birth, along with a brief description of what you would like guidance on.",
    },
    {
      question: "Do you provide Vastu consultation for homes and businesses?",
      answer:
        "Yes. Vastu guidance is available for homes, offices and business premises.",
    },
    {
      question: "How does a palm reading consultation work?",
      answer:
        "The consultation reviews your palm lines and questions, then provides personalized guidance and practical suggestions.",
    },
    {
      question: "How can I book an appointment with Pandit Ji?",
      answer:
        "Use the booking button or contact us on WhatsApp to request an appointment.",
    },
    {
      question: "Is my personal information kept confidential?",
      answer:
        "Yes. Your personal details are treated with care and kept confidential.",
    },
  ];

  return (
    <section id="faq" className="faq section-pad" aria-labelledby="faq-title">
      <div className="section-heading">
        <span className="eyebrow">Your Questions Answered</span>
        <h2 id="faq-title">Frequently Asked Questions</h2>
      </div>
      <div className="faq-list">
        {faqItems.map((item, index) => (
          <article
            className={`faq-item${openIndex === index ? " faq-item--open" : ""}`}
            key={item.question}
          >
            <button
              className="faq-question"
              type="button"
              id={`faq-question-${index}`}
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpenIndex((currentIndex) => currentIndex === index ? null : index)}
            >
              {item.question}
            </button>
            <div
              className="faq-answer"
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              aria-hidden={openIndex !== index}
            >
              <div className="faq-answer-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  const siteContent = useSiteContent();

  return (
    <section className="closing">
      <img
        src="/astrology-banner-background.png"
        alt=""
        className="closing-bg"
        aria-hidden="true"
      />
      <div className="closing-scrim" aria-hidden="true" />
      <div className="closing-inner section-pad">
        <div className="closing-copy">
          <h2>{siteContent.closing.title}</h2>
          <p>{siteContent.closing.eyebrow}</p>
        </div>
        <a className="svc-btn-gold closing-btn" href="#contact">
          <span>{siteContent.closing.action}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  const siteContent = useSiteContent();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const topic = formData.get("topic");
    const message = formData.get("message");
    const text = siteContent.contactSection.whatsappMessage
      .replace("{name}", name)
      .replace("{topic}", topic)
      .replace("{message}", message);
    window.open(
      `${siteContent.contact.whatsappLink}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="contact-section section-pad">
      <div className="contact-copy">
        <span className="eyebrow">{siteContent.contactSection.eyebrow}</span>
        <h2>{siteContent.contactSection.title}</h2>
        <p>{siteContent.contactSection.description}</p>
        <a className="contact-intro-action" href="#media">
          <span className="contact-intro-play"><Play size={15} fill="currentColor" /></span>
          Watch Introduction
          <ArrowRight size={15} />
        </a>
        <div className="contact-trust-list">
          <span><Sparkles size={16} /> Expert astrologers</span>
          <span><ShieldCheck size={16} /> 100% confidential</span>
          <span><Zap size={16} /> Instant support</span>
        </div>
        <a className="contact-phone" href={`tel:${siteContent.contact.phoneLink}`}>
          <Phone className="contact-phone-icon" size={17} aria-hidden="true" />
          <strong>{siteContent.contact.phoneDisplay}</strong>
        </a>
        <p className="contact-location">{siteContent.contact.location}</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <span className="contact-form-seal" aria-hidden="true"><Sparkles size={18} /></span>
        <label>
          {siteContent.contactSection.nameLabel}
          <input
            autoComplete="name"
            name="name"
            placeholder={siteContent.contactSection.namePlaceholder}
            required
          />
        </label>
        <label>
          {siteContent.contactSection.topicLabel}
          <select name="topic" defaultValue="" required>
            <option value="" disabled>
              {siteContent.contactSection.topicPlaceholder}
            </option>
            {siteContent.contactSection.topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </label>
        <label>
          {siteContent.contactSection.messageLabel}
          <textarea
            name="message"
            placeholder={siteContent.contactSection.messagePlaceholder}
            rows={3}
            required
          />
        </label>
        <button className="button button--gold contact-submit" type="submit">
          <FaWhatsapp size={17} />
          {submitted ? siteContent.ui.whatsappOpened : siteContent.contactSection.submitLabel}
          <ArrowUpRight size={16} />
        </button>
        <small className="form-note">
          <ShieldCheck size={13} />
          {siteContent.contactSection.responseNote}
        </small>
      </form>
    </section>
  );
}

export default function Home() {
  return (
    <SiteContentProvider>
      <main className="min-h-screen">
        <SiteHeader />
        <Hero />
        <Services />
        <About />
        <Achievements />
        <Press />
        <Media />
        <Testimonials />
        <HomeBlogSection />
        <FAQ />
        <Closing />
        <Contact />
        <SiteFooter />
      </main>
    </SiteContentProvider>
  );
}
