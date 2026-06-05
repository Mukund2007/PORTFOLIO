import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const containerRef = useRef(null);
  const crosshairRef = useRef(null);
  const dotRef = useRef(null);
  
  // 8 trail dot refs
  const trailRefs = useRef([]);
  trailRefs.current = [];

  const addToTrailRefs = (el) => {
    if (el && !trailRefs.current.includes(el)) {
      trailRefs.current.push(el);
    }
  };

  useEffect(() => {
    // If device doesn't support hover/fine pointer, don't show the custom cursor
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    // Set initial position and opacity to 0
    gsap.set(containerRef.current, { opacity: 0 });
    gsap.set([crosshairRef.current, dotRef.current], { xPercent: -50, yPercent: -50 });
    trailRefs.current.forEach((el) => {
      gsap.set(el, { xPercent: -50, yPercent: -50 });
    });

    // Create quickTo smooth tweens for crosshair and dot
    const xToMain = gsap.quickTo(crosshairRef.current, "x", { duration: 0.08, ease: "power3.out" });
    const yToMain = gsap.quickTo(crosshairRef.current, "y", { duration: 0.08, ease: "power3.out" });
    const xToDot = gsap.quickTo(dotRef.current, "x", { duration: 0.05, ease: "power3.out" });
    const yToDot = gsap.quickTo(dotRef.current, "y", { duration: 0.05, ease: "power3.out" });

    // Create quickTo for 8 trail dots, with increasing lag duration
    const trailXTo = trailRefs.current.map((el, i) => 
      gsap.quickTo(el, "x", { duration: 0.1 + i * 0.035, ease: "power2.out" })
    );
    const trailYTo = trailRefs.current.map((el, i) => 
      gsap.quickTo(el, "y", { duration: 0.1 + i * 0.035, ease: "power2.out" })
    );

    let isVisible = false;

    const handleMouseMove = (e) => {
      if (!isVisible) {
        gsap.to(containerRef.current, { opacity: 1, duration: 0.2 });
        isVisible = true;
      }
      const { clientX, clientY } = e;
      xToMain(clientX);
      yToMain(clientY);
      xToDot(clientX);
      yToDot(clientY);

      trailXTo.forEach((toX) => toX(clientX));
      trailYTo.forEach((toY) => toY(clientY));
    };

    const handleMouseLeave = () => {
      gsap.to(containerRef.current, { opacity: 0, duration: 0.2 });
      isVisible = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleMouseEnterInteractive = () => {
      // Rotate 45deg to look like an 'X' and scale to 1.3
      gsap.to(crosshairRef.current, {
        rotation: 45,
        scale: 1.3,
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.to(dotRef.current, {
        scale: 1.5,
        backgroundColor: "#FFFFFF",
        duration: 0.3
      });
    };

    const handleMouseLeaveInteractive = () => {
      // Rotate back to 0deg (+) and scale 1.0
      gsap.to(crosshairRef.current, {
        rotation: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.to(dotRef.current, {
        scale: 1,
        backgroundColor: "var(--accent-color)",
        duration: 0.3
      });
    };

    const attachHoverListeners = () => {
      const interactives = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, .project-row, .achievements-card, .timeline-item, .skills-pill"
      );
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
        el.addEventListener("mouseenter", handleMouseEnterInteractive);
        el.addEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };

    attachHoverListeners();

    const observer = new MutationObserver(attachHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
      const interactives = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, .project-row, .achievements-card, .timeline-item, .skills-pill"
      );
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };
  }, []);

  // Check if prefers-reduced-motion or mobile is active
  const isReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div ref={containerRef} style={{ pointerEvents: "none", position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: 10000 }}>
      {/* Lagging physics tail (8 dots) */}
      {!isReducedMotion && Array.from({ length: 8 }).map((_, i) => {
        const opacity = 0.8 - (i * 0.09);
        const size = 6 - (i * 0.5);
        return (
          <div
            key={i}
            ref={addToTrailRefs}
            className="cursor-trail"
            style={{
              top: 0,
              left: 0,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: "var(--accent-color)",
              opacity: opacity,
              boxShadow: "0 0 8px var(--accent-color)",
            }}
          />
        );
      })}

      {/* Rotating Crosshair */}
      <div
        ref={crosshairRef}
        style={{
          position: "relative",
          width: "24px",
          height: "24px",
          pointerEvents: "none",
          zIndex: 10001,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <div className="cursor-h" style={{ 
          position: "absolute", 
          width: "20px", height: "1px", 
          backgroundColor: "var(--accent-color)",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)"
        }} />
        <div className="cursor-v" style={{ 
          position: "absolute",
          width: "1px", height: "20px", 
          backgroundColor: "var(--accent-color)",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)"
        }} />
      </div>

      {/* Center Dot */}
      <div
        ref={dotRef}
        className="cursor-dot-center"
        style={{
          top: 0,
          left: 0,
          width: "4px",
          height: "4px",
          backgroundColor: "var(--accent-color)",
          borderRadius: "50%",
        }}
      />
    </div>
  );
}
