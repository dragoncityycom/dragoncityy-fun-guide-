import React, { useMemo, useState } from 'react';
import {
  ELEMENTS,
  ELEMENT_MAP,
  ElementGroup,
  ElementId,
  getMatchupOutcome,
} from '../data/elements';
import { ElementGlyph } from './ElementGlyph';

type ToolMode = 'inspect' | 'compare' | 'table';
type GroupFilter = 'All' | ElementGroup;

const GROUPS: ElementGroup[] = ['Classic', 'Special Cycle', 'Ancient World'];

export const ElementChartTool: React.FC = () => {
  const [mode, setMode] = useState<ToolMode>('inspect');
  const [selectedId, setSelectedId] = useState<ElementId>('pure');
  const [attackerId, setAttackerId] = useState<ElementId>('primal');
  const [defenderId, setDefenderId] = useState<ElementId>('pure');
  const [tableFilter, setTableFilter] = useState<GroupFilter>('All');

  const selected = ELEMENT_MAP[selectedId];

  const swapComparison = () => {
    setAttackerId(defenderId);
    setDefenderId(attackerId);
  };

  const comparison = useMemo(
    () => getMatchupOutcome(attackerId, defenderId),
    [attackerId, defenderId],
  );

  const filteredElements = useMemo(() => {
    if (tableFilter === 'All') return ELEMENTS;
    return ELEMENTS.filter((el) => el.group === tableFilter);
  }, [tableFilter]);

  return (
    <section
      id="lookup"
      aria-label="Interactive Dragon City Element Chart"
      className="border border-stone-200 bg-[#F3EFE6]/55 rounded-lg p-5 sm:p-7 my-8"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-stone-200">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
            Interactive Dragon City Element Chart
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Select an element to check its 2.0× critical hits and primary defense weaknesses.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chart view mode"
          className="inline-flex items-center p-1 bg-[#EBE6DF] rounded-md self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'inspect'}
            onClick={() => setMode('inspect')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'inspect'
                ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                : 'text-stone-600 hover:text-[#1C1917]'
            }`}
          >
            Inspect Element
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'compare'}
            onClick={() => setMode('compare')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'compare'
                ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                : 'text-stone-600 hover:text-[#1C1917]'
            }`}
          >
            Attack vs. Defense
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'table'}
            onClick={() => setMode('table')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              mode === 'table'
                ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                : 'text-stone-600 hover:text-[#1C1917]'
            }`}
          >
            Full 21-Row Table
          </button>
        </div>
      </div>

      {mode === 'inspect' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Element Selector Grid */}
          <div className="lg:col-span-7 space-y-5">
            {GROUPS.map((group) => (
              <div key={group}>
                <p className="text-xs font-semibold tracking-wide text-stone-500 mb-2">
                  {group}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ELEMENTS.filter((el) => el.group === group).map((el) => {
                    const active = el.id === selectedId;
                    return (
                      <button
                        key={el.id}
                        type="button"
                        onClick={() => setSelectedId(el.id)}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-md border text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                          active
                            ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                            : 'bg-[#FBF9F5] text-[#1C1917] border-stone-300 hover:border-stone-500'
                        }`}
                      >
                        <ElementGlyph id={el.id} size={15} />
                        <span>{el.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Matchup Readout */}
          <div className="lg:col-span-5 bg-[#FBF9F5] border border-stone-200 rounded-lg p-5">
            <div className="flex items-center gap-3 pb-4 border-b border-stone-200">
              <div className="w-10 h-10 rounded-md bg-[#F3EFE6] border border-stone-200 flex items-center justify-center">
                <ElementGlyph id={selected.id} size={22} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {selected.name} Element
                </h3>
                <p className="text-xs text-stone-500">{selected.group} Tier</p>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#14532D] tracking-wide">
                  Strong against · Deals 2.0× Critical
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  When {selected.name} moves hit these primary elements:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.strongAgainst.map((targetId) => {
                    const target = ELEMENT_MAP[targetId];
                    return (
                      <button
                        key={targetId}
                        type="button"
                        onClick={() => setSelectedId(targetId)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-stone-200 bg-[#F3EFE6] text-xs font-medium text-[#1C1917] hover:border-stone-400 cursor-pointer"
                      >
                        <ElementGlyph id={targetId} size={14} />
                        <span>{target.name}</span>
                        <span className="font-mono tabular-nums text-[#14532D]">2.0×</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200">
                <p className="text-xs font-semibold text-[#9A3412] tracking-wide">
                  Primary defense weakness · Takes 2.0× Critical
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  If {selected.name} is the dragon&apos;s first element:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.takesDoubleFrom.map((threatId) => {
                    const threat = ELEMENT_MAP[threatId];
                    return (
                      <button
                        key={threatId}
                        type="button"
                        onClick={() => setSelectedId(threatId)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-stone-200 bg-[#F3EFE6] text-xs font-medium text-[#1C1917] hover:border-stone-400 cursor-pointer"
                      >
                        <ElementGlyph id={threatId} size={14} />
                        <span>{threat.name}</span>
                        <span className="font-mono tabular-nums text-[#9A3412]">2.0×</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200">
                <p className="text-xs font-medium text-stone-500">Field note</p>
                <p className="mt-1 text-sm text-stone-700 leading-relaxed">
                  {selected.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'compare' && (
        <div className="mt-6 bg-[#FBF9F5] border border-stone-200 rounded-lg p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="attacker-select"
                className="block text-xs font-semibold text-stone-600 mb-1.5"
              >
                Your Attack Move Element
              </label>
              <select
                id="attacker-select"
                value={attackerId}
                onChange={(e) => setAttackerId(e.target.value as ElementId)}
                className="w-full h-11 px-3 rounded-md border border-stone-300 bg-[#FBF9F5] text-sm text-[#1C1917] focus-visible:outline-2 focus-visible:outline-[#9A3412]"
              >
                {ELEMENTS.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.name} ({el.group})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={swapComparison}
                aria-label="Swap attacking and defending elements"
                className="h-11 px-3 rounded-md border border-stone-300 bg-[#F3EFE6] text-xs font-medium text-stone-800 hover:bg-stone-200 cursor-pointer whitespace-nowrap"
              >
                Swap
              </button>
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="defender-select"
                className="block text-xs font-semibold text-stone-600 mb-1.5"
              >
                Opponent&apos;s First (Primary) Element
              </label>
              <select
                id="defender-select"
                value={defenderId}
                onChange={(e) => setDefenderId(e.target.value as ElementId)}
                className="w-full h-11 px-3 rounded-md border border-stone-300 bg-[#FBF9F5] text-sm text-[#1C1917] focus-visible:outline-2 focus-visible:outline-[#9A3412]"
              >
                {ELEMENTS.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.name} ({el.group})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ElementGlyph id={attackerId} size={22} />
              <span className="text-sm font-medium text-[#1C1917]">
                {ELEMENT_MAP[attackerId].name} move
              </span>
              <span className="text-stone-400" aria-hidden="true">
                →
              </span>
              <ElementGlyph id={defenderId} size={22} />
              <span className="text-sm font-medium text-[#1C1917]">
                {ELEMENT_MAP[defenderId].name} primary
              </span>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span
                className={`font-mono tabular-nums text-2xl font-medium ${
                  comparison.outcome === 'critical'
                    ? 'text-[#14532D]'
                    : comparison.outcome === 'resisted'
                      ? 'text-[#9A3412]'
                      : 'text-[#1C1917]'
                }`}
              >
                {comparison.multiplier}
              </span>
              <span className="text-sm font-medium text-stone-700">
                {comparison.outcome === 'critical'
                  ? 'Critical Damage'
                  : comparison.outcome === 'resisted'
                    ? 'Weak / Resisted Damage'
                    : 'Normal Damage'}
              </span>
            </div>
          </div>
          <p className="mt-3 text-xs text-stone-600 leading-relaxed">
            Reminder: secondary elements on the defending dragon do not alter this multiplier.
            Because patch adjustments can alter individual moves, this may change — check the
            green or red arrows in-game before confirming your turn.
          </p>
        </div>
      )}

      {mode === 'table' && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {(['All', ...GROUPS] as GroupFilter[]).map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setTableFilter(group)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tableFilter === group
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-stone-500'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto bg-[#FBF9F5] border border-stone-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F3EFE6]/70 text-xs font-semibold text-stone-600">
                  <th className="py-3 px-4">Element</th>
                  <th className="py-3 px-4">Tier</th>
                  <th className="py-3 px-4">Deals 2.0× Critical To</th>
                  <th className="py-3 px-4">Takes 2.0× Critical From</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {filteredElements.map((el) => (
                  <tr key={el.id} className="hover:bg-[#F3EFE6]/40">
                    <td className="py-3 px-4 font-medium text-[#1C1917] whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <ElementGlyph id={el.id} size={15} />
                        <span>{el.name}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-stone-500 whitespace-nowrap">
                      {el.group}
                    </td>
                    <td className="py-3 px-4 text-stone-800">
                      {el.strongAgainst.map((id) => ELEMENT_MAP[id].name).join(', ')}
                    </td>
                    <td className="py-3 px-4 text-stone-800">
                      {el.takesDoubleFrom.map((id) => ELEMENT_MAP[id].name).join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
