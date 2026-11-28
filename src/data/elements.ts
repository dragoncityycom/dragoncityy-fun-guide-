export type ElementGroup = 'Classic' | 'Special Cycle' | 'Ancient World';

export type ElementId =
  | 'terra'
  | 'flame'
  | 'sea'
  | 'nature'
  | 'electric'
  | 'ice'
  | 'metal'
  | 'dark'
  | 'light'
  | 'war'
  | 'pure'
  | 'wind'
  | 'time'
  | 'legend'
  | 'primal'
  | 'chaos'
  | 'magic'
  | 'soul'
  | 'beauty'
  | 'dream'
  | 'happy';

export interface ElementData {
  id: ElementId;
  name: string;
  group: ElementGroup;
  accentHex: string;
  strongAgainst: ElementId[];
  takesDoubleFrom: ElementId[];
  note: string;
}

export const ELEMENTS: ElementData[] = [
  // 10 Classic Elements
  {
    id: 'terra',
    name: 'Terra',
    group: 'Classic',
    accentHex: '#78350F',
    strongAgainst: ['flame', 'electric'],
    takesDoubleFrom: ['metal', 'war'],
    note: 'Common primary element in early Leagues. Punishes Flame and Electric leads, but drops quickly to Metal or War attacks.',
  },
  {
    id: 'flame',
    name: 'Flame',
    group: 'Classic',
    accentHex: '#9A3412',
    strongAgainst: ['nature', 'ice'],
    takesDoubleFrom: ['terra', 'sea'],
    note: 'Strong offensive coverage against Nature and Ice primaries, though vulnerable to two very common early types: Terra and Sea.',
  },
  {
    id: 'sea',
    name: 'Sea',
    group: 'Classic',
    accentHex: '#1E3A8A',
    strongAgainst: ['flame', 'war'],
    takesDoubleFrom: ['nature', 'electric'],
    note: 'Reliable counter into Flame and War leads. Watch out for Electric and Nature attacks waiting on multi-element defenders.',
  },
  {
    id: 'nature',
    name: 'Nature',
    group: 'Classic',
    accentHex: '#14532D',
    strongAgainst: ['sea', 'light'],
    takesDoubleFrom: ['flame', 'ice'],
    note: 'One of the two reliable answers to Light-primary dragons, alongside countering Sea. Weak defensively to Flame and Ice.',
  },
  {
    id: 'electric',
    name: 'Electric',
    group: 'Classic',
    accentHex: '#A16207',
    strongAgainst: ['sea', 'metal'],
    takesDoubleFrom: ['terra', 'light'],
    note: 'Handles Sea and Metal primaries cleanly. Keep an eye out for Light secondary moves on opposing dragons.',
  },
  {
    id: 'ice',
    name: 'Ice',
    group: 'Classic',
    accentHex: '#0369A1',
    strongAgainst: ['nature', 'war'],
    takesDoubleFrom: ['flame', 'metal'],
    note: 'Shuts down Nature and War primary leads. Flame and Metal moves deal double damage back into Ice primaries.',
  },
  {
    id: 'metal',
    name: 'Metal',
    group: 'Classic',
    accentHex: '#44403C',
    strongAgainst: ['terra', 'ice'],
    takesDoubleFrom: ['electric', 'dark'],
    note: 'Great defensive check against Terra and Ice, though Dark and Electric attacks are frequent across mid-tier Arenas.',
  },
  {
    id: 'dark',
    name: 'Dark',
    group: 'Classic',
    accentHex: '#312E81',
    strongAgainst: ['metal', 'light'],
    takesDoubleFrom: ['war', 'light'],
    note: 'Trades double damage mutually with Light. Strong into Metal, but vulnerable to War attacks.',
  },
  {
    id: 'light',
    name: 'Light',
    group: 'Classic',
    accentHex: '#B45309',
    strongAgainst: ['electric', 'dark'],
    takesDoubleFrom: ['nature', 'dark'],
    note: 'Shares a mutual 2x matchup with Dark while checking Electric. Nature attacks punish Light-primary leads.',
  },
  {
    id: 'war',
    name: 'War',
    group: 'Classic',
    accentHex: '#7F1D1D',
    strongAgainst: ['terra', 'dark'],
    takesDoubleFrom: ['sea', 'ice'],
    note: 'Hits Terra and Dark hard, making it useful in mid-game battles, while taking 2x damage from Sea and Ice.',
  },

  // 5-Element Special Cycle
  {
    id: 'pure',
    name: 'Pure',
    group: 'Special Cycle',
    accentHex: '#0F766E',
    strongAgainst: ['wind'],
    takesDoubleFrom: ['primal'],
    note: 'Only takes critical damage from Primal, giving Pure-primary dragons a single defensive weakness in standard combat.',
  },
  {
    id: 'wind',
    name: 'Wind',
    group: 'Special Cycle',
    accentHex: '#1D4ED8',
    strongAgainst: ['time'],
    takesDoubleFrom: ['pure'],
    note: 'Part of the 5-element cycle. Counters Time primaries while taking double damage only from Pure.',
  },
  {
    id: 'time',
    name: 'Time',
    group: 'Special Cycle',
    accentHex: '#6D28D9',
    strongAgainst: ['legend'],
    takesDoubleFrom: ['wind'],
    note: 'Checks Legend-primary dragons with 2x damage. Only Wind hits a Time-primary defender critically.',
  },
  {
    id: 'legend',
    name: 'Legend',
    group: 'Special Cycle',
    accentHex: '#9D174D',
    strongAgainst: ['primal'],
    takesDoubleFrom: ['time'],
    note: 'Answers Primal leads with 2x damage. Only Time attacks hit Legend primaries for critical damage.',
  },
  {
    id: 'primal',
    name: 'Primal',
    group: 'Special Cycle',
    accentHex: '#3F6212',
    strongAgainst: ['pure'],
    takesDoubleFrom: ['legend'],
    note: 'Breaks through Pure-primary leads with 2x damage. Vulnerable only to Legend attacks.',
  },

  // 6-Element Ancient World Hexagon
  {
    id: 'chaos',
    name: 'Chaos',
    group: 'Ancient World',
    accentHex: '#881337',
    strongAgainst: ['magic', 'soul'],
    takesDoubleFrom: ['dream', 'happy'],
    note: 'Interacts inside the Ancient World hexagon: hits Magic and Soul for 2x, weak to Dream and Happy.',
  },
  {
    id: 'magic',
    name: 'Magic',
    group: 'Ancient World',
    accentHex: '#4338CA',
    strongAgainst: ['soul', 'beauty'],
    takesDoubleFrom: ['chaos', 'happy'],
    note: 'Hits Soul and Beauty primaries for 2x damage while taking double damage from Chaos and Happy.',
  },
  {
    id: 'soul',
    name: 'Soul',
    group: 'Ancient World',
    accentHex: '#0F766E',
    strongAgainst: ['beauty', 'dream'],
    takesDoubleFrom: ['chaos', 'magic'],
    note: 'Covers Beauty and Dream inside the Ancient World loop. Weak to Chaos and Magic.',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    group: 'Ancient World',
    accentHex: '#BE185D',
    strongAgainst: ['dream', 'happy'],
    takesDoubleFrom: ['magic', 'soul'],
    note: 'Counters Dream and Happy primaries, and takes critical damage from Magic and Soul.',
  },
  {
    id: 'dream',
    name: 'Dream',
    group: 'Ancient World',
    accentHex: '#5B21B6',
    strongAgainst: ['happy', 'chaos'],
    takesDoubleFrom: ['soul', 'beauty'],
    note: 'Strong against Happy and Chaos primaries. Vulnerable to Soul and Beauty attacks.',
  },
  {
    id: 'happy',
    name: 'Happy',
    group: 'Ancient World',
    accentHex: '#B45309',
    strongAgainst: ['chaos', 'magic'],
    takesDoubleFrom: ['beauty', 'dream'],
    note: 'Punishes Chaos and Magic primaries with 2x damage; weak to Beauty and Dream.',
  },
];

