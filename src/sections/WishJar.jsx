import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./WishJar.module.css";

const WISHES = [
  "I hope that whenever ure feeling down, u never have to go through it alone",
  "Hope u always have the courage to chase every dream u want.",
  "Hope ur internship goes smoothly!",
  "I hope u're always surrounded by kind people",
  "Happy Birthday — you deserve every beautiful thing coming your way. 🎂",
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PAPER_COLORS = [
  "#fce8f0", "#fff0e0", "#e8f5e9", "#e8f0fe", "#f3e5f5", "#fff8e1",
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

export default function WishJar() {
  const [queue, setQueue] = useState(() => shuffle(WISHES));
  const [current, setCurrent] = useState(null);
  const [unfolded, setUnfolded] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [paperColor] = useState(() => PAPER_COLORS[Math.floor(Math.random() * PAPER_COLORS.length)]);
  const [titleRef, titleIn] = useInView(0.2);
  const [jarRef, jarIn] = useInView(0.2);
  const sparkleId = useRef(0);

  const spawnSparkles = useCallback(() => {
    const newSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: sparkleId.current++,
      x: 40 + Math.random() * 60,
      y: 20 + Math.random() * 40,
      size: 10 + Math.random() * 14,
      delay: i * 0.05,
    }));
    setSparkles((s) => [...s, ...newSparkles]);
    setTimeout(() => {
      setSparkles((s) => s.filter((sp) => !newSparkles.find((n) => n.id === sp.id)));
    }, 1200);
  }, []);

  const pickWish = useCallback(() => {
    if (queue.length === 0) {
      setQueue(shuffle(WISHES));
    }
    const [next, ...rest] = queue.length > 0 ? queue : shuffle(WISHES);
    setQueue(rest);
    setCurrent(next);
    setUnfolded(false);
    spawnSparkles();
    setTimeout(() => setUnfolded(true), 400);
  }, [queue, spawnSparkles]);

  const closeWish = () => {
    setUnfolded(false);
    setTimeout(() => setCurrent(null), 400);
  };

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ make a wish ✦</p>
        <h2 className="section-title">Wish Jar</h2>
        <p className="section-subtitle">5 wishes, just for you, Denia — click the jar</p>
      </motion.div>

      {/* Jar */}
      <motion.div
        ref={jarRef}
        className={styles.jarScene}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={jarIn ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Sparkle layer */}
        <div className={styles.sparkleLayer} aria-hidden="true">
          {sparkles.map((sp) => (
            <motion.span
              key={sp.id}
              className={styles.sparkle}
              style={{ left: `${sp.x}%`, top: `${sp.y}%`, fontSize: sp.size }}
              initial={{ opacity: 1, scale: 0.4, y: 0 }}
              animate={{ opacity: 0, scale: 1.6, y: -40 }}
              transition={{ duration: 1, delay: sp.delay }}
            >
              ✦
            </motion.span>
          ))}
        </div>

        {/* Glass jar SVG */}
        <button
          className={styles.jar}
          onClick={pickWish}
          aria-label="Pick a wish from the jar"
        >
          <svg
            viewBox="0 0 120 160"
            className={styles.jarSvg}
            aria-hidden="true"
          >
            {/* Jar body */}
            <defs>
              <linearGradient id="jarGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="rgba(255,255,255,0.6)" />
                <stop offset="50%"  stopColor="rgba(255,255,255,0.15)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
              </linearGradient>
              <linearGradient id="jarBase" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="rgba(190,89,133,0.35)" />
                <stop offset="100%" stopColor="rgba(155,69,108,0.55)" />
              </linearGradient>
            </defs>

            {/* Body */}
            <path
              d="M20 50 Q16 55 14 80 Q12 120 14 140 Q16 150 60 150 Q104 150 106 140 Q108 120 106 80 Q104 55 100 50 Z"
              fill="url(#jarBase)"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1"
            />
            {/* Glass shine */}
            <path
              d="M20 50 Q16 55 14 80 Q12 120 14 140 Q16 150 60 150 Q104 150 106 140 Q108 120 106 80 Q104 55 100 50 Z"
              fill="url(#jarGrad)"
            />
            {/* Neck */}
            <rect x="30" y="34" width="60" height="18" rx="4"
              fill="rgba(190,89,133,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            {/* Lid */}
            <rect x="26" y="26" width="68" height="12" rx="6"
              fill="rgba(155,69,108,0.75)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            {/* Papers inside */}
            {[0,1,2,3,4].map((i) => (
              <rect
                key={i}
                x={32 + i * 12}
                y={100 + (i % 3) * 10}
                width="18"
                height="24"
                rx="3"
                fill={PAPER_COLORS[i % PAPER_COLORS.length]}
                transform={`rotate(${-10 + i * 7} ${42 + i * 12} 112)`}
                opacity="0.85"
              />
            ))}
            {/* Shine streak */}
            <path
              d="M28 65 Q30 90 29 120"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <p className={styles.jarLabel}>
            {queue.length} / {WISHES.length} wishes left
          </p>
        </button>
      </motion.div>

      {/* Paper wish */}
      <AnimatePresence>
        {current && (
          <motion.div
            className={styles.wishOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeWish}
          >
            <motion.div
              className={styles.wishPaper}
              style={{ background: paperColor }}
              initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
              animate={
                unfolded
                  ? { scale: 1, rotate: 0, opacity: 1 }
                  : { scale: 0.6, rotate: -8, opacity: 0 }
              }
              exit={{ scale: 0.6, rotate: 8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className={styles.wishEmoji}>✨</p>
              <p className={styles.wishText}>{current}</p>
              <div className={styles.wishButtons}>
                <button className={`btn ${styles.nextWishBtn}`} onClick={pickWish}>
                  Next Wish ✨
                </button>
                <button className={styles.closeWishBtn} onClick={closeWish}>
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
