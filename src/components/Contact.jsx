import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);
  const magneticBtnRef = useRef(null);
  const magneticWrapRef = useRef(null);

  // Magnetic Button Effect
  useEffect(() => {
    const wrap = magneticWrapRef.current;
    const btn = magneticBtnRef.current;
    if (!wrap || !btn) return;

    const handleMouseMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1.1, 0.4)"
      });
    };

    wrap.addEventListener("mousemove", handleMouseMove);
    wrap.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      wrap.removeEventListener("mousemove", handleMouseMove);
      wrap.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // GSAP Entrance reveals
  useGSAP(() => {
    gsap.from(sectionRef.current.querySelectorAll(".contact-reveal"), {
      opacity: 0,
      y: 60,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: sectionRef });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("mukundamadhavareddy540@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" ref={sectionRef} style={sectionStyle}>
      {/* Background Ghost Text */}
      <span className="ghost-text" style={ghostHeadingStyle}>
        HELLO
      </span>

      <div className="section-header contact-reveal">
        <span className="section-label">06 — CONTACT</span>
      </div>

      <div style={contentWrapperStyle}>
        {/* Full-width massive heading */}
        <div style={{ zIndex: 1, position: "relative" }}>
          <h2 className="contact-reveal scramble-heading" style={headingStyle}>
            LET'S BUILD SOMETHING.
          </h2>
          <p className="contact-reveal" style={introTextStyle}>
            Open to full-time roles, internships, and interesting projects.
          </p>
        </div>

        {/* Full-width horizontal divider line */}
        <div className="contact-reveal h-divider" style={{ margin: "20px 0", zIndex: 1 }} />

        {/* 3-Column flex row */}
        <div className="contact-reveal contact-3-col" style={threeColStyle}>
          {/* Column 1: Email Copy */}
          <div style={colStyle(false)}>
            <span className="font-mono" style={colLabelStyle}>EMAIL</span>
            <div style={{ position: "relative", marginTop: "12px", width: "100%" }}>
              <button
                onClick={handleCopyEmail}
                aria-label="Copy Email to Clipboard"
                className="interactive-element email-trigger-btn"
                style={emailButtonStyle}
              >
                mukundamadhavareddy540@gmail.com
              </button>
              <span style={tooltipStyle(copied)} className="font-mono">
                {copied ? "✓ Copied!" : "Click to copy email"}
              </span>
            </div>
          </div>

          {/* Column 2: Social Links Stacked */}
          <div style={colStyle(false)}>
            <span className="font-mono" style={colLabelStyle}>SOCIALS</span>
            <div style={socialColStackStyle}>
              <a
                href="https://github.com/Mukund2007"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                style={socialLinkStyle}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/mukunda-madhava-reddy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                style={socialLinkStyle}
              >
                LinkedIn
              </a>
              <a
                href="tel:+919353562416"
                aria-label="Phone Call Link"
                style={socialLinkStyle}
              >
                +91 9353562416
              </a>
            </div>
          </div>

          {/* Column 3: Magnetic CTA */}
          <div style={colStyle(true)}>
            <div style={ctaWrapperStyle}>
              <div
                ref={magneticWrapRef}
                className="magnetic-wrap"
                style={{ display: "inline-block", padding: "15px" }}
              >
                <a
                  href="mailto:mukundamadhavareddy540@gmail.com"
                  ref={magneticBtnRef}
                  className="glow-btn"
                  aria-label="Send a Message Mail Link"
                  style={magneticButtonStyle}
                >
                  <span>Send a Message</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Styling Constants
const sectionStyle = {
  backgroundColor: "var(--bg-color)",
  paddingBottom: "160px",
  position: "relative",
  overflow: "hidden"
};

const ghostHeadingStyle = {
  position: "absolute",
  bottom: "0",
  left: "5%",
  fontSize: "clamp(200px, 28vw, 400px)",
  color: "transparent",
  WebkitTextStroke: "1px rgba(255,255,255,0.025)",
  pointerEvents: "none",
  zIndex: 0,
  lineHeight: 0.8,
  userSelect: "none"
};

const contentWrapperStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "60px",
  marginTop: "40px",
  width: "100%"
};

const headingStyle = {
  fontSize: "clamp(40px, 7vw, 120px)",
  fontWeight: "700",
  lineHeight: "1.05",
  color: "#FFFFFF",
  letterSpacing: "-0.03em",
  wordBreak: "break-word",
  overflowWrap: "break-word"
};

const introTextStyle = {
  fontSize: "clamp(16px, 1.3vw, 20px)",
  lineHeight: "1.6",
  color: "var(--text-muted)",
  marginTop: "32px",
  maxWidth: "600px"
};

const threeColStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "40px",
  width: "100%",
  zIndex: 1
};

const colStyle = (isRightAlign) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: isRightAlign ? "flex-end" : "flex-start",
  flex: 1,
  width: "100%"
});

const colLabelStyle = {
  fontSize: "11px",
  color: "var(--text-muted)",
  letterSpacing: "0.1em"
};

const emailButtonStyle = {
  background: "none",
  border: "none",
  color: "var(--text-primary)",
  fontSize: "clamp(14px, 1.4vw, 20px)",
  fontFamily: "var(--font-mono)",
  fontWeight: "500",
  cursor: "none",
  textAlign: "left",
  padding: "10px 0",
  borderBottom: "1.5px solid var(--border-color)",
  width: "fit-content",
  transition: "border-bottom-color 0.3s ease, color 0.3s ease"
};

const tooltipStyle = (visible) => ({
  position: "absolute",
  left: "0",
  bottom: "-24px",
  fontSize: "11px",
  color: visible ? "var(--accent-color)" : "var(--text-muted)",
  opacity: visible ? 1 : 0.7,
  transform: visible ? "translateY(0)" : "translateY(-2px)",
  transition: "all 0.3s ease",
  pointerEvents: "none"
});

const socialColStackStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  marginTop: "12px"
};

const socialLinkStyle = {
  color: "var(--text-primary)",
  fontSize: "14px",
  fontFamily: "var(--font-mono)",
  opacity: 0.8,
  transition: "opacity 0.3s ease, color 0.3s ease"
};

const ctaWrapperStyle = {
  marginTop: "12px"
};

const magneticButtonStyle = {
  padding: "18px 40px",
  display: "inline-block",
  textAlign: "center"
};

// CSS updates for responsiveness and hover transitions
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  .email-trigger-btn:hover {
    border-bottom-color: var(--accent-color) !important;
    color: var(--accent-color) !important;
  }
  .contact-3-col a:not(.glow-btn):hover {
    opacity: 1 !important;
    color: var(--accent-color) !important;
  }
  @media (max-width: 1200px) {
    #contact h2 {
      font-size: clamp(36px, 6vw, 80px) !important;
    }
  }
  @media (max-width: 991px) {
    .contact-3-col {
      flex-direction: column !important;
      align-items: flex-start !important;
      gap: 40px !important;
    }
    .contact-3-col > div {
      align-items: flex-start !important;
      width: 100% !important;
    }
    .contact-3-col > div:last-child {
      align-items: center !important;
    }
    #contact {
      padding-bottom: 100px !important;
    }
  }
`;
document.head.appendChild(styleElement);
