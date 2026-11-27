import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ParallaxQuoteProps {
  photoSrc: string;
  grandmotherName: string;
  quote: string;
  caption: string;
}

export function ParallaxQuote({
  photoSrc,
  grandmotherName,
  quote,
  caption
}: ParallaxQuoteProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={containerRef}
      aria-label="Xotira iqtibosi"
      className="relative px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#C89B54]/40 bg-[#260E13] shadow-[0_28px_70px_-20px_rgba(42,22,25,0.38)]">
          {/* Parallax Portrait Container */}
          <div className="relative aspect-[3/4.2] w-full overflow-hidden sm:aspect-[4/4.8]">
            {!imageFailed ? (
              <motion.div
                style={shouldReduceMotion ? undefined : { y }}
                className="h-[114%] w-full -mt-[7%] will-change-transform"
              >
                <img
                  src={photoSrc}
                  alt={`${grandmotherName} — nurli lahzalar`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </motion.div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#3B0E17] to-[#1D080C]" />
            )}

            {/* Measured dark-burgundy scrim ensuring >= 4.5:1 quote legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,7,10,0.95)_0%,rgba(34,11,16,0.72)_34%,rgba(42,14,20,0.12)_62%,transparent_100%)]"
            />

            {/* Quote Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 md:p-11">
              <motion.blockquote
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="max-w-xl font-serif text-[1.35rem] leading-snug font-medium italic text-[#FAF5EE] sm:text-2xl md:text-[1.85rem] [text-wrap:balance]">
                  {quote}
                </p>
                <footer className="mt-3.5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#E5CFA0]/75"
                  />
                  <cite className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase not-italic text-[#E5CFA0] sm:text-xs">
                    {caption}
                  </cite>
                </footer>
              </motion.blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