export const ELEMENT_MAP: Record<ElementId, ElementData> = ELEMENTS.reduce(
  (acc, el) => {
    acc[el.id] = el;
    return acc;
  },
  {} as Record<ElementId, ElementData>,
);

export type MatchupOutcome = 'critical' | 'resisted' | 'neutral';

/**
 * Returns the combat multiplier outcome when `attackerId` move hits a dragon
 * whose first (primary) element is `defenderPrimaryId`.
 */
export function getMatchupOutcome(
  attackerId: ElementId,
  defenderPrimaryId: ElementId,
): { outcome: MatchupOutcome; multiplier: string; label: string } {
  const attacker = ELEMENT_MAP[attackerId];
  const defender = ELEMENT_MAP[defenderPrimaryId];

  if (attacker.strongAgainst.includes(defenderPrimaryId)) {
    return {
      outcome: 'critical',
      multiplier: '2.0×',
      label: 'Critical',
    };
  }

  // Standard inverse resistance when defender hits attacker critically and attacker does not hit back critically
  if (defender.strongAgainst.includes(attackerId)) {
    return {
      outcome: 'resisted',
      multiplier: '0.5×',
      label: 'Weak',
    };
  }

  return {
    outcome: 'neutral',
    multiplier: '1.0×',
    label: 'Neutral',
  };
}
