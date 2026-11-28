import React from 'react';
import { AuthorBox } from '../components/GuideMetaBlocks';
import { RouteKey } from '../components/Layout';
import { SITE_META } from '../data/guides';

interface AboutPageProps {
  onNavigate: (route: RouteKey) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header>
        <p className="text-xs text-stone-500">
          Editorial Standards · Updated {SITE_META.lastUpdated}
        </p>
        <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
          About Dragon Atlas
        </h1>
        <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed">
          Dragon Atlas is a small, independent fan reference created to give Dragon City
          players fast, accurate answers on elemental combat without pop-up ads, fake
          gem generators, or bloated wiki clutter.
        </p>
      </header>

      <div className="mt-8 space-y-6 text-[15.5px] text-stone-800 leading-[1.75]">
        <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
          Who Runs This Site
        </h2>
        <p>
          Dragon Atlas is maintained by {SITE_META.author.name}, a long-time Dragon City
          player who has been playing Leagues, Alliance Chests, and Arenas since 2018.
          Every guide on this site is written from direct gameplay experience rather than
          automated scraping.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Why Dragon Atlas Exists
        </h2>
        <p>
          When you are mid-turn in an Arena battle and just want to check whether a Time
          attack hits a Legend-primary opponent for 2.0× damage, you shouldn&apos;t have
          to wait through heavy video ads or read ten paragraphs of filler. Dragon Atlas
          puts the answer at the top of the page, backs it up with plain-English rules,
          and stays focused on mechanics that actually help you win fair matches.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          How Content Is Checked and Updated
        </h2>
        <ul className="list-disc pl-5 space-y-2.5 text-stone-700">
          <li>
            <strong className="font-semibold text-[#1C1917]">
              In-game arrow verification:
            </strong>{' '}
            Every elemental matchup listed in our chart is verified against live battle
            multiplier arrows inside Dragon City&apos;s League and Arena combat screens.
          </li>
          <li>
            <strong className="font-semibold text-[#1C1917]">
              Strict no-guessing policy:
            </strong>{' '}
            We never invent dragon names, fake win-rate percentages, unverified breeding
            recipes, or made-up quotes. When a feature depends on rotating schedules—such
            as Arena bans, event dates, or chest rewards—we clearly state &ldquo;this may
            change, check in game.&rdquo;
          </li>
          <li>
            <strong className="font-semibold text-[#1C1917]">
              No cheats or gem scams:
            </strong>{' '}
            Dragon Atlas will never promote free gem generators, modified APKs, hacks,
            or account-sharing shortcuts.
          </li>
        </ul>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Contact &amp; Corrections
        </h2>
        <p>
          You can reach our team directly from{' '}
          <a
            href={SITE_META.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12]"
          >
            {SITE_META.siteUrl}
          </a>{' '}
          or by emailing{' '}
          <a
            href={`mailto:${SITE_META.contactEmail}`}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12]"
          >
            {SITE_META.contactEmail}
          </a>{' '}
          with the two elements involved so we can test any balance changes in-game and
          update the guide.
        </p>

        <AuthorBox />

        <p className="text-sm text-stone-600">
          Looking for our legal notice and data policy? Read the{' '}
          <button
            type="button"
            onClick={() => onNavigate('disclaimer')}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] cursor-pointer"
          >
            Disclaimer &amp; Privacy page
          </button>
          .
        </p>
      </div>
    </div>
  );
};
