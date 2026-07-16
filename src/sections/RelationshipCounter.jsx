import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import styles from "./RelationshipCounter.module.css";

// ── Set your start date here ──────────────────────────────────────────
const START_DATE = new Date("2023-01-01T00:00:00");

function getElapsed(from) {
  const now = new Date();
  const diffMs = now - from;

  if (diffMs < 0) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };

  const totalSeconds = Math.floor(diffMs / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const totalDays = Math.floor(totalHours / 24);

  // Approximate months/years
  const startYear  = from.getFullYear();
  const startMonth = from.getMonth();
  const startDay   = from.getDate();
  const nowYear    = now.getFullYear();
  const nowMonth   = now.getMonth();
  const nowDay     = now.getDate();

  let years  = nowYear - startYear;
  let months = nowMonth - startMonth;
  if (months < 0) { years--; months += 12; }
  if (nowDay < startDay) months--;
  if (months < 0) { years--; months += 12; }

  const days = totalDays - (years * 365 + Math.floor(years / 4) + months * 30);

  return { years: Math.max(0, years), months: Math.max(0, months), days: Math.max(0, days % 31), hours, minutes, seconds, totalDays };
}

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

function CountUnit({ value, label, index, inView }) {
  return (
    <motion.div
      className={`${styles.unit} glass-card`}
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className={styles.value}>{String(value).padStart(2, "0")}</span>
      <span className={styles.label}>{label}</span>
    </motion.div>
  );
}

export default function RelationshipCounter() {
  const [elapsed, setElapsed] = useState(() => getElapsed(START_DATE));
  const [titleRef, titleIn] = useInView(0.2);
  const [gridRef, gridIn] = useInView(0.15);

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsed(START_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: elapsed.years,   label: "years" },
    { value: elapsed.months,  label: "months" },
    { value: elapsed.days,    label: "days" },
    { value: elapsed.hours,   label: "hours" },
    { value: elapsed.minutes, label: "minutes" },
    { value: elapsed.seconds, label: "seconds" },
  ];

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ counting every moment ✦</p>
        <h2 className="section-title">We've Known Each Other</h2>
        <p className="section-subtitle">Every second counts</p>
      </motion.div>

      <div ref={gridRef} className={styles.grid}>
        {units.map((u, i) => (
          <CountUnit key={u.label} {...u} index={i} inView={gridIn} />
        ))}
      </div>

      <motion.p
        className={styles.totalDays}
        initial={{ opacity: 0 }}
        animate={gridIn ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        That's <strong>{elapsed.totalDays.toLocaleString()}</strong> days of knowing you ❤️
      </motion.p>

      <motion.p
        className={styles.startNote}
        initial={{ opacity: 0 }}
        animate={gridIn ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        Since {START_DATE.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
      </motion.p>
    </section>
  );
}
