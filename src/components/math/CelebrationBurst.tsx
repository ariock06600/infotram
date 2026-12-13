import { AnimatePresence, motion } from 'motion/react';

interface CelebrationBurstProps {
  triggerKey: number;
  label?: string;
}

const PARTICLES = [
  { x: -115, y: -78, color: '#00e5ff', size: 12, rotate: -40 },
  { x: -75, y: -110, color: '#ff2bd6', size: 10, rotate: 35 },
  { x: -20, y: -125, color: '#facc15', size: 14, rotate: 20 },
  { x: 35, y: -120, color: '#10b981', size: 11, rotate: -25 },
  { x: 90, y: -102, color: '#a855f7', size: 13, rotate: 50 },
  { x: 125, y: -62, color: '#ff8a1f', size: 10, rotate: -30 },
  { x: -125, y: -18, color: '#facc15', size: 9, rotate: 60 },
  { x: 130, y: -10, color: '#00e5ff', size: 11, rotate: -45 },
  { x: -88, y: 42, color: '#10b981', size: 10, rotate: 25 },
  { x: 88, y: 46, color: '#ff2bd6', size: 12, rotate: -55 },
  { x: -42, y: -68, color: '#38bdf8', size: 8, rotate: 15 },
  { x: 52, y: -74, color: '#fb923c', size: 9, rotate: -15 },
];

export function CelebrationBurst({
  triggerKey,
  label = '+10',
}: CelebrationBurstProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence>
        {triggerKey > 0 && (
          <motion.div
            key={triggerKey}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex items-center justify-center"
          >
            {/* Floating Score Popup */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.6 }}
              animate={{ opacity: [0, 1, 1, 0], y: -64, scale: [0.6, 1.25, 1.1, 0.95] }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
              className="rounded-xl border-2 border-emerald-400 bg-emerald-500 px-4 py-1 font-display text-2xl font-bold text-white shadow-[0_0_24px_rgba(16,185,129,0.7)]"
            >
              {label}
            </motion.div>

            {/* Radial Neon Confetti Sparks */}
            {PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  scale: [0.3, 1.25, 0.7],
                  opacity: [1, 1, 0],
                  rotate: p.rotate * 3,
                }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'absolute',
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  borderRadius: idx % 2 === 0 ? '3px' : '9999px',
                  boxShadow: `0 0 12px ${p.color}`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
