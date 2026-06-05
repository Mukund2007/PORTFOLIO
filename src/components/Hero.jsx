import React, { useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const words = ["Full Stack Developer", "Java Engineer", "Open Source Contributor"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 30 : 70);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  useEffect(() => {
    setCurrentText(words[index].substring(0, subIndex));
  }, [subIndex, index]);

  // Periodic random text glitch effect trigger
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth <= 768) {
      return;
    }

    const triggerGlitch = () => {
      setIsGlitching(true);
      setTimeout(() => {
        setIsGlitching(false);
      }, 300);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.25) {
        triggerGlitch();
      }
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // GSAP Entrance Animations
  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Reveal text elements
    tl.from(".hero-title-line-1 .hero-word", {
      y: 120,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      stagger: 0.15,
      delay: 1.5
    });

    tl.from(".hero-title-line-2 .hero-word", {
      y: 120,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      stagger: 0.15
    }, "-=1.0");

    tl.from(".hero-fade-in", {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1
    }, "-=0.8");

    // ── ScrollTrigger: Split name apart on scroll ──────────────────
    ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      pin: false,
      onUpdate: (self) => {
        const progress = self.progress;
        const line1 = document.querySelector(".hero-title-line-1");
        const line2 = document.querySelector(".hero-title-line-2");
        const divider = document.querySelector(".hero-title-divider");
        if (line1) {
          gsap.set(line1, {
            x: -progress * 180,
            opacity: 1 - progress * 1.4,
          });
        }
        if (line2) {
          gsap.set(line2, {
            x: progress * 180,
            opacity: 1 - progress * 1.4,
          });
        }
        if (divider) {
          gsap.set(divider, {
            scaleX: 1 - progress * 1.2,
            opacity: 1 - progress * 1.5,
            transformOrigin: "center",
          });
        }
      },
    });
  }, []);

  const driftSymbols = [
    { char: "{ }", top: "18%", left: "8%", size: "40px", duration: "12s" },
    { char: ";", top: "25%", left: "85%", size: "48px", duration: "9s" },
    { char: "< >", top: "75%", left: "12%", size: "36px", duration: "11s" },
    { char: "public", top: "82%", left: "75%", size: "22px", duration: "14s" },
    { char: "class", top: "48%", left: "88%", size: "20px", duration: "10s" },
    { char: "() =>", top: "14%", left: "60%", size: "26px", duration: "13s" }
  ];

  return (
    <section id="hero" className="flex-center" style={heroSecStyle}>
      {/* Drifting symbols background */}
      {driftSymbols.map((sym, idx) => (
        <span
          key={idx}
          className="drift-symbol"
          style={{
            position: "absolute",
            top: sym.top,
            left: sym.left,
            fontSize: sym.size,
            fontFamily: "var(--font-mono)",
            color: "#ffffff",
            opacity: 0.02,
            pointerEvents: "none",
            userSelect: "none",
            animation: `drift ${sym.duration} ease-in-out infinite`,
            zIndex: 0
          }}
        >
          {sym.char}
        </span>
      ))}

      {/* Large background index number */}
      <span className="ghost-text" style={ghostIndexStyle}>
        001
      </span>

      {/* Vertical text label on the far left edge */}
      <span className="vertical-labelStyle" style={verticalLabelStyle}>
        PORTFOLIO 2026
      </span>

      {/* Available for work status badge (pill-badge style) */}
      <div className="hero-fade-in pill-badge" style={statusBadgeStyle}>
        <span className="blink-dot" />
        <span style={statusLabelStyle}>Available for work</span>
      </div>

      {/* Central Left Content sitting at bottom-left */}
      <div style={contentContainerStyle}>
        <h1 className="hero-title-line-1" style={titleLine1Style}>
          <span
            className={`hero-word hero-glitch ${isGlitching ? "glitching" : ""}`}
            data-text="MUKUNDA"
            style={wordStyle}
          >
            MUKUNDA
          </span>
        </h1>

        {/* Thin horizontal line separator */}
        <div className="hero-title-divider" style={titleDividerStyle} />

        <h1 className="hero-title-line-2" style={titleLine2Style}>
          <span className="hero-word outline-text" style={wordStyle}>MADHAVA REDDY</span>
        </h1>
        
        {/* Typewriter text with left border accent */}
        <div className="hero-fade-in" style={typewriterContainerStyle}>
          <span style={typewriterTextStyle}>{currentText}</span>
          <span className="typewriter-cursor" />
        </div>
      </div>

      {/* Full-width bottom info bar */}
      <div className="hero-fade-in" style={bottomBarStyle}>
        {/* Left: Contact Info */}
        <div style={bottomLeftInfoStyle}>
          <a href="mailto:mukundamadhavareddy540@gmail.com" aria-label="Email Address">
            mukundamadhavareddy540@gmail.com
          </a>
          <span style={{ margin: "0 12px", color: "var(--border-color)" }}>|</span>
          <a href="tel:+919353562416" aria-label="Phone number">
            +91 9353562416
          </a>
        </div>

        {/* Center: Stack Details */}
        <div style={bottomCenterStackStyle} className="font-mono desktop-stack">
          <span>[ Java · Spring Boot · React · Docker ]</span>
        </div>

        {/* Right: Scroll indicator */}
        <div style={bottomRightScrollStyle}>
          <span style={scrollTextStyle}>SCROLL</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-color)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="scroll-arrow"
            style={arrowStyle}
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>
      </div>
    </section>
  );
}

