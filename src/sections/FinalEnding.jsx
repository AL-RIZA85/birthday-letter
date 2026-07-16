import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import styles from "./FinalEnding.module.css";

const HEART_RAIN_COUNT = 30;
const FIREWORK_COLORS = [
  ["#BE5985", "#f9c0d0", "#fff0fb"],
  ["#d4af37", "#f0d060", "#fff8e7"],
  ["#ffffff", "#ffccdd", "#ffe8f5"],
];

function useInView(threshold = 0.25) {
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

// ── Canvas fireworks ─────────────────────────────────────────────────
function useFireworks(active) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];

    function spawnBurst() {
      const x = 0.1 + Math.random() * 0.8;
      const y = 0.1 + Math.random() * 0.5;
      const colors = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < 60; i++) {
        const angle = (Math.PI * 2 * i) / 60;
        const speed = 1.5 + Math.random() * 3.5;
        particles.push({
          x: x * canvas.width,
          y: y * canvas.height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 3,
        });
      }
    }

    let spawnTimer = 0;
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      spawnTimer++;
      if (spawnTimer % 60 === 0) spawnBurst();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06; // gravity
        p.vx *= 0.98;
        p.alpha -= 0.012;

        if (p.alpha <= 0) { particles.splice(i, 1); continue; }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(loop);
    }

    spawnBurst();
    rafRef.current = requestAnimationFrame(loop);

    const resizeHandler = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resizeHandler);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resizeHandler);
    };
  }, [active]);

  return canvasRef;
}

// ── Heart rain ───────────────────────────────────────────────────────
function HeartRain({ active }) {
  const hearts = useRef(
    Array.from({ length: HEART_RAIN_COUNT }, (_, i) => ({
      id: i,
      left: `${2 + Math.random() * 96}%`,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 6,
      size: 12 + Math.random() * 20,
      drift: (Math.random() - 0.5) * 80,
      emoji: ["❤️", "💕", "🩷", "💗"][Math.floor(Math.random() * 4)],
    }))
  ).current;

  if (!active) return null;

  return (
    <div className={styles.heartRain} aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className={styles.rainHeart}
          style={{
            left: h.left,
            fontSize: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            "--drift": `${h.drift}px`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}

// ── Big pulsing heart ─────────────────────────────────────────────────
function BigHeart({ active }) {
  return (
    <motion.div
      className={styles.bigHeart}
      initial={{ scale: 0, opacity: 0 }}
      animate={active ? { scale: 1, opacity: 1 } : {}}
      transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.4 }}
    >
      ❤️
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────
export default function FinalEnding() {
  const [sectionRef, inView] = useInView(0.25);
  const canvasRef = useFireworks(inView);
  const confettiFired = useRef(false);

  // Fire confetti once on entry
  useEffect(() => {
    if (!inView || confettiFired.current) return;
    confettiFired.current = true;

    const fire = (opts) =>
      confetti({ particleCount: 80, spread: 120, startVelocity: 35, ...opts });

    setTimeout(() => fire({ origin: { x: 0.25, y: 0.6 }, colors: ["#BE5985","#f9c0d0","#fff0fb"] }), 500);
    setTimeout(() => fire({ origin: { x: 0.75, y: 0.6 }, colors: ["#d4af37","#f0d060","#fff8e7"] }), 900);
    setTimeout(() => fire({ origin: { x: 0.5,  y: 0.5 }, colors: ["#ffffff","#ffccdd"] }), 1400);
  }, [inView]);

  const LINE_1 = "Happy Birthday, Denia";
  const LINE_2 = "Thank u sm for getting to know me.";

  return (
    <section
      ref={sectionRef}
      className={`section-wrapper ${styles.section}`}
    >
      {/* Fireworks canvas */}
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      {/* Heart rain */}
      <HeartRain active={inView} />

      {/* Magical background glow */}
      <AnimatePresence>
        {inView && (
          <motion.div
            className={styles.magicBg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          />
        )}
      </AnimatePresence>

      {/* Content */}
      <div className={styles.content}>
        <BigHeart active={inView} />

        <motion.h2
          className={styles.line1}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {LINE_1} ❤️
        </motion.h2>

        <motion.p
          className={styles.line2}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {LINE_2}
        </motion.p>

        <motion.div
          className={styles.floatingStars}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          aria-hidden="true"
        >
          {["✦", "✧", "✦", "★", "✦", "✧", "✦"].map((s, i) => (
            <span key={i} className={styles.floatStar} style={{ "--i": i }}>
              {s}
            </span>
          ))}
        </motion.div>

        <motion.p
          className={styles.signature}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2 }}
        >
          💕
        </motion.p>

        <motion.div
          className={styles.finalDivider}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.p
          className={styles.farewell}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.8 }}
        >
          ✦ the end — but never really ✦
        </motion.p>
      </div>
    </section>
  );
}
