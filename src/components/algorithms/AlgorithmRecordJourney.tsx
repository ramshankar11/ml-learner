import { ArrowDown, ArrowRight } from 'lucide-react';
import type { RecordJourney, StageAccent } from '../../math/recordJourney';

interface AlgorithmRecordJourneyProps {
  journey: RecordJourney;
  onSelectRow: (rowIndex: number) => void;
}

const ACCENT_STYLES: Record<
  StageAccent,
  { stepText: string; formulaText: string; outputText: string; border: string }
> = {
  blue: {
    stepText: 'text-[#93C5FD]',
    formulaText: 'text-[#E2E8F0]',
    outputText: 'text-[#93C5FD]',
    border: 'border-[#1E2E48]',
  },
  amber: {
    stepText: 'text-[#FCD34D]',
    formulaText: 'text-[#E2E8F0]',
    outputText: 'text-[#FCD34D]',
    border: 'border-[#3B3018]',
  },
  emerald: {
    stepText: 'text-[#6EE7B7]',
    formulaText: 'text-[#E2E8F0]',
    outputText: 'text-[#6EE7B7]',
    border: 'border-[#15362C]',
  },
  rose: {
    stepText: 'text-[#FDA4AF]',
    formulaText: 'text-[#E2E8F0]',
    outputText: 'text-[#FDA4AF]',
    border: 'border-[#3F1F29]',
  },
  indigo: {
    stepText: 'text-[#A5B4FC]',
    formulaText: 'text-[#E2E8F0]',
    outputText: 'text-[#A5B4FC]',
    border: 'border-[#282B4A]',
  },
};

const TAG_TEXT_TONE: Record<string, string> = {
  blue: 'text-[#93C5FD]',
  amber: 'text-[#FCD34D]',
  emerald: 'text-[#6EE7B7]',
  rose: 'text-[#FDA4AF]',
  slate: 'text-[#94A3B8]',
};

/**
 * First-glance "Meet the Data → Follow One Record End-to-End" story board.
 * Sits directly above the interactive canvas so a learner immediately sees:
 *   1) What the dataset actually is (x, y, or unlabeled)
 *   2) Which exact record is selected (click any row to swap)
 *   3) Every connected formula step with live numbers plugged in
 *   4) How the whole dataset aggregates and updates the model weights
 */
