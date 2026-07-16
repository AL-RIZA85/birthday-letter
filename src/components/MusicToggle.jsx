import React, { useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { FiMusic, FiVolumeX } from "react-icons/fi";
import styles from "./MusicToggle.module.css";

// We use a free loopable ambient track from the public folder.
// Drop any .mp3 file as /music/bg.mp3 — if absent the component
// gracefully hides itself instead of throwing.
const MUSIC_SRC = ["/music/bg.mp3"];

let sharedHowl = null; // singleton so all pages share one instance

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const [pulse, setPulse] = useState(false);
  const howlRef = useRef(null);

  useEffect(() => {
    if (!sharedHowl) {
      sharedHowl = new Howl({
        src: MUSIC_SRC,
        loop: true,
        volume: 0.35,
        html5: true,
        onloaderror: () => setAvailable(false),
        onplayerror: () => {
          sharedHowl.once("unlock", () => {
            sharedHowl.play();
          });
        },
      });
    }
    howlRef.current = sharedHowl;

    // Sync state with actual howl status (page navigation)
    setPlaying(howlRef.current.playing());

    return () => {
      // Don't destroy — keep alive across page navigations
    };
  }, []);

  // Pulse bars animation
  useEffect(() => {
    if (playing) {
      const id = setInterval(() => setPulse((p) => !p), 600);
      return () => clearInterval(id);
    }
  }, [playing]);

  const toggle = () => {
    if (!howlRef.current) return;
    if (playing) {
      howlRef.current.pause();
      setPlaying(false);
    } else {
      howlRef.current.play();
      setPlaying(true);
    }
  };

  if (!available) return null;

  return (
    <button
      className={`${styles.btn} ${playing ? styles.playing : ""}`}
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      title={playing ? "Pause music" : "Play music"}
    >
      <span className={styles.icon}>
        {playing ? <FiMusic size={16} /> : <FiVolumeX size={16} />}
      </span>
      {playing && (
        <span className={styles.bars} aria-hidden="true">
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </span>
      )}
    </button>
  );
}
