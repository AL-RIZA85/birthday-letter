import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./ReasonsILoveYou.module.css";

const REASONS = [
  "senyum kamu cantik banget",
  "cara kamu ngomong ke orang tuh beda(kata aku) ",
  "judes kamu cantik",
  "mental kamu kuat sih(jelas anak hotkitchen)",
  "judes kamu lucu imuts serem",
];

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function FlipCard({ reason, index }) {
  const [flipped, setFlipped] = useState(false);
  const [ref, inView] = useInView(0.1);

  const floatStyle = {
    animationDuration: `${3 + (index % 5) * 0.5}s`,
    animationDelay: `${(index % 7) * 0.3}s`,
  };

  return (
    <motion.div
      ref={ref}
      className={styles.cardWrapper}
      style={floatStyle}
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, delay: (index % 10) * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`${styles.card} ${flipped ? styles.flipped : ""}`}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        aria-label={flipped ? reason : `Reason #${index + 1} — click to reveal`}
        onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
      >
        {/* Front */}
        <div className={`${styles.face} ${styles.front}`}>
          <span className={styles.heartIcon}>❤️</span>
          <p className={styles.frontNum}>#{index + 1}</p>
          <p className={styles.frontHint}>tap to reveal</p>
        </div>

        {/* Back */}
        <div className={`${styles.face} ${styles.back}`}>
          <p className={styles.backReason}>{reason}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ReasonsILoveYou() {
  const [titleRef, titleIn] = useInView(0.2);

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ from the heart ✦</p>
        <h2 className="section-title">5 Reasons I Adore You</h2>
        <p className="section-subtitle">Flip each card to read a reason, Denia</p>
      </motion.div>

      <div className={styles.grid}>
        {REASONS.map((reason, i) => (
          <FlipCard key={i} reason={reason} index={i} />
        ))}
      </div>
    </section>
  );
}
