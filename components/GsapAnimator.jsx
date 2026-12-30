"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GsapAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cleanupTilt = [];

    const ctx = gsap.context(() => {
      // Hero 3D entrance on initial load / route change
      const heroTargets = document.querySelectorAll(
        ".hero-eyebrow, .hero h1, .hero-description, .hero-actions, .hero-stats .stat, .subpage-hero-inner, .media-page-hero-inner, .svc-hero-copy, .blog-hero-inner",
      );
      if (heroTargets.length > 0) {
        gsap.from(heroTargets, {
          y: 26,
          opacity: 0,
          rotateX: 10,
          transformPerspective: 900,
          duration: 0.72,
          stagger: 0.08,
          delay: 0.25,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // Subtle 3D float on hero artwork & quote card
      const floatTargets = document.querySelectorAll(".quote-card-image");
      floatTargets.forEach((el) => {
        gsap.to(el, {
          y: -7,
          rotateY: 3,
          transformPerspective: 800,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Scroll-triggered section headings & content blocks
      const scrollGroups = [
        ".section-heading",
        ".service-card",
        ".about-photo",
        ".about-copy",
        ".quote-card",
        ".award",
        ".press-strip",
        ".media-card",
        ".media-short-card",
        ".media-featured-card",
        ".media-gallery-card",
        ".testimonial-card",
        ".faq-item",
        ".home-blog-card",
        ".closing-inner",
        ".contact-copy",
        ".contact-form",
        ".contact-info-card",
        ".svc-dark-card",
        ".svc-card",
        ".seo-card",
      ];

      scrollGroups.forEach((selector) => {
        const els = gsap.utils.toArray(selector);
        if (els.length === 0) return;

        els.forEach((el, index) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            rotateX: 7,
            transformPerspective: 950,
            duration: 0.65,
            delay: (index % 4) * 0.07,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });
      });

      // Interactive 3D tilt on cards across all pages
      const tiltCards = document.querySelectorAll(
        ".service-card, .media-card, .media-short-card, .media-gallery-card, .testimonial-card, .home-blog-card, .award, .contact-form, .svc-dark-card, .contact-info-card",
      );

      tiltCards.forEach((card) => {
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: relX * 8,
            rotateX: -relY * 8,
            scale: 1.015,
            transformPerspective: 900,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const onLeave = () => {
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanupTilt.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    });

    return () => {
      cleanupTilt.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
