import React, { useState, useEffect } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToTop = (e) => {
    e.preventDefault();
    const hero = document.getElementById("hero");
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer style={footerStyle}>
      {/* Left Credits with blinking dot and SYSTEM ONLINE */}
      <div style={creditsContainerStyle}>
        <span className="font-mono" style={creditsStyle}>
          © 2026 Mukunda Madhava Reddy K
        </span>
        <div style={systemStatusStyle}>
          <span className="system-blink-dot" style={greenDotStyle} />
          <span className="font-mono" style={systemOnlineStyle}>SYSTEM ONLINE</span>
        </div>
      </div>

      {/* Center Build Version info */}
      <div className="font-mono footer-center-info" style={centerInfoStyle}>
        v2.0.0 · BUILD 2026 · ALL SYSTEMS GO · ↑↑↓↓←→←→BA
      </div>

      {/* Right Clock & Scroll to Top */}
      <div style={rightContainerStyle}>
        {time && (
          <div className="font-mono" style={clockStyle}>
            {time}
          </div>
        )}
        <a
          href="#hero"
          onClick={handleScrollToTop}
          aria-label="Scroll back to top of the page"
          className="interactive-element back-to-top-btn"
          style={backToTopStyle}
        >
          <span className="font-mono" style={labelStyle}>
            BACK TO TOP
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-color)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="arrow-up-icon"
            style={arrowStyle}
          >
            <line x1="12" y1="19" x2="12" y2="5"></line>
            <polyline points="5 12 12 5 19 12"></polyline>
          </svg>
        </a>
      </div>
    </footer>
  );
}

// Styling Constants
const footerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "48px 8%",
  backgroundColor: "var(--bg-darker)",
  borderTop: "1px solid var(--border-color)",
  position: "relative",
  zIndex: 10
};

const creditsContainerStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "6px"
};

const creditsStyle = {
  fontSize: "12px",
  color: "var(--text-muted)",
  lineHeight: "1.5"
};

const systemStatusStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px"
};

const greenDotStyle = {
  display: "inline-block",
  width: "6px",
  height: "6px",
  backgroundColor: "#39FF14", // neon terminal green
  borderRadius: "50%",
  boxShadow: "0 0 8px #39FF14"
};

const systemOnlineStyle = {
  fontSize: "10px",
  color: "var(--accent-color)",
  letterSpacing: "0.15em",
  fontWeight: "bold"
};

const centerInfoStyle = {
  fontSize: "11px",
  color: "var(--text-muted)",
  opacity: 0.6,
  letterSpacing: "0.08em"
};

const rightContainerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "8px"
};

const clockStyle = {
  fontSize: "13px",
  color: "var(--text-primary)",
  letterSpacing: "0.1em"
};

const backToTopStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "var(--text-primary)",
  transition: "color 0.3s ease"
};

const labelStyle = {
  fontSize: "12px",
  color: "var(--text-muted)",
  letterSpacing: "0.1em"
};

const arrowStyle = {
  transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
};

// Custom Hover Actions & Mobile Styles
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  @keyframes blink-glow {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }
  .system-blink-dot {
    animation: blink-glow 1.5s ease-in-out infinite;
  }
  .back-to-top-btn:hover {
    color: var(--accent-color) !important;
  }
  .back-to-top-btn:hover .arrow-up-icon {
    transform: translateY(-4px) !important;
  }
  @media (max-width: 768px) {
    footer {
      flex-direction: column !important;
      gap: 24px !important;
      padding: 36px 5% !important;
      text-align: center !important;
      align-items: center !important;
    }
    footer > div, footer > a {
      align-items: center !important;
      text-align: center !important;
    }
    .footer-center-info {
      order: 2;
    }
    footer div:first-child {
      order: 3;
    }
    footer div:last-child {
      order: 1;
      align-items: center !important;
    }
  }
`;
document.head.appendChild(styleElement);
