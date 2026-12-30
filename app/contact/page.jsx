"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SiteContentProvider, { useSiteContent } from "../../components/SiteContentProvider";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

function ContactPageContent() {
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
    <>
      <SiteHeader />
      <main className="subpage-main">
        <section className="subpage-hero">
          <div className="subpage-hero-inner">
            <span className="eyebrow">{siteContent.contactSection.eyebrow}</span>
            <h1 className="subpage-title">
              Contact <span className="heading-accent-gold">Pandit Krishna Sharma</span>
            </h1>
            <p className="subpage-subtitle">{siteContent.contactSection.description}</p>
          </div>
        </section>

        <section className="contact-section section-pad">
          <div className="contact-copy">
            <span className="eyebrow">Direct Consultation</span>
            <h2>{siteContent.contactSection.title}</h2>
            <p>{siteContent.contactSection.footerNote}</p>

            <div className="contact-info-cards">
              <a className="contact-info-card" href={`tel:${siteContent.contact.phoneLink}`}>
                <span className="contact-info-icon">
                  <Phone size={18} />
                </span>
                <span>
                  <small>Call Directly</small>
                  <strong>{siteContent.contact.phoneDisplay}</strong>
                </span>
              </a>
              <a
                className="contact-info-card"
                href={`${siteContent.contact.whatsappLink}?text=${encodeURIComponent(
                  "Hello Pandit Krishna Sharma ji, I would like to book a consultation.",
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-info-icon">
                  <FaWhatsapp size={19} />
                </span>
                <span>
                  <small>WhatsApp Consultation</small>
                  <strong>{siteContent.topBar.whatsappAction}</strong>
                </span>
              </a>
              <a className="contact-info-card" href={`mailto:${siteContent.contact.email}`}>
                <span className="contact-info-icon">
                  <Mail size={18} />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{siteContent.contact.email}</strong>
                </span>
              </a>
              <div className="contact-info-card">
                <span className="contact-info-icon">
                  <MapPin size={18} />
                </span>
                <span>
                  <small>Availability</small>
                  <strong>{siteContent.contact.location}</strong>
                </span>
              </div>
            </div>

            <div className="contact-trust-list">
              <span>
                <Sparkles size={16} /> Expert astrologers
              </span>
              <span>
                <ShieldCheck size={16} /> 100% confidential
              </span>
              <span>
                <Zap size={16} /> Instant support
              </span>
            </div>

            <a className="contact-intro-action" href="/media">
              Watch Videos &amp; Media <ArrowRight size={15} />
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <span className="contact-form-seal" aria-hidden="true">
              <Sparkles size={18} />
            </span>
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
                rows={4}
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
      </main>
      <SiteFooter />
    </>
  );
}

export default function ContactPage() {
  return (
    <SiteContentProvider>
      <ContactPageContent />
    </SiteContentProvider>
  );
}
