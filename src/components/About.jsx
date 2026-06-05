import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const StatCard = ({ number, label, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);

  useEffect(() => {
    let observer;
    if (cardRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            let start = 0;
            const end = parseFloat(number);
            if (isNaN(end)) {
              setCount(number);
              return;
            }
            const duration = 1800; // ms
            const startTime = performance.now();

            const animate = (currentTime) => {
              const elapsedTime = currentTime - startTime;
              const progress = Math.min(elapsedTime / duration, 1);
              // cubic ease-out
              const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
              const currentVal = start + (end - start) * easeOutCubic(progress);

              if (Number.isInteger(end)) {
                setCount(Math.floor(currentVal));
              } else {
                setCount(parseFloat(currentVal.toFixed(2)));
              }

              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };
            requestAnimationFrame(animate);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(cardRef.current);
    }
    return () => {
      if (observer) observer.disconnect();
    };
  }, [number]);

  return (
    <div ref={cardRef} className="stat-card about-animate" style={statCardStyle}>
      <span style={statNumberStyle}>
        {count}
        {suffix}
      </span>
      <span style={statLabelStyle}>{label}</span>
    </div>
  );
};

export default function About() {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(containerRef.current.querySelectorAll(".about-animate"), {
      y: 60,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: containerRef });

  return (
    <section id="about" ref={containerRef} style={aboutSectionStyle}>
      <div className="section-header about-animate">
        <span className="section-label">01 — ABOUT</span>
      </div>

      <div className="grid-2-custom" style={gridStyle}>
        {/* Left Column - 60% */}
        <div style={leftColStyle}>
          <h2 className="about-animate scramble-heading" style={statementStyle}>
            I build things that live on the internet.
          </h2>
          <p className="about-animate" style={paragraphStyle}>
            Full stack developer obsessed with performance, clean architecture, 
            and experiences that feel alive. From containerised Java backends to 
            pixel-perfect frontends — I care about the full picture.
          </p>
          <p className="about-animate" style={subParagraphStyle}>
            My approach combines structured backend design (Spring, OOP, and databases) 
            with experimental and interactive frontend systems. I believe code should 
            not only be efficient and maintainable but also provide a delightful 
            user experience.
          </p>
        </div>

        {/* Right Column - 40% */}
        <div style={rightColStyle}>
          <div style={statsGridStyle}>
            <StatCard number="3" label="Projects Shipped" suffix="+" />
            <StatCard number="5" label="Months Experience" suffix="+" />
            <StatCard number="100" label="Day Coding Streak" suffix="+" />
            <StatCard number="7.25" label="CGPA" suffix="" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Styles
const aboutSectionStyle = {
  backgroundColor: "var(--bg-color)"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1.2fr 0.8fr",
  gap: "60px",
  alignItems: "center"
};

const leftColStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "24px"
};

const statementStyle = {
  fontSize: "clamp(28px, 3.5vw, 44px)",
  fontWeight: "500",
  lineHeight: "1.2",
  color: "var(--text-primary)"
};

const paragraphStyle = {
  fontSize: "clamp(16px, 1.2vw, 18px)",
  lineHeight: "1.6",
  color: "var(--text-muted)"
};

const subParagraphStyle = {
  fontSize: "clamp(14px, 1.1vw, 16px)",
  lineHeight: "1.6",
  color: "var(--text-muted)",
  opacity: 0.8
};

const rightColStyle = {
  width: "100%"
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "20px"
};

const statCardStyle = {
  backgroundColor: "var(--bg-darker)",
  border: "1px solid var(--border-color)",
  padding: "30px 24px",
  borderRadius: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  transition: "border-color 0.3s ease, transform 0.3s ease"
};

const statNumberStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "clamp(28px, 2.5vw, 36px)",
  color: "var(--accent-color)",
  fontWeight: "700"
};

const statLabelStyle = {
  fontSize: "13px",
  color: "var(--text-muted)",
  textTransform: "uppercase",
  letterSpacing: "0.05em"
};

// CSS updates for responsiveness and hover transitions
const styleElement = document.createElement("style");
styleElement.innerHTML = `
  .stat-card:hover {
    border-color: var(--accent-color) !important;
    transform: translateY(-4px);
  }
  @media (max-width: 991px) {
    .grid-2-custom {
      grid-template-columns: 1fr !important;
      gap: 40px !important;
    }
  }
`;
document.head.appendChild(styleElement);
