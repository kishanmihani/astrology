"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PiCalendarDots } from "react-icons/pi";
import { useSiteContent } from "./SiteContentProvider";
import { serviceDropdownItems } from "../data/service-pages";

export default function SiteHeader() {
  const siteContent = useSiteContent();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const homeHref = pathname === "/" ? "#home" : "/#home";
  const contactHref = "/contact";
  const isServiceRoute =
    pathname === "/astrology" ||
    pathname.startsWith("/astrology/") ||
    pathname === "/vastu" ||
    pathname.startsWith("/vastu/") ||
    pathname === "/palm-reading" ||
    pathname.startsWith("/palm-reading/");

  function resolveHref(href) {
    return href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  }

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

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
              <Phone size={13} className="phone-mark" /> {siteContent.contact.phoneDisplay}
            </a>
            <a
              href={`${siteContent.contact.whatsappLink}?text=${encodeURIComponent(
                "Hello Pandit Krishna Sharma ji, I would like to book a consultation.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp size={14} className="whatsapp-mark" /> {siteContent.topBar.whatsappAction}
            </a>
            <a className="top-book" href={contactHref}>
              <PiCalendarDots size={14} /> {siteContent.topBar.bookingAction}
            </a>
          </div>
        </div>
      </div>
      <div className="navbar">
        <a
          className="brand"
          href={homeHref}
          aria-label={`${siteContent.brand.name} ${siteContent.ui.homeLinkLabel}`}
          onClick={() => {
            setMenuOpen(false);
            setServicesOpen(false);
          }}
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
          {(() => {
            const baseNav = siteContent.navigation.filter((item) => item.href !== "/admin");
            const hasBlog = baseNav.some((item) => item.href === "/blog");
            const navItems = hasBlog
              ? baseNav
              : [
                  ...baseNav.slice(0, -1),
                  { label: "Blog", href: "/blog" },
                  ...baseNav.slice(-1),
                ];
            return navItems;
          })().map((item) => {
            const href = resolveHref(item.href);
            const isActive =
              item.href === "/about"
                ? pathname === "/about"
                : item.href === "/media"
                  ? pathname === "/media"
                  : item.href === "/testimonials"
                    ? pathname === "/testimonials"
                    : item.href === "/contact"
                      ? pathname === "/contact"
                      : item.href === "/blog"
                        ? pathname === "/blog" || pathname.startsWith("/blog/")
                        : item.href === "#home"
                          ? pathname === "/"
                          : item.label === "Services" && isServiceRoute;

            if (item.label === "Services") {
              return (
                <div
                  className={`nav-dropdown${servicesOpen ? " nav-dropdown--open" : ""}`}
                  key={item.label}
                  ref={dropdownRef}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-link nav-dropdown-trigger${isActive ? " nav-link--active" : ""}`}
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesOpen((open) => !open)}
                  >
                    {item.label}
                    <ChevronDown
                      size={12}
                      className={`nav-dropdown-caret${servicesOpen ? " nav-dropdown-caret--open" : ""}`}
                    />
                  </button>
                  <div className="nav-dropdown-menu" role="menu">
                    {serviceDropdownItems.map((sub) => (
                      <a
                        key={sub.href}
                        href={sub.href}
                        role="menuitem"
                        className={`nav-dropdown-item${
                          pathname === sub.href ||
                          (sub.href === "/astrology" && pathname.startsWith("/astrology/")) ||
                          (sub.href === "/vastu" && pathname.startsWith("/vastu/")) ||
                          (sub.href === "/palm-reading" && pathname.startsWith("/palm-reading/"))
                            ? " nav-dropdown-item--active"
                            : ""
                        }`}
                        onClick={() => {
                          setServicesOpen(false);
                          setMenuOpen(false);
                        }}
                      >
                        <strong>{sub.label}</strong>
                        <small>{sub.description}</small>
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <a
                className={`nav-link${item.href === "/admin" ? " nav-link--admin" : ""}${isActive ? " nav-link--active" : ""}`}
                href={href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
