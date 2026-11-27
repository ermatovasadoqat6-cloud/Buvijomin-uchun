import { motion, useReducedMotion } from 'motion/react';

interface BirthdayWishProps {
  lines: string[];
}

export function BirthdayWish({ lines }: BirthdayWishProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="tilak"
      aria-labelledby="wish-heading"
      className="relative mx-auto max-w-3xl px-6 py-20 sm:px-10 sm:py-28"
    >
      {/* Subtle architectural divider */}
      <div className="mb-12 flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-[#C89B54]/45" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rotate-45 border border-[#C89B54]"
        />
        <span className="h-px w-12 bg-[#C89B54]/45" aria-hidden="true" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#7A2233]">
          Qalb so&lsquo;zlari
        </p>
        <h2
          id="wish-heading"
          className="mt-3 font-serif text-3xl font-semibold text-[#2A1619] sm:text-4xl [text-wrap:balance]"
        >
          Yuragimizdagi eng ezgu tilaklar
        </h2>
      </motion.div>

      <div className="mt-12 space-y-6 text-center sm:space-y-7">
        {lines.map((line, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.78,
              delay: shouldReduceMotion ? 0 : index * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            className={`font-serif leading-[1.6] text-[#3B1F23] ${
              index === 0
                ? 'text-2xl italic text-[#6A1B2B] sm:text-[1.75rem]'
                : 'text-xl sm:text-2xl'
            }`}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
