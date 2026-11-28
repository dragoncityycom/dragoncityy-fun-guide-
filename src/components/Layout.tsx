import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_META } from '../data/guides';

export type RouteKey = 'home' | 'element-chart' | 'best-elements' | 'about' | 'disclaimer';

interface LayoutProps {
  currentRoute: RouteKey;
  onNavigate: (route: RouteKey, hash?: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { key: RouteKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'element-chart', label: 'Element Chart' },
  { key: 'best-elements', label: 'Best Elements' },
  { key: 'about', label: 'About' },
  { key: 'disclaimer', label: 'Disclaimer' },
];

export const Layout: React.FC<LayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: RouteKey, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <header className="border-b border-stone-200 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            Dragon Atlas
          </button>

          {/* Zone 2: Concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412] ${
                    isActive
                      ? 'text-[#1C1917] border-[#9A3412]'
                      : 'border-transparent hover:text-[#1C1917] hover:border-stone-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('element-chart', 'lookup')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#FBF9F5] bg-[#1C1917] hover:bg-[#292524] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              Quick Lookup
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-stone-300 text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#F3EFE6] px-4 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleLinkClick(item.key)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-stone-700 hover:bg-stone-200/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('element-chart', 'lookup')}
                className="mt-2 w-full px-3 py-2.5 rounded-md text-sm font-medium text-[#FBF9F5] bg-[#9A3412] hover:bg-[#7C2D12] text-center cursor-pointer"
              >
                Quick Element Lookup
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-stone-200 bg-[#F3EFE6]/70 mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-200">
            <div className="md:col-span-5">
              <p className="font-serif text-lg font-semibold text-[#1C1917]">
                {SITE_META.name}
              </p>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed max-w-sm">
                A quiet, player-maintained reference for Dragon City elemental combat
                matchups, team coverage, and verified gameplay mechanics.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Guides & Pages
              </p>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                <li>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('element-chart')}
                    className="hover:text-[#9A3412] hover:underline cursor-pointer"
                  >
                    Dragon City Element Chart
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('best-elements')}
                    className="hover:text-[#9A3412] hover:underline cursor-pointer"
                  >
                    Best Elements & Team Coverage
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('about')}
                    className="hover:text-[#9A3412] hover:underline cursor-pointer"
                  >
                    About & Verification Method
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('disclaimer')}
                    className="hover:text-[#9A3412] hover:underline cursor-pointer"
                  >
                    Disclaimer & Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Site &amp; Contact
              </p>
              <p className="mt-3 text-sm text-stone-700">
                Website:{' '}
                <a
                  href={SITE_META.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12]"
                >
                  dragoncityy.com
                </a>
              </p>
              <p className="mt-2 text-sm text-stone-700">
                Corrections:{' '}
                <a
                  href={`mailto:${SITE_META.contactEmail}`}
                  className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] break-all"
                >
                  {SITE_META.contactEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-stone-600">
            <p>{SITE_META.disclaimerText}</p>
            <p className="shrink-0">Last updated: {SITE_META.lastUpdated}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
