import { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { OpeningCurtain } from './components/OpeningCurtain';
import { FallingPetals } from './components/FallingPetals';
import { HeroTribute } from './components/HeroTribute';
import { BirthdayWish } from './components/BirthdayWish';
import { LoveReasons } from './components/LoveReasons';
import { ParallaxQuote } from './components/ParallaxQuote';
import { BirthdayCakeFinale } from './components/BirthdayCakeFinale';
import { MusicToggle } from './components/MusicToggle';
import { resolveTributeConfig, shouldAutostart } from './utils/tributeLogic';

export default function App() {
  const search = typeof window !== 'undefined' ? window.location.search : '';
  const config = useMemo(() => resolveTributeConfig(search), [search]);
  const [isRevealed, setIsRevealed] = useState(() => shouldAutostart(search));

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-tribute-state={isRevealed ? 'revealed' : 'intro'}
        className="relative min-h-screen overflow-x-clip bg-[#FAF5EE] text-[#2A1619]"
      >
        {/* Subtle film grain across the entire tribute */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-30 opacity-75"
        />

        {/* Opening dark-warm curtain screen */}
        <AnimatePresence>
          {!isRevealed && (
            <OpeningCurtain onOpenComplete={() => setIsRevealed(true)} />
          )}
        </AnimatePresence>

        {/* Falling silk petals after reveal */}
        {isRevealed && <FallingPetals />}

        {/* Single-page emotional short-film flow */}
        <main className="relative z-10">
          <HeroTribute
            name={config.grandmotherName}
            turningAge={config.turningAge}
            photoSrc={config.photoSrc}
            isRevealed={isRevealed}
          />

          <BirthdayWish lines={config.wishLines} />

          <LoveReasons reasons={config.loveReasons} />

          <ParallaxQuote
            photoSrc={config.photoSrc}
            grandmotherName={config.grandmotherName}
            quote={config.parallaxQuote}
            caption={config.parallaxQuoteCaption}
          />

          <BirthdayCakeFinale
            grandmotherCallName={config.grandmotherCallName}
            fromName={config.fromName}
          />
        </main>

        {/* Discreet floating piano music toggle (off by default) */}
        <MusicToggle />
      </div>
    </MotionConfig>
  );
}
