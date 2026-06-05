import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    category: "EXPERIENCE",
    title: "Java Full Stack Developer Intern",
    subtitle: "TAP Academy | Feb 2026 – Present | Bengaluru, Karnataka",
    description: "Developing 3+ full-stack modules per sprint using Core Java, OOP principles, and Spring Boot. Building responsive UIs with HTML and CSS, contributing to 2+ end-to-end features per module. Applying industry-standard practices: code reviews, agile workflows, and debugging under mentorship."
  },
  {
    category: "EDUCATION",
    title: "B.Tech in Computer Science and Engineering",
    subtitle: "CMR University | Aug 2022 – May 2026 | Bengaluru, Karnataka",
    description: "Deep dive into algorithms, software systems, databases, computer networks, and full-stack application development. Maintained academic performance of 7.25/10 CGPA."
  },
  {
    category: "EDUCATION",
    title: "Intermediate (Class XII)",
    subtitle: "Sri Chaitanya College | 2020 – 2022 | Bellary, Karnataka",
    description: "Focused on core science subjects (Mathematics, Physics, Chemistry) preparing a strong analytical foundation for engineering."
  },
  {
    category: "EDUCATION",
    title: "SSLC (Class X)",
    subtitle: "SRI Ragavendra English Medium High School | 2019 – 2020 | Bellary, Karnataka",
    description: "Completed secondary school curriculum with honors, establishing core logic and mathematical fundamentals."
  }
];

export default function Experience() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const svgRef = useRef(null);

  useGSAP(() => {
    // 1. Line Drawing Scroll Trigger
    const path = pathRef.current;
    if (path) {
      const length = 10000; // fixed large value instead of getTotalLength()
      
      // Initialize svg path properties
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length
      });

      // Animate strokeDashoffset with scroll
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 25%",
          end: "bottom 75%",
          scrub: true
        }
      });
    }

    // 2. Timeline Card Entrance Triggers
    gsap.from(containerRef.current.querySelectorAll(".timeline-item"), {
      opacity: 0,
      y: 80,
      duration: 1.2,
      stagger: 0.25,
      ease: "power4.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: containerRef });

  return (
    <section id="journey" ref={containerRef} style={sectionStyle}>
      <div className="section-header timeline-item">
        <span className="section-label">04 — JOURNEY</span>
        <h2 className="scramble-heading" style={titleStyle}>Experience & Education</h2>
      </div>

      <div style={timelineContainerStyle}>
        {/* Animated Central SVG Line */}
        <div style={lineWrapperStyle} className="timeline-line-container">
          <svg width="2" height="100%" style={{ display: "block" }} ref={svgRef}>
            <path
              ref={pathRef}
              d="M1,0 L1,10000"
              stroke="var(--accent-color)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Timeline Items */}
        <div style={itemsListStyle}>
          {timelineData.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={idx}
                className="timeline-item"
                style={itemRowStyle(isLeft)}
              >
                {/* Visual Dot on Line */}
                <div className="timeline-dot" style={dotStyle(isLeft)} />

                {/* Content Block */}
                <div className="timeline-card-content" style={cardStyle(isLeft)}>
                  <span className="font-mono" style={categoryLabelStyle}>
                    {item.category}
                  </span>
                  <h3 style={itemTitleStyle}>{item.title}</h3>
                  <h4 className="font-mono" style={itemSubtitleStyle}>
                    {item.subtitle}
                  </h4>
                  <p style={itemDescStyle}>{item.description}</p>
                </div>

                {/* Empty element for column spacer in grid */}
                <div style={spacerStyle} />
              </div>
            );
          })}
        </div>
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

const timelineContainerStyle = {
  position: "relative",
  marginTop: "60px",
  width: "100%"
};

const lineWrapperStyle = {
  position: "absolute",
  left: "50%",
  top: "0",
  bottom: "0",
  width: "2px",
  transform: "translateX(-50%)"
};

const itemsListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "48px",
  width: "100%"
};

const itemRowStyle = (isLeft) => ({
  display: "grid",
  gridTemplateColumns: isLeft ? "1fr 1fr" : "1fr 1fr",
  gap: "80px",
  width: "100%",
  textAlign: isLeft ? "right" : "left",
  position: "relative",
  direction: isLeft ? "ltr" : "rtl" // Swaps alignment grids automatically
});

const dotStyle = (isLeft) => ({
  position: "absolute",
  left: "50%",
  top: "32px",
  width: "10px",
  height: "10px",
  borderRadius: "50%",
  backgroundColor: "var(--bg-color)",
  border: "2.5px solid var(--accent-color)",
  transform: "translateX(-50%)",
  zIndex: 3
});

const cardStyle = (isLeft) => ({
  gridColumn: isLeft ? "1" : "2",
  direction: "ltr", // resets reading layout direction inside cards
  textAlign: "left",
  backgroundColor: "var(--bg-darker)",
  border: "1px solid var(--border-color)",
  padding: "32px",
  borderRadius: "16px",
  position: "relative",
  transition: "border-color 0.3s ease, transform 0.3s ease",
  cursor: "none"
});

const spacerStyle = {
  gridColumn: "unset"
};

const categoryLabelStyle = {
  fontSize: "12px",
  color: "var(--accent-color)",
  letterSpacing: "0.08em"
};

const itemTitleStyle = {
  fontSize: "clamp(18px, 1.5vw, 22px)",
  fontWeight: "500",
  marginTop: "10px",
  color: "var(--text-primary)"
};

const itemSubtitleStyle = {
  fontSize: "12px",
  color: "var(--text-muted)",
  marginTop: "4px",
  fontWeight: "400"
};

const itemDescStyle = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "var(--text-muted)",
  marginTop: "16px"
};

// CSS updates for responsiveness and timeline interactions
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  .timeline-card-content:hover {
    border-color: var(--accent-color) !important;
    transform: translateY(-4px);
  }
  @media (max-width: 768px) {
    .timeline-line-container {
      left: 15px !important;
    }
    .timeline-dot {
      left: 15px !important;
      transform: translateX(-50%) !important;
    }
    .timeline-item {
      grid-template-columns: 1fr !important;
      gap: 0 !important;
      direction: ltr !important;
      text-align: left !important;
    }
    .timeline-card-content {
      grid-column: 1 !important;
      margin-left: 40px !important;
      width: calc(100% - 40px) !important;
    }
  }
`;
document.head.appendChild(styleElement);
