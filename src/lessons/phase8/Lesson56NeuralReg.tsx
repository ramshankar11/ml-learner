import { useState } from 'react';
import { applyInvertedDropout, lossCurvesAtEpoch } from '../../math/phase8Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const CURVE = lossCurvesAtEpoch(24);
const BEST_EPOCH = CURVE.reduce((a, b) => (b.val < a.val ? b : a));
const SAMPLE_ACTS = [1.0, 1.0, 1.0, 1.0, 1.0, 1.0];

export function useLesson56Content(props: Phase1LessonProps) {
  const [epoch, setEpoch] = useState(BEST_EPOCH.epoch);
  const [seed, setSeed] = useState(1);
  const [dropProb, setDropProb] = useState(0.33);

  const pt = CURVE[epoch - 1];
  const mask = SAMPLE_ACTS.map((_, i) => ((i * 7 + seed * 13) % 10) / 10 >= dropProb);
  // Guarantee at least 2 active neurons visually
  if (mask.filter(Boolean).length < 2) {
    mask[0] = true;
    mask[3] = true;
  }
  const actualDrop = 1 - mask.filter(Boolean).length / mask.length;
  const rescaled = applyInvertedDropout(SAMPLE_ACTS, mask, actualDrop);
  const activeCount = mask.filter(Boolean).length;

  const toX = (e: number) => 38 + ((e - 1) / 23) * 354;
  const toY = (l: number) => 176 - (l / 1.05) * 144;

  const trainPts = CURVE.map((c) => `${toX(c.epoch).toFixed(1)},${toY(c.train).toFixed(1)}`).join(' ');
  const valPts = CURVE.map((c) => `${toX(c.epoch).toFixed(1)},${toY(c.val).toFixed(1)}`).join(' ');

  const unfoldSteps = [
    {
      label: `Early Stopping: compare Train vs Val at Epoch ${epoch}`,
      latex: `\\text{Train} = \\textcolor{#60A5FA}{${pt.train.toFixed(2)}}, \\quad \\text{Val} = \\textcolor{#FBBF24}{${pt.val.toFixed(2)}} \\quad (\\text{best: Ep ${BEST_EPOCH.epoch}})`,
      explanation: epoch > BEST_EPOCH.epoch
        ? 'Past the best epoch, Train loss keeps falling while unseen Val loss climbs upward—pure memorization!'
        : 'Right at the bottom of the amber U-curve gives your best real-world generalization!',
      symbols: ['dropout', 'biasVariance'],
    },
    {
      label: 'Inverted Dropout keeps average signal unbiased',
      latex: `\\text{Active: } ${activeCount}/6 \\Rightarrow \\text{survivors scaled by } \\frac{1}{1-p} = \\textcolor{#34D399}{${(1 / (1 - actualDrop)).toFixed(2)}\\times}`,
      explanation: 'At test time, turn Dropout OFF—every neuron works together using the balanced scale learned during training!',
      symbols: ['dropout'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Congratulations—you made it to Lesson 56, the final brick of Intuition Atlas! Once you know how neurons learn by Backpropagation, two simple habits keep deep networks from turning into brittle memorizers:
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          First, <strong>Early Stopping</strong> watches unseen validation loss while training runs—saving the checkpoint the instant validation hits rock bottom instead of blindly practicing until overfitting creeps in. Second, <MathSymbol symbolId="dropout" label="Dropout" /> randomly silences a slice of neurons on each training step (scaling survivors up slightly so the average stays balanced), forcing the whole team to learn robust backup pathways!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">Training epoch</strong> past <strong>{BEST_EPOCH.epoch}</strong> to watch blue Train loss keep diving while amber Validation climbs back upward. Then click <strong>Shuffle Dropout Mask</strong> to watch different neurons take turns sitting out!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every production training pipeline checkpoints automatically with Early Stopping, and vision/NLP classifiers routinely pair Dropout with Weight Decay (Lesson 45) to beat unseen test benchmarks.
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
          naiveWay="Training a deep network for 500 epochs with every neuron always switched ON."
          whyItBreaks="Neurons co-adapt into fragile memorization shortcuts that score 0.01 training loss and fail badly on unseen user data."
          laterTopics="Completes the original eight phases. Continue with advanced optimization, model architectures, Transformers and modern AI systems."
        />
      </section>

      <PredictChallenge
        lessonId={56}
        prompt="Why do we turn Dropout OFF when deploying a finished model to real users?"
        contextLine="Hint: Inverted dropout already scaled active neurons during training so totals match!"
        correctId="all"
        options={[
          { id: 'all', label: 'So all trained neurons collaborate together with zero random noise', detail: 'Matches an averaged ensemble of all smaller sub-networks!' },
          { id: 'slow', label: 'Because Dropout only works on negative input numbers', detail: 'Dropout masks neurons regardless of input sign.' },
          { id: 'off', label: 'Because test time must ignore half of the model permanently', detail: 'Ignoring half randomly would make answers jittery and inaccurate!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'all';
          return {
            passed,
            headline: passed
              ? 'Bravo — you completed all 56 foundational lessons of Intuition Atlas!'
              : 'Remember: Dropout is a training drill; at game time every player plays together!',
            explanation:
              'Every math, matrix, calculus, probability, entropy, optimization, and neural building block behind modern AI is now firmly in your toolkit.',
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
        Early Stopping & Dropout Teamwork Lab
      </h3>

      {/* Early stopping curves */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 196" className="w-full h-[192px] block">
          <line x1="38" y1="176" x2="392" y2="176" stroke="#334155" strokeWidth="1.2" />
          <line x1={toX(BEST_EPOCH.epoch)} y1="24" x2={toX(BEST_EPOCH.epoch)} y2="176" stroke="#34D399" strokeWidth="1.2" strokeDasharray="3 4" />
          <polyline fill="none" stroke="#60A5FA" strokeWidth="2.4" points={trainPts} />
          <polyline fill="none" stroke="#FBBF24" strokeWidth="2.6" points={valPts} />

          <circle cx={toX(epoch)} cy={toY(pt.train)} r={4.5} fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.4" />
          <circle cx={toX(epoch)} cy={toY(pt.val)} r={5} fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.4" />

          <rect x="44" y="6" width="290" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="52" y="21" fill="#CBD5E1" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            <tspan fill="#93C5FD">━ Train</tspan> · <tspan fill="#FCD34D">━ Val</tspan> · <tspan fill="#6EE7B7">┆ Best Ep {BEST_EPOCH.epoch}</tspan>
          </text>
          <text x="34" y="190" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Ep 1</text>
          <text x="366" y="190" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Ep 24</text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l56-ep" className="text-[#FCD34D] font-medium">Training epoch checkpoint</label>
          <span className="font-mono text-white">Epoch {epoch} {epoch > BEST_EPOCH.epoch ? '(overfitting!)' : epoch === BEST_EPOCH.epoch ? '(sweet spot!)' : ''}</span>
        </div>
        <input
          id="l56-ep"
          type="range"
          min={1}
          max={24}
          step={1}
          value={epoch}
          onChange={(e) => setEpoch(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      {/* Dropout layer visual */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3.5 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#CBD5E1] font-medium">Dropout Mask ({activeCount}/6 active)</span>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setDropProb((d) => (d === 0.33 ? 0.34 : 0.33));
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white transition-colors"
          >
            Shuffle Dropout Mask
          </button>
        </div>
        <div className="grid grid-cols-6 gap-2 text-center font-mono text-[11px]">
          {mask.map((on, i) => (
            <div
              key={i}
              className={`py-2.5 rounded-lg border transition-colors ${
                on
                  ? 'bg-[#34D399]/18 border-[#34D399]/45 text-[#6EE7B7]'
                  : 'bg-[#111724] border-[#1E293B] text-[#475569] line-through'
              }`}
            >
              <div>N{i + 1}</div>
              <div className="text-[10px] mt-0.5">{on ? `${rescaled[i].toFixed(2)}` : 'OFF'}</div>
            </div>
          ))}
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'neurons', dims: [6], role: 'input' }]}
        operator={`drop(${Math.round(actualDrop * 100)}%)`}
        result={{ label: `${activeCount} active`, dims: [6], role: 'output' }}
        caption="Final milestone: all 56 foundational lessons unlocked!"
      />
    </div>
  );

  return { narrative, sandbox };
}
