import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import styles from "./GiftBox.module.css";

const REVEALS = [
  { type: "letter",  emoji: "💌", title: "A Secret Letter",    body: "There's something I've always wanted to tell you, Denia: you make everything better just by being in it. Thank you for being you." },
  { type: "message", emoji: "🎁", title: "A little surprise gift ", body: "stay tuned deii hehhe" },
  { type: "wish",    emoji: "⭐", title: "A Special Wish",      body: "I wish you, Denia, every good thing the universe has to offer, starting with today and never stopping." },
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

function goldBurst() {
  confetti({
    particleCount: 120,
    spread: 100,
    startVelocity: 40,
    origin: { y: 0.5 },
    colors: ["#d4af37", "#f0d060", "#fff8e7", "#BE5985", "#f9c0d0"],
    shapes: ["star", "circle"],
  });
}

export default function GiftBox() {
  const [phase, setPhase] = useState("idle"); // idle | shaking | open | revealed
  const [reveal, setReveal] = useState(null);
  const [titleRef, titleIn] = useInView(0.2);
  const [boxRef, boxIn] = useInView(0.25);
  const shakeRef = useRef(null);

  const handleClick = () => {
    if (phase === "idle") {
      setPhase("shaking");
      setTimeout(() => {
        setPhase("open");
        goldBurst();
        const pick = REVEALS[Math.floor(Math.random() * REVEALS.length)];
        setReveal(pick);
        setTimeout(() => setPhase("revealed"), 800);
      }, 1400);
    }
  };

  const handleReset = () => {
    setPhase("idle");
    setReveal(null);
  };

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ a surprise awaits ✦</p>
        <h2 className="section-title">Gift Box</h2>
        <p className="section-subtitle">Something special is waiting inside</p>
      </motion.div>

      <motion.div
        ref={boxRef}
        className={styles.scene}
        initial={{ opacity: 0, y: 30 }}
        animate={boxIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Golden light burst */}
        <AnimatePresence>
          {phase === "open" && (
            <motion.div
              className={styles.lightBurst}
              initial={{ scale: 0, opacity: 0.9 }}
              animate={{ scale: 6, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            />
          )}
        </AnimatePresence>

        {/* Gift box button */}
        <button
          ref={shakeRef}
          className={`${styles.giftBtn} ${phase === "shaking" ? styles.shaking : ""} ${phase !== "idle" ? styles.opened : ""}`}
          onClick={handleClick}
          disabled={phase !== "idle"}
          aria-label="Open the gift box"
        >
          {/* Lid */}
          <motion.div
            className={styles.lid}
            animate={phase === "open" || phase === "revealed"
              ? { y: -60, rotate: -15, opacity: 0 }
              : { y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Ribbon top */}
            <div className={styles.ribbonH} />
            <div className={styles.ribbonBow}>
              <div className={styles.bowLeft} />
              <div className={styles.bowRight} />
              <div className={styles.bowKnot} />
            </div>
          </motion.div>

          {/* Box body */}
          <div className={styles.boxBody}>
            <div className={styles.ribbonV} />
          </div>

          {phase === "idle" && (
            <p className={styles.clickHint}>tap to open</p>
          )}
        </button>
      </motion.div>

      {/* Revealed content */}
      <AnimatePresence>
        {phase === "revealed" && reveal && (
          <motion.div
            className={styles.revealCard}
            initial={{ opacity: 0, scale: 0.75, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 30 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
          >
            <motion.span
              className={styles.revealEmoji}
              animate={{ rotate: [0, -10, 10, -6, 0], scale: [1, 1.3, 1] }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {reveal.emoji}
            </motion.span>
            <h3 className={styles.revealTitle}>{reveal.title}</h3>
            <p className={styles.revealBody}>{reveal.body}</p>
            <button className={`btn ${styles.resetBtn}`} onClick={handleReset}>
              🎁 Open another gift
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
