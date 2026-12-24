import { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';

export interface ChallengeOption {
  id: string;
  label: string;
  detail?: string;
}

interface PredictChallengeProps {
  lessonId: number;
  prompt: string;
  contextLine?: string;
  options: ChallengeOption[];
  correctId: string;
  onVerifyReveal: (selectedId: string) => {
    headline: string;
    explanation: string;
    passed: boolean;
  };
  isAlreadyPassed: boolean;
  onPass: () => void;
  onNextLesson?: () => void;
  nextLessonTitle?: string;
}

export function PredictChallenge({
  prompt,
  contextLine,
  options,
  correctId,
  onVerifyReveal,
  isAlreadyPassed,
  onPass,
  onNextLesson,
  nextLessonTitle,
}: PredictChallengeProps) {
  // Keep the permutation stable while a learner changes sliders or checks an answer.
  const [order] = useState(() => {
    const indices = options.map((_, i) => i);
    for (let i = indices.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [result, setResult] = useState<{
    headline: string;
    explanation: string;
    passed: boolean;
  } | null>(null);

  function handleCheck() {
    if (!selectedId) return;
    const outcome = onVerifyReveal(selectedId);
    setResult(outcome);
    if (outcome.passed) {
      onPass();
    }
  }

  function handleReset() {
    setSelectedId(null);
    setResult(null);
  }

  const showPassedState = result?.passed || (isAlreadyPassed && !result);

  return (
    <section
      aria-label="Predict before running challenge"
      className="rounded-xl bg-[#111724] border border-[#243249] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#FBBF24] shrink-0" />
          <h4 className="font-display text-base font-semibold text-[#F1F5F9]">
            Predict before you run
          </h4>
        </div>
        {showPassedState && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#34D399]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Quiz passed
          </span>
        )}
      </div>

      <p className="text-[15px] leading-relaxed text-[#E6EBF5] mb-1.5">{prompt}</p>
      {contextLine && (
        <details className="text-sm leading-relaxed text-[#94A3B8] mb-4">
          <summary className="cursor-pointer text-[#93C5FD]">Show a hint</summary>
          <p className="mt-1">{contextLine}</p>
        </details>
      )}

      <div className="grid grid-cols-1 gap-2 mb-4">
        {order.map(index=>options[index]).map((opt) => {
          const isSelected = selectedId === opt.id;
          const isChecked = result !== null;
          const isCorrectChoice = opt.id === correctId;

          let tone = 'bg-[#0D131F] border-[#1E293B] text-[#CBD5E1] hover:border-[#3B4E6E]';
          if (isChecked && isCorrectChoice) {
            tone = 'bg-[#34D399]/12 border-[#34D399]/55 text-[#ECFDF5]';
          } else if (isChecked && isSelected && !isCorrectChoice) {
            tone = 'bg-[#FB7185]/12 border-[#FB7185]/55 text-[#FFF1F2]';
          } else if (isSelected) {
            tone = 'bg-[#60A5FA]/14 border-[#60A5FA]/65 text-white';
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                if (result) return;
                setSelectedId(opt.id);
              }}
              disabled={isChecked}
              aria-pressed={isSelected}
              className={`w-full text-left px-3.5 py-3 rounded-lg border transition-colors duration-150 ${tone} ${
                isChecked ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span className="block text-sm font-medium">{opt.label}</span>
              {isChecked && opt.detail && (
                <span className="block text-xs text-[#94A3B8] mt-0.5">{opt.detail}</span>
              )}
            </button>
          );
        })}
      </div>

      {!result ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!selectedId}
            onClick={handleCheck}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#60A5FA] text-[#08101C] text-sm font-semibold hover:bg-[#93C5FD] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            Run & Check Prediction
          </button>
          {isAlreadyPassed && onNextLesson && (
            <button
              type="button"
              onClick={onNextLesson}
              className="text-sm font-medium text-[#34D399] hover:text-[#6EE7B7] transition-colors whitespace-nowrap"
            >
              Next: {nextLessonTitle ?? 'Continue'} →
            </button>
          )}
        </div>
      ) : (
        <div
          className={`rounded-lg border p-3.5 ${
            result.passed
              ? 'bg-[#34D399]/10 border-[#34D399]/40'
              : 'bg-[#FB7185]/10 border-[#FB7185]/40'
          }`}
        >
          <div className="flex items-start gap-2.5 mb-2">
            {result.passed ? (
              <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-[#FB7185] shrink-0 mt-0.5" />
            )}
            <div>
              <p
                className={`text-sm font-semibold ${
                  result.passed ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'
                }`}
              >
                {result.headline}
              </p>
              <p className="text-[13px] leading-relaxed text-[#CBD5E1] mt-1">
                {result.explanation}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3 pt-2.5 border-t border-white/10">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Try again
            </button>
            {result.passed && onNextLesson && (
              <button
                type="button"
                onClick={onNextLesson}
                className="ml-auto inline-flex items-center px-4 py-1.5 rounded-lg bg-[#34D399] text-[#052E1E] text-xs font-semibold hover:bg-[#6EE7B7] transition-colors whitespace-nowrap"
              >
                Next: {nextLessonTitle ?? 'Next lesson'} →
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
