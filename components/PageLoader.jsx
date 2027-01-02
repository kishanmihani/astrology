"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);
  const coreRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    setVisible(true);
    const ctx = gsap.context(() => {
      if (!overlayRef.current) return;

      gsap.set(overlayRef.current, { autoAlpha: 1, scale: 1 });
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });

      gsap.to(ringOuterRef.current, {
        rotation: 360,
        rotationY: 22,
        duration: 2.2,
        repeat: -1,
        ease: "none",
      });

      gsap.to(ringInnerRef.current, {
        rotation: -360,
        rotationX: 22,
        duration: 1.8,
        repeat: -1,
        ease: "none",
      });

      gsap.fromTo(
        coreRef.current,
        { scale: 0.9, opacity: 0.85 },
        {
          scale: 1.06,
          opacity: 1,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        },
      );

      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.to(barRef.current, {
        scaleX: 1,
        duration: 0.55,
        ease: "power2.out",
      }).to(overlayRef.current, {
        autoAlpha: 0,
        scale: 1.04,
        duration: 0.35,
        ease: "power2.inOut",
      });
    }, overlayRef);

    return () => ctx.revert();
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="page-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="page-loader-stage">
        <div ref={ringOuterRef} className="page-loader-ring page-loader-ring--outer" />
        <div ref={ringInnerRef} className="page-loader-ring page-loader-ring--inner" />
        <div ref={coreRef} className="page-loader-core">
          <img
            src="/logo-icon.png"
            alt="Pandit Krishna Sharma"
            className="page-loader-logo-img"
          />
        </div>
      </div>
      <p className="page-loader-brand">Pandit Krishna Sharma</p>
      <div className="page-loader-bar-track">
        <div ref={barRef} className="page-loader-bar-fill" />
      </div>
    </div>
  );
}
