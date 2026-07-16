import React, { useEffect, useRef } from "react";
import styles from "./FloatingHearts.module.css";

const HEART_COUNT = 18;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

export default function FloatingHearts() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const hearts = [];

    for (let i = 0; i < HEART_COUNT; i++) {
      const heart = document.createElement("div");
      heart.className = styles.heart;
      heart.innerHTML = ["❤️", "🩷", "💕", "💗", "💓"][Math.floor(Math.random() * 5)];

      const size = randomBetween(10, 28);
      const left = randomBetween(0, 100);
      const delay = randomBetween(0, 12);
      const duration = randomBetween(10, 20);
      const drift = randomBetween(-60, 60);

      heart.style.cssText = `
        font-size: ${size}px;
        left: ${left}%;
        bottom: -50px;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
        --drift: ${drift}px;
        opacity: ${randomBetween(0.3, 0.8)};
      `;

      container.appendChild(heart);
      hearts.push(heart);
    }

    return () => {
      hearts.forEach((h) => h.remove());
    };
  }, []);

  return <div ref={containerRef} className={styles.container} aria-hidden="true" />;
}
