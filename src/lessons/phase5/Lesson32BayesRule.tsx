import { useState } from 'react';
import { formatNum } from '../../math/phase1Math';
import { bayesPosterior } from '../../math/phase5Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson32Content(props: Phase1LessonProps) {
  const [prevalencePct, setPrevalencePct] = useState(1);
  const [sensitivityPct, setSensitivityPct] = useState(90);
  const [fpPct, setFpPct] = useState(9);

  const prior = prevalencePct / 100;
  const sens = sensitivityPct / 100;
  const fp = fpPct / 100;
  const res = bayesPosterior(prior, sens, fp);

  // Natural frequency out of 1,000 people — super plain English!
  const total = 1000;
  const sick = Math.round(total * prior);
  const healthy = total - sick;
  const truePos = Math.round(sick * sens);
  const falsePos = Math.round(healthy * fp);
  const totalFlagged = truePos + falsePos;

  const unfoldSteps = [
    {
      label: 'Shrink universe to ONLY the people who tested positive',
      latex: `\\text{Flagged} = \\textcolor{#34D399}{${truePos}} \\text{ truly sick} + \\textcolor{#FB7185}{${falsePos}} \\text{ false alarms} = ${totalFlagged}`,
      explanation: 'Out of 1,000 people, we ignore everyone who tested negative and zoom inside just the flagged group!',
      symbols: ['bayes'],
    },
    {
      label: "Bayes' Theorem: true share inside the flagged slice",
      latex: `P(\\text{Sick} \\mid +) = \\frac{\\textcolor{#34D399}{${truePos}}}{${totalFlagged}} = \\textcolor{#34D399}{${formatNum(res.posterior * 100, 1)}\\%}`,
      explanation: 'Even with a 90%-accurate test, when a condition is rare (1%), healthy false alarms easily outnumber true cases!',
      symbols: ['bayes'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Suppose a rare condition affects only <strong>1 in 100 people</strong>, and a blood test catches 90% of real cases (9% false alarms on healthy folks). You test <em>positive</em>. Most people panic and guess “90% chance I’m sick!”
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="bayes" label="Bayes' Theorem" /> fixes that brain trap simply by counting real people in a crowd of 1,000: out of 10 sick folks, 9 flag positive. Out of 990 healthy folks, <strong>89 falsely flag positive!</strong> So your real chance is only <span className="font-mono text-[#6EE7B7]">9 ÷ 98 ≈ 9.2%</span>!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#93C5FD]">how common the condition is (prior)</strong> from 1% up to 30% and watch the emerald true-positive bar overtake the coral false-alarm bar in the 1,000-person breakdown!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Spam filters (Naive Bayes) and fraud detectors rely on Bayes' rule every millisecond. Because 99.9% of credit card swipes are honest, a sloppy 1% false-alarm rate flags 10 honest shoppers for every 1 real thief!
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          3. Under the hood
        </h2>
        <EquationUnfolder steps={unfoldSteps} />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          4. Why it matters
        </h2>
        <WhyAndLaterCard
          naiveWay="Mixing up 'test accuracy when sick' P(+|Sick) with 'chance you are sick given positive' P(Sick|+)."
          whyItBreaks="Ignoring how rare or common something is beforehand (the base rate / prior) triggers massive waves of false alarms in medicine, security, and imbalanced ML datasets."
          laterTopics="Directly underpins Log-Odds & Likelihood (Lesson 34), Precision vs. Recall metrics (Lesson 48), and Naive Bayes classifiers (Phase 7)."
        />
      </section>

      <PredictChallenge
        lessonId={32}
        prompt="Why does a 90%-accurate test give mostly false alarms when scanning for a condition present in only 1% of people?"
        contextLine="Hint: Compare 9% of 990 healthy people against 90% of 10 sick people."
        correctId="crowd"
        options={[
          { id: 'broken', label: 'Because the test stops working on rare conditions', detail: 'The test itself still catches 90% of truly sick people!' },
          { id: 'crowd', label: 'Healthy people outnumber sick people 99-to-1, creating tons of false alarms', detail: '89 false alarms vs. 9 true hits!' },
          { id: 'math', label: 'Because probabilities must always add to 50%', detail: 'Probabilities add to 100%, not 50%.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'crowd';
          return {
            passed,
            headline: passed
              ? 'Yes — the sheer size of the healthy crowd dominates!'
              : 'Look at the coral bar (false alarms) vs. emerald bar (true positives).',
            explanation:
              'When the base rate is tiny, even a small false-alarm percentage applied to a massive healthy crowd creates far more wrong flags than true catches.',
          };
        }}
        isAlreadyPassed={props.isPassed}
        onPass={props.onPass}
        onNextLesson={props.onNextLesson}
        nextLessonTitle={props.nextLessonTitle}
      />
    </>
  );

  const sandbox = (
    <div className="p-5 space-y-4">
      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
        1,000-Person Bayes Area Split
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-4">
        {/* Stacked bars showing sick vs healthy split */}
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between text-[#94A3B8]">
            <span>Of {total} people total</span>
            <span className="font-mono">{sick} truly sick · {healthy} healthy</span>
          </div>
          <div className="h-6 rounded-lg overflow-hidden flex bg-[#161E2E]">
            <div style={{ width: `${Math.max(1, prevalencePct)}%` }} className="bg-[#34D399]" />
            <div style={{ width: `${100 - Math.max(1, prevalencePct)}%` }} className="bg-[#293548]" />
          </div>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-[#CBD5E1] font-medium">Zoom INSIDE the {totalFlagged} positive tests:</span>
            <span className="font-mono text-[#6EE7B7] font-semibold">
              {formatNum(res.posterior * 100, 1)}% truly sick
            </span>
          </div>
          <div className="h-12 rounded-lg overflow-hidden flex border border-[#2A3950]">
            <div
              style={{ width: `${totalFlagged > 0 ? (truePos / totalFlagged) * 100 : 0}%` }}
              className="bg-[#34D399]/80 flex items-center justify-center text-[11px] font-mono text-[#06221A] font-bold transition-all duration-200 overflow-hidden"
            >
              {truePos > 4 ? `${truePos} true` : ''}
            </div>
            <div
              style={{ width: `${totalFlagged > 0 ? (falsePos / totalFlagged) * 100 : 100}%` }}
              className="bg-[#FB7185]/75 flex items-center justify-center text-[11px] font-mono text-[#2A060E] font-bold transition-all duration-200 overflow-hidden"
            >
              {falsePos > 8 ? `${falsePos} false alarms` : ''}
            </div>
          </div>
          <div className="flex justify-between text-[11px] text-[#94A3B8]">
            <span className="text-[#6EE7B7]">True hits: {truePos}</span>
            <span className="text-[#FDA4AF]">False alarms: {falsePos}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l32-prior" className="text-[#93C5FD] font-medium">Base rate (how common?)</label>
            <span className="font-mono text-white tabular-nums">{prevalencePct}%</span>
          </div>
          <input
            id="l32-prior"
            type="range"
            min={1}
            max={40}
            step={1}
            value={prevalencePct}
            onChange={(e) => setPrevalencePct(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
            <div className="flex justify-between">
              <label htmlFor="l32-sens" className="text-[#6EE7B7] font-medium">Catches sick (sensitivity)</label>
              <span className="font-mono text-white tabular-nums">{sensitivityPct}%</span>
            </div>
            <input
              id="l32-sens"
              type="range"
              min={50}
              max={99}
              step={1}
              value={sensitivityPct}
              onChange={(e) => setSensitivityPct(Number(e.target.value))}
              style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
          <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
            <div className="flex justify-between">
              <label htmlFor="l32-fp" className="text-[#FDA4AF] font-medium">False-alarm rate</label>
              <span className="font-mono text-white tabular-nums">{fpPct}%</span>
            </div>
            <input
              id="l32-fp"
              type="range"
              min={1}
              max={25}
              step={1}
              value={fpPct}
              onChange={(e) => setFpPct(Number(e.target.value))}
              style={{ '--slider-accent': '#FB7185' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'prior + clue', dims: [2], role: 'input' }]}
        operator="Bayes"
        result={{ label: `${formatNum(res.posterior * 100, 1)}%`, dims: [1], role: 'output' }}
        caption="Always anchor new evidence to the true base rate!"
      />
    </div>
  );

  return { narrative, sandbox };
}
