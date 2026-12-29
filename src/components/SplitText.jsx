import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText);

const SplitText = ({
  text,
  className = "",
  delay = 50, // stagger delay in ms
  initialDelay = 0.2, // delay before intro starts (in seconds)
  duration = 0.7,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  tag = "p",
  animateOnMount = false, // <-- Set true for first section / hero
  onLetterAnimationComplete,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !text) return;

    // Prevent flash of unstyled/unanimated text before GSAP runs
    gsap.set(el, { visibility: "visible" });

    const splitInstance = new GSAPSplitText(el, {
      type: splitType,
      linesClass: "split-line",
      wordsClass: "split-word",
      charsClass: "split-char",
    });

    const targets =
      splitType === "lines"
        ? splitInstance.lines
        : splitType === "words"
        ? splitInstance.words
        : splitInstance.chars;

    const animationConfig = {
      ...to,
      duration,
      ease,
      delay: animateOnMount ? initialDelay : 0,
      stagger: delay / 1000,
      onComplete: () => {
        onLetterAnimationComplete?.();
      },
    };

    // Only attach ScrollTrigger if it's NOT an immediate intro animation
    if (!animateOnMount) {
      const startPct = (1 - threshold) * 100;
      const start = `top ${startPct}%${rootMargin ? `+=${rootMargin}` : ""}`;
      animationConfig.scrollTrigger = {
        trigger: el,
        start,
        once: true,
      };
    }

    const tween = gsap.fromTo(targets, { ...from }, animationConfig);

    return () => {
      tween.kill();
      splitInstance.revert();
    };
  }, [text, delay, initialDelay, duration, ease, splitType, threshold, rootMargin, animateOnMount]);

  const Tag = tag;

  return (
    <Tag
      ref={ref}
      style={{
        textAlign,
        display: "inline-block",
        overflow: "hidden",
        visibility: "hidden", // Hidden until GSAP initializes to prevent flicker
      }}
      className={className}
    >
      {text}
    </Tag>
  );
};

export default SplitText;
