import React, { useEffect, useRef, useState } from "react";
import styles from "./CursorGlow.module.css";

export default function CursorGlow() {
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const trailRef = useRef([]);
  const posRef = useRef({ x: -200, y: -200 });
  const glowPosRef = useRef({ x: -200, y: -200 });
  const rafRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const animate = () => {
      const dot = dotRef.current;
      const glow = glowRef.current;
      if (!dot || !glow) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      // Dot follows exactly
      dot.style.transform = `translate(${posRef.current.x - 6}px, ${posRef.current.y - 6}px)`;

      // Glow lerps slowly
      glowPosRef.current.x += (posRef.current.x - glowPosRef.current.x) * 0.1;
      glowPosRef.current.y += (posRef.current.y - glowPosRef.current.y) * 0.1;
      glow.style.transform = `translate(${glowPosRef.current.x - 30}px, ${glowPosRef.current.y - 30}px)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Spawn sparkle on click
  useEffect(() => {
    const onClick = (e) => {
      const sparkle = document.createElement("div");
      sparkle.className = styles.clickSparkle;
      sparkle.style.left = `${e.clientX}px`;
      sparkle.style.top = `${e.clientY}px`;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 700);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div
      className={styles.cursorRoot}
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div ref={glowRef} className={styles.glow} />
      <div ref={dotRef} className={styles.dot} />
    </div>
  );
}
