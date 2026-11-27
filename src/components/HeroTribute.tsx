import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { formatAgeLabel, splitDisplayCharacters } from '../utils/tributeLogic';

interface HeroTributeProps {
  name: string;
  turningAge: string;
  photoSrc: string;
  isRevealed: boolean;
}

export function HeroTribute({
  name,
  turningAge,
  photoSrc,
  isRevealed
}: HeroTributeProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const characters = splitDisplayCharacters(name);
  const ageLabel = formatAgeLabel(turningAge);

  return (
    <section
      aria-label="Asosiy tabrik"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-10 pb-14 sm:px-8 lg:py-16"
    >
      {/* Subtle warm radial ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(229,207,160,0.28)_0%,rgba(250,245,238,0)_64%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Arch-shaped portrait frame with dramatic reveal */}
        <div className="relative mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[340px] lg:col-span-6 lg:max-w-[390px]">
          {/* Soft golden glow behind the arch frame */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={
              isRevealed
                ? { opacity: [0.55, 0.95, 0.85], scale: [0.95, 1.03, 1] }
                : { opacity: 0, scale: 0.88 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.3 : 2.8,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="pointer-events-none absolute -inset-8 rounded-t-full rounded-b-3xl bg-[radial-gradient(circle_at_50%_46%,rgba(200,155,84,0.52)_0%,rgba(200,155,84,0.2)_48%,transparent_72%)] blur-2xl"
          />

          {/* Outer antique gold hairline arch */}
          <div className="relative w-full rounded-t-[9999px] rounded-b-2xl border border-[#C89B54]/60 bg-[#FAF5EE]/65 p-2 shadow-[0_24px_60px_-16px_rgba(140,95,38,0.28)] sm:p-2.5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[9999px] rounded-b-xl bg-[#2B1216]">
              {!imageFailed ? (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { filter: 'blur(0px) brightness(1)' }
                      : { filter: 'blur(18px) brightness(0.38)' }
                  }
                  animate={
                    isRevealed
                      ? { filter: 'blur(0px) brightness(1)' }
                      : { filter: 'blur(18px) brightness(0.38)' }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 2.4,
                    delay: shouldReduceMotion ? 0 : 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="h-full w-full"
                >
                  <img
                    src={photoSrc}
                    alt={`${name} — xotira surati`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className={`h-full w-full object-cover object-center ${
                      isRevealed && !shouldReduceMotion ? 'animate-ken-burns' : ''
                    }`}
                  />
                </motion.div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#3B0E17] to-[#24090E] p-6 text-center text-[#F7ECDC]">
                  <span className="font-serif text-2xl italic">{name}</span>
                </div>
              )}

              {/* Warm golden light sweep across the photo during reveal */}
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-140%', opacity: 0 }}
                  animate={
                    isRevealed
                      ? { x: '160%', opacity: [0, 0.78, 0] }
                      : { x: '-140%', opacity: 0 }
                  }
                  transition={{
                    duration: 1.9,
                    delay: 0.45,
                    ease: [0.25, 0.8, 0.25, 1]
                  }}
                  className="pointer-events-none absolute inset-y-0 w-2/3 -skew-x-12 bg-[linear-gradient(90deg,transparent_0%,rgba(247,228,186,0.55)_50%,transparent_100%)]"
                />
              )}

              {/* Soft vignette around the arch edges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-t-[9999px] rounded-b-xl shadow-[inset_0_0_42px_rgba(32,12,16,0.34)]"
              />
            </div>
          </div>
        </div>

        {/* Typographic Hero Title & Dedication */}
        <div className="mt-8 flex flex-col items-center text-center lg:col-span-6 lg:mt-0 lg:items-start lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#7A2233]"
          >
            Tug&lsquo;ilgan kun tuhfasi
          </motion.p>

          {/* Letter-by-letter reveal in Cormorant Garamond */}
          <h1
            aria-label={name}
            className="mt-3 font-serif text-[clamp(2.65rem,9vw,4.75rem)] leading-[1.06] font-semibold tracking-tight text-[#2A1619] [text-wrap:balance]"
          >
            {characters.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                animate={
                  isRevealed
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.1 : 0.48,
                  delay: shouldReduceMotion ? 0 : 0.75 + idx * 0.045,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </h1>

          {ageLabel && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.75, delay: 1.35 }}
              className="mt-2 font-serif text-xl italic text-[#8D6428] sm:text-2xl"
            >
              {ageLabel}
            </motion.p>
          )}

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isRevealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.9, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#C89B54] to-transparent lg:origin-left lg:from-[#C89B54] lg:to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.85, delay: 1.55 }}
            className="mt-5 max-w-md font-sans text-base leading-relaxed text-[#5C4145] sm:text-[17px]"
          >
            Qalbimizning eng iliq go&lsquo;shasi, xonadonimizning fayzi va barakasi — bugungi qutlug&lsquo; ayyomingiz muborak bo&lsquo;lsin.
          </motion.p>

          <motion.a
            href="#tilak"
            initial={{ opacity: 0 }}
            animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.85 }}
            className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium tracking-wide text-[#6A1B2B] transition-colors hover:text-[#3B0E17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A1B2B]"
          >
            <span>Tabrikni o&lsquo;qish</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