export function AlgorithmRecordJourney({
  journey,
  onSelectRow,
}: AlgorithmRecordJourneyProps) {
  const stageCount = journey.stages.length;
  const gridColsClass =
    stageCount === 6
      ? 'md:grid-cols-2 xl:grid-cols-3'
      : 'md:grid-cols-2 xl:grid-cols-5';

  return (
    <section
      aria-label="Data introduction and step-by-step record walkthrough"
      className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden"
    >
      {/* Story Header */}
      <div className="px-4 sm:px-5 py-3 border-b border-[#1E293B] flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div className="space-y-0.5 max-w-4xl">
          <div className="text-xs text-[#94A3B8]">
            Start here · {journey.datasetTypeLabel}
          </div>
          <h2 className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
            {journey.datasetTitle}: from raw data to model update
          </h2>
          <p className="text-[13px] leading-relaxed text-[#CBD5E1]">
            {journey.datasetIntro}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[#94A3B8]">
          {journey.featureGlossary.map((g) => (
            <span key={g.name}>
              <strong className="font-medium text-[#E2E8F0]">{g.name}:</strong>{' '}
              {g.meaning}
            </span>
          ))}
        </div>
      </div>

      {/* Main Split: Left = Interactive Data Table | Right = Connected Formula Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#1E293B]">
        {/* Column 1: Live Data Table */}
        <div className="lg:col-span-3 p-3.5 space-y-2 min-w-0 bg-[#0D131F]/60">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-xs font-semibold text-[#F1F5F9]">
              1. The Data
            </h3>
            <span className="text-[11px] text-[#94A3B8] whitespace-nowrap">
              {journey.selectableRows ? 'Click row to trace' : 'Live values'}
            </span>
          </div>

          <div className="max-h-[214px] overflow-y-auto overflow-x-auto pr-1">
            <table className="w-full text-left font-mono text-[10.5px] tabular-nums border-collapse">
              <thead className="sticky top-0 bg-[#0D131F] text-[#94A3B8] border-b border-[#1E293B]">
                <tr>
                  {journey.columns.map((c) => (
                    <th
                      key={c.key}
                      className={`py-1.5 pr-1.5 font-sans font-medium whitespace-nowrap ${
                        c.role === 'target' ? 'text-[#FCD34D]' : ''
                      }`}
                    >
                      {c.label}
                    </th>
                  ))}
                  {journey.rows.some((r) => r.tag) && (
                    <th className="py-1.5 pl-1 text-right font-sans font-medium whitespace-nowrap">Tag</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A2334]">
                {journey.rows.map((row) => {
                  const isActive = journey.selectableRows && row.index === journey.activeRowIndex;
                  const hasTagCol = journey.rows.some((r) => r.tag);
                  return (
                    <tr
                      key={row.index}
                      onClick={() => {
                        if (journey.selectableRows) onSelectRow(row.index);
                      }}
                      className={`transition-colors ${
                        journey.selectableRows ? 'cursor-pointer' : ''
                      } ${
                        isActive
                          ? 'bg-[#1A2842] text-white'
                          : journey.selectableRows
                          ? 'text-[#CBD5E1] hover:bg-[#141D2E]'
                          : 'text-[#CBD5E1]'
                      }`}
                    >
                      {row.cells.map((cell, ci) => {
                        const col = journey.columns[ci];
                        const content =
                          ci === 0 && journey.selectableRows ? (
                            <button
                              type="button"
                              aria-pressed={isActive}
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectRow(row.index);
                              }}
                              className={`text-left font-mono focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#60A5FA] rounded px-0.5 ${
                                isActive ? 'text-[#93C5FD] font-semibold' : 'text-[#94A3B8]'
                              }`}
                            >
                              {cell}
                            </button>
                          ) : (
                            cell
                          );
                        return (
                          <td
                            key={ci}
                            className={`py-1.5 pr-1.5 whitespace-nowrap ${
                              col?.role === 'target' ? 'font-semibold text-[#FCD34D]' : ''
                            }`}
                          >
                            {content}
                          </td>
                        );
                      })}
                      {hasTagCol && (
                        <td
                          className={`py-1.5 pl-1 text-right font-sans text-[10.5px] font-medium whitespace-nowrap ${
                            TAG_TEXT_TONE[row.tagTone ?? 'slate'] ?? 'text-[#94A3B8]'
                          }`}
                        >
                          {row.tag ?? '—'}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Column 2: End-to-End Connected Formula Chain */}
        <div className="lg:col-span-9 p-4 space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xs font-semibold text-[#F1F5F9]">
              2. Step-by-step math pipeline for your selected record
            </h3>
            <span className="font-mono text-[11px] text-[#93C5FD] tabular-nums">
              {journey.activeRowSummary}
            </span>
          </div>

          <div className={`grid grid-cols-1 ${gridColsClass} gap-2.5 items-stretch`}>
            {journey.stages.map((stage, idx) => {
              const style = ACCENT_STYLES[stage.accent];
              const isLast = idx === journey.stages.length - 1;
              const isEndOfRow1In3x2 = stageCount === 6 && idx === 2;
              return (
                <div key={stage.step} className="relative flex flex-col min-w-0">
                  <div
                    className={`flex-1 rounded-xl bg-[#0A0E16] border ${style.border} p-3 flex flex-col justify-between gap-2 min-w-0`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className={`font-sans text-[11.5px] font-semibold ${style.stepText}`}>
                          Step {stage.step}. {stage.title}
                        </span>
                        {!isLast && !isEndOfRow1In3x2 && (
                          <ArrowRight
                            aria-hidden="true"
                            className="hidden xl:block w-3.5 h-3.5 text-[#475569] shrink-0"
                          />
                        )}
                      </div>

                      <div className={`font-mono text-[10.5px] ${style.formulaText} leading-snug`}>
                        {stage.formula}
                      </div>

                      <div className="font-mono text-[11px] font-medium text-white bg-[#111724] border border-[#1E293B] rounded-lg px-2 py-1.5 leading-snug break-words tabular-nums">
                        {stage.substituted}
                      </div>
                    </div>

                    <div className="space-y-1 pt-0.5">
                      <div className={`font-mono text-[10.5px] font-semibold ${style.outputText} tabular-nums`}>
                        Feeds next → {stage.outputLabel}
                      </div>
                      <p className="text-[11px] leading-snug text-[#94A3B8]">
                        {stage.plainWhy}
                      </p>
                    </div>
                  </div>

                  {!isLast && (
                    <div className="flex justify-center py-0.5 md:hidden" aria-hidden="true">
                      <ArrowDown className="w-3.5 h-3.5 text-[#475569]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Full-Dataset Summary & Before -> After Update Strip */}
          <div className="pt-2.5 border-t border-[#1E293B] flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1 text-xs">
            <p className="text-[#CBD5E1] leading-snug min-w-0 lg:flex-1">
              <strong className="font-medium text-white">Whole dataset:</strong>{' '}
              {journey.aggregateNote}
            </p>
            <p className="font-mono text-[11px] text-[#6EE7B7] tabular-nums min-w-0 lg:text-right lg:max-w-[52%]">
              {journey.updateSummary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
