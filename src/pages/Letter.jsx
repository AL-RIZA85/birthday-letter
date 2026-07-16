import React, { useState, useCallback } from "react";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "../components/FloatingHearts";
import FloatingStars from "../components/FloatingStars";
import styles from "./Letter.module.css";

function addRipple(e) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${5 + Math.random() * 90}%`,
  delay: Math.random() * 6,
  duration: 6 + Math.random() * 6,
  size: 14 + Math.random() * 18,
  drift: (Math.random() - 0.5) * 120,
  rotation: Math.random() * 360,
}));

export default function Letter() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("idle"); // idle → flap → sliding → done

  const handleOpen = useCallback((e) => {
    addRipple(e);
    if (phase !== "idle") return;
    // 1. Open flap
    setPhase("flap");
    // 2. Slide letter out
    setTimeout(() => setPhase("sliding"), 900);
    // 3. Navigate
    setTimeout(() => navigate("/the-birthday-letter"), 2200);
  }, [phase, navigate]);

  const handleBack = useCallback((e) => {
    addRipple(e);
    setTimeout(() => navigate("/"), 250);
  }, [navigate]);

  return (
    <div className={styles.page}>
      <FloatingStars />
      <FloatingHearts />

      {/* Floating petals */}
      <div className={styles.petalLayer} aria-hidden="true">
        {PETALS.map((p) => (
          <span
            key={p.id}
            className={styles.petal}
            style={{
              left: p.left,
              fontSize: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              "--drift": `${p.drift}px`,
              "--rot": `${p.rotation}deg`,
            }}
          >
            🌸
          </span>
        ))}
      </div>

      {/* Ambient orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.center}>
        {/* Title */}
        <motion.div
          className={styles.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Typewriter
            options={{
              strings: ["Letter for You 💌", "Open it... 🌸"],
              autoStart: true,
              loop: true,
              delay: 90,
              deleteSpeed: 45,
            }}
          />
        </motion.div>

        {/* Envelope */}
        <motion.div
          className={styles.envelopeScene}
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {/* Body */}
          <div className={styles.envelopeBody}>
            {/* Side triangles */}
            <div className={`${styles.triangle} ${styles.triangleLeft}`} />
            <div className={`${styles.triangle} ${styles.triangleRight}`} />
            <div className={`${styles.triangle} ${styles.triangleBottom}`} />

            {/* Wax seal */}
            <AnimatePresence>
              {phase === "idle" && (
                <motion.div
                  className={styles.seal}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ❤️
                </motion.div>
              )}
            </AnimatePresence>

            {/* Letter inside */}
            <div
              className={`${styles.letterInside} ${
                phase === "sliding" || phase === "done" ? styles.letterOut : ""
              }`}
            >
              <p className={styles.letterPreview}>for you,<br />with love 💕</p>
            </div>
          </div>

          {/* Flap */}
          <div
            className={`${styles.flap} ${
              phase !== "idle" ? styles.flapOpen : ""
            }`}
          />
        </motion.div>

        {/* Hint text */}
        <AnimatePresence>
          {phase === "idle" && (
            <motion.p
              className={styles.hint}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              Click "Open It" to reveal your letter
            </motion.p>
          )}
        </AnimatePresence>

        {/* Buttons */}
        <motion.div
          className={styles.btnRow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            className={`btn ${styles.backBtn}`}
            onClick={handleBack}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            ← Go Back
          </motion.button>
          <motion.button
            className={`btn ${styles.openBtn}`}
            onClick={handleOpen}
            disabled={phase !== "idle"}
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            Open It ✉️
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