// Inline Styles
const heroSecStyle = {
  height: "100vh",
  width: "100%",
  padding: "0 8% 120px 8%",
  position: "relative",
  flexDirection: "column",
  justifyContent: "flex-end",
  alignItems: "flex-start",
  borderBottom: "1px solid var(--border-color)",
  backgroundColor: "var(--bg-color)",
  overflow: "hidden"
};

const ghostIndexStyle = {
  position: "absolute",
  top: "8%",
  right: "8%",
  fontSize: "clamp(120px, 18vw, 280px)",
  fontFamily: "var(--font-mono)",
  color: "transparent",
  WebkitTextStroke: "1px rgba(255, 255, 255, 0.04)",
  pointerEvents: "none",
  userSelect: "none",
  zIndex: 0
};

const verticalLabelStyle = {
  position: "absolute",
  left: "32px",
  top: "50%",
  transform: "translateY(-50%) rotate(-90deg)",
  transformOrigin: "center left",
  fontSize: "10px",
  fontFamily: "var(--font-mono)",
  color: "var(--text-muted)",
  letterSpacing: "0.2em",
  opacity: 0.4,
  pointerEvents: "none",
  userSelect: "none"
};

const statusBadgeStyle = {
  position: "absolute",
  top: "140px",
  right: "8%",
  border: "1px solid rgba(16, 185, 129, 0.4)",
  padding: "8px 16px",
  borderRadius: "30px",
  backgroundColor: "rgba(16, 185, 129, 0.06)",
  display: "inline-flex",
  alignItems: "center",
  gap: "8px"
};

const statusLabelStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "12px",
  color: "var(--text-primary)",
  textTransform: "uppercase",
  letterSpacing: "0.05em"
};

const contentContainerStyle = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  zIndex: 1,
  marginTop: "160px"
};

const titleLine1Style = {
  fontSize: "clamp(60px, 11vw, 160px)",
  fontWeight: "700",
  lineHeight: "0.95",
  color: "#FFFFFF",
  letterSpacing: "-0.03em"
};

const titleLine2Style = {
  fontSize: "clamp(60px, 11vw, 160px)",
  fontWeight: "700",
  lineHeight: "0.95",
  letterSpacing: "-0.03em"
};

const titleDividerStyle = {
  width: "100%",
  height: "1px",
  backgroundColor: "var(--border-color)",
  margin: "20px 0"
};

const wordStyle = {
  display: "inline-block"
};

const typewriterContainerStyle = {
  borderLeft: "2px solid var(--accent-color)",
  paddingLeft: "16px",
  marginTop: "24px",
  height: "36px",
  display: "flex",
  alignItems: "center"
};

const typewriterTextStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "clamp(16px, 1.8vw, 22px)",
  color: "var(--accent-color)",
  letterSpacing: "0.02em"
};

const bottomBarStyle = {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  padding: "24px 8%",
  borderTop: "1px solid var(--border-color)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: "var(--bg-color)",
  zIndex: 2
};

const bottomLeftInfoStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "12px",
  color: "var(--text-muted)"
};

const bottomCenterStackStyle = {
  fontSize: "11px",
  color: "var(--text-muted)"
};

const bottomRightScrollStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  fontFamily: "var(--font-mono)"
};

const scrollTextStyle = {
  fontSize: "11px",
  color: "var(--text-muted)",
  letterSpacing: "0.15em"
};

const arrowStyle = {
  animation: "bounce-arrow 1.6s ease-in-out infinite"
};

// Add float and arrow bounce animations
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  @keyframes drift {
    0% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-25px) rotate(6deg); }
    100% { transform: translateY(0px) rotate(0deg); }
  }
  @keyframes bounce-arrow {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
  }
  @media (max-width: 991px) {
    #hero {
      padding: 120px 5% 100px 5% !important;
      justify-content: flex-end !important;
    }
    #hero .desktop-stack {
      display: none !important;
    }
    #hero .ghost-text {
      font-size: 160px !important;
      top: 15% !important;
    }
    #hero .pill-badge {
      top: 100px !important;
    }
    #hero .drift-symbol {
      display: none !important;
    }
  }
  @media (max-width: 768px) {
    #hero .vertical-labelStyle {
      display: none !important;
    }
    #hero div:last-child {
      flex-direction: column !important;
      align-items: flex-start !important;
      gap: 16px !important;
      padding: 16px 5% !important;
    }
    #hero div:last-child div {
      margin-top: 0 !important;
    }
  }
`;
document.head.appendChild(styleElement);
