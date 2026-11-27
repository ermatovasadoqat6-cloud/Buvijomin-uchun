import { motion, useReducedMotion } from 'motion/react';
import type { LoveReason } from '../utils/tributeLogic';

interface LoveReasonsProps {
  reasons: LoveReason[];
}

export function LoveReasons({ reasons }: LoveReasonsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="reasons-heading"
      className="relative bg-[#F3EAD9]/55 px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Top & bottom hairline antique gold borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C89B54]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C89B54]/45 to-transparent"
      />

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#7A2233]">
            Cheksiz ehtirom
          </p>
          <h2
            id="reasons-heading"
            className="mt-3 font-serif text-3xl font-semibold text-[#2A1619] sm:text-4xl md:text-[2.65rem] [text-wrap:balance]"
          >
            Sizni nimasi bilan sevamiz
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#6E5255] sm:text-base">
            Sizdagi har bir fazilat — hayotimizni bezab turgan eng go&lsquo;zal xotira va saboqdir.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {reasons.map((reason, index) => {
            const spanClass =
              index < 3
                ? 'lg:col-span-2'
                : index === 3
                ? 'lg:col-span-3'
                : 'sm:col-span-2 lg:col-span-3';
            return (
              <motion.article
                key={reason.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.7,
                  delay: shouldReduceMotion ? 0 : index * 0.11,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`group flex flex-col justify-between rounded-2xl border border-[#C89B54]/40 bg-[#FAF5EE]/95 p-6 shadow-[0_10px_30px_-16px_rgba(59,14,23,0.14)] transition-colors duration-300 hover:border-[#C89B54]/80 sm:p-7 ${spanClass}`}
              >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-medium tracking-wider text-[#9A6F2E] tabular-nums">
                    {reason.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#C89B54]/45 transition-all duration-300 group-hover:w-12 group-hover:bg-[#C89B54]"
                  />
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-[#2A1619]">
                  {reason.title}
                </h3>

                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#5C4145]">
                  {reason.description}
                </p>
              </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
