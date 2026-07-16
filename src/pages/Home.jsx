import React, { useCallback } from "react";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import FloatingHearts from "../components/FloatingHearts";
import FloatingStars from "../components/FloatingStars";
import styles from "./Home.module.css";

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

export default function Home() {
  const navigate = useNavigate();

  const handleNext = useCallback((e) => {
    addRipple(e);
    setTimeout(() => navigate("/letter"), 300);
  }, [navigate]);

  return (
    <div className={styles.page}>
      <FloatingStars />
      <FloatingHearts />

      {/* Decorative orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      {/* Center content */}
      <div className={styles.center}>
        {/* Eyebrow */}
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          ✦ a message just for you, Denia ✦
        </motion.p>

        {/* Typewriter heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Typewriter
            options={{
              strings: ["HAPPY BIRTHDAY, DENIA 🎂", "I hope you like it. 💕", "This is for you, Dei ✨"],
              autoStart: true,
              loop: true,
              delay: 80,
              deleteSpeed: 40,
            }}
          />
        </motion.div>

        {/* Gift illustration */}
        <motion.div
          className={styles.giftWrap}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <img
            src="/img/letter.png"
            alt="A gift for you"
            className={styles.giftImg}
          />
          {/* Sparkle ring */}
          <div className={styles.sparkleRing} aria-hidden="true">
            {["✦","✧","✦","✧","✦","✧","✦","✧"].map((s, i) => (
              <span
                key={i}
                className={styles.sparkleItem}
                style={{ "--i": i, "--total": 8 }}
                aria-hidden="true"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          I made something special for you.
          <br />
          <span className={styles.subtitleSoft}>Take your time, there's no rush.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.button
          className={`btn ${styles.ctaBtn}`}
          onClick={handleNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.06, y: -4 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className={styles.btnInner}>
            Open Your Gift
            <span className={styles.btnArrow}>→</span>
          </span>
        </motion.button>

        {/* Decorative divider */}
        <motion.p
          className={styles.divider}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          aria-hidden="true"
        >
          ✦ ✦ ✦
        </motion.p>
      </div>
    </div>
  );
}
