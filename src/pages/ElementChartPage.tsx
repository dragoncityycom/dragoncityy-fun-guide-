import React from 'react';
import { ElementChartTool } from '../components/ElementChartTool';
import { AuthorBox, VerificationNote } from '../components/GuideMetaBlocks';
import { RouteKey } from '../components/Layout';
import { SITE_META } from '../data/guides';

interface ElementChartPageProps {
  onNavigate: (route: RouteKey) => void;
}

export const ElementChartPage: React.FC<ElementChartPageProps> = ({ onNavigate }) => {
  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span>Combat Reference</span>
          <span aria-hidden="true">·</span>
          <span>Last updated: {SITE_META.lastUpdated}</span>
          <span aria-hidden="true">·</span>
          <span>5 min read</span>
        </div>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight text-[#1C1917]">
          Dragon City Element Chart: Complete Matchups &amp; Combat Rules
        </h1>

        <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed">
          If you only need one takeaway from a{' '}
          <strong className="font-semibold text-[#1C1917]">
            dragon city element chart
          </strong>
          , remember this: only the defending dragon&apos;s first (primary) element
          decides its weaknesses. Use the interactive lookup below during Leagues or Arenas
          to check any 2.0× critical hit before you pick your move.
        </p>
      </header>

      <ElementChartTool />

      <div className="max-w-2xl space-y-6 text-[15.5px] text-stone-800 leading-[1.75]">
        <VerificationNote
          onNavigate={onNavigate}
          scopeNote="Every matchup on this dragon city element chart is checked directly against live battle indicator arrows in Dragon City Leagues and Arenas, then cross-referenced with official Social Point release notes. Arena bans, tribute buffs, and seasonal rewards are never guessed—this may change, check in game."
        />

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          How Primary and Secondary Elements Actually Work
        </h2>
        <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
          Most early battle losses happen because players read a dragon&apos;s four
          element icons backwards. On offense, your dragon can learn attacks matching all
          four of its unlocked elements. On defense, however, only the leftmost primary
          element controls whether an incoming hit deals 2.0× critical damage, normal
          1.0× damage, or reduced 0.5× damage.
        </p>
        <p>
          For example, suppose an opposing dragon displays Flame first and Sea second.
          Because Flame sits in the primary slot, a Sea or Terra attack deals double
          damage, while a Nature or Electric attack only hits for normal 1.0× damage. Its
          secondary Sea icon only warns you that the enemy can likely fire back with a
          Sea move against your own Flame lead.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          The Three Separate Matchup Groups
        </h2>
        <p>
          Understanding{' '}
          <strong className="font-semibold text-[#1C1917]">
            dragon city strengths and weaknesses
          </strong>{' '}
          gets much easier once you stop trying to memorize all 21 types as one giant
          web. Dragon City divides its elements into three closed loops that never cross
          critical weaknesses with one another:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-stone-700">
          <li>
            <strong className="font-semibold text-[#1C1917]">
              The 10 Classic Elements:
            </strong>{' '}
            Terra, Flame, Sea, Nature, Electric, Ice, Metal, Dark, Light, and War. Each
            Classic element deals 2.0× critical damage to exactly two other Classic
            elements and takes 2.0× damage from two Classic elements. Notice one quirk:
            Light and Dark hit each other for 2.0× mutually, so swapping a Light dragon
            into a Dark opponent is always a two-way race.
          </li>
          <li>
            <strong className="font-semibold text-[#1C1917]">
              The 5-Element Special Cycle:
            </strong>{' '}
            Pure, Wind, Time, Legend, and Primal form a single one-way ring. Pure
            counters Wind, Wind counters Time, Time counters Legend, Legend counters
            Primal, and Primal counters Pure. Because each member takes 2.0× damage from
            only one attacking element, dragons led by these five types tend to survive
            longer on defense.
          </li>
          <li>
            <strong className="font-semibold text-[#1C1917]">
              The 6 Ancient World Elements:
            </strong>{' '}
            Chaos, Magic, Soul, Beauty, Dream, and Happy operate in their own six-point
            hexagon. Chaos hits Magic and Soul for 2.0×; Magic hits Soul and Beauty;
            Soul hits Beauty and Dream; Beauty hits Dream and Happy; Dream hits Happy and
            Chaos; and Happy hits Chaos and Magic. Classic attacks always hit Ancient
            primaries for neutral 1.0× damage.
          </li>
        </ul>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          How Double Damage and Half Damage Work Together
        </h2>
        <p>
          Inside live battles, Dragon City signals elemental outcomes with colored
          arrows beside each of your four moves. A green upward arrow means your chosen
          attack deals 2.0× critical damage against the defender&apos;s primary element.
          A red downward arrow means the attack deals 0.5× weak damage because that
          defending type resists your move, while an unmarked white move lands at 1.0×
          normal strength.
        </p>
        <p>
          In most Classic, Special Cycle, and Ancient World pairings, weaknesses mirror
          themselves cleanly: Terra hits Flame for 2.0×, so Flame hits Terra-primary
          defenders for 0.5×. The main exception to watch for is a mutual matchup such
          as Light versus Dark, where both sides deal 2.0× critical damage to one
          another instead of resisting. Because balance patches can adjust individual
          skill behavior over time, treat the green and red arrows on your battle screen
          as final—this may change, check in game.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Practical Tips for Reading Battle Arrows Fast
        </h2>
        <p>
          When you enter an Arena match, your first look should always go to the
          opponent&apos;s lead primary element, not its overall rarity tier. A common
          mistake is switching into a dragon just because it matches an enemy&apos;s
          secondary icon, only to discover the attack arrow stays neutral white instead
          of glowing green.
        </p>
        <p>
          Second, remember that speed and empowerment star levels often decide whether
          a risky trade pays off. If your Light-primary attacker faces a Dark-primary
          defender, both sides threaten a 2.0× hit. Unless your dragon moves first and
          finishes the knockout in one turn, you are better off switching to a War or
          Nature attacker that hits for critical damage without taking 2.0× in return.
        </p>
        <p>
          Third, pay attention to how your own lead&apos;s secondary elements protect
          you indirectly. A Sea-primary dragon that also carries Terra and Metal moves
          still only fears Nature and Electric on defense, yet it can punish Electric
          leads with a Terra attack or freeze out Ice matchups on the switch. Reading
          the <strong className="font-semibold text-[#1C1917]">dragon city element chart</strong>{' '}
          alongside your move list turns a defensive wall into an offensive answer.
        </p>
        <p>
          Finally, avoid treating any static chart as permanent law for rotating modes
          like Heroic Arenas, temporary elemental tribute boosts, or event chest
          rewards. Social Point rotates Arena bans and special buffs regularly—this may
          change, check in game on the Arena rules tab before investing limited food.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Common Mistakes Even Veteran Players Still Make
        </h2>
        <p>
          Even after hundreds of League fights, three habits quietly cost matches. The
          first is keeping two moves of the same element on one dragon—for instance,
          leaving both a weak base Flame skill and a trained Flame skill equipped—which
          wastes a precious coverage slot. The second is ignoring Ancient World counters
          in mid-tier Arenas, assuming Legend or Pure will handle everything while
          missing free 2.0× hits against Chaos or Happy leads.
        </p>
        <p>
          The third mistake is chasing myths about{' '}
          <strong className="font-semibold text-[#1C1917]">
            best elements dragon city
          </strong>{' '}
          tier lists without checking your own roster&apos;s Training Center moves. An
          element only helps you win if you actually have an upgraded move of that type
          ready to click. Take thirty seconds before each Arena climb to verify your
          four equipped attack types, and check how your three primaries pair together
          in our{' '}
          <button
            type="button"
            onClick={() => onNavigate('best-elements')}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] cursor-pointer"
          >
            Best Elements &amp; Team Coverage guide
          </button>
          .
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Quick Reference Checklist Before Every Arena Match
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-stone-700">
          <li>Check the leftmost primary element of all three opposing dragons.</li>
          <li>Confirm which of your four attack skills show a green 2.0× arrow.</li>
          <li>
            Watch out for mutual 2.0× risks (Light vs. Dark) and single-counter loops
            (Pure, Primal, Legend, Time, Wind).
          </li>
          <li>
            Verify current Arena element restrictions and tribute buffs directly inside
            the game lobby—this may change, check in game.
          </li>
        </ol>

        <AuthorBox onNavigate={onNavigate} />
      </div>
    </article>
  );
};
