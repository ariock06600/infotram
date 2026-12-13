import { useEffect, useRef, useState } from 'react';
import { Heart, Rocket, RotateCcw, Trophy } from 'lucide-react';
import {
  OPERATIONS_META,
  type OperationType,
  generateAstroQuestion,
} from '../../utils/mathGames';
import { NEON_PALETTE } from '../../utils/neonPalette';

interface AstroMathsGameProps {
  operation: OperationType;
  theme: 'dark' | 'light';
}

interface Laser {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Asteroid {
  x: number;
  y: number;
  radius: number;
  val: number;
  speed: number;
  angle: number;
  spin: number;
  vertices: { angle: number; r: number }[];
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface StarDot {
  x: number;
  y: number;
  size: number;
  alpha: number;
  blink: number;
}

export function AstroMathsGame({ operation, theme }: AstroMathsGameProps) {
  const meta = OPERATIONS_META[operation];
  const palette = NEON_PALETTE[meta.couleur];
  const highScoreKey = `infotram-astro-${operation}-highscore`;

  const [gameState, setGameState] = useState<'MENU' | 'PLAYING' | 'GAMEOVER'>('MENU');
  const [selectedTables, setSelectedTables] = useState<number[]>([1, 2, 3]);
  const [tableError, setTableError] = useState(false);

  // HUD React state (updated only on discrete game events, never at 60Hz)
  const [hudScore, setHudScore] = useState(0);
  const [hudLevel, setHudLevel] = useState(1);
  const [hudLives, setHudLives] = useState(3);
  const [hudQuestion, setHudQuestion] = useState(`? ${meta.symbole} ?`);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(highScoreKey);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const engineRef = useRef({
    playing: false,
    score: 0,
    level: 1,
    lives: 3,
    difficulty: 1,
    activeTables: [1, 2, 3] as number[],
    currentAnswer: 0,
    questionSolved: true,
    player: { x: 400, y: 400, angle: -Math.PI / 2 },
    mouse: { x: 400, y: 160 },
    lasers: [] as Laser[],
    asteroids: [] as Asteroid[],
    particles: [] as Particle[],
    stars: [] as StarDot[],
  });

  // Reset when switching operation
  useEffect(() => {
    engineRef.current.playing = false;
    setGameState('MENU');
    setHudScore(0);
    setHudLevel(1);
    setHudLives(3);
    setHudQuestion(`? ${meta.symbole} ?`);
    setTableError(false);
    try {
      const saved = localStorage.getItem(highScoreKey);
      setHighScore(saved ? parseInt(saved, 10) || 0 : 0);
    } catch {
      setHighScore(0);
    }
  }, [operation, meta.symbole, highScoreKey]);

  function toggleTable(val: number) {
    setTableError(false);
    setSelectedTables((prev) =>
      prev.includes(val) ? prev.filter((t) => t !== val) : [...prev, val].sort((a, b) => a - b)
    );
  }

  function startGame() {
    if (selectedTables.length === 0) {
      setTableError(true);
      return;
    }
    setTableError(false);
    const eng = engineRef.current;
    eng.activeTables = [...selectedTables];
    eng.score = 0;
    eng.level = 1;
    eng.lives = 3;
    eng.difficulty = 1;
    eng.lasers = [];
    eng.asteroids = [];
    eng.particles = [];
    eng.questionSolved = true;
    eng.playing = true;

    setHudScore(0);
    setHudLevel(1);
    setHudLives(3);
    setHudQuestion('PRÊT ?');
    setGameState('PLAYING');
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const eng = engineRef.current;

    const initStars = () => {
      eng.stars = Array.from({ length: 70 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.6,
        alpha: Math.random() * 0.7 + 0.25,
        blink: (Math.random() * 0.015 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
      }));
    };

    const resize = () => {
      canvas.width = wrapper.clientWidth || 800;
      canvas.height = wrapper.clientHeight || 520;
      eng.player.x = canvas.width / 2;
      eng.player.y = canvas.height - 65;
      initStars();
    };
    resize();
    window.addEventListener('resize', resize);

    const generateAsteroidShape = () => {
      const n = 8 + Math.floor(Math.random() * 5);
      return Array.from({ length: n }, (_, i) => ({
        angle: (i / n) * Math.PI * 2,
        r: 0.72 + Math.random() * 0.45,
      }));
    };

    const createExplosion = (x: number, y: number, color: string) => {
      for (let i = 0; i < 20; i++) {
        eng.particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 11,
          vy: (Math.random() - 0.5) * 11,
          life: 1,
          color,
          size: Math.random() * 4 + 1.5,
        });
      }
    };

