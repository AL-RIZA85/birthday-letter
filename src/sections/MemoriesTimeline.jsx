import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./MemoriesTimeline.module.css";

const MEMORIES = [
  {
    date: "The Very Beginning",
    title: "First Hello",
    description: "nanyain lagu lewat dm wkkwkwk.",
    emoji: "🌱",
    side: "left",
  },
  {
    date: "an awkward meeting",
    title: "First chocolate gift",
    description: " aku ngasi coklat pertama kali wkwkkwk asli akward bngt ",
    emoji: "☀️",
    side: "right",
  },
  {
    date: "A Rainy Evening",
    title: "Deep Conversations",
    description: " yang ini lupain aja deh",
    emoji: "🌧️",
    side: "left",
  },
  {
    date: "An Unexpected Moment",
    title: "You Surprised Me",
    description: "Out of nowhere, ou did something that made me realize just how special u're.",
    emoji: "✨",
    side: "right",
  },
  {
    date: "A Quiet Night",
    title: "Comfortable Silence",
    description: "We didn't even need to speak. Just being there was enough.",
    emoji: "🌙",
    side: "left",
  },
  {
    date: "Your Birthday",
    title: "Today — Another Chapter",
    description: "Here we are again, Denia. Another year, another reason to celebrate you. I hope this day feels as special as you are.",
    emoji: "🎂",
    side: "right",
  },
];

function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function TimelineCard({ memory, index }) {
  const [ref, inView] = useInView(0.25);
  const isLeft = memory.side === "left";

  return (
    <div
      ref={ref}
      className={`${styles.cardRow} ${isLeft ? styles.cardRowLeft : styles.cardRowRight}`}
    >
      {/* Connector dot */}
      <div className={styles.dotWrap}>
        <div className={`${styles.dot} ${inView ? styles.dotVisible : ""}`}>
          <span className={styles.dotEmoji}>{memory.emoji}</span>
        </div>
      </div>

      {/* Card */}
      <motion.div
        className={`${styles.card} glass-card`}
        initial={{ opacity: 0, x: isLeft ? -60 : 60, scale: 0.92 }}
        animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
        transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -6, scale: 1.02 }}
      >
        <p className={styles.cardDate}>{memory.date}</p>
        <h3 className={styles.cardTitle}>{memory.title}</h3>
        <p className={styles.cardDesc}>{memory.description}</p>
      </motion.div>
    </div>
  );
}

export default function MemoriesTimeline() {
  const [titleRef, titleIn] = useInView(0.2);

  return (
    <section className={`section-wrapper ${styles.section}`}>
      {/* Header */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ ini bingung mau isi apa ✦</p>
        <h2 className="section-title">Memories Timeline</h2>
        <p className="section-subtitle">ini isi waktu pertama ketemu gasi</p>
      </motion.div>

      {/* Timeline */}
      <div className={styles.timeline}>
        {/* Center line */}
        <div className={styles.line} aria-hidden="true" />

        {MEMORIES.map((m, i) => (
          <TimelineCard key={i} memory={m} index={i} />
        ))}
      </div>
    </section>
  );
}
