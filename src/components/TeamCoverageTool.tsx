import React, { useMemo, useState } from 'react';
import { ELEMENTS, ELEMENT_MAP, ElementId } from '../data/elements';
import { ElementGlyph } from './ElementGlyph';

interface DragonSlot {
  primary: ElementId;
  moves: ElementId[];
}

const DEFAULT_SQUAD: DragonSlot[] = [
  { primary: 'pure', moves: ['pure', 'flame', 'terra', 'sea'] },
  { primary: 'primal', moves: ['primal', 'electric', 'ice', 'dark'] },
  { primary: 'time', moves: ['time', 'nature', 'metal', 'light'] },
];

export const TeamCoverageTool: React.FC = () => {
  const [squad, setSquad] = useState<DragonSlot[]>(DEFAULT_SQUAD);

  const updatePrimary = (slotIndex: number, primary: ElementId) => {
    setSquad((prev) =>
      prev.map((slot, idx) => {
        if (idx !== slotIndex) return slot;
        const nextMoves = slot.moves.includes(primary)
          ? slot.moves
          : [primary, ...slot.moves.slice(0, 3)];
        return { primary, moves: nextMoves };
      }),
    );
  };

  const toggleMove = (slotIndex: number, moveId: ElementId) => {
    setSquad((prev) =>
      prev.map((slot, idx) => {
        if (idx !== slotIndex) return slot;
        const exists = slot.moves.includes(moveId);
        if (exists) {
          if (slot.moves.length <= 1) return slot;
          return { ...slot, moves: slot.moves.filter((m) => m !== moveId) };
        }
        if (slot.moves.length >= 4) {
          return { ...slot, moves: [...slot.moves.slice(1), moveId] };
        }
        return { ...slot, moves: [...slot.moves, moveId] };
      }),
    );
  };

  const analysis = useMemo(() => {
    const allAttackTypes = Array.from(new Set(squad.flatMap((s) => s.moves)));
    const coveredTargets = new Set<ElementId>();

    allAttackTypes.forEach((moveId) => {
      ELEMENT_MAP[moveId].strongAgainst.forEach((target) => coveredTargets.add(target));
    });

    const uncoveredTargets = ELEMENTS.filter((el) => !coveredTargets.has(el.id));

    // Check shared defensive weaknesses among the 3 lead primary elements
    const weaknessCounts: Partial<Record<ElementId, number>> = {};
    squad.forEach((slot) => {
      ELEMENT_MAP[slot.primary].takesDoubleFrom.forEach((threat) => {
        weaknessCounts[threat] = (weaknessCounts[threat] ?? 0) + 1;
      });
    });

    const sharedWeaknesses = (Object.entries(weaknessCounts) as [ElementId, number][])
      .filter(([, count]) => count >= 2)
      .map(([id, count]) => ({ id, count }));

    return {
      coveredCount: coveredTargets.size,
      totalCount: ELEMENTS.length,
      uncoveredTargets,
      sharedWeaknesses,
      uniqueMoveCount: allAttackTypes.length,
    };
  }, [squad]);

  return (
    <section
      aria-label="3-Dragon Team Coverage Checker"
      className="border border-stone-200 bg-[#F3EFE6]/55 rounded-lg p-5 sm:p-7 my-8"
    >
      <div className="pb-5 border-b border-stone-200">
        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
          3-Dragon Team Coverage Checker
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Test three primary elements and up to four attack types per dragon to check for
          shared defensive weaknesses or missing 2.0× coverage.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {squad.map((slot, idx) => (
          <div
            key={idx}
            className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-stone-500">
                Dragon Slot 0{idx + 1}
              </p>
              <label
                htmlFor={`slot-primary-${idx}`}
                className="block mt-2 text-xs font-medium text-stone-700"
              >
                Primary (Defending) Element
              </label>
              <select
                id={`slot-primary-${idx}`}
                value={slot.primary}
                onChange={(e) => updatePrimary(idx, e.target.value as ElementId)}
                className="mt-1 w-full h-10 px-2.5 rounded-md border border-stone-300 bg-[#FBF9F5] text-sm text-[#1C1917]"
              >
                {ELEMENTS.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.name}
                  </option>
                ))}
              </select>

              <p className="mt-4 text-xs font-medium text-stone-700">
                Attack Move Types ({slot.moves.length}/4 active)
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ELEMENTS.map((el) => {
                  const active = slot.moves.includes(el.id);
                  return (
                    <button
                      key={el.id}
                      type="button"
                      onClick={() => toggleMove(idx, el.id)}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                          : 'bg-[#FBF9F5] text-stone-600 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <ElementGlyph id={el.id} size={12} />
                      <span>{el.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 pt-3 border-t border-stone-200 text-xs text-stone-600">
              Takes 2.0× from:{' '}
              <span className="font-medium text-[#9A3412]">
                {ELEMENT_MAP[slot.primary].takesDoubleFrom
                  .map((id) => ELEMENT_MAP[id].name)
                  .join(', ')}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Summary Bar */}
      <div className="mt-6 bg-[#FBF9F5] border border-stone-200 rounded-lg p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <p className="text-xs font-medium text-stone-500">Critical Hit Coverage</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-medium text-[#1C1917]">
            {analysis.coveredCount} / {analysis.totalCount}
          </p>
          <p className="mt-1 text-xs text-stone-600">
            Primary elements your team hits for 2.0× across {analysis.uniqueMoveCount} distinct
            attack types.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-stone-500">Shared Weaknesses</p>
          {analysis.sharedWeaknesses.length === 0 ? (
            <p className="mt-1 text-sm font-medium text-[#14532D]">
              None — no two dragons share a 2.0× weakness.
            </p>
          ) : (
            <p className="mt-1 text-sm font-medium text-[#9A3412]">
              {analysis.sharedWeaknesses
                .map((w) => `${ELEMENT_MAP[w.id].name} (${w.count} dragons)`)
                .join(', ')}
            </p>
          )}
          <p className="mt-1 text-xs text-stone-600">
            Avoid stacking two leads that fold to the same Arena counter.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-stone-500">Uncovered Defending Types</p>
          {analysis.uncoveredTargets.length === 0 ? (
            <p className="mt-1 text-sm font-medium text-[#14532D]">
              Full 21-element critical coverage reached.
            </p>
          ) : (
            <p className="mt-1 text-xs text-stone-700 leading-relaxed">
              {analysis.uncoveredTargets.map((el) => el.name).join(', ')}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
