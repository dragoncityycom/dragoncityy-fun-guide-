export const SITE_META = {
  name: 'Dragon Atlas',
  siteUrl: 'https://dragoncityy.com',
  tagline: 'Independent Dragon City mechanics and element reference',
  lastUpdated: 'November 28, 2026',
  contactEmail: 'cityydragon484@gmail.com',
  author: {
    name: 'Marcus Hale',
    role: 'Player & Strategy Editor',
    bio: 'Playing Dragon City daily since 2018 across mobile Leagues, Alliance Chests, and Master Arenas. I maintain Dragon Atlas to keep core combat rules readable, verified in live battles, and free of outdated tables or clickbait.',
  },
  disclaimerText:
    'Unofficial fan site, not affiliated with, endorsed by, or sponsored by Social Point or Dragon City.',
};

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
}

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  home: {
    title: 'Dragon Atlas – Dragon City Element Chart & Combat Guide',
    description:
      'Clear, player-verified Dragon City element chart showing strengths, weaknesses, primary element rules, and balanced team coverage.',
    path: '/',
  },
  'element-chart': {
    title: 'Dragon City Element Chart: Strengths & Weaknesses (2026)',
    description:
      'Complete Dragon City element chart covering all 21 elements, 2x critical hits, primary defense rules, and common Arena battle mistakes.',
    path: '/element-chart',
  },
  'best-elements': {
    title: 'Best Elements in Dragon City: Team Coverage & Arena Guide',
    description:
      'Learn which elements perform best on defense and offense in Dragon City, how to build 3-dragon Arena coverage, and move training tips.',
    path: '/best-elements',
  },
  about: {
    title: 'About Dragon Atlas – Verification & Editorial Standards',
    description:
      'Meet the player behind Dragon Atlas, learn how our Dragon City element chart is verified in game, and find our editorial contact email.',
    path: '/about',
  },
  disclaimer: {
    title: 'Disclaimer & Privacy Policy – Dragon Atlas',
    description:
      'Unofficial Dragon City fan site disclaimer, zero-cheat editorial policy, and simple privacy notice for Dragon Atlas readers.',
    path: '/disclaimer',
  },
};
