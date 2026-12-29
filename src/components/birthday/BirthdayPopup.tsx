"use client";

/* ==================================================================== */
/* BIRTHDAY POPUP (temporary)                                           */
/*                                                                      */
/* Everything for the birthday surprise lives in this folder.           */
/* To remove it:                                                        */
/*   1. Delete the folder  src/components/birthday/                     */
/*   2. In src/app/layout.tsx delete the two lines marked               */
/*      "BIRTHDAY POPUP" (one import, one <BirthdayPopup />).           */
/* Nothing else in the portfolio refers to it.                          */
/* ==================================================================== */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./BirthdayPopup.module.css";

/** Edit the wording here. */
const message = {
  greeting: "Happy 22nd Birthday,",
  name: "Shahad!",
  lead: "A little celebration for someone truly special.",
  wish: "May this year bring you endless happiness, beautiful memories, and everything your heart wishes for.",
  button: "Celebrate with Me",
};

/** Matches the longest closing animation in the CSS file. */
const CLOSE_MS = 1900;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const COLORS = ["#c9a7ff", "#f7b8dd", "#8f5be0", "#fbe3f3", "#e58fc6", "#e6d8ff"];

// Decorations use fixed values (no Math.random) so server and browser render the same markup.
const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
  "--x": `${(i * 37 + 5) % 100}%`,
  "--y": `${(i * 61 + 8) % 100}%`,
  "--sway": `${((i * 29) % 90) - 45}px`,
  "--time": `${9 + ((i * 7) % 8)}s`,
  "--delay": `${-((i * 13) % 17)}s`,
  "--color": COLORS[i % COLORS.length],
  "--w": `${6 + (i % 3) * 2}px`,
  "--h": `${i % 4 === 0 ? 8 : 13}px`,
  "--round": i % 4 === 0 ? "50%" : "2px",
}));

const SPARKLES = [
  [7, 16, 22], [16, 62, 14], [23, 30, 12], [30, 9, 18], [11, 86, 20], [38, 90, 12],
  [64, 7, 14], [72, 24, 20], [83, 12, 12], [93, 34, 24], [80, 58, 13], [90, 78, 18],
  [68, 92, 16], [4, 44, 12],
].map(([x, y, size], i) => ({
  "--x": `${x}%`,
  "--y": `${y}%`,
  "--size": `${size}px`,
  "--delay": `${-((i * 11) % 40) / 10}s`,
}));

const BURST = Array.from({ length: 48 }, (_, i) => {
  const angle = (-90 + (((i * 47) % 160) - 80)) * (Math.PI / 180);
  const reach = 150 + ((i * 53) % 260);
  return {
    "--dx": `${Math.round(Math.cos(angle) * reach)}px`,
    "--dy": `${Math.round(Math.sin(angle) * reach)}px`,
    "--turn": `${360 + ((i * 97) % 540)}deg`,
    "--color": COLORS[i % COLORS.length],
    "--round": i % 3 === 0 ? "50%" : "2px",
  };
});

const DIGIT = "M24 54C24 26 42 16 62 16C84 16 100 30 100 51C100 84 32 108 24 148H104";

/** One foil balloon shaped like a "2": the same line drawn in layers, from shadow to shine. */
function FoilTwo({ transform }: { transform: string }) {
  return (
    <g transform={transform} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={DIGIT} stroke="#5a2a9c" strokeWidth="37" />
      <path d={DIGIT} stroke="url(#bday-foil)" strokeWidth="33" />
      <path d={DIGIT} stroke="#fff" strokeOpacity="0.28" strokeWidth="15" transform="translate(-3 -4)" filter="url(#bday-soft)" />
      <path
        d={DIGIT}
        stroke="#fff"
        strokeOpacity="0.9"
        strokeWidth="4.5"
        strokeDasharray="46 22 8 60 40 30 34 400"
        transform="translate(-6 -8)"
      />
    </g>
  );
}

