"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PiCalendarDots } from "react-icons/pi";
import { useSiteContent } from "./SiteContentProvider";

export default function SiteHeader() {
  const siteContent = useSiteContent();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const homeHref = pathname === "/" ? "#home" : "/#home";
  const contactHref = pathname === "/" ? "#contact" : "/#contact";

  function resolveHref(href) {
    return href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  }

  return (
    <header id={pathname === "/" ? "home" : undefined} className="site-header">
      <div className="topline">
        <div className="topline-inner">
          <p>
            <span className="top-om">{siteContent.brand.mark}</span>
            {siteContent.ui.tagline}
          </p>
          <div className="top-contact">
            <a href={`tel:${siteContent.contact.phoneLink}`}>
              <PiCalendarDots size={14} /> {siteContent.contact.phoneDisplay}
            </a>
            <a href={siteContent.contact.whatsappLink} target="_blank" rel="noreferrer">
              <FaWhatsapp size={14} /> {siteContent.topBar.whatsappAction}
            </a>
            <a className="top-book" href={contactHref}>
              {siteContent.topBar.bookingAction}
            </a>
          </div>
        </div>
      </div>
      <div className="navbar">
        <a
          className="brand"
          href={homeHref}
          aria-label={`${siteContent.brand.name} ${siteContent.ui.homeLinkLabel}`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">{siteContent.brand.mark}</span>
          <span>
            <strong>{siteContent.brand.name}</strong>
            <small>{siteContent.brand.role}</small>
          </span>
        </a>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? siteContent.ui.closeNavigation : siteContent.ui.openNavigation}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={`nav-links ${menuOpen ? "nav-links--open" : ""}`}>
          {siteContent.navigation.map((item) => {
            const href = resolveHref(item.href);
            const isActive =
              item.href === "/about"
                ? pathname === "/about"
                : item.href === "#home" && pathname === "/";

            return (
              <a
                className={`nav-link${item.href === "/admin" ? " nav-link--admin" : ""}${isActive ? " nav-link--active" : ""}`}
                href={href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                {item.label === "Services" && <ChevronDown size={12} />}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
