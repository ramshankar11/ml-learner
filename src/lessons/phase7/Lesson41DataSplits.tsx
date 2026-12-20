import { useState } from 'react';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson41Content(props: Phase1LessonProps) {
  const [trainPct, setTrainPct] = useState(70);
  const [valPct, setValPct] = useState(15);
  const [leakMode, setLeakMode] = useState(false);

  const safeVal = Math.min(valPct, 90 - trainPct);
  const testPct = Math.max(10, 100 - trainPct - safeVal);

  const totalRows = 1000;
  const nTrain = Math.round((trainPct / 100) * totalRows);
  const nVal = Math.round((safeVal / 100) * totalRows);
  const nTest = totalRows - nTrain - nVal;

  // Simulated honest vs leaky score comparison
  const trainAcc = 96;
  const valAcc = leakMode ? 95 : 84;
  const fakeTestAcc = leakMode ? 95 : 83;
  const realWorldAcc = leakMode ? 61 : 82;

  const unfoldSteps = [
    {
      label: 'Split your dataset into 3 isolated buckets before touching anything',
      latex: `N = ${totalRows} \\Rightarrow \\textcolor{#60A5FA}{${nTrain}\\text{ train}} + \\textcolor{#FBBF24}{${nVal}\\text{ val}} + \\textcolor{#34D399}{${nTest}\\text{ test}}`,
      explanation: 'Practice on Train, tune knobs on Validate, and unlock Test strictly ONCE at the very end!',
      symbols: ['dataLeakage'],
    },
    {
      label: leakMode ? 'Leakage trap: scaling/tuning peeked at test!' : 'Honest evaluation tracks real-world skill',
      latex: leakMode
        ? `\\text{Fake Test} = \\textcolor{#FB7185}{${fakeTestAcc}\\%} \\quad \\text{vs.} \\quad \\text{Real World} = \\textcolor{#FB7185}{${realWorldAcc}\\%}`
        : `\\text{Test} = \\textcolor{#34D399}{${fakeTestAcc}\\%} \\approx \\text{Real World} = \\textcolor{#34D399}{${realWorldAcc}\\%}`,
      explanation: leakMode
        ? 'Computing averages/z-scores across ALL rows before splitting lets test clues sneak straight into training—creating a fake 34% illusion!'
        : 'Because Test stayed completely sealed, your 83% exam score faithfully predicts 82% in production.',
      symbols: ['dataLeakage'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine a student claiming they got 100% on a history quiz—then you realize they only studied those exact 10 questions and memorized the answer letters! A model graded on its own training data tells you <em>zero</em> about whether it actually understands new examples.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That’s why every machine learning project splits data into three locked rooms: <strong>Train</strong> (the textbook), <strong>Validate</strong> (the mock quiz for tuning settings), and <strong>Test</strong> (the sealed final exam). Whenever clues from Test sneak into Train—even subtly by computing averages or z-scores before splitting—you trigger <MathSymbol symbolId="dataLeakage" label="data leakage" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#93C5FD]">Train</strong> and <strong className="text-[#FCD34D]">Validate</strong> sliders to see how 1,000 rows divide up. Then toggle <strong className="text-[#FDA4AF]">Simulate Data Leakage</strong> and watch the glowing fake test score jump to 95% while true real-world performance crashes down to 61%!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> In hospital diagnostics, splitting random <em>photos</em> instead of random <em>patients</em> leaks the same patient’s scan into both Train and Test—giving hospitals 99% lab accuracy that collapses on brand-new patients.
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
          naiveWay="Scaling/normalizing the entire spreadsheet first, or picking model settings that score best on the final test set."
          whyItBreaks="Both habits silently peek at test answers—making your test scoreboard wildly overconfident until real users show up."
          laterTopics="Protects every single model in Phase 7 (Regression, Trees, Regularization) and Phase 8 neural training loops."
        />
      </section>

      <PredictChallenge
        lessonId={41}
        prompt="Why do we keep a SEPARATE Validation set in addition to Train and Test?"
        contextLine="Hint: What happens if you try 50 different model knobs directly on the Test set?"
        correctId="tune"
        options={[
          { id: 'tune', label: 'So we can tune knobs safely without peeking at the sealed Test exam', detail: 'Every choice based on Test slowly leaks information into your model.' },
          { id: 'speed', label: 'To make GPU matrix math run twice as fast', detail: 'Splitting doesn’t speed up GPU math—it protects honesty.' },
          { id: 'bigger', label: 'Because computers cannot read more than 70% of a CSV file', detail: 'Computers read 100% easily; the lock is strictly for honest grading.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'tune';
          return {
            passed,
            headline: passed
              ? 'Spot on — Validate is your scratchpad; Test stays sealed for one final check!'
              : 'If you tune hyperparameters on Test, Test stops being an unbiased final exam.',
            explanation:
              'Train teaches weights, Validate compares models/knobs, and Test tells you honestly how your winning choice behaves on brand-new unseen data.',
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Data Split & Leakage Trap Lab
        </h3>
        <button
          type="button"
          onClick={() => setLeakMode((v) => !v)}
          className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
            leakMode
              ? 'bg-[#FB7185]/18 border-[#FB7185]/50 text-[#FDA4AF]'
              : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
          }`}
        >
          {leakMode ? 'Leakage ON (peeking!)' : 'Simulate Data Leakage'}
        </button>
      </div>

      {/* Visual Split Bar */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono text-[#94A3B8]">
            <span className="text-[#93C5FD]">Train: {nTrain} rows ({trainPct}%)</span>
            <span className="text-[#FCD34D]">Val: {nVal} ({safeVal}%)</span>
            <span className="text-[#6EE7B7]">Test: {nTest} ({testPct}%)</span>
          </div>
          <div className="h-9 rounded-lg overflow-hidden flex border border-[#243249] text-[11px] font-mono font-semibold">
            <div style={{ width: `${trainPct}%` }} className="bg-[#60A5FA]/35 text-[#E0F2FE] flex items-center justify-center transition-all duration-150">
              Train
            </div>
            <div style={{ width: `${safeVal}%` }} className="bg-[#FBBF24]/35 text-[#FEF3C7] flex items-center justify-center border-x border-[#0A0E16] transition-all duration-150">
              {safeVal >= 10 ? 'Val' : ''}
            </div>
            <div style={{ width: `${testPct}%` }} className={`flex items-center justify-center transition-all duration-150 ${leakMode ? 'bg-[#FB7185]/35 text-[#FFE4E6]' : 'bg-[#34D399]/35 text-[#D1FAE5]'}`}>
              {leakMode ? 'Test ⚠' : 'Test 🔒'}
            </div>
          </div>
          {leakMode && (
            <p className="text-[11px] text-[#FDA4AF] font-mono pt-1">
              ⚠ Leak detected: Test averages & duplicates spilled into Train—exam score is now unreliable!
            </p>
          )}
        </div>

        {/* Accuracy comparison bars */}
        <div className="pt-3 border-t border-[#1E293B] space-y-2.5 text-xs">
          {[
            { label: 'Train score (practice textbook)', val: trainAcc, color: 'bg-[#60A5FA]/80' },
            { label: 'Validation score (mock quiz)', val: valAcc, color: 'bg-[#FBBF24]/80' },
            { label: leakMode ? 'Test score (LEAKED — fake!)' : 'Test score (sealed exam)', val: fakeTestAcc, color: leakMode ? 'bg-[#FB7185]/80' : 'bg-[#34D399]/80' },
            { label: 'True real-world users', val: realWorldAcc, color: leakMode ? 'bg-[#FB7185]' : 'bg-[#34D399]' },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between">
                <span className="text-[#CBD5E1]">{row.label}</span>
                <span className="font-mono text-white">{row.val}%</span>
              </div>
              <div className="h-2.5 rounded bg-[#182235] overflow-hidden">
                <div style={{ width: `${row.val}%` }} className={`h-full transition-all duration-300 ${row.color}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l41-tr" className="text-[#93C5FD] font-medium">Train split %</label>
            <span className="font-mono text-white">{trainPct}%</span>
          </div>
          <input
            id="l41-tr"
            type="range"
            min={50}
            max={80}
            step={5}
            value={trainPct}
            onChange={(e) => setTrainPct(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l41-val" className="text-[#FCD34D] font-medium">Validation split %</label>
            <span className="font-mono text-white">{safeVal}%</span>
          </div>
          <input
            id="l41-val"
            type="range"
            min={5}
            max={Math.max(10, 90 - trainPct)}
            step={5}
            value={safeVal}
            onChange={(e) => setValPct(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'dataset', dims: [1000, 'd'], role: 'input' }]}
        operator="split"
        result={{ label: `${nTrain} / ${nVal} / ${nTest}`, dims: ['3 sets'], role: 'output' }}
        caption="Always fit scalers & feature stats strictly on Train ONLY"
      />
    </div>
  );

  return { narrative, sandbox };
}
