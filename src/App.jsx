import React, { useRef, useState, useEffect } from "react";
import { ReactLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Components
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";
import KonamiEgg from "./components/KonamiEgg";

// ─── Text Scramble Utility ────────────────────────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";

export function scrambleText(el, finalText, duration = 800) {
  if (!el) return;
  const total = finalText.length;
  const stepTime = duration / (total * 6);
  let frame = 0;
  const maxFrames = total * 6;

  const interval = setInterval(() => {
    const resolved = Math.floor(frame / 6);
    let display = "";
    for (let i = 0; i < total; i++) {
      if (i < resolved) {
        display += finalText[i];
      } else {
        display += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
    }
    el.textContent = display;
    frame++;
    if (frame >= maxFrames) {
      el.textContent = finalText;
      clearInterval(interval);
    }
  }, stepTime);
}

// ─── Terminal Boot Lines ──────────────────────────────────────────────────────
const BOOT_LINES = [
  { text: "> system initializing...",                  color: "var(--terminal-green)", size: "13px", delay: 200  },
  { text: "> loading modules: [java] [react] [docker]", color: "var(--terminal-green)", size: "13px", delay: 700  },
  { text: "> portfolio v2.0 — ONLINE",                  color: "var(--terminal-green)", size: "13px", delay: 1300 },
  { text: "> welcome, user.",                            color: "var(--terminal-green)", size: "13px", delay: 1800 },
  { text: "$ MUKUNDA MADHAVA REDDY K_",                 color: "var(--accent-color)",   size: "18px", delay: 2200 },
];

export default function App() {
  const loaderRef    = useRef(null);
  const [visibleLines, setVisibleLines] = useState([false, false, false, false, false]);
  const [loaderDone, setLoaderDone]     = useState(false);

  // Stagger each terminal line reveal
  useEffect(() => {
    const timers = BOOT_LINES.map((line, i) =>
      setTimeout(() => {
        setVisibleLines(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, line.delay)
    );

    // Trigger GSAP exit after last line
    const exitTimer = setTimeout(() => setLoaderDone(true), 2800);
    return () => { timers.forEach(clearTimeout); clearTimeout(exitTimer); };
  }, []);

  // GSAP slide-up exit
  useGSAP(() => {
    if (!loaderDone) return;
    gsap.to(loaderRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: "power4.inOut",
      onComplete: () => gsap.set(loaderRef.current, { display: "none" }),
    });
  }, [loaderDone]);

  // Wire scramble to all .scramble-heading elements after mount
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const original = el.dataset.original || el.textContent;
          el.dataset.original = original;
          // skip if prefers-reduced-motion
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          scrambleText(el, original, 800);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    const headings = document.querySelectorAll(".scramble-heading");
    headings.forEach(h => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      {/* Dynamic Cursor */}
      <Cursor />

      {/* Progress Bar */}
      <ProgressBar />

      {/* Konami Egg */}
      <KonamiEgg />

      {/* SVG Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* ── Terminal Boot Loader ─────────────────────────────── */}
      <div ref={loaderRef} className="loader-overlay" style={loaderOverlayStyle}>
        <div style={terminalWindowStyle}>
          {/* Title bar */}
          <div style={terminalTitleBarStyle}>
            <div style={dotRowStyle}>
              <span style={trafficDot("#FF5F57")} />
              <span style={trafficDot("#FFBD2E")} />
              <span style={trafficDot("#28CA41")} />
            </div>
            <span style={terminalTitleTextStyle}>bash — 80×24</span>
            <div style={{ width: "48px" }} /> {/* spacer to centre title */}
          </div>

          {/* Terminal body */}
          <div style={terminalBodyStyle}>
            {BOOT_LINES.map((line, i) => (
              <div
                key={i}
                style={{
                  ...terminalLineStyle,
                  color: line.color,
                  fontSize: line.size,
                  opacity: visibleLines[i] ? 1 : 0,
                  transform: visibleLines[i] ? "translateY(0)" : "translateY(4px)",
                  transition: "opacity 0.25s ease, transform 0.25s ease",
                  fontWeight: i === 4 ? "600" : "400",
                }}
              >
                {line.text}
                {/* blinking block cursor on last line */}
                {i === 4 && visibleLines[i] && <span style={blinkCursorStyle} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </ReactLenis>
  );
}

// ── Loader Styles ──────────────────────────────────────────────────────────────
const loaderOverlayStyle = {
  position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
  backgroundColor: "#000",
  zIndex: 10000,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const terminalWindowStyle = {
  width: "480px",
  maxWidth: "92vw",
  border: "1px solid rgba(200,241,53,0.3)",
  borderRadius: "4px",
  overflow: "hidden",
  boxShadow: "0 0 60px rgba(200,241,53,0.06)",
};

const terminalTitleBarStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#1a1a1a",
  padding: "10px 14px",
  borderBottom: "1px solid rgba(200,241,53,0.15)",
};

const dotRowStyle = {
  display: "flex", gap: "6px",
};

const trafficDot = (color) => ({
  display: "inline-block",
  width: "11px", height: "11px",
  borderRadius: "50%",
  backgroundColor: color,
});

const terminalTitleTextStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "11px",
  color: "#666",
  flex: 1,
  textAlign: "center",
};

const terminalBodyStyle = {
  backgroundColor: "#0a0a0a",
  padding: "24px 28px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minHeight: "180px",
};

const terminalLineStyle = {
  fontFamily: "var(--font-mono)",
  letterSpacing: "0.02em",
  lineHeight: 1.5,
  display: "flex",
  alignItems: "center",
  gap: "4px",
};

const blinkCursorStyle = {
  display: "inline-block",
  width: "9px",
  height: "18px",
  backgroundColor: "var(--accent-color)",
  marginLeft: "3px",
  animation: "blink 0.75s step-end infinite",
  verticalAlign: "middle",
};