function Balloon({ className, from, to }: { className: string; from: string; to: string }) {
  const id = `bday-balloon-${from.slice(1)}`;
  return (
    <svg className={`${styles.balloon} ${className}`} viewBox="0 0 100 300" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="0.34" cy="0.26" r="0.85">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.22" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </radialGradient>
      </defs>
      <path d="M50 124C38 170 64 210 50 300" fill="none" stroke="#e6d8ff" strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M43 127L50 114L57 127Z" fill={to} />
      <path d="M50 4C78 4 94 27 94 55C94 86 70 117 50 117C30 117 6 86 6 55C6 27 22 4 50 4Z" fill={`url(#${id})`} />
      <path d="M22 50C22 36 28 26 37 21" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function BirthdayPopup() {
  const [phase, setPhase] = useState<"open" | "closing" | "gone">("open");
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const [burst, setBurst] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  // While open: keyboard and screen-reader focus stays in the popup, and Escape closes it.
  // The cleanup hands the page back exactly as it was.
  useEffect(() => {
    if (phase !== "open") return;
    const self = root.current;
    const behind = Array.from(self?.parentElement?.children ?? []).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== self && !el.inert,
    );
    behind.forEach((el) => (el.inert = true));
    dialog.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhase("closing");
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => (el.inert = false));
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "closing") return;
    const timer = window.setTimeout(() => setPhase("gone"), CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "gone") return null;

  /** The portfolio is revealed through a circle that opens from the pressed button. */
  const close = (button: HTMLElement, celebrate: boolean) => {
    const box = button.getBoundingClientRect();
    setOrigin({ x: `${box.left + box.width / 2}px`, y: `${box.top + box.height / 2}px` });
    setBurst(celebrate);
    setPhase("closing");
  };

  return (
    <div
      ref={root}
      className={styles.root}
      data-closing={phase === "closing" ? "" : undefined}
      style={{ "--ox": origin.x, "--oy": origin.y } as Vars}
    >
      <div className={styles.scene}>
        <div className={styles.sky} aria-hidden="true">
          {SPARKLES.map((vars, i) => (
            <svg key={i} className={styles.sparkle} style={vars as Vars} viewBox="0 0 24 24">
              <path d="M12 0C12.8 7.4 16.6 11.2 24 12C16.6 12.8 12.8 16.6 12 24C11.2 16.6 7.4 12.8 0 12C7.4 11.2 11.2 7.4 12 0Z" />
            </svg>
          ))}
          {CONFETTI.map((vars, i) => (
            <span key={i} className={styles.confetti} style={vars as Vars} />
          ))}
        </div>

        <div className={styles.stage}>
          <div className={styles.group}>
            <Balloon className={styles.balloonA} from="#c9a7ff" to="#6a35b8" />
            <Balloon className={styles.balloonB} from="#f9bfe0" to="#c25a9f" />
            <Balloon className={styles.balloonC} from="#e6d8ff" to="#9a72de" />
            <Balloon className={styles.balloonD} from="#d9a0ea" to="#7d3aa8" />

            <svg className={styles.digits} viewBox="0 0 272 176" aria-hidden="true">
              <defs>
                <linearGradient id="bday-foil" x1="0" y1="0" x2="0.75" y2="1">
                  <stop offset="0" stopColor="#f0e4ff" />
                  <stop offset="0.3" stopColor="#bf97fb" />
                  <stop offset="0.62" stopColor="#8f58e2" />
                  <stop offset="0.82" stopColor="#d99ae2" />
                  <stop offset="1" stopColor="#f9bfe0" />
                </linearGradient>
                <filter id="bday-soft" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
              </defs>
              <FoilTwo transform="translate(6 10) rotate(-5 62 82)" />
              <FoilTwo transform="translate(142 4) rotate(5 62 82)" />
            </svg>

            <div
              ref={dialog}
              className={styles.card}
              role="dialog"
              aria-modal="true"
              aria-labelledby="birthday-title"
              aria-describedby="birthday-message"
              tabIndex={-1}
            >
              <button
                type="button"
                className={styles.close}
                aria-label="Close birthday message"
                onClick={(e) => close(e.currentTarget, false)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6L18 18M18 6L6 18" />
                </svg>
              </button>

              <h2 id="birthday-title" className={styles.title}>
                <span className={styles.greeting}>{message.greeting}</span>{" "}
                <span className={styles.nameRow}>
                  <span className={styles.name}>{message.name}</span>{" "}
                  <span className={styles.heart}>💜</span>
                </span>
              </h2>

              <div id="birthday-message">
                <p className={styles.lead}>{message.lead}</p>
                <p className={styles.wish}>{message.wish}</p>
              </div>

              <button type="button" className={styles.cta} onClick={(e) => close(e.currentTarget, true)}>
                {message.button} <span aria-hidden="true">✨</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {burst && (
        <div className={styles.burst} aria-hidden="true">
          {BURST.map((vars, i) => (
            <span key={i} style={vars as Vars} />
          ))}
        </div>
      )}
    </div>
  );
}
