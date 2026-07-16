import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./PolaroidGallery.module.css";

// ═══════════════════════════════════════════════════════════════════════
//  KONFIGURASI FOTO
//  Setiap objek = 1 kartu polaroid di grid
//  `slides` = 3 foto yang muncul saat kartu itu diklik (boleh beda semua)
//  Ganti src: null → "/img/namafile.jpg" setelah taruh foto di public/img/
//  caption bisa kamu ganti bebas
// ═══════════════════════════════════════════════════════════════════════
const PHOTOS = [
  {
    id: 0,
    rotate: -3,
    // Foto cover yang tampil di grid (foto pertama dari slides)
    slides: [
      { src: "/img/foto2.jpeg", caption: " 🌸" },
      { src: "/img/foto1.jpeg",              caption: "Dan ini juga �" },
      { src: "/img/foto3.jpeg",              caption: "Masih hari itu 💕" },
    ],
  },
  {
    id: 1,
    rotate: 2,
    slides: [
      { src: "/img/foto5.jpeg", caption: "😄" },
       { src:"/img/foto4.jpeg", caption: "l" },
     
    ],
  },
  {
    id: 2,
    rotate: -1.5,
    slides: [
      { src: "/img/foto11.jpeg", caption: "🌙" },
      { src: "/img/foto9.jpeg", caption: "🌙" },
     
    ],
  },
  {
    id: 3,
    rotate: 3,
    slides: [
      { src: "/img/foto12.jpeg", caption: "✨" },
      { src: "/img/foto7.jpeg", caption: "✨" },
       
    ],
  },
  {
    id: 4,
    rotate: -2,
    slides: [
      { src: "/img/foto8.jpeg", caption: "💕" },
      { src: "/img/foto6.jpeg", caption: "💕" },
    
    ],
  },
  {
    id: 5,
    rotate: 1.5,
    slides: [
      { src: "/img/foto10.jpeg", caption: "🌍" },
      { src: "/img/foto13.png", caption: "🌍" },
      
    ],
  },
];

const GRADIENTS = [
  "linear-gradient(135deg,#fce4ec,#f8bbd9)",
  "linear-gradient(135deg,#ffe0b2,#ffccbc)",
  "linear-gradient(135deg,#e8f5e9,#c8e6c9)",
  "linear-gradient(135deg,#e3f2fd,#bbdefb)",
  "linear-gradient(135deg,#f3e5f5,#e1bee7)",
  "linear-gradient(135deg,#fff8e1,#ffecb3)",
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

// ── Polaroid card — tampilkan foto cover (slides[0]) ──────────────────
function Polaroid({ photo, index, onClick }) {
  const [ref, inView] = useInView(0.15);
  const cover = photo.slides[0]; // foto pertama jadi cover di grid

  return (
    <motion.div
      ref={ref}
      className={styles.polaroid}
      style={{ "--rot": `${photo.rotate}deg` }}
      initial={{ opacity: 0, scale: 0.75, rotate: photo.rotate * 2 }}
      animate={inView ? { opacity: 1, scale: 1, rotate: photo.rotate } : {}}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ scale: 1.08, rotate: 0, zIndex: 10, y: -10 }}
      onClick={() => onClick(photo.id)}
      role="button"
      tabIndex={0}
      aria-label={`Open gallery: ${cover.caption}`}
      onKeyDown={(e) => e.key === "Enter" && onClick(photo.id)}
    >
      <div className={styles.polaroidImg}>
        {cover.src ? (
          <img src={cover.src} alt={cover.caption} loading="lazy" />
        ) : (
          <div
            className={styles.placeholder}
            style={{ background: GRADIENTS[index % GRADIENTS.length] }}
          >
            <span className={styles.placeholderIcon}>📷</span>
          </div>
        )}
      </div>
      <p className={styles.polaroidCaption}>{cover.caption}</p>
    </motion.div>
  );
}

// ── Lightbox — 3 slides milik kartu yang diklik ───────────────────────
function Lightbox({ slides, cardIndex, onClose }) {
  const [pos, setPos] = useState(0);
  const slide = slides[pos];
  const total = slides.length; // selalu 3

  // Keyboard
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape")     onClose();
      if (e.key === "ArrowRight") setPos((p) => Math.min(p + 1, total - 1));
      if (e.key === "ArrowLeft")  setPos((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, total]);

  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.lightbox}
        initial={{ scale: 0.82, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.82, opacity: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Foto dengan animasi slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pos}
            className={styles.lightboxImgWrap}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28 }}
          >
            {slide.src ? (
              <img src={slide.src} alt={slide.caption} className={styles.lightboxImg} />
            ) : (
              <div
                className={styles.lightboxPlaceholder}
                style={{ background: GRADIENTS[cardIndex % GRADIENTS.length] }}
              >
                <span>📷</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <p className={styles.lightboxCaption}>{slide.caption}</p>

        {/* Dot indicator */}
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === pos ? styles.dotActive : ""}`}
              onClick={() => setPos(i)}
              aria-label={`Foto ${i + 1}`}
            />
          ))}
        </div>

        {/* Tutup */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <FiX size={20} />
        </button>

        {/* Prev */}
        {pos > 0 && (
          <button
            className={`${styles.navBtn} ${styles.prevBtn}`}
            onClick={(e) => { e.stopPropagation(); setPos((p) => p - 1); }}
            aria-label="Previous"
          >
            <FiChevronLeft size={22} />
          </button>
        )}

        {/* Next */}
        {pos < total - 1 && (
          <button
            className={`${styles.navBtn} ${styles.nextBtn}`}
            onClick={(e) => { e.stopPropagation(); setPos((p) => p + 1); }}
            aria-label="Next"
          >
            <FiChevronRight size={22} />
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────
export default function PolaroidGallery() {
  const [activeId, setActiveId] = useState(null);
  const [titleRef, titleIn] = useInView(0.2);

  const open  = useCallback((id) => setActiveId(id), []);
  const close = useCallback(() => setActiveId(null), []);

  const activePhoto = PHOTOS.find((p) => p.id === activeId) ?? null;

  return (
    <section className={`section-wrapper ${styles.section}`}>
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className={styles.eyebrow}>✦ moments captured ✦</p>
        <h2 className="section-title">Our Gallery</h2>
        <p className="section-subtitle">
          Click any photo to open it <br /> gapunya foto bareng jir
        </p>
      </motion.div>

      <div className={styles.grid}>
        {PHOTOS.map((photo, i) => (
          <Polaroid key={photo.id} photo={photo} index={i} onClick={open} />
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <Lightbox
            slides={activePhoto.slides}
            cardIndex={PHOTOS.indexOf(activePhoto)}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
