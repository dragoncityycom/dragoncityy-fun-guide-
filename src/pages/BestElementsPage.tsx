import React, { useState } from 'react';
import { AuthorBox, VerificationNote } from '../components/GuideMetaBlocks';
import { RouteKey } from '../components/Layout';
import { TeamCoverageTool } from '../components/TeamCoverageTool';
import { SITE_META } from '../data/guides';

interface BestElementsPageProps {
  onNavigate: (route: RouteKey) => void;
}

export const BestElementsPage: React.FC<BestElementsPageProps> = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span>Team Strategy</span>
          <span aria-hidden="true">·</span>
          <span>Last updated: {SITE_META.lastUpdated}</span>
          <span aria-hidden="true">·</span>
          <span>4 min read</span>
        </div>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight text-[#1C1917]">
          Best Elements in Dragon City: Building Balanced Team Coverage
        </h1>

        <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed">
          Players searching for the{' '}
          <strong className="font-semibold text-[#1C1917]">
            best elements dragon city
          </strong>{' '}
          has to offer usually hope for one unbeatable type. In reality, no element is
          immune to critical hits. What separates reliable Arena squads from fragile
          ones is how few weaknesses your primary elements carry and how many targets
          your twelve move slots cover.
        </p>
      </header>

      <figure className="my-8 max-w-3xl">
        <div className="aspect-[4/3] max-h-[400px] w-full rounded-lg overflow-hidden border border-stone-200 bg-[#EBE6DF]">
          {!imgError ? (
            <img
              src="/src/assets/images/guide_arena_strategy_1795883963384.jpg"
              alt="Three carved dragon tokens arranged in a balanced triangle on limestone"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-stone-600 font-serif">
              Three-Dragon Team Coverage Triangle
            </div>
          )}
        </div>
        <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
          Fig. 2 — A three-dragon squad works best when no two dragons share the same
          primary defense weakness.
        </figcaption>
      </figure>

      <TeamCoverageTool />

      <div className="max-w-2xl space-y-6 text-[15.5px] text-stone-800 leading-[1.75]">
        <VerificationNote
          onNavigate={onNavigate}
          scopeNote="Defensive weakness counts and move-slot coverage rules here are verified against live Training Center behavior and current 21-element combat rules. Seasonal Arena element bans, tribute dragon lists, and chest rewards rotate frequently—this may change, check in game."
        />

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Why Single-Weakness Primaries Hold Up Better on Defense
        </h2>
        <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
          Look back at our{' '}
          <button
            type="button"
            onClick={() => onNavigate('element-chart')}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] cursor-pointer"
          >
            dragon city element chart
          </button>{' '}
          and compare the Special Cycle against the Classic and Ancient World groups.
          Every Classic and Ancient World primary element takes 2.0× critical damage from
          two different attack types. By contrast, Pure, Wind, Time, Legend, and Primal
          each have only one defending weakness.
        </p>
        <p>
          That single detail explains why experienced players favor Pure, Primal,
          Legend, Time, or Wind in the leftmost primary slot whenever possible. Facing a
          Pure-primary defender means your opponent must specifically carry a Primal
          attack to land a critical hit. Even better, pairing a Pure lead with a Time
          or Wind teammate prevents one enemy counter from sweeping two dragons in a
          row.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Offense Matters Differently Than Defense
        </h2>
        <p>
          While single-weakness types shine in the primary slot, Classic and Ancient
          World elements still earn their keep as secondary and tertiary attack moves.
          Because every Classic and Ancient World attack hits two distinct primary
          elements for 2.0× critical damage, adding moves like Flame, Sea, Dark, Chaos,
          or Happy gives your squad much wider reach across the{' '}
          <strong className="font-semibold text-[#1C1917]">
            dragon city strengths and weaknesses
          </strong>{' '}
          grid.
        </p>
        <p>
          Think of your three-dragon team as twelve total skill slots. If every dragon
          keeps four different element moves, you can cover almost the entire 21-element
          roster without sacrificing defensive safety. Use the Team Coverage Checker
          above to test your own lineup before spending gold or waiting through Training
          Center timers.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Comparing Special Cycle Leads Against Ancient World Leads
        </h2>
        <p>
          In Master Arenas and high-tier Leagues, players frequently compare Special
          Cycle leads against Ancient World leads such as Chaos, Happy, or Dream.
          Although Ancient World primaries still carry two 2.0× weaknesses, many
          mid-game rosters carry fewer trained Ancient World moves than Classic or
          Special Cycle attacks. That means an Ancient World primary can sometimes
          survive an extra turn simply because the opposing team lacks its specific
          hexagon counter.
        </p>
        <p>
          Even so, single-weakness leads from the five-element Special Cycle remain the
          safest general-purpose investment when food and joker orbs are tight. They
          retain defensive consistency across almost every League bracket, while leaving
          your secondary skill slots free to carry Ancient World or Classic coverage.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Practical Training Center Habits and Common Mistakes
        </h2>
        <p>
          First, never leave duplicate element moves on an active fighter unless a
          special skill explicitly offers a secondary effect you rely on. A dragon with
          two Sea attacks and two Terra attacks actually covers fewer targets than a
          four-element dragon with four separate move types. Before entering a hard
          fight, open your dragon&apos;s skill card and verify that every weak starter
          move has been replaced in the Training Center.
        </p>
        <p>
          Second, avoid stacking two dragons with the same primary element in Arenas
          where its counter is allowed. For example, running two Legend-primary leads on
          the same team invites a single Time attacker to tear through both health bars.
          Spacing out your primaries—such as one Special Cycle lead, one Ancient World
          lead, and one Classic lead—keeps opposing sweeps from snowballing and gives
          you safe switches when a bad lead matchup appears on turn one.
        </p>
        <p>
          Third, remember that League battles let you inspect all three defending
          dragons before you queue, whereas Arena climbs reward flexible coverage
          across shifting opponents. Check your Arena division&apos;s banned and
          boosted elements before you commit orbs or food to a new dragon. Seasonal
          element rules, event drop rates, and Arena chest rewards shift from cycle to
          cycle—this may change, check in game before locking in long-term upgrades.
        </p>

        <AuthorBox onNavigate={onNavigate} />
      </div>
    </article>
  );
};
