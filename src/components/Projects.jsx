import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import netflixImg from "../assets/netflix.png";
import aurawearImg from "../assets/aurawear.png";
import emsImg from "../assets/ems.png";

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    id: "01",
    title: "Netflix Clone",
    type: "High-Fidelity Streaming UI",
    stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    year: "2026",
    description: "Recreated the Netflix landing page with 3 responsive breakpoints, carousel rows, and hover-triggered animations. Structured 5+ UI sections with CSS Flexbox and Grid for pixel-perfect fidelity across desktop, tablet, and mobile. Published via Netlify with optimized assets, achieving consistent sub-2-second page load times.",
    github: "https://github.com/Mukund2007/NETFLIX_CLONE",
    live: "https://nettflix-clone-mukund.netlify.app/",
    themeClass: "netflix-mockup"
  },
  {
    id: "02",
    title: "AuraWear",
    type: "Full-Stack E-Commerce Platform",
    stack: ["Java Servlets", "JSP", "JSTL", "MySQL", "Maven", "Docker", "Render"],
    year: "2026",
    description: "Engineered a full-featured e-commerce platform using MVC architecture with 4 DAOs and 20+ Servlet controllers. Integrated OTP-based email auth, a 3-mode theme system, and a cinematic orders dashboard. Containerized with Docker and deployed on Render with Aiven MySQL in under 5 minutes.",
    github: "https://github.com/Mukund2007/AURAWEAR_E-Commerce_Application",
    live: "https://aurawear-e-commerce-apllication.onrender.com/",
    themeClass: "aurawear-mockup"
  },
  {
    id: "03",
    title: "Employee Management System",
    type: "Full-Stack Enterprise CRUD Application",
    stack: ["Spring Boot", "React", "Vite", "JWT", "Spring Security", "MySQL", "Vercel", "Render"],
    year: "2025",
    description: "Developed a full-stack CRUD app with 10+ REST API endpoints using a Spring Boot backend and React + Vite frontend. Implemented 2-role RBAC (Admin and User) using Spring Security and JWT. Designed an analytics dashboard tracking 4+ KPIs with Recharts, a leave management module, and CSV export. Deployed across Render and Vercel.",
    github: "https://github.com/Mukund2007/EMPLOYEE_MANAGEMENT_SYSTEM",
    live: "https://employeemanagementsystem-lemon.vercel.app/",
    themeClass: "ems-mockup"
  }
];

