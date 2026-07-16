import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import styles from "./BirthdayCake.module.css";

const CANDLE_COUNT = 5;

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

function launchConfetti() {
  const end = Date.now() + 3000;
  const colors = ["#BE5985", "#d4af37", "#f9c0d0", "#fff0fb", "#ffcc00"];
  (function frame() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export default function BirthdayCake() {
  const [blown, setBlown] = useState(Array(CANDLE_COUNT).fill(false));
  const [celebrated, setCelebrated] = useState(false);
  const [micStatus, setMicStatus] = useState("idle"); // idle | listening | denied
  const analyserRef = useRef(null);
  const rafRef = useRef(null);
  const streamRef = useRef(null);
  const [titleRef, titleIn] = useInView(0.2);
  const [cakeRef, cakeIn] = useInView(0.25);

  const allBlown = blown.every(Boolean);

  // Celebrate when all candles out
  useEffect(() => {
    if (allBlown && !celebrated) {
      setCelebrated(true);
      launchConfetti();
    }
  }, [allBlown, celebrated]);

  const blowCandle = useCallback((index) => {
    setBlown((prev) => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
  }, []);

  const blowAll = useCallback(() => {
    // Stagger-blow all remaining
    blown.forEach((b, i) => {
      if (!b) setTimeout(() => blowCandle(i), i * 150);
    });
  }, [blown, blowCandle]);

  const reset = useCallback(() => {
    setBlown(Array(CANDLE_COUNT).fill(false));
    setCelebrated(false);
    stopMic();
  }, []);

  // ── Microphone ──────────────────────────────────────────────────────
  const stopMic = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    analyserRef.current = null;
    setMicStatus("idle");
  }, []);

  const startMic = useCallback(async () => {
    if (micStatus === "listening") { stopMic(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;
      setMicStatus("listening");

      const data = new Uint8Array(analyser.frequencyBinCount);
      let blowIndex = 0;

      const detect = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 28) {
          // Blow remaining candles one-by-one on breath
          setBlown((prev) => {
            const next = [...prev];
            const firstLit = next.findIndex((b) => !b);
            if (firstLit !== -1) next[firstLit] = true;
            return next;
          });
        }
        rafRef.current = requestAnimationFrame(detect);
      };
      rafRef.current = requestAnimationFrame(detect);
    } catch {
      setMicStatus("denied");
    }
  }, [micStatus, stopMic]);

  // Stop mic when all blown
  useEffect(() => {
    if (allBlown) stopMic();
  }, [allBlown, stopMic]);

  // Cleanup on unmount
  useEffect(() => () => stopMic(), [stopMic]);

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ make a wish ✦</p>
        <h2 className="section-title">Birthday Cake</h2>
        <p className="section-subtitle">Click a candle or blow into your mic</p>
      </motion.div>

      <motion.div
        ref={cakeRef}
        className={styles.scene}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={cakeIn ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Candles row */}
        <div className={styles.candlesRow}>
          {blown.map((isBlown, i) => (
            <button
              key={i}
              className={`${styles.candleWrap} ${isBlown ? styles.candleBlown : ""}`}
              onClick={() => !isBlown && blowCandle(i)}
              aria-label={isBlown ? `Candle ${i + 1} blown out` : `Blow out candle ${i + 1}`}
              disabled={isBlown}
            >
              {/* Flame */}
              <AnimatePresence>
                {!isBlown && (
                  <motion.div
                    className={styles.flame}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className={styles.flameInner} />
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Smoke */}
              <AnimatePresence>
                {isBlown && (
                  <motion.div
                    className={styles.smoke}
                    initial={{ opacity: 0.7, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -20, scale: 1.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  />
                )}
              </AnimatePresence>
              {/* Candle body */}
              <div className={styles.candleBody} style={{ "--hue": `${i * 40}` }} />
            </button>
          ))}
        </div>

        {/* Cake body */}
        <div className={`${styles.cake} ${celebrated ? styles.cakeGlow : ""}`}>
          {/* Top tier */}
          <div className={styles.cakeTier1}>
            <span className={styles.cakeDeco}>🌸 🌸 🌸</span>
          </div>
          {/* Bottom tier */}
          <div className={styles.cakeTier2}>
            <span className={styles.cakeDeco}>✦ Happy Birthday, Denia ✦</span>
          </div>
          {/* Plate */}
          <div className={styles.plate} />
        </div>
      </motion.div>

      {/* Controls */}
      <div className={styles.controls}>
        {/* Mic button */}
        <motion.button
          className={`btn ${styles.micBtn} ${micStatus === "listening" ? styles.micActive : ""}`}
          onClick={startMic}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {micStatus === "listening" ? "🎙️ Listening… (tap to stop)" : "🎙️ Blow via mic"}
        </motion.button>

        {/* Blow all */}
        {!allBlown && (
          <motion.button
            className={`btn ${styles.blowAllBtn}`}
            onClick={blowAll}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            💨 Blow all candles
          </motion.button>
        )}

        {/* Reset */}
        {allBlown && (
          <motion.button
            className={`btn ${styles.resetBtn}`}
            onClick={reset}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
          >
            🕯️ Relight candles
          </motion.button>
        )}

        {micStatus === "denied" && (
          <p className={styles.micDenied}>Microphone access denied. Use click instead.</p>
        )}
      </div>

      {/* Celebration banner */}
      <AnimatePresence>
        {celebrated && (
          <motion.div
            className={styles.banner}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
          >
            <p className={styles.bannerText}>🎉 Happy Birthday, Denia! 🎂</p>
            <p className={styles.bannerSub}>May all your wishes come true ✨</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
