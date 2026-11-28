import React, { useState } from 'react';
import { SITE_META } from '../data/guides';
import { RouteKey } from './Layout';

interface VerificationNoteProps {
  scopeNote: string;
  onNavigate?: (route: RouteKey) => void;
}

export const VerificationNote: React.FC<VerificationNoteProps> = ({
  scopeNote,
  onNavigate,
}) => {
  return (
    <aside
      aria-label="How we verify this guide"
      className="border border-stone-200 bg-[#F3EFE6]/70 rounded-lg p-5 my-8"
    >
      <p className="text-xs font-semibold tracking-wider uppercase text-stone-700">
        How we verify this guide
      </p>
      <p className="mt-2 text-sm text-stone-700 leading-relaxed">{scopeNote}</p>
      {onNavigate && (
        <p className="mt-2.5 text-xs text-stone-600">
          Read our full{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-[#9A3412] underline underline-offset-2 hover:text-[#7C2D12] cursor-pointer"
          >
            editorial testing process
          </button>
          .
        </p>
      )}
    </aside>
  );
};

export const AuthorBox: React.FC<{ onNavigate?: (route: RouteKey) => void }> = ({
  onNavigate,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="About the author"
      className="border-t border-b border-stone-200 py-7 my-10 flex flex-col sm:flex-row gap-5 items-start"
    >
      <div className="w-20 h-20 rounded-md overflow-hidden border border-stone-200 bg-[#EBE6DF] shrink-0">
        {!imgError ? (
          <img
            src="/src/assets/images/author_portrait_1795883965177.jpg"
            alt="Marcus Hale's strategy notebook and desk"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-serif text-xl font-semibold text-stone-700">
            MH
          </div>
        )}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
          <span>Written by</span>
          <span aria-hidden="true">·</span>
          <span>{SITE_META.author.role}</span>
        </div>
        <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1917]">
          {SITE_META.author.name}
        </h3>
        <p className="mt-1.5 text-sm text-stone-700 leading-relaxed max-w-2xl">
          {SITE_META.author.bio}
        </p>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="mt-2.5 text-xs font-medium text-[#9A3412] hover:underline cursor-pointer"
          >
            About Dragon Atlas & contact →
          </button>
        )}
      </div>
    </section>
  );
};