export default function Projects() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Reveal project rows
    gsap.from(containerRef.current.querySelectorAll(".project-reveal"), {
      y: 80,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: containerRef });

  return (
    <section id="work" ref={containerRef} style={sectionStyle}>
      <div className="section-header project-reveal" style={headerStyle}>
        <span className="section-label">02 — WORK</span>
        <h2 className="scramble-heading" style={titleStyle}>Selected Projects</h2>
        
        {/* Large ghost section counter */}
        <span className="ghost-text" style={sectionCounterStyle}>
          02
        </span>
      </div>

      <div style={listStyle}>
        {projectsData.map((project) => (
          <article key={project.id} className="project-row project-reveal" style={rowStyle}>
            {/* FIRST CHILD: CLASSIFIED STAMP */}
            <div className="classified-stamp">CASE STUDY</div>

            {/* Meta (Left) */}
            <div style={metaStyle}>
              <span className="font-mono" style={idStyle}>
                {`PRJ-0${project.id}`}
              </span>
              <span className="font-mono" style={yearStyle}>
                {project.year}
              </span>
            </div>

            {/* Title & Info (Center) */}
            <div style={infoStyle}>
              <h3 className="project-title" style={projectTitleStyle}>
                {project.title}
              </h3>
              <p style={projectTypeStyle}>{project.type}</p>

              {/* File metadata line */}
              <p className="font-mono" style={fileMetaStyle}>
                {`FILE_${project.id} · CLASSIFIED · ${project.year}`}
              </p>
              
              {/* Stack Pills */}
              <div style={stackContainerStyle}>
                {project.stack.map((tech) => (
                  <span key={tech} className="font-mono" style={techPillStyle}>
                    {tech}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="project-desc" style={descStyle}>
                {project.description}
              </p>

              {/* Action Links */}
              <div style={linksContainerStyle}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-element terminal-line"
                  style={linkStyle}
                  aria-label={`View code for ${project.title}`}
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-element terminal-line"
                  style={linkStyle}
                  aria-label={`Live demo of ${project.title}`}
                >
                  Live Demo
                </a>
              </div>
            </div>

            {/* Mockup Slide-In (Right-Center) */}
            <div className="project-mockup-wrapper">
              <div className={`mockup-content ${project.themeClass}`} style={mockupContentBaseStyle}>
                {project.id === "01" ? (
                  <img src={netflixImg} alt="Netflix Clone Screenshot" style={mockupImageStyle} />
                ) : project.id === "02" ? (
                  <img src={aurawearImg} alt="AuraWear Screenshot" style={mockupImageStyle} />
                ) : (
                  <img src={emsImg} alt="Employee Management System Screenshot" style={mockupImageStyle} />
                )}
              </div>
            </div>

            {/* Accent Arrow Indicator */}
            <div className="project-arrow-wrap" style={arrowContainerStyle}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1.5"
                className="project-arrow"
                style={arrowIconStyle}
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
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

const headerStyle = {
  position: "relative"
};

const titleStyle = {
  fontSize: "clamp(32px, 4vw, 56px)",
  fontWeight: "500",
  marginTop: "10px"
};

const sectionCounterStyle = {
  position: "absolute",
  right: "8%",
  top: "0",
  fontSize: "clamp(80px, 10vw, 140px)",
  fontFamily: "var(--font-mono)",
  color: "transparent",
  WebkitTextStroke: "1px rgba(255, 255, 255, 0.06)",
  lineHeight: "1",
  pointerEvents: "none",
  userSelect: "none"
};

const listStyle = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  marginTop: "40px"
};

const rowStyle = {
  position: "relative",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  padding: "64px 0",
  borderBottom: "1px solid var(--border-color)",
  overflow: "hidden",
  transition: "padding 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease"
};

const metaStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  minWidth: "60px"
};

const idStyle = {
  fontSize: "14px",
  color: "var(--accent-color)"
};

const yearStyle = {
  fontSize: "12px",
  color: "var(--text-muted)"
};

const infoStyle = {
  flex: 1,
  paddingLeft: "40px",
  maxWidth: "700px"
};

const projectTitleStyle = {
  fontSize: "clamp(22px, 2.2vw, 32px)",
  fontWeight: "500",
  color: "var(--text-primary)",
  transition: "color 0.3s ease, font-size 0.3s ease"
};

const projectTypeStyle = {
  fontSize: "14px",
  color: "var(--text-muted)",
  marginTop: "4px",
  fontWeight: "300"
};

const fileMetaStyle = {
  fontSize: "10px",
  color: "var(--text-muted)",
  opacity: 0.5,
  marginTop: "6px",
  letterSpacing: "0.05em"
};

const stackContainerStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginTop: "16px"
};

const techPillStyle = {
  fontSize: "11px",
  backgroundColor: "rgba(255, 255, 255, 0.02)",
  border: "1px solid var(--border-color)",
  padding: "4px 10px",
  borderRadius: "12px",
  color: "var(--text-muted)"
};

const descStyle = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "var(--text-muted)",
  marginTop: "20px",
  maxHeight: "0px",
  opacity: 0,
  overflow: "hidden",
  transition: "max-height 0.4s ease, opacity 0.4s ease"
};

const linksContainerStyle = {
  display: "flex",
  gap: "20px",
  marginTop: "20px"
};

const linkStyle = {
  fontSize: "13px",
  fontFamily: "var(--font-mono)",
  color: "var(--accent-color)",
  letterSpacing: "0.05em",
  textTransform: "uppercase"
};

const arrowContainerStyle = {
  padding: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const arrowIconStyle = {
  transition: "transform 0.4s ease, stroke 0.3s ease"
};

// Mockups styling
const mockupContentBaseStyle = {
  width: "100%",
  height: "100%",
  backgroundColor: "#111",
  position: "relative",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden"
};

const mockupImageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "top center"
};

// Appended Style Tag for complex CSS transitions
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  /* Project Row Hover Effects */
  .project-row::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(200, 241, 53, 0.04) 0%, rgba(200, 241, 53, 0.005) 100%);
    transform: scaleY(0);
    transform-origin: bottom;
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 1;
    pointer-events: none;
  }
  .project-row:hover::before {
    transform: scaleY(1);
    transform-origin: top;
  }

  /* Accent left border that animates in on hover */
  .project-row::after {
    content: "";
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 2px;
    background: var(--accent-color);
    transform: scaleY(0);
    transform-origin: bottom;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 2;
    pointer-events: none;
  }
  .project-row:hover::after {
    transform: scaleY(1);
    transform-origin: top;
  }

  .project-row:hover {
    padding-left: 24px !important;
    padding-right: 24px !important;
    border-bottom-color: var(--accent-color);
  }
  .project-row:hover h3 {
    color: var(--accent-color);
    font-size: clamp(24px, 2.4vw, 36px) !important; /* Font shift */
  }
  .project-row:hover .project-desc {
    max-height: 120px;
    opacity: 1;
  }
  .project-row:hover .project-arrow {
    transform: rotate(45deg);
    stroke: var(--accent-color);
  }
  
  /* Mockup Container Animation - Size increased to 320x180 */
  .project-mockup-wrapper {
    position: absolute;
    right: 12%;
    top: 50%;
    transform: translateY(-50%) translateX(30px) scale(0.85);
    opacity: 0;
    width: 320px;
    height: 180px;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.6);
    overflow: hidden;
    pointer-events: none;
    z-index: 2;
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease;
  }
  .project-row:hover .project-mockup-wrapper {
    opacity: 1;
    transform: translateY(-50%) translateX(0) scale(1);
  }

  @media (max-width: 991px) {
    .project-mockup-wrapper {
      display: none !important;
    }
    .project-row {
      flex-direction: column !important;
      align-items: stretch !important;
      padding: 32px 0 !important;
    }
    .project-row:hover {
      padding-left: 0 !important;
      padding-right: 0 !important;
    }
    .project-row .project-desc {
      max-height: 200px !important;
      opacity: 1 !important;
    }
    .project-arrow-wrap {
      display: none !important;
    }
    #work .project-reveal {
      padding-left: 0 !important;
    }
  }
`;
document.head.appendChild(styleElement);
