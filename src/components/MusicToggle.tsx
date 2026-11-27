import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WarmPianoPlayer } from '../utils/pianoAudio';

export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<WarmPianoPlayer | null>(null);

  useEffect(() => {
    playerRef.current = new WarmPianoPlayer();
    return () => {
      playerRef.current?.dispose();
      playerRef.current = null;
    };
  }, []);

  const handleToggle = async () => {
    const player = playerRef.current;
    if (!player) return;

    if (isPlaying) {
      player.stop();
      setIsPlaying(false);
    } else {
      const started = await player.start();
      if (started) {
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Musiqani o‘chirish' : 'Musiqani yoqish'}
        title={isPlaying ? 'Musiqani o‘chirish' : 'Musiqani yoqish'}
        className={`flex h-11 min-w-[44px] cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-medium shadow-[0_8px_24px_-6px_rgba(42,22,25,0.28)] backdrop-blur-md transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B2B] active:scale-95 ${
          isPlaying
            ? 'border-[#C89B54] bg-[#6A1B2B]/90 text-[#FAF5EE]'
            : 'border-[#C89B54]/55 bg-[#FAF5EE]/90 text-[#2A1619] hover:border-[#C89B54] hover:bg-[#FAF5EE]'
        }`}
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 shrink-0 text-[#6A1B2B]" aria-hidden="true" />
        )}
        <span className="hidden whitespace-nowrap sm:inline">
          {isPlaying ? 'Musiqa yoqilgan' : 'Musiqa'}
        </span>
      </button>
    </div>
  );
}
