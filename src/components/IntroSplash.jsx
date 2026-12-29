import React, { useRef } from "react";
import { gsap } from "gsap";
import SplitText from "./SplitText";

export default function IntroSplash({ onComplete }) {
  const overlayRef = useRef(null);

  const handleTextComplete = () => {
    // Wait 0.5s after text finishes, then slide the intro curtain up
    gsap.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.9,
      delay: 0.5,
      ease: "power4.inOut",
      onComplete: () => {
        onComplete?.();
      },
    });
  };

  return (
    <div
      ref={overlayRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999, // Sits above Navbar and Home section
        backgroundColor: "#0a0a0a",
        color: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 20px",
      }}
    >
      
    </div>
  );
}
