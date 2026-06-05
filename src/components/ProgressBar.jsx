import React, { useEffect, useRef } from "react";

export default function ProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const updateBar = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleY(${progress})`;
      }
    };

    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar(); // initialize on mount
    return () => window.removeEventListener("scroll", updateBar);
  }, []);

  return (
    <div style={trackStyle}>
      <div ref={barRef} style={barStyle} />
    </div>
  );
}

const trackStyle = {
  position: "fixed",
  left: 0,
  top: 0,
  width: "2px",
  height: "100vh",
  backgroundColor: "rgba(200,241,53,0.08)",
  zIndex: 9998,
  pointerEvents: "none",
};

const barStyle = {
  width: "100%",
  height: "100%",
  backgroundColor: "var(--accent-color)",
  transformOrigin: "top",
  transform: "scaleY(0)",
  boxShadow: "0 0 8px var(--accent-color)",
};
