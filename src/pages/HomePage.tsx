import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RouteKey } from '../components/Layout';
import { SITE_META } from '../data/guides';

interface HomePageProps {
  onNavigate: (route: RouteKey, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div>
      {/* Hero Section: Editorial 2-column stretch */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-stone-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span>Player-Verified Fan Reference</span>
                <span aria-hidden="true">·</span>
                <span>Updated {SITE_META.lastUpdated}</span>
              </div>

              <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#1C1917] max-w-xl">
                A clear Dragon City element chart for real battles
              </h1>

              <p className="mt-5 text-base text-stone-700 leading-relaxed max-w-prose">
                Dragon Atlas is a small, ad-free guide built to answer Dragon City combat
                questions in seconds. Instead of digging through slow wikis or clickbait
                lists, check exact 2.0× critical matchups, primary element defense rules,
                and balanced team coverage in one place.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('element-chart')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#1C1917] text-[#FBF9F5] text-sm font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                <span>Open Element Chart</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('best-elements')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-stone-300 bg-[#FBF9F5] text-[#1C1917] text-sm font-medium hover:border-stone-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Best Elements & Team Guide</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="flex-1 min-h-[260px] rounded-lg overflow-hidden border border-stone-200 bg-[#EBE6DF]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_element_codex_1795883963561.jpg"
                    alt="Carved stone, sea, flame, and celestial dragon medallions on archival paper"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center font-serif text-lg text-stone-600">
                    Dragon Atlas Elemental Reference
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
                Fig. 1 — All 21 Dragon City combat elements divide into three separate matchup groups.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Core Rules Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-xs font-semibold text-stone-500">01. Primary Defense Rule</p>
            <h2 className="mt-2 font-serif text-lg font-semibold text-[#1C1917]">
              Only the first element sets weaknesses
            </h2>
            <p className="mt-2 text-sm text-stone-700 leading-relaxed">
              Even if a dragon carries four elements, only its leftmost primary element
              decides what hits it for 2.0× critical damage. Secondary elements only expand
              attack move options.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-500">02. Three Separate Loops</p>
            <h2 className="mt-2 font-serif text-lg font-semibold text-[#1C1917]">
              Classic, Special, and Ancient stay apart
            </h2>
            <p className="mt-2 text-sm text-stone-700 leading-relaxed">
              The 10 Classic elements, the 5-element Special cycle (Pure, Wind, Time,
              Legend, Primal), and the 6 Ancient World elements each counter within their
              own group.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-500">03. Live In-Game Checks</p>
            <h2 className="mt-2 font-serif text-lg font-semibold text-[#1C1917]">
              Verified without guesswork
            </h2>
            <p className="mt-2 text-sm text-stone-700 leading-relaxed">
              Arena element bans, tribute boosts, and event rewards rotate regularly—this
              may change, check in game before spending food or orbs on upgrades.
            </p>
          </div>
        </div>
      </section>

      {/* Two Guides Directory */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            Field Guides
          </h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            Start with the complete chart for quick turn-by-turn checks, or read the team
            coverage guide when deciding which dragons to level next.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="border border-stone-200 bg-[#F3EFE6]/50 rounded-lg p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span>Main Reference Guide</span>
                <span aria-hidden="true">·</span>
                <span>Interactive Chart Included</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
                Dragon City Element Chart: Strengths &amp; Weaknesses
              </h3>
              <p className="mt-3 text-sm text-stone-700 leading-relaxed">
                Look up any of the 21 elements, compare an attack type against an
                opponent&apos;s primary element, and understand the Dragon City strengths
                and weaknesses behind every Arena turn.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between">
              <span className="text-xs text-stone-500">Updated {SITE_META.lastUpdated}</span>
              <button
                type="button"
                onClick={() => onNavigate('element-chart')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A3412] hover:underline cursor-pointer"
              >
                <span>Read Element Chart</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="border border-stone-200 bg-[#F3EFE6]/50 rounded-lg p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span>Team Building Guide</span>
                <span aria-hidden="true">·</span>
                <span>3-Dragon Checker Included</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
                Best Elements in Dragon City for Balanced Teams
              </h3>
              <p className="mt-3 text-sm text-stone-700 leading-relaxed">
                Learn why single-weakness leads hold up better on defense, how to spread
                four distinct move elements per dragon, and how to avoid shared Arena
                vulnerabilities.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between">
              <span className="text-xs text-stone-500">Updated {SITE_META.lastUpdated}</span>
              <button
                type="button"
                onClick={() => onNavigate('best-elements')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A3412] hover:underline cursor-pointer"
              >
                <span>Read Team Guide</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
