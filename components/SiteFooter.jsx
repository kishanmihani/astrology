"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useSiteContent } from "./SiteContentProvider";
import { getServiceHref } from "../data/service-pages";
import PageSeoSection from "./PageSeoSection";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Certificates & Achievements", href: "#achievements" },
  { label: "Media Coverage", href: "/media" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function SiteFooter() {
  const siteContent = useSiteContent();
  const pathname = usePathname();

  function resolveHref(href) {
    return href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  }

  return (
    <>
      <PageSeoSection />
      <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <a
            className="brand footer-brand"
            href={resolveHref("#home")}
            aria-label={`${siteContent.brand.name} ${siteContent.ui.homeLinkLabel}`}
          >
            <img
              src="/logo.png"
              alt={`${siteContent.brand.name} — ${siteContent.brand.role}`}
              className="brand-logo footer-brand-logo"
            />
          </a>
          <h2 className="footer-heading">About Us</h2>
          <p>{siteContent.about.description}</p>
        </div>

        <nav className="footer-column" aria-label="Quick links">
          <h2 className="footer-heading">Quick Links</h2>
          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}>
                <a href={resolveHref(item.href)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-column" aria-label="Our services">
          <h2 className="footer-heading">Our Services</h2>
          <ul>
            {siteContent.services.items.map((service) => (
              <li key={service.title}>
                <a href={getServiceHref(service.title)}>{service.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <h2 className="footer-heading">Get in Touch</h2>
          <ul className="footer-contact-list">
            <li>
              <Phone size={14} aria-hidden="true" />
              <a href={`tel:${siteContent.contact.phoneLink}`}>
                {siteContent.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <Mail size={14} aria-hidden="true" />
              <a href={`mailto:${siteContent.contact.email}`}>
                {siteContent.contact.email}
              </a>
            </li>
            <li>
              <MapPin size={14} aria-hidden="true" />
              <span>{siteContent.contact.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{siteContent.contactSection.copyright}</p>
        <a href={resolveHref("#home")}>
          {siteContent.ui.backToTop} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
    </>
  );
}
