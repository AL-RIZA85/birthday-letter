import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FloatingBalloons.module.css";

const BALLOON_WISHES = [
  "you deserve all the happiness in the world 🌍",
  "Keep shining, the world needs your light ✨",
  "Every day with you is a gift 🎁",
  "You're stronger than you know, Dei 💪",
  "Your smile changes the whole room 😊",
  "I am so lucky to know u.🍀",
  "May this year exceed every expectation 🌠",
  "You are so deeply loved, Denia 💕",
  "Your kindness is your superpower 🦋",
  "Here's to you, Den — you've earned this celebration 🥂",
  "Keep dreaming big, you're capable of anything 🌙",
  "The best chapters of your story are still ahead 📖",
];

const COLORS = [
  "#f48fb1", "#f06292", "#e91e63",
  "#ffb74d", "#ffa726",
  "#80cbc4", "#4db6ac",
  "#ce93d8", "#ba68c8",
  "#aed581",
];

function randomBetween(a, b) { return a + Math.random() * (b - a); }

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

function Balloon({ id, color, left, animDelay, wish, onPop }) {
  const [popped, setPopped] = useState(false);

  const pop = () => {
    if (popped) return;
    setPopped(true);
    onPop(id, wish);
  };

  return (
    <AnimatePresence>
      {!popped && (
        <motion.button
          className={styles.balloon}
          style={{
            left: `${left}%`,
            animationDelay: `${animDelay}s`,
            "--color": color,
            "--color-dark": `${color}cc`,
          }}
          initial={{ y: 40, opacity: 0, scale: 0.4 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 220, damping: 15 }}
          onClick={pop}
          aria-label="Pop this balloon"
        >
          {/* Balloon shape */}
          <svg viewBox="0 0 60 80" className={styles.balloonSvg} aria-hidden="true">
            <defs>
              <radialGradient id={`bg${id}`} cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
                <stop offset="100%" stopColor={color} />
              </radialGradient>
            </defs>
            <ellipse cx="30" cy="32" rx="26" ry="30" fill={`url(#bg${id})`} />
            <ellipse cx="22" cy="20" rx="7" ry="6" fill="rgba(255,255,255,0.25)" />
            {/* Triangle tip */}
            <path d="M28 61 L30 68 L32 61 Z" fill={color} />
            {/* String */}
            <path d="M30 68 Q28 75 30 82" stroke="rgba(0,0,0,0.25)" strokeWidth="1.2" fill="none" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function FloatingBalloons() {
  const [poppedWishes, setPoppedWishes] = useState([]);
  const [lastWish, setLastWish] = useState(null);
  const [titleRef, titleIn] = useInView(0.2);

  const balloons = useMemo(() => {
    return BALLOON_WISHES.map((wish, i) => ({
      id: i,
      wish,
      color: COLORS[i % COLORS.length],
      left: randomBetween(4, 88),
      animDelay: randomBetween(0, 2),
    }));
  }, []);

  const remaining = balloons.filter((b) => !poppedWishes.includes(b.id));

  const handlePop = (id, wish) => {
    setPoppedWishes((prev) => [...prev, id]);
    setLastWish(wish);
    setTimeout(() => setLastWish(null), 4000);
  };

  const reset = () => {
    setPoppedWishes([]);
    setLastWish(null);
  };

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ pop a balloon ✦</p>
        <h2 className="section-title">Floating Balloons</h2>
        <p className="section-subtitle">Every balloon holds a birthday wish</p>
      </motion.div>

      {/* Balloon field */}
      <div className={styles.field}>
        {balloons.map((b) => (
          <Balloon
            key={b.id}
            {...b}
            onPop={handlePop}
          />
        ))}

        {remaining.length === 0 && (
          <motion.div
            className={styles.allPopped}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260 }}
          >
            <p className={styles.allPoppedText}>You popped them all! 🎉</p>
            <button className={`btn ${styles.resetBtn}`} onClick={reset}>
              Bring back the balloons 🎈
            </button>
          </motion.div>
        )}
      </div>

      {/* Toast wish */}
      <AnimatePresence>
        {lastWish && (
          <motion.div
            className={styles.wishToast}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <span className={styles.toastIcon}>🎈</span>
            <p className={styles.toastText}>{lastWish}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
