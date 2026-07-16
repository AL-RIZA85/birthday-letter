import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "../components/FloatingHearts";
import FloatingStars from "../components/FloatingStars";
import styles from "./TheBirthdayLetter.module.css";

// ── New sections (imported below as they're built) ──
import MemoriesTimeline   from "../sections/MemoriesTimeline";
import PolaroidGallery    from "../sections/PolaroidGallery";
import ReasonsILoveYou    from "../sections/ReasonsILoveYou";
import WishJar            from "../sections/WishJar";
import BirthdayCake       from "../sections/BirthdayCake";
import GiftBox            from "../sections/GiftBox";
import FloatingBalloons   from "../sections/FloatingBalloons";
import FinalEnding        from "../sections/FinalEnding";

// ── Letter paragraphs (typed one-by-one) ──────────────────────────────
const PARAGRAPHS = [
  " happy birthday denia",
   "You're amazing. U made it through another chapter of ur life. Happy 17th bday!! 🥳",
  "I'm so proud of u. I rly hope one day we can finally meet n celebrate our bdays together IRL. I miss u sm (hope u feel the same way too). I'm still waiting, hoping for an answer from u.",
  "Once again, enjoy ur special day n enjoy being 17, b. Hope this new age brings u lots of happiness, good vibes, new opportunities, and all the good things u deserve. Wishing u nothing but the best. Happy 17th, b. 🤍",
  "riza",
];

function useRevealOnScroll(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

// ── Decorative flower ─────────────────────────────────────────────────
function Flower({ className }) {
  return <span className={className} aria-hidden="true">🌸</span>;
}

// ── Individual letter paragraph ───────────────────────────────────────
function LetterParagraph({ text, delay, isRight }) {
  const ref = useRef(null);
  const visible = useRevealOnScroll(ref);
  return (
    <p
      ref={ref}
      className={`${styles.letterP} ${visible ? styles.letterPVisible : ""} ${isRight ? styles.letterPRight : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {text}
    </p>
  );
}

export default function TheBirthdayLetter() {
  const navigate = useNavigate();
  const [popupImage, setPopupImage] = useState(null);
  const [letterRevealed, setLetterRevealed] = useState(false);
  const letterRef = useRef(null);

  // Trigger letter reveal when it scrolls into view
  useEffect(() => {
    const el = letterRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setLetterRevealed(true); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const openPopup  = (src) => setPopupImage(src);
  const closePopup = ()    => setPopupImage(null);

  function addRipple(e) {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const r = document.createElement("span");
    r.className = "btn-ripple";
    r.style.left = `${e.clientX - rect.left}px`;
    r.style.top  = `${e.clientY - rect.top}px`;
    btn.appendChild(r);
    setTimeout(() => r.remove(), 700);
  }

  return (
    <div className={styles.page}>
      <FloatingStars />
      <FloatingHearts />

      {/* ═══════════════════════════════════════════════
          HERO — Birthday Letter
      ═══════════════════════════════════════════════ */}
      <section className={styles.hero}>
        <div className={styles.heroOrb1} aria-hidden="true" />
        <div className={styles.heroOrb2} aria-hidden="true" />

        {/* Section header */}
        <motion.div
          className={styles.heroHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={styles.heroEyebrow}>✦ a letter written with love ✦</p>
          <h1 className={styles.heroTitle}>For Denia, on Her Birthday</h1>
        </motion.div>

        {/* Decorative flowers */}
        <Flower className={styles.flower1} />
        <Flower className={styles.flower2} />
        <Flower className={styles.flower3} />
        <Flower className={styles.flower4} />

        {/* Paper */}
        <motion.div
          ref={letterRef}
          className={`paper ${styles.paperEnhanced}`}
          initial={{ opacity: 0, scale: 0.88, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="letter">
            {PARAGRAPHS.map((text, i) => (
              <LetterParagraph
                key={i}
                text={text}
                delay={letterRevealed ? i * 200 : 0}
                isRight={i >= 3}
              />
            ))}
          </div>
        </motion.div>

        {/* "needs more?" */}
        <motion.div
          className={styles.moreSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <p className={styles.moreTitle}>needs more? 💌</p>
          <div className="img-btn">
            {[
              { img: "img/letter2.png", popup: "img/thanks-letter.png", label: "thanks" },
              { img: "img/letter2.png", popup: "img/sorry-letter.png",  label: "sorry" },
            ].map((item) => (
              <button
                key={item.label}
                className="img-button"
                onClick={() => openPopup(item.popup)}
              >
                <img src={item.img} alt={item.label} className="img-small" />
                <span className="btn-text">{item.label}</span>
              </button>
            ))}
          </div>
          <div className="img-btn" style={{ marginTop: "20px" }}>
            {[
              { img: "img/letter2.png", popup: "img/happy-letter.png", label: "happy" },
              { img: "img/letter2.png", popup: "img/sad-letter.png",   label: "sad" },
            ].map((item) => (
              <button
                key={item.label}
                className="img-button"
                onClick={() => openPopup(item.popup)}
              >
                <img src={item.img} alt={item.label} className="img-small" />
                <span className="btn-text">{item.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Scroll nudge */}
        <motion.div
          className={styles.scrollNudge}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <p className={styles.scrollHint}>there's more below ↓</p>
          <span className={styles.scrollArrow} aria-hidden="true">↓</span>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════
          NEW SECTIONS
      ═══════════════════════════════════════════════ */}
      <MemoriesTimeline />
      <PolaroidGallery />
      <ReasonsILoveYou />
      <WishJar />
      <BirthdayCake />
      <GiftBox />
      <FloatingBalloons />
      <FinalEnding />

      {/* ═══════════════════════════════════════════════
          FOOTER NAV
      ═══════════════════════════════════════════════ */}
      <div className={styles.footerNav}>
        <button
          className={`btn ${styles.backBtn}`}
          onClick={(e) => { addRipple(e); setTimeout(() => navigate("/"), 300); }}
        >
          ← Back to Start
        </button>
      </div>

      {/* ═══════════════════════════════════════════════
          POPUP
      ═══════════════════════════════════════════════ */}
      <AnimatePresence>
        {popupImage && (
          <motion.div
            className="popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
          >
            <motion.div
              className="popup-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={popupImage} alt="Letter" className="popup-image" />
              <button className="close-btn" onClick={closePopup}>✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
