import React, { useEffect, useState } from "react";
import gsap from "gsap";

const KONAMI = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a"
];

const MESSAGES = [
  "> KONAMI CODE DETECTED...",
  "> CLEARANCE LEVEL: MAXIMUM",
  "> DECRYPTING CLASSIFIED FILES...",
  "> ACCESS GRANTED.",
  "> WELCOME TO THE MAINFRAME, USER.",
  "$ MUKUNDA MADHAVA REDDY K — LOADED_"
];

export default function KonamiEgg() {
  const [keys, setKeys] = useState([]);
  const [active, setActive] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    const handleKey = (e) => {
      setKeys(prev => {
        const next = [...prev, e.key].slice(-10);
        if (next.join(",") === KONAMI.join(",")) {
          setActive(true);
          setVisibleLines([]);
        }
        return next;
      });
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (!active) return;

    // Flash effect
    const flash = document.createElement("div");
    flash.style.cssText = `
      position: fixed; inset: 0; 
      background: var(--accent-color); 
      z-index: 99999; 
      pointer-events: none;
      opacity: 0.06;
    `;
    document.body.appendChild(flash);
    gsap.to(flash, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
      onComplete: () => flash.remove()
    });

    // Stagger terminal lines
    MESSAGES.forEach((_, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i]);
      }, i * 400);
    });

    // Auto-dismiss after all lines + pause
    const dismissTimer = setTimeout(() => {
      setActive(false);
      setVisibleLines([]);
    }, MESSAGES.length * 400 + 2400);

    return () => clearTimeout(dismissTimer);
  }, [active]);

  if (!active) return null;

  return (
    <div style={overlayStyle} onClick={() => setActive(false)}>
      <div style={terminalStyle}>
        {/* Title bar */}
        <div style={titleBarStyle}>
          <div style={{ display: "flex", gap: "6px" }}>
            <span style={dot("#FF5F57")} />
            <span style={dot("#FFBD2E")} />
            <span style={dot("#28CA41")} />
          </div>
          <span style={titleTextStyle}>classified — bash</span>
          <div style={{ width: "48px" }} />
        </div>

        {/* Lines */}
        <div style={bodyStyle}>
          {MESSAGES.map((msg, i) => (
            <div
              key={i}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: i === 5 ? "16px" : "13px",
                color: i === 5 ? "var(--accent-color)" : "var(--terminal-green)",
                fontWeight: i === 5 ? "600" : "400",
                letterSpacing: "0.03em",
                opacity: visibleLines.includes(i) ? 1 : 0,
                transform: visibleLines.includes(i)
                  ? "translateY(0)"
                  : "translateY(6px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
                marginBottom: i === 4 ? "16px" : "0",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {msg}
              {i === 5 && visibleLines.includes(i) && (
                <span style={blinkStyle} />
              )}
            </div>
          ))}
          <p style={dismissStyle}>[ click anywhere to dismiss ]</p>
        </div>
      </div>
    </div>
  );
}

// Styles
const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,0.85)",
  backdropFilter: "blur(6px)",
  zIndex: 99998,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const terminalStyle = {
  width: "520px",
  maxWidth: "92vw",
  border: "1px solid rgba(200,241,53,0.4)",
  borderRadius: "4px",
  overflow: "hidden",
  boxShadow: "0 0 80px rgba(200,241,53,0.12), 0 0 160px rgba(200,241,53,0.04)",
};

const titleBarStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#1a1a1a",
  padding: "10px 14px",
  borderBottom: "1px solid rgba(200,241,53,0.15)",
};

const dot = (color) => ({
  display: "inline-block",
  width: "11px",
  height: "11px",
  borderRadius: "50%",
  backgroundColor: color,
});

const titleTextStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "11px",
  color: "#666",
  flex: 1,
  textAlign: "center",
};

const bodyStyle = {
  backgroundColor: "#050505",
  padding: "28px 32px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minHeight: "220px",
};

const blinkStyle = {
  display: "inline-block",
  width: "9px",
  height: "18px",
  backgroundColor: "var(--accent-color)",
  marginLeft: "3px",
  animation: "blink 0.75s step-end infinite",
  verticalAlign: "middle",
};

const dismissStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "10px",
  color: "#444",
  marginTop: "16px",
  letterSpacing: "0.1em",
};
