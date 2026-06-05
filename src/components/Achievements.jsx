import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const achievementsData = [
  {
    icon: "🏆",
    title: "Java Programming for Complete Beginners",
    issuer: "Udemy (60.5 hrs)",
    year: "2026",
    desc: "Comprehensive study of Object-Oriented Programming, Java collections, concurrency, database integration, and MVC patterns."
  },
  {
    icon: "📊",
    title: "Data Visualization Virtual Experience",
    issuer: "Tata / Forage",
    year: "2023",
    desc: "Completed visual design tasks, clean datasets representation, dashboards prototyping, and executive analytics presentation."
  },
  {
    icon: "🐍",
    title: "Python for Beginners",
    issuer: "Simplilearn",
    year: "2025",
    desc: "Acquired core programming foundation in scripting, algorithm logic, and basic data processing modules."
  }
];

export default function Achievements() {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(containerRef.current.querySelectorAll(".achievement-card"), {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: containerRef });

  return (
    <section id="achievements" ref={containerRef} style={sectionStyle}>
      <div className="section-header achievement-card">
        <span className="section-label">05 — ACHIEVEMENTS</span>
        <h2 className="scramble-heading" style={titleStyle}>Certifications & Milestones</h2>
      </div>

      <div style={listStyle}>
        {achievementsData.map((item, idx) => (
          <article
            key={idx}
            className="achievement-card"
            style={cardStyle}
            aria-label={`Achievement: ${item.title}`}
          >
            {/* Left side: Icon & Title */}
            <div style={leftColStyle}>
              <span style={iconStyle}>{item.icon}</span>
              <div>
                <h3 style={itemTitleStyle}>{item.title}</h3>
                <p style={itemDescStyle}>{item.desc}</p>
              </div>
            </div>

            {/* Right side: Issuer & Year */}
            <div style={rightColStyle}>
              <span className="font-mono" style={issuerStyle}>
                {item.issuer}
              </span>
              <span className="font-mono" style={yearStyle}>
                {item.year}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// Styling Constants
const sectionStyle = {
  backgroundColor: "var(--bg-color)"
};

const titleStyle = {
  fontSize: "clamp(32px, 4vw, 56px)",
  fontWeight: "500",
  marginTop: "10px"
};

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginTop: "40px",
  width: "100%"
};

const cardStyle = {
  backgroundColor: "var(--bg-darker)",
  border: "1px solid var(--border-color)",
  padding: "30px 40px",
  borderRadius: "16px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "40px",
  transition: "border-color 0.3s ease, transform 0.3s ease, background-color 0.3s ease",
  cursor: "none"
};

const leftColStyle = {
  display: "flex",
  alignItems: "flex-start",
  gap: "24px",
  flex: 1
};

const iconStyle = {
  fontSize: "32px",
  lineHeight: "1",
  marginTop: "2px"
};

const itemTitleStyle = {
  fontSize: "clamp(18px, 1.4vw, 22px)",
  fontWeight: "500",
  color: "var(--text-primary)"
};

const itemDescStyle = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "var(--text-muted)",
  marginTop: "8px",
  maxWidth: "680px"
};

const rightColStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "6px",
  minWidth: "150px"
};

const issuerStyle = {
  fontSize: "13px",
  color: "var(--accent-color)",
  textAlign: "right"
};

const yearStyle = {
  fontSize: "12px",
  color: "var(--text-muted)"
};

// CSS updates for responsiveness and interactions
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  .achievement-card:hover {
    border-color: var(--accent-color) !important;
    transform: translateY(-3px);
    background-color: rgba(200, 241, 53, 0.01) !important;
  }
  @media (max-width: 768px) {
    .achievement-card {
      flex-direction: column !important;
      align-items: flex-start !important;
      gap: 20px !important;
      padding: 24px !important;
    }
    .achievement-card div:last-child {
      align-items: flex-start !important;
      min-width: unset !important;
    }
    .achievement-card span {
      text-align: left !important;
    }
  }
`;
document.head.appendChild(styleElement);
