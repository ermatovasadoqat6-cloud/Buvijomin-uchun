import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  type CakeStage,
  formatBirthdayGreeting,
  getCakePrompt,
  nextCakeStage,
  resetCakeStage
} from '../utils/tributeLogic';

interface BirthdayCakeFinaleProps {
  grandmotherCallName: string;
  fromName: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  rotSpeed: number;
  color: string;
  alpha: number;
}

interface Balloon {
  x: number;
  y: number;
  radius: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  color: string;
  highlight: string;
}

const CELEBRATION_COLORS = [
  '#C89B54',
  '#8B263B',
  '#E5CFA0',
  '#C76A7C',
  '#FAF5EE',
  '#A84A5C'
];

const CANDLE_X_POSITIONS = [74, 102, 130, 158, 186];

export function BirthdayCakeFinale({
  grandmotherCallName,
  fromName
}: BirthdayCakeFinaleProps) {
  const [stage, setStage] = useState<CakeStage>('unlit');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const prompt = getCakePrompt(stage);
  const greetingText = formatBirthdayGreeting(grandmotherCallName);

  const handleCakeInteraction = () => {
    if (stage === 'celebrated') {
      setStage(resetCakeStage());
      return;
    }
    setStage((prev) => nextCakeStage(prev));
  };

  // Launch confetti & floating balloons when candles are blown out
  useEffect(() => {
    if (stage !== 'celebrated' || shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const confetti: ConfettiPiece[] = Array.from({ length: 90 }, () => ({
      x: width * (0.2 + Math.random() * 0.6),
      y: height * (0.45 + Math.random() * 0.2),
      vx: (Math.random() - 0.5) * 9.5,
      vy: -6 - Math.random() * 9.5,
      w: 6 + Math.random() * 6,
      h: 3.5 + Math.random() * 4.5,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
      color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
      alpha: 1
    }));

    const balloonPalettes = [
      { color: '#8B263B', highlight: 'rgba(255, 220, 226, 0.48)' },
      { color: '#C89B54', highlight: 'rgba(255, 246, 222, 0.55)' },
      { color: '#B85C6E', highlight: 'rgba(255, 232, 236, 0.45)' },
      { color: '#E5CFA0', highlight: 'rgba(255, 255, 255, 0.65)' }
    ];

    const balloons: Balloon[] = Array.from({ length: 14 }, (_, i) => {
      const palette = balloonPalettes[i % balloonPalettes.length];
      return {
        x: width * (0.06 + (i / 13) * 0.88) + (Math.random() - 0.5) * 32,
        y: height + 50 + Math.random() * 240,
        radius: 20 + Math.random() * 14,
        vy: -1.6 - Math.random() * 1.4,
        swayAmp: 0.5 + Math.random() * 0.9,
        swayFreq: 0.018 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        color: palette.color,
        highlight: palette.highlight
      };
    });

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      let activeItems = 0;

      // Confetti physics
      for (const c of confetti) {
        c.vy += 0.16;
        c.vx *= 0.99;
        c.x += c.vx;
        c.y += c.vy;
        c.rotation += c.rotSpeed;
        if (frame > 130) {
          c.alpha = Math.max(0, c.alpha - 0.015);
        }

        if (c.alpha > 0.01 && c.y < height + 40) {
          activeItems += 1;
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rotation);
          ctx.globalAlpha = c.alpha;
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }
      }

      // Rising Balloons
      for (const b of balloons) {
        b.phase += b.swayFreq;
        b.y += b.vy;
        b.x += Math.sin(b.phase) * b.swayAmp;

        if (b.y > -b.radius * 3) {
          activeItems += 1;
          ctx.save();
          ctx.translate(b.x, b.y);

          // String
          ctx.strokeStyle = 'rgba(130, 96, 62, 0.45)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(0, b.radius * 1.15);
          ctx.quadraticCurveTo(
            Math.sin(b.phase) * 6,
            b.radius * 1.8,
            0,
            b.radius * 2.5
          );
          ctx.stroke();

          // Balloon body
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, b.radius * 0.86, b.radius * 1.12, 0, 0, Math.PI * 2);
          ctx.fill();

          // Soft specular sheen
          ctx.fillStyle = b.highlight;
          ctx.beginPath();
          ctx.ellipse(
            -b.radius * 0.28,
            -b.radius * 0.38,
            b.radius * 0.18,
            b.radius * 0.34,
            -0.35,
            0,
            Math.PI * 2
          );
          ctx.fill();

          ctx.restore();
        }
      }

      if (activeItems > 0 && frame < 420) {
        animationId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [stage, shouldReduceMotion]);

  return (
    <section
      id="tort"
      aria-labelledby="finale-heading"
      data-cake-stage={stage}
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EE] via-[#F4E9D8] to-[#EDE0CB] px-5 pt-16 pb-28 text-center sm:px-8 sm:pt-24 sm:pb-32"
    >
      {/* Confetti & Balloons Canvas */}
      {stage === 'celebrated' && !shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 h-full w-full"
        />
      )}

      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#7A2233]">
          Bayram yakuni
        </p>
        <h2
          id="finale-heading"
          className="mt-3 font-serif text-3xl font-semibold text-[#2A1619] sm:text-4xl [text-wrap:balance]"
        >
          Ezgu tilaklar va bayram torti
        </h2>
        <p className="mt-3 font-sans text-sm leading-relaxed text-[#5C4145] sm:text-base">
          {prompt.helperText}
        </p>

        {/* Interactive Cake */}
        <div className="relative mx-auto mt-10 flex max-w-[290px] flex-col items-center">
          {/* Warm candle glow behind cake when lit */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              stage === 'lit'
                ? { opacity: 0.9, scale: 1.04 }
                : { opacity: 0, scale: 0.85 }
            }
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute -top-6 h-48 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,196,102,0.45)_0%,rgba(200,155,84,0.12)_55%,transparent_75%)] blur-xl"
          />

          <button
            type="button"
            onClick={handleCakeInteraction}
            aria-label={prompt.buttonLabel}
            className="group relative cursor-pointer rounded-3xl p-2 transition-transform duration-300 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A1B2B] active:scale-[0.985]"
          >
            <svg
              viewBox="0 0 260 225"
              className="h-auto w-60 drop-shadow-[0_18px_28px_rgba(59,14,23,0.16)] sm:w-64"
              role="img"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#B8873D" />
                  <stop offset="50%" stopColor="#EBD5A5" />
                  <stop offset="100%" stopColor="#A97932" />
                </linearGradient>
                <linearGradient id="cakeLower" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFBF4" />
                  <stop offset="100%" stopColor="#EADBC6" />
                </linearGradient>
                <linearGradient id="cakeUpper" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EFE3D0" />
                </linearGradient>
                <linearGradient id="frostingBurgundy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#88283B" />
                  <stop offset="100%" stopColor="#5E1523" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="60%" r="55%">
                  <stop offset="0%" stopColor="#FFFCE8" />
                  <stop offset="45%" stopColor="#FFCA57" />
                  <stop offset="100%" stopColor="#E67A22" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Cake Stand Plate */}
              <ellipse cx="130" cy="198" rx="108" ry="13" fill="url(#plateGrad)" />
              <rect x="115" y="198" width="30" height="14" rx="4" fill="#B5863C" />
              <ellipse cx="130" cy="214" rx="52" ry="6" fill="url(#plateGrad)" />

              {/* Lower Tier */}
              <rect
                x="44"
                y="138"
                width="172"
                height="58"
                rx="12"
                fill="url(#cakeLower)"
                stroke="#D6BE96"
                strokeWidth="1.2"
              />
              {/* Gold ribbon trim on lower tier */}
              <rect x="44" y="180" width="172" height="5" fill="#C89B54" opacity="0.85" />
              {/* Decorative scallops */}
              <path
                d="M44 148 Q58 162 72 148 Q87 162 101 148 Q115 162 130 148 Q145 162 159 148 Q173 162 188 148 Q202 162 216 148 L216 138 L44 138 Z"
                fill="url(#frostingBurgundy)"
              />

              {/* Upper Tier */}
              <rect
                x="66"
                y="90"
                width="128"
                height="50"
                rx="10"
                fill="url(#cakeUpper)"
                stroke="#D6BE96"
                strokeWidth="1.2"
              />
              {/* Gold trim on upper tier */}
              <rect x="66" y="128" width="128" height="4" fill="#C89B54" opacity="0.85" />
              {/* Burgundy glaze drips */}
              <path
                d="M66 90 L194 90 L194 102 Q185 112 178 102 Q170 116 162 103 Q151 111 142 102 Q130 118 120 102 Q109 112 98 102 Q88 115 79 102 Q72 110 66 102 Z"
                fill="url(#frostingBurgundy)"
              />

              {/* Decorative berries/pearls */}
              <circle cx="84" cy="90" r="4" fill="#C89B54" />
              <circle cx="130" cy="90" r="4.5" fill="#7A2233" />
              <circle cx="176" cy="90" r="4" fill="#C89B54" />

              {/* 5 Candles */}
              {CANDLE_X_POSITIONS.map((cx, i) => (
                <g key={cx}>
                  {/* Candle body */}
                  <rect
                    x={cx - 4.5}
                    y="52"
                    width="9"
                    height="38"
                    rx="3"
                    fill={i % 2 === 0 ? '#FAF5EE' : '#EEDBC0'}
                    stroke="#C89B54"
                    strokeWidth="0.9"
                  />
                  {/* Diagonal stripe */}
                  <line
                    x1={cx - 4}
                    y1="62"
                    x2={cx + 4}
                    y2="68"
                    stroke="#A84A5C"
                    strokeWidth="1.5"
                    opacity="0.65"
                  />
                  <line
                    x1={cx - 4}
                    y1="74"
                    x2={cx + 4}
                    y2="80"
                    stroke="#A84A5C"
                    strokeWidth="1.5"
                    opacity="0.65"
                  />
                  {/* Wick */}
                  <line
                    x1={cx}
                    y1="45"
                    x2={cx}
                    y2="52"
                    stroke="#3B1F23"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Flame when lit */}
                  {stage === 'lit' && (
                    <g className="animate-flame">
                      <circle cx={cx} cy="36" r="14" fill="url(#flameGlow)" />
                      <path
                        d={`M ${cx} 22 C ${cx + 5} 30 ${cx + 5.5} 39 ${cx} 44 C ${cx - 5.5} 39 ${cx - 5} 30 ${cx} 22 Z`}
                        fill="#FFB636"
                      />
                      <path
                        d={`M ${cx} 29 C ${cx + 2.6} 34 ${cx + 2.6} 40 ${cx} 43 C ${cx - 2.6} 40 ${cx - 2.6} 34 ${cx} 29 Z`}
                        fill="#FFF8D6"
                      />
                    </g>
                  )}

                  {/* Delicate smoke wisp when blown out */}
                  {stage === 'celebrated' && (
                    <motion.path
                      initial={{ opacity: 0.75, y: 0 }}
                      animate={{ opacity: 0, y: -18 }}
                      transition={{ duration: 1.6, delay: i * 0.08 }}
                      d={`M ${cx} 44 Q ${cx - 4} 34 ${cx + 3} 25 T ${cx - 2} 12`}
                      fill="none"
                      stroke="#8D7B75"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              ))}
            </svg>
          </button>

          <button
            type="button"
            onClick={handleCakeInteraction}
            className="mt-4 min-h-[48px] cursor-pointer rounded-full border border-[#6A1B2B] bg-[#6A1B2B] px-8 py-3 font-sans text-sm font-medium tracking-wider text-[#FAF5EE] shadow-[0_10px_24px_-8px_rgba(106,27,43,0.45)] transition-all duration-200 hover:bg-[#521320] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A1B2B] active:scale-[0.98]"
          >
            {prompt.buttonLabel}
          </button>
        </div>

        {/* Final Celebratory Message & Signature */}
        <motion.div
          initial={false}
          animate={
            stage === 'celebrated'
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0.88, y: 0, scale: 1 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 border-t border-[#C89B54]/40 pt-10"
        >
          <p
            data-testid="final-greeting"
            className={`font-serif text-3xl font-semibold leading-tight transition-colors duration-500 sm:text-4xl md:text-[2.75rem] [text-wrap:balance] ${
              stage === 'celebrated' ? 'text-[#6A1B2B]' : 'text-[#2A1619]'
            }`}
          >
            {greetingText}
          </p>
          <p className="mt-4 font-serif text-xl italic text-[#7A5424] sm:text-2xl">
            — {fromName}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
