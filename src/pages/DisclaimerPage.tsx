import React from 'react';
import { RouteKey } from '../components/Layout';
import { SITE_META } from '../data/guides';

interface DisclaimerPageProps {
  onNavigate: (route: RouteKey) => void;
}

export const DisclaimerPage: React.FC<DisclaimerPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header>
        <p className="text-xs text-stone-500">
          Site Policies · Last updated: {SITE_META.lastUpdated}
        </p>
        <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
          Disclaimer &amp; Privacy Policy
        </h1>
      </header>

      <div className="mt-8 space-y-6 text-[15.5px] text-stone-800 leading-[1.75]">
        <section className="border border-stone-200 bg-[#F3EFE6]/65 rounded-lg p-5">
          <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
            Unofficial Fan Site Notice
          </h2>
          <p className="mt-2 text-sm text-stone-700 leading-relaxed">
            {SITE_META.disclaimerText} All game titles, element names, and combat
            mechanics referenced on Dragon Atlas belong to their respective owners and
            are discussed strictly for educational and informational purposes.
          </p>
        </section>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Accuracy &amp; Game Updates
        </h2>
        <p>
          Dragon City receives regular balance updates, Arena rotations, and event
          adjustments from Social Point. While we verify our element chart directly in
          live battles and mark each page with a &ldquo;Last updated&rdquo; date, game
          mechanics and rotating rules may change at any time. Always confirm active
          Arena restrictions, event dates, and rewards inside the official Dragon City
          app before spending in-game resources.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Zero-Cheat &amp; Fair Play Policy
        </h2>
        <p>
          Dragon Atlas never offers, links to, or endorses free gem generators, mod APKs,
          memory editors, or third-party hacks. Any website asking for your Dragon City
          login or promising unlimited gems puts your game account and personal device at
          risk.
        </p>

        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">
          Privacy Policy
        </h2>
        <p>
          Dragon Atlas is a static informational reference site. We keep data collection
          at zero:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-stone-700">
          <li>We do not require user accounts, sign-ins, or newsletters.</li>
          <li>
            We do not run behavioral advertising trackers or sell visitor browsing data.
          </li>
          <li>
            All interactive lookups—including the Element Chart and 3-Dragon Team
            Coverage Checker—run locally inside your browser and are never transmitted to
            a server.
          </li>
          <li>
            If you contact us by email at{' '}
            <a
              href={`mailto:${SITE_META.contactEmail}`}
              className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12]"
            >
              {SITE_META.contactEmail}
            </a>
            , your message is used solely to review your correction or reply to your
            question.
          </li>
        </ul>

        <p className="pt-4 text-sm text-stone-600">
          Return to the{' '}
          <button
            type="button"
            onClick={() => onNavigate('element-chart')}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] cursor-pointer"
          >
            Dragon City Element Chart
          </button>{' '}
          or read{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] cursor-pointer"
          >
            About Dragon Atlas
          </button>
          .
        </p>
      </div>
    </div>
  );
};
