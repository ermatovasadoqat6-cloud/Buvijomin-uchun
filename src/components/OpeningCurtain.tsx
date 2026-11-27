import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface OpeningCurtainProps {
  onOpenComplete: () => void;
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

export function OpeningCurtain({ onOpenComplete }: OpeningCurtainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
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

    const particleCount = shouldReduceMotion ? 16 : 48;
    const particles: DustParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.28,
      alpha: 0.22 + Math.random() * 0.55,
      twinkleSpeed: 0.008 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!shouldReduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkleSpeed;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const currentAlpha = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.2);
        grad.addColorStop(0, `rgba(240, 212, 152, ${currentAlpha})`);
        grad.addColorStop(0.5, `rgba(200, 155, 84, ${currentAlpha * 0.45})`);
        grad.addColorStop(1, 'rgba(200, 155, 84, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!shouldReduceMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [shouldReduceMotion]);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    const delay = shouldReduceMotion ? 250 : 1050;
    window.setTimeout(() => {
      onOpenComplete();
    }, delay);
  };

  return (
    <motion.div
      data-testid="opening-curtain"
      initial={{ opacity: 1 }}
      animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.25 : 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#180B0E] px-6 text-center"
    >
      {/* Warm radial deep-burgundy glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(106,27,43,0.45)_0%,rgba(43,14,20,0.72)_45%,rgba(18,7,9,1)_100%)]"
      />

      {/* Slowly drifting golden particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Light-bloom expansion on open */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={
          isOpening
            ? { scale: 6, opacity: [0, 0.92, 1] }
            : { scale: 0.2, opacity: 0 }
        }
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,246,229,0.98)_0%,rgba(229,207,160,0.85)_42%,rgba(200,155,84,0)_75%)]"
      />

      {/* Subtle architectural arch frame line */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={isOpening ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-w-md flex-col items-center"
      >
        <div
          aria-hidden="true"
          className="mb-8 h-12 w-px bg-gradient-to-b from-transparent via-[#C89B54]/70 to-[#C89B54]/20"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-normal italic tracking-wide text-[#F7ECDC] sm:text-4xl"
        >
          Buvijonim uchun...
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpening}
            className="min-h-[48px] cursor-pointer rounded-full border border-[#E5CFA0]/55 bg-[#2B1117]/80 px-10 py-3.5 font-sans text-sm font-medium tracking-[0.18em] uppercase text-[#F7ECDC] shadow-[0_0_32px_rgba(200,155,84,0.18)] backdrop-blur-sm transition-all duration-300 hover:border-[#E5CFA0] hover:bg-[#3F1720] hover:shadow-[0_0_40px_rgba(200,155,84,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CFA0] active:scale-[0.98] disabled:cursor-default"
          >
            Ochish
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
