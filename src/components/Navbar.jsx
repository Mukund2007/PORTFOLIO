import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for Active Link Tracking
  useEffect(() => {
    const sections = ["hero", "work", "about", "skills", "journey", "contact"];
    const elements = sections.map((id) => document.getElementById(id)).filter(Boolean);

    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Trigger active section when it covers middle part of screen
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      <header className={scrolled ? "scrolled" : ""} style={headerStyle}>
        <a href="#hero" aria-label="Mukunda Madhava Reddy K Logo" className="logo" style={logoStyle}>
          MMR.
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={navStyle}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.label}
                href={link.href}
                className={`nav-link ${isActive ? "active" : ""}`}
                aria-label={`Scroll to ${link.label}`}
              >
                {link.label}
              </a>
            );
          })}
          <a href="#contact" className="glow-btn" aria-label="Hire Me Button" style={btnStyle}>
            <span>Hire Me</span>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`mobile-menu-toggle ${mobileOpen ? "open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
          style={toggleStyle}
        >
          <span style={mobileLineStyle(mobileOpen, 1)} />
          <span style={mobileLineStyle(mobileOpen, 2)} />
          <span style={mobileLineStyle(mobileOpen, 3)} />
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`} style={mobileMenuDrawerStyle(mobileOpen)}>
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.slice(1);
          return (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`nav-link ${isActive ? "active" : ""}`}
              style={{ ...mobileLinkStyle, position: "relative" }}
              aria-label={`Scroll to ${link.label} mobile`}
            >
              {link.label}
            </a>
          );
        })}
        <a
          href="#contact"
          onClick={() => setMobileOpen(false)}
          className="glow-btn"
          aria-label="Hire Me Button Mobile"
          style={btnStyle}
        >
          <span>Hire Me</span>
        </a>
      </div>
    </>
  );
}

// Inline and Dynamic CSS Styles
const headerStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  padding: "24px 8%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  zIndex: 999,
  transition: "padding 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease"
};

const logoStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "20px",
  fontWeight: "700",
  color: "var(--accent-color)",
  letterSpacing: "0.05em"
};

const navStyle = {
  display: "flex",
  alignItems: "center",
  gap: "32px"
};

const btnStyle = {
  marginLeft: "16px"
};

const toggleStyle = {
  display: "none",
  background: "none",
  border: "none",
  flexDirection: "column",
  justifyContent: "space-between",
  width: "24px",
  height: "16px",
  padding: 0,
  zIndex: 1000
};

const mobileLineStyle = (open, index) => {
  let transform = "none";
  let opacity = 1;
  if (open) {
    if (index === 1) transform = "translateY(7px) rotate(45deg)";
    if (index === 2) opacity = 0;
    if (index === 3) transform = "translateY(-7px) rotate(-45deg)";
  }
  return {
    display: "block",
    width: "100%",
    height: "2px",
    backgroundColor: "var(--text-primary)",
    transition: "transform 0.3s ease, opacity 0.3s ease",
    transform,
    opacity
  };
};

const mobileMenuDrawerStyle = (open) => ({
  position: "fixed",
  top: 0,
  right: open ? "0" : "-100%",
  width: "100%",
  height: "100vh",
  backgroundColor: "var(--bg-darker)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "32px",
  zIndex: 998,
  transition: "right 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
});

const mobileLinkStyle = {
  fontSize: "24px",
  fontWeight: "500",
  letterSpacing: "0.05em",
  textTransform: "uppercase"
};

// Add CSS media query directly in stylesheet for toggling display of desktop/mobile buttons
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  @media (max-width: 768px) {
    .desktop-nav {
      display: none !important;
    }
    .mobile-menu-toggle {
      display: flex !important;
    }
  }
  header.scrolled {
    padding: 16px 8% !important;
    background-color: rgba(10, 10, 10, 0.75) !important;
    backdrop-filter: blur(15px) !important;
    -webkit-backdrop-filter: blur(15px) !important;
    border-bottom: 1px solid var(--border-color) !important;
  }
  .nav-link.active::before {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background-color: var(--accent-color);
  }
`;
document.head.appendChild(styleElement);
