import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const MAIN_LETTERS = ['I', 'N', 'F', 'O', 'T', 'R', 'A', 'M'];
const VERSION_CHARS = ['V', '2', '.', '0'];

interface BlastParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  rotate: number;
  delay: number;
  duration: number;
  shape: 'diamond' | 'square' | 'spark' | 'star';
}

const COLORS = ['#00e5ff', '#ff2bd6', '#facc15', '#ff8a1f', '#38bdf8', '#a855f7'];

// Deterministic radial blast particles for crisp, consistent synthwave explosion
const BLAST_PARTICLES: BlastParticle[] = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3 === 0 ? 0.08 : -0.05);
  const radiusX = 115 + ((i * 53) % 165);
  const radiusY = 48 + ((i * 37) % 68);
  const shapes: BlastParticle['shape'][] = ['spark', 'diamond', 'star', 'square'];
  return {
    id: i,
    x: Math.round(Math.cos(angle) * radiusX),
    y: Math.round(Math.sin(angle) * radiusY),
    size: 7 + (i % 5) * 2.5,
    color: COLORS[i % COLORS.length],
    rotate: (i % 2 === 0 ? 1 : -1) * (120 + ((i * 41) % 220)),
    delay: (i % 4) * 0.025,
    duration: 0.72 + (i % 5) * 0.1,
    shape: shapes[i % shapes.length],
  };
});

// Sharp radial light rays bursting out from the center
const BLAST_RAYS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  angle: i * 30 + (i % 2 === 0 ? 6 : -6),
  length: 75 + (i % 3) * 38,
  color: i % 3 === 0 ? '#00e5ff' : i % 3 === 1 ? '#ff2bd6' : '#facc15',
  delay: (i % 3) * 0.02,
}));

// Secondary sparks bursting specifically around V2.0 on impact
const VERSION_SPARKS = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * (42 + (i % 3) * 20)),
    y: Math.round(Math.sin(angle) * (28 + (i % 2) * 18)),
    color: i % 2 === 0 ? '#facc15' : '#ff2bd6',
    size: 5 + (i % 3) * 2,
  };
});