    const spawnWave = () => {
      const q = generateAstroQuestion(operation, eng.activeTables);
      eng.currentAnswer = q.answer;
      setHudQuestion(q.label);

      const neonColorsDark = ['#ff2bd6', '#00e676', '#ffde3b', '#00e5ff', '#ff9f1c', '#b94aff'];
      const neonColorsLight = ['#c8148c', '#087f4f', '#007a99', '#6d28d9', '#c25400', '#0284c7'];
      const paletteList = themeRef.current === 'dark' ? neonColorsDark : neonColorsLight;

      const sectionW = canvas.width / 3;
      eng.asteroids = q.choices.map((val, idx) => ({
        x: idx * sectionW + sectionW / 2 + (Math.random() * 48 - 24),
        y: -50 - Math.random() * 110,
        radius: Math.min(44, Math.max(32, canvas.width / 19)),
        val,
        speed: (0.75 + Math.random() * 0.42) * eng.difficulty * (canvas.height / 760),
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        vertices: generateAsteroidShape(),
        color: paletteList[(idx + Math.floor(Math.random() * paletteList.length)) % paletteList.length],
      }));
      eng.questionSolved = false;
    };

    const shoot = () => {
      if (!eng.playing) return;
      eng.lasers.push({
        x: eng.player.x,
        y: eng.player.y,
        vx: Math.cos(eng.player.angle) * 18,
        vy: Math.sin(eng.player.angle) * 18,
      });
      eng.player.y += 7;
    };

    const triggerGameOver = () => {
      eng.playing = false;
      setGameState('GAMEOVER');
      setHighScore((prev) => {
        const next = Math.max(prev, eng.score);
        try {
          localStorage.setItem(highScoreKey, String(next));
        } catch {
          // ignore
        }
        return next;
      });
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      eng.mouse.x = e.clientX - rect.left;
      eng.mouse.y = e.clientY - rect.top;
      eng.player.angle = Math.atan2(
        eng.mouse.y - eng.player.y,
        eng.mouse.x - eng.player.x
      );
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.target === canvas && eng.playing) {
        shoot();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (!eng.playing) return;
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      eng.mouse.x = e.touches[0].clientX - rect.left;
      eng.mouse.y = e.touches[0].clientY - rect.top;
      eng.player.angle = Math.atan2(
        eng.mouse.y - eng.player.y,
        eng.mouse.x - eng.player.x
      );
      shoot();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && eng.playing) {
        e.preventDefault();
        shoot();
      }
    };

