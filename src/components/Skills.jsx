import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const marquee1 = ["Core Java", "Spring Boot", "Spring Security", "Python", "JavaScript", "React", "Vite", "REST APIs"];
const marquee2 = ["MySQL", "Docker", "Git", "GitHub", "Maven", "Netlify", "Render", "Vercel", "Tomcat", "OOP", "DBMS", "DSA"];

const categories = [
  {
    title: "Backend Development",
    skills: ["Core Java", "Python", "Spring Boot", "Spring Security", "Java Servlets", "REST APIs", "JDBC"]
  },
  {
    title: "Frontend Engineering",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Vite", "JSP", "JSTL"]
  },
  {
    title: "Tools & Databases",
    skills: ["MySQL", "Maven", "Git", "GitHub", "Docker", "Apache Tomcat", "Eclipse", "Vercel", "Render", "Netlify"]
  },
  {
    title: "Core Fundamentals",
    skills: ["OOP", "DBMS", "Computer Networks", "Data Structures"]
  }
];

export default function Skills() {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(containerRef.current.querySelectorAll(".skills-reveal"), {
      y: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: containerRef });

  return (
    <section id="skills" ref={containerRef} style={sectionStyle}>
      <div className="section-header skills-reveal">
        <span className="section-label">03 — SKILLS</span>
        <h2 className="scramble-heading" style={titleStyle}>Core Capabilities</h2>
      </div>

      {/* Infinite Scroll Marquees */}
      <div style={marqueesWrapperStyle} className="skills-reveal">
        {/* Row 1: Left to Right */}
        <div className="marquee-container" style={marqueeContainerStyle}>
          <div className="marquee-track right" style={trackStyle("35s")}>
            {/* Repeated to ensure seamless wrapping */}
            {[...marquee1, ...marquee1, ...marquee1, ...marquee1].map((skill, idx) => (
              <span key={`m1-${idx}`} className="skills-pill font-mono" style={pillStyle}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="marquee-container" style={marqueeContainerStyle}>
          <div className="marquee-track left" style={trackStyle("32s")}>
            {[...marquee2, ...marquee2, ...marquee2, ...marquee2].map((skill, idx) => (
              <span key={`m2-${idx}`} className="skills-pill font-mono" style={pillStyle}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Cards */}
      <div className="skills-cards-grid" style={cardsGridStyle}>
        {categories.map((cat, idx) => (
          <div key={idx} className="category-card skills-reveal" style={cardStyle}>
            <h3 style={cardTitleStyle}>{cat.title}</h3>
            <div style={cardPillsWrapperStyle}>
              {cat.skills.map((skill) => (
                <span key={skill} className="font-mono" style={categoryPillStyle}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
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

const marqueesWrapperStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
  margin: "60px 0"
};

const marqueeContainerStyle = {
  overflow: "hidden",
  whiteSpace: "nowrap",
  width: "100%",
  display: "flex"
};

const trackStyle = (duration) => ({
  display: "flex",
  width: "max-content",
  gap: "16px",
  animationDuration: duration,
  animationTimingFunction: "linear",
  animationIterationCount: "infinite"
});

const pillStyle = {
  fontSize: "clamp(13px, 1.2vw, 16px)",
  backgroundColor: "var(--bg-darker)",
  border: "1px solid var(--accent-color)",
  color: "var(--text-primary)",
  padding: "12px 28px",
  borderRadius: "30px",
  display: "inline-block",
  letterSpacing: "0.05em",
  userSelect: "none"
};

const cardsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "24px",
  marginTop: "40px"
};

const cardStyle = {
  backgroundColor: "var(--bg-darker)",
  border: "1px solid var(--border-color)",
  padding: "40px 32px",
  borderRadius: "20px",
  transition: "border-color 0.3s ease, transform 0.3s ease",
  display: "flex",
  flexDirection: "column",
  gap: "24px"
};

const cardTitleStyle = {
  fontSize: "20px",
  fontWeight: "500",
  color: "var(--text-primary)",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "16px"
};

const cardPillsWrapperStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px"
};

const categoryPillStyle = {
  fontSize: "12px",
  backgroundColor: "rgba(255,255,255,0.01)",
  border: "1px solid var(--border-color)",
  color: "var(--text-muted)",
  padding: "6px 14px",
  borderRadius: "15px"
};

// CSS updates for responsiveness and hover transitions
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  .category-card:hover {
    border-color: var(--accent-color) !important;
    transform: translateY(-6px);
  }
  .category-card:hover h3 {
    color: var(--accent-color) !important;
  }
  .marquee-container:hover .marquee-track {
    animation-play-state: paused !important;
  }
  @media (max-width: 1200px) {
    .skills-cards-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 20px !important;
    }
  }
  @media (max-width: 768px) {
    .skills-cards-grid {
      grid-template-columns: 1fr !important;
      gap: 20px !important;
    }
  }
`;
document.head.appendChild(styleElement);