export function HeroExplosionTitle() {
  const prefersReducedMotion = useReducedMotion();
  const [burstKey, setBurstKey] = useState(1);

  function triggerExplosion() {
    setBurstKey((k) => k + 1);
  }

  return (
    <div className="relative inline-flex items-center justify-center py-1">
      {/* Multi-layered explosion FX */}
      {!prefersReducedMotion && (
        <div
          key={`fx-${burstKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
        >
          {/* Central energy flash */}
          <motion.span
            initial={{ scale: 0.15, opacity: 0.95 }}
            animate={{ scale: [0.15, 2.4, 3.2], opacity: [0.95, 0.45, 0] }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-24 w-48 rounded-full bg-radial from-white via-[#00e5ff]/75 to-transparent blur-md dark:from-white dark:via-[#ff2bd6]/75"
          />

          {/* Primary cyan shockwave ring */}
          <motion.span
            initial={{ scale: 0.2, opacity: 0.95 }}
            animate={{ scale: 3.1, opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.12, 0.9, 0.25, 1] }}
            className="absolute h-20 w-44 rounded-full border-[3px] border-[#00b8d4] dark:border-[#00e5ff] shadow-[0_0_24px_rgba(0,229,255,0.75)]"
          />

          {/* Secondary magenta shockwave ring */}
          <motion.span
            initial={{ scale: 0.15, opacity: 0.85 }}
            animate={{ scale: 2.55, opacity: 0 }}
            transition={{ duration: 0.62, delay: 0.08, ease: [0.12, 0.9, 0.25, 1] }}
            className="absolute h-16 w-36 rounded-full border-2 border-[#d91a9c] dark:border-[#ff2bd6] shadow-[0_0_20px_rgba(255,43,214,0.7)]"
          />

          {/* Radial starburst laser rays */}
          {BLAST_RAYS.map((ray) => (
            <motion.span
              key={ray.id}
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: [0, 1.15, 0.2], opacity: [1, 0.9, 0] }}
              transition={{
                duration: 0.52,
                delay: ray.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                rotate: ray.angle,
                width: ray.length,
                background: `linear-gradient(90deg, ${ray.color}, transparent)`,
                transformOrigin: 'left center',
              }}
              className="absolute left-1/2 top-1/2 h-[3px] -translate-y-1/2 rounded-full"
            />
          ))}

          {/* Flying neon explosion particles */}
          {BLAST_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: [0.2, 1.35, 0.85, 0],
                opacity: [1, 1, 0.85, 0],
                rotate: p.rotate,
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: [0.12, 0.88, 0.26, 1],
              }}
              style={{
                width: p.shape === 'spark' ? p.size * 1.9 : p.size,
                height: p.shape === 'spark' ? Math.max(3, p.size * 0.42) : p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 12px ${p.color}`,
                borderRadius:
                  p.shape === 'spark'
                    ? '9999px'
                    : p.shape === 'square'
                      ? '2px'
                      : '1px',
                clipPath:
                  p.shape === 'diamond'
                    ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                    : p.shape === 'star'
                      ? 'polygon(50% 0%, 63% 37%, 100% 50%, 63% 63%, 50% 100%, 37% 63%, 0% 50%, 37% 37%)'
                      : undefined,
              }}
              className="absolute"
            />
          ))}
        </div>
      )}

      {/* Interactive Explosive Title */}
      <h1
        aria-label="INFOTRAM V2.0"
        className="relative z-10 font-display text-4xl sm:text-5xl md:text-[58px] font-bold tracking-[0.11em] leading-tight"
      >
        <button
          type="button"
          onClick={triggerExplosion}
          title="Clique pour relancer l'explosion"
          className="group relative inline-flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-cyan-400 rounded-xl transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
        >
          {/* INFOTRAM letter-by-letter blast */}
          <span
            key={`word-${burstKey}`}
            aria-hidden="true"
            className="neon-title-glow inline-flex items-baseline text-[#111633] dark:text-white"
          >
            {MAIN_LETTERS.map((letter, idx) => {
              const offsetFromCenter = idx - (MAIN_LETTERS.length - 1) / 2;
              const startX = -offsetFromCenter * 22;
              const startY = idx % 2 === 0 ? -18 : 18;
              const startRotate = offsetFromCenter * 9;

              if (prefersReducedMotion) {
                return (
                  <span key={idx} className="inline-block">
                    {letter}
                  </span>
                );
              }

              return (
                <motion.span
                  key={idx}
                  initial={{
                    opacity: 0,
                    scale: 2.05,
                    x: startX,
                    y: startY,
                    rotate: startRotate,
                    filter: 'blur(6px)',
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    y: 0,
                    rotate: 0,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 20,
                    mass: 0.75,
                    delay: Math.abs(offsetFromCenter) * 0.032,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              );
            })}
          </span>

          {/* V2.0 explosive impact highlight */}
          <span
            key={`ver-${burstKey}`}
            aria-hidden="true"
            className="relative inline-flex items-baseline"
          >
            {!prefersReducedMotion &&
              VERSION_SPARKS.map((sp) => (
                <motion.span
                  key={sp.id}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: [0, sp.x],
                    y: [0, sp.y],
                    scale: [0, 1.25, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 0.55,
                    delay: 0.24,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    width: sp.size,
                    height: sp.size,
                    backgroundColor: sp.color,
                    boxShadow: `0 0 10px ${sp.color}`,
                  }}
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                />
              ))}

            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 2.35,
                      rotate: -12,
                      y: -14,
                      filter: 'blur(5px)',
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={{
                type: 'spring',
                stiffness: 460,
                damping: 17,
                delay: prefersReducedMotion ? 0 : 0.22,
              }}
              className="inline-flex items-baseline bg-gradient-to-r from-[#c8148c] via-[#d946ef] to-[#007a99] dark:from-[#00e5ff] dark:via-[#ff2bd6] dark:to-[#facc15] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(217,70,239,0.28)] dark:drop-shadow-[0_0_18px_rgba(255,43,214,0.65)]"
            >
              {VERSION_CHARS.join('')}
            </motion.span>
          </span>
        </button>
      </h1>
    </div>
  );
}
