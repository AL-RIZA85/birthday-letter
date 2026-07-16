import React, { useMemo } from "react";
import styles from "./FloatingStars.module.css";

const STAR_COUNT = 60;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

export default function FloatingStars() {
  const stars = useMemo(() => {
    return Array.from({ length: STAR_COUNT }, (_, i) => ({
      id: i,
      size: randomBetween(1.5, 5),
      top: randomBetween(0, 100),
      left: randomBetween(0, 100),
      delay: randomBetween(0, 8),
      duration: randomBetween(2.5, 6),
      opacity: randomBetween(0.2, 0.9),
    }));
  }, []);

  return (
    <div className={styles.container} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className={styles.star}
          style={{
            width: s.size,
            height: s.size,
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
}
