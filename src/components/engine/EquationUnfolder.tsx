import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { Latex } from './Latex';
import { MathSymbol } from './MathSymbol';

export interface UnfoldStep {
  label: string;
  latex: string;
  explanation: string;
  symbols?: string[];
}

interface EquationUnfolderProps {
  title?: string;
  steps: UnfoldStep[];
  compact?: boolean;
}

export function EquationUnfolder({
  title = 'Step-by-step unfolding',
  steps,
  compact = false,
}: EquationUnfolderProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [playing, setPlaying] = useState(false);

  const clampedCount = Math.min(Math.max(visibleCount, 1), steps.length);
  const allShown = clampedCount >= steps.length;

  useEffect(() => {
    if (!playing) return;
    if (allShown) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((c) => Math.min(c + 1, steps.length));
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [playing, allShown, steps.length, visibleCount]);

  function handlePlayToggle() {
    if (allShown) {
      setVisibleCount(1);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  }

  return (
    <div className="rounded-xl bg-[#111724] border border-[#1E293B] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#1E293B]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-medium text-[#E6EBF5]">{title}</span>
          <span className="text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
            · Step {clampedCount} of {steps.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleCount((c) => Math.max(1, c - 1));
            }}
            disabled={clampedCount <= 1}
            aria-label="Previous step"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#263248] text-[#CBD5E1] hover:text-white hover:border-[#3A4C6B] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#161E2E] border border-[#263248] text-xs font-medium text-[#E6EBF5] hover:border-[#60A5FA]/60 transition-colors whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : allShown ? 'Replay' : 'Play Steps'}
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleCount((c) => Math.min(steps.length, c + 1));
            }}
            disabled={allShown}
            className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-[#60A5FA]/15 border border-[#60A5FA]/40 text-xs font-medium text-[#93C5FD] hover:bg-[#60A5FA]/25 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            Unfold Step
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleCount(1);
            }}
            aria-label="Reset steps"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <ol className={compact ? 'divide-y divide-[#1A2334]' : 'divide-y divide-[#1A2334]'}>
        {steps.slice(0, clampedCount).map((step, idx) => {
          const isCurrent = idx === clampedCount - 1;
          return (
            <li
              key={`${step.label}-${idx}`}
              className={`px-4 py-3.5 transition-colors duration-200 ${
                isCurrent ? 'bg-[#161E2E]/80' : 'bg-transparent opacity-85'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="text-xs font-medium text-[#94A3B8] tabular-nums">
                  {idx + 1}. {step.label}
                </span>
                {step.symbols && step.symbols.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                    <span>Decode:</span>
                    {step.symbols.map((sym) => (
                      <MathSymbol key={sym} symbolId={sym} />
                    ))}
                  </span>
                )}
              </div>
              <div className="my-1.5 px-3 py-2 rounded-lg bg-[#0A0E16]/75 border border-[#1E293B]">
                <Latex math={step.latex} display />
              </div>
              <p className="text-[13px] leading-relaxed text-[#CBD5E1]">
                {step.explanation}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
