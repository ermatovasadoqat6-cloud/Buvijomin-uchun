export type CakeStage = 'unlit' | 'lit' | 'celebrated';

export interface LoveReason {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TributeConfig {
  /** Grandmother's name or affectionate title shown in Hero & Finale */
  grandmotherName: string;
  /** Short name used inside the final birthday sentence */
  grandmotherCallName: string;
  /** Optional age number or string; skipped in UI when empty */
  turningAge: string;
  /** Sender's name or signature */
  fromName: string;
  /** Exact path to the grandmother's attached photograph */
  photoSrc: string;
  /** Heartfelt birthday wish lines revealed on scroll */
  wishLines: string[];
  /** 4-5 reasons we love her */
  loveReasons: LoveReason[];
  /** Poetic quote overlaid on the parallax photo section */
  parallaxQuote: string;
  parallaxQuoteCaption: string;
}

export const GRANDMOTHER_PHOTO_PATH =
  '/assets/aistudio/photo_2026-11-27_16-41-03_b5c11ed2.jpg';

export const DEFAULT_TRIBUTE_CONFIG: TributeConfig = {
  grandmotherName: 'Aziz Buvijonim',
  grandmotherCallName: 'Buvijon',
  turningAge: '',
  fromName: 'Sizni cheksiz sevuvchi nabirangiz',
  photoSrc: GRANDMOTHER_PHOTO_PATH,
  wishLines: [
    'Bugun qalbimiz quvonchga, uyimiz esa sizning mehringiz nuriga to‘lgan kun.',
    'Har bir tongimizni duolaringiz bilan boshlash — hayotimizdagi eng katta baxt.',
    'Yuzingizdan tabassum, qalbingizdan xotirjamlik, xonadonimizdan esa fayz hech qachon arimasin.',
    'Siz borsiz — bizning ildizimiz mustahkam, yo‘limiz yorug‘, ko‘nglimiz doimo xotirjam.',
    'Alloh sizga uzoq umr, mustahkam sog‘liq va bizning baxtimizga doimo omon bo‘lishni nasib etsin.'
  ],
  loveReasons: [
    {
      id: 'mehribonlik',
      number: '01',
      title: 'Cheksiz mehribonligingiz',
      description:
        'Har bir so‘zingizda iliqlik, har bir qarashingizda cheksiz sabr va ona zamin kabi keng bag‘ir bor.'
    },
    {
      id: 'taomlar',
      number: '02',
      title: 'Shirin taomlaringiz',
      description:
        'Mehringiz qo‘shib pishirgan har bir taomingiz oddiy kunni ham bayramga, dasturxonimizni barakaga aylantiradi.'
    },
    {
      id: 'duolar',
      number: '03',
      title: 'Nurli duolaringiz',
      description:
        'Qo‘l ochib qilgan har bir duoyingiz bizni hayotning barcha sinovlaridan asrab turadigan eng ishonchli qalqondir.'
    },
    {
      id: 'ertaklar',
      number: '04',
      title: 'Ertak va o‘gitlaringiz',
      description:
        'Bolaligimizning eng shirin oqshomlari sizning mayin ovozingizdagi ertaklar va hayotiy hikmatlaringiz bilan bezalgan.'
    },
    {
      id: 'tabassum',
      number: '05',
      title: 'Samimiy tabassumingiz',
      description:
        'Siz kulganingizda butun xonadon yorishadi; yuzingizdagi nur oilamizning eng qimmatli boyligidir.'
    }
  ],
  parallaxQuote:
    '“Sizning duoyingiz bor joyda ko‘ngillar xotirjam, sizning mehringiz bor uyda har kun bayram.”',
  parallaxQuoteCaption: 'Xonadonimizning fayzi va barakasi'
};

/**
 * Resolves tribute configuration with optional URL query parameters
 * (?name=..., ?age=..., ?from=...) while preserving clean Uzbek defaults
 * and stripping empty placeholders.
 */
export function resolveTributeConfig(search: string = ''): TributeConfig {
  const params = new URLSearchParams(search);
  const rawName = params.get('name')?.trim();
  const rawAge = params.get('age')?.trim();
  const rawFrom = params.get('from')?.trim();

  const grandmotherName = rawName && rawName.length > 0 ? rawName : DEFAULT_TRIBUTE_CONFIG.grandmotherName;
  const grandmotherCallName = rawName && rawName.length > 0 ? rawName : DEFAULT_TRIBUTE_CONFIG.grandmotherCallName;
  const turningAge = rawAge && rawAge.length > 0 ? rawAge : DEFAULT_TRIBUTE_CONFIG.turningAge;
  const fromName = rawFrom && rawFrom.length > 0 ? rawFrom : DEFAULT_TRIBUTE_CONFIG.fromName;

  return {
    ...DEFAULT_TRIBUTE_CONFIG,
    grandmotherName,
    grandmotherCallName,
    turningAge,
    fromName
  };
}

/**
 * Determines whether `?autostart=1` is present to skip directly past the opening curtain.
 */
export function shouldAutostart(search: string = ''): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

/**
 * Formats the final birthday greeting line cleanly in Uzbek (Latin script).
 */
export function formatBirthdayGreeting(callName: string): string {
  const clean = callName.trim() || DEFAULT_TRIBUTE_CONFIG.grandmotherCallName;
  return `Tug'ilgan kuningiz muborak, ${clean}!`;
}

/**
 * Formats an optional age badge string, returning null when age is empty.
 */
export function formatAgeLabel(age: string): string | null {
  const clean = age.trim();
  if (!clean) {
    return null;
  }
  return `${clean} yosh muborak`;
}

/**
 * Pure state machine for the interactive birthday cake finale.
 * - unlit -> lit (light the candles)
 * - lit -> celebrated (blow out the candles + trigger balloons & confetti)
 * - celebrated -> celebrated (use resetCakeStage to replay)
 */
export function nextCakeStage(current: CakeStage): CakeStage {
  if (current === 'unlit') return 'lit';
  if (current === 'lit') return 'celebrated';
  return 'celebrated';
}

export function resetCakeStage(): CakeStage {
  return 'unlit';
}

export function getCakePrompt(stage: CakeStage): {
  buttonLabel: string;
  helperText: string;
} {
  switch (stage) {
    case 'unlit':
      return {
        buttonLabel: 'Shamlarni yoqish',
        helperText: 'Tort ustiga yoki tugmaga bosing — bayram chiroqlarini yoqaylik'
      };
    case 'lit':
      return {
        buttonLabel: 'Shamlarni puflash',
        helperText: 'Eng ezgu tilagingizni tilab, shamlarni puflash uchun yana bosing'
      };
    case 'celebrated':
      return {
        buttonLabel: 'Yana bir bor yoqish',
        helperText: 'Barcha ezgu tilaklaringiz ijobat bo‘lsin!'
      };
  }
}

/**
 * Splits a display heading into individual characters while preserving spaces
 * for staggered letter-by-letter animation.
 */
export function splitDisplayCharacters(text: string): string[] {
  return Array.from(text);
}