    canvas.addEventListener('mousemove', handlePointerMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    let rafId = 0;

    const frame = () => {
      const isDark = themeRef.current === 'dark';
      const accentColor = isDark ? palette.accentHexDark : palette.accentHexLight;

      if (eng.playing) {
        eng.player.y += (canvas.height - 65 - eng.player.y) * 0.12;
        if (eng.questionSolved && eng.asteroids.length === 0) {
          spawnWave();
        }

        // Lasers
        for (let i = eng.lasers.length - 1; i >= 0; i--) {
          const l = eng.lasers[i];
          l.x += l.vx;
          l.y += l.vy;
          if (l.x < 0 || l.x > canvas.width || l.y < 0 || l.y > canvas.height) {
            eng.lasers.splice(i, 1);
            continue;
          }
          for (let j = eng.asteroids.length - 1; j >= 0; j--) {
            const a = eng.asteroids[j];
            if (Math.hypot(l.x - a.x, l.y - a.y) < a.radius) {
              const isCorrect = a.val === eng.currentAnswer;
              createExplosion(a.x, a.y, isCorrect ? accentColor : '#f43f5e');
              eng.lasers.splice(i, 1);

              if (isCorrect) {
                eng.score += 1;
                const nextLvl = Math.floor(eng.score / 10) + 1;
                if (nextLvl > eng.level) eng.level = nextLvl;
                eng.difficulty = 1 + (eng.level - 1) * 0.08;
                eng.questionSolved = true;
                eng.asteroids = [];
                setHudScore(eng.score);
                setHudLevel(eng.level);
              } else {
                eng.lives -= 1;
                eng.asteroids.splice(j, 1);
                setHudLives(eng.lives);
                if (eng.lives <= 0) {
                  triggerGameOver();
                }
              }
              break;
            }
          }
        }

        // Asteroids
        let goodLeft = false;
        for (let i = eng.asteroids.length - 1; i >= 0; i--) {
          const a = eng.asteroids[i];
          a.y += a.speed;
          a.angle += a.spin;
          if (a.val === eng.currentAnswer) goodLeft = true;
          if (a.y - a.radius > canvas.height) {
            if (a.val === eng.currentAnswer) {
              eng.lives -= 1;
              createExplosion(a.x, canvas.height - 10, '#f43f5e');
              eng.questionSolved = true;
              eng.asteroids = [];
              setHudLives(eng.lives);
              if (eng.lives <= 0) {
                triggerGameOver();
              }
            } else {
              eng.asteroids.splice(i, 1);
            }
          }
        }
        if (!eng.questionSolved && eng.asteroids.length > 0 && !goodLeft) {
          eng.questionSolved = true;
          eng.asteroids = [];
        }

        // Particles
        for (let i = eng.particles.length - 1; i >= 0; i--) {
          const p = eng.particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.035;
          if (p.life <= 0) eng.particles.splice(i, 1);
        }
      }

      // Draw Background (Dark Space vs Light Retro Observatory)
      ctx.fillStyle = isDark ? '#050819' : '#edf2ff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle retro grid in light mode, twinkling stars in dark mode
      if (isDark) {
        eng.stars.forEach((s) => {
          s.alpha += s.blink;
          if (s.alpha > 0.95 || s.alpha < 0.2) s.blink *= -1;
          ctx.fillStyle = `rgba(215, 232, 255, ${s.alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        ctx.strokeStyle = 'rgba(79, 70, 229, 0.1)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < canvas.width; gx += 44) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, canvas.height);
          ctx.stroke();
        }
        for (let gy = 0; gy < canvas.height; gy += 44) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(canvas.width, gy);
          ctx.stroke();
        }
      }

      if (eng.playing) {
        // Dashed Aim Line & Crosshair
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = isDark ? `${accentColor}44` : `${accentColor}55`;
        ctx.setLineDash([6, 8]);
        ctx.lineWidth = 2;
        ctx.moveTo(eng.player.x, eng.player.y);
        ctx.lineTo(eng.mouse.x, eng.mouse.y);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(eng.mouse.x, eng.mouse.y, 14, 0, Math.PI * 2);
        ctx.moveTo(eng.mouse.x - 22, eng.mouse.y);
        ctx.lineTo(eng.mouse.x + 22, eng.mouse.y);
        ctx.moveTo(eng.mouse.x, eng.mouse.y - 22);
        ctx.lineTo(eng.mouse.x, eng.mouse.y + 22);
        ctx.stroke();

        // Lasers
        ctx.fillStyle = accentColor;
        eng.lasers.forEach((l) => {
          ctx.beginPath();
          ctx.arc(l.x, l.y, 5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Asteroids
        eng.asteroids.forEach((a) => {
          ctx.save();
          ctx.translate(a.x, a.y);
          ctx.rotate(a.angle);
          ctx.strokeStyle = a.color;
          ctx.lineWidth = 3;
          ctx.fillStyle = isDark ? 'rgba(9, 13, 36, 0.92)' : 'rgba(255, 255, 255, 0.96)';

          ctx.beginPath();
          a.vertices.forEach((v, idx) => {
            const px = Math.cos(v.angle) * a.radius * v.r;
            const py = Math.sin(v.angle) * a.radius * v.r;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.rotate(-a.angle);
          ctx.fillStyle = isDark ? '#ffffff' : '#111633';
          ctx.font = 'bold 26px "Andika", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(a.val), 0, 1);
          ctx.restore();
        });

        // Particles
        eng.particles.forEach((p) => {
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      // Player Ship
      ctx.save();
      ctx.translate(eng.player.x, eng.player.y);
      ctx.rotate(eng.player.angle + Math.PI / 2);
      ctx.fillStyle = isDark ? '#0b1533' : '#ffffff';
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(-20, 22);
      ctx.lineTo(0, 12);
      ctx.lineTo(20, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(0, 10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handlePointerMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [operation, highScoreKey, palette.accentHexDark, palette.accentHexLight]);

  return (
    <div
      className={`overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#070b20] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      {/* Top HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfd7f5] bg-[#f4f7ff] px-5 py-3.5 dark:border-[#24326e] dark:bg-[#0b112e]">
        <div className="flex items-center gap-5 tabular-nums">
          <div>
            <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#98a9de]">Score</p>
            <p className={`font-display text-2xl font-bold ${palette.headingText}`}>
              {hudScore}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#98a9de]">Niveau</p>
            <p className="font-display text-2xl font-bold text-[#111633] dark:text-white">
              {hudLevel}
            </p>
          </div>
        </div>

        {/* Target Equation */}
        <div className="rounded-xl border border-[#c3cef2] bg-white px-6 py-2 text-center dark:border-[#324594] dark:bg-[#070b1f]">
          <p className="text-[11px] font-bold tracking-wider text-[#526091] dark:text-[#98a9de]">
            CIBLE PRIORITAIRE
          </p>
          <p
            data-testid="astro-question"
            className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${palette.headingText}`}
          >
            {hudQuestion}
          </p>
        </div>

        {/* Shields / Lives */}
        <div className="text-right">
          <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#98a9de]">Boucliers</p>
          <div
            aria-label={`${hudLives} boucliers restants`}
            className="mt-1 flex items-center justify-end gap-1"
          >
            {[0, 1, 2].map((idx) => (
              <Heart
                key={idx}
                className={`h-6 w-6 ${
                  idx < hudLives
                    ? 'fill-rose-500 text-rose-500'
                    : 'text-[#cbd5f0] dark:text-[#2a345c]'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Canvas Stage + Overlays */}
      <div ref={wrapperRef} className="relative h-[520px] w-full">
        <canvas
          ref={canvasRef}
          data-testid="astro-canvas"
          className="block h-full w-full cursor-crosshair"
        />

        {/* MENU OVERLAY */}
        {gameState === 'MENU' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f4f7ff]/95 p-6 text-center backdrop-blur-sm dark:bg-[#060a1e]/92">
            <h2
              className={`font-display text-3xl sm:text-4xl font-bold tracking-wide ${palette.headingText}`}
            >
              Astro-Maths {meta.nom}
            </h2>
            <p className="mt-2 max-w-lg text-base text-[#2b3561] dark:text-[#d5e0ff]">
              Choisis les tables à réviser, puis clique sur le bon astéroïde pour le détruire !
            </p>

            <div className="mt-5 grid grid-cols-5 gap-2.5 max-w-md w-full">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((val) => {
                const checked = selectedTables.includes(val);
                return (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleTable(val)}
                    className={`min-h-11 rounded-xl border-2 text-base font-bold transition-colors tabular-nums cursor-pointer ${
                      checked
                        ? `${palette.solidAction} border-transparent`
                        : 'border-[#c3cef2] bg-white text-[#25305c] hover:border-[#007a99] dark:border-[#32438c] dark:bg-[#0e163b] dark:text-[#dce4ff]'
                    }`}
                  >
                    {meta.prefixeTable}
                    {val}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setTableError(false);
                  setSelectedTables([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
                }}
                className="text-xs font-bold text-[#006b87] underline hover:text-[#111633] dark:text-[#2ef0ff] cursor-pointer"
              >
                Tout cocher
              </button>
              <span aria-hidden="true" className="text-[#9aa7d6]">
                ·
              </span>
              <button
                type="button"
                onClick={() => setSelectedTables([])}
                className="text-xs font-bold text-[#4e5b8c] underline hover:text-[#111633] dark:text-[#a8b6e8] cursor-pointer"
              >
                Tout décocher
              </button>
            </div>

            {tableError && (
              <p
                role="alert"
                className="mt-3 text-sm font-bold text-rose-700 dark:text-rose-400"
              >
                Choisis au moins une table avant de démarrer !
              </p>
            )}

            <button
              type="button"
              onClick={startGame}
              className={`mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl px-8 py-3 font-display text-lg font-bold tracking-wider transition-transform hover:scale-105 cursor-pointer ${palette.solidAction}`}
            >
              <Rocket className="h-5 w-5" aria-hidden="true" />
              <span>DÉMARRER</span>
            </button>

            <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#4e5b8c] dark:text-[#9cb0e6] tabular-nums">
              <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>Record : {highScore}</span>
            </p>
          </div>
        )}

        {/* GAME OVER OVERLAY */}
        {gameState === 'GAMEOVER' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f4f7ff]/95 p-6 text-center backdrop-blur-sm dark:bg-[#060a1e]/94">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-rose-600 dark:text-rose-400">
              MISSION TERMINÉE
            </h2>
            <p className="mt-2 text-base font-bold text-[#4e5b8c] dark:text-[#a8b6e8]">
              Score final
            </p>
            <p className="font-display text-6xl font-bold text-[#111633] dark:text-white tabular-nums">
              {hudScore}
            </p>
            <p className="mt-2 text-sm font-bold text-[#4e5b8c] dark:text-[#9cb0e6] tabular-nums">
              Meilleur score : {highScore}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-6 py-2.5 text-base font-bold cursor-pointer ${palette.solidAction}`}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Rejouer</span>
              </button>
              <button
                type="button"
                onClick={() => setGameState('MENU')}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-5 py-2.5 text-base font-bold text-[#19234f] hover:bg-[#edf2ff] dark:border-[#32438c] dark:bg-[#131c4a] dark:text-white cursor-pointer"
              >
                <span>Changer de tables</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
