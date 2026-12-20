import { useState } from 'react';
import {
  crossEntropyBits,
  entropyBits,
  klDivergenceBits,
} from '../../math/phase6Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const CLASSES = ['Cat', 'Dog', 'Bird'];
const TRUE_DIST = [1, 0, 0]; // Ground truth = Cat!

export function useLesson38Content(props: Phase1LessonProps) {
  const [catPct, setCatPct] = useState(70);
  const [dogPct, setDogPct] = useState(20);
  const safeDog = Math.min(dogPct, 98 - catPct);
  const birdPct = Math.max(1, 100 - catPct - safeDog);
  const pred = [catPct / 100, safeDog / 100, birdPct / 100];

  const hTrue = entropyBits(TRUE_DIST);
  const ce = crossEntropyBits(TRUE_DIST, pred);
  const kl = klDivergenceBits(TRUE_DIST, pred);

  // Also offer a soft real-world distribution toggle? Keeping it crisp 1-hot vs soft:
  const [softTrue, setSoftTrue] = useState(false);
  const p = softTrue ? [0.7, 0.2, 0.1] : TRUE_DIST;
  const activeH = entropyBits(p);
  const activeCE = crossEntropyBits(p, pred);
  const activeKL = klDivergenceBits(p, pred);

  const unfoldSteps = [
    {
      label: 'Cross-Entropy scores your guess against reality',
      latex: `H(p, q) = \\sum -p_i \\log_2(q_i) = \\textcolor{#FB7185}{${formatNum(activeCE, 2)} \\text{ bits}}`,
      explanation: softTrue
        ? 'When reality itself is uncertain (70/20/10), even a perfect model pays 1.16 bits of unavoidable entropy!'
        : 'When reality is definitely Cat (100%), Cross-Entropy simplifies cleanly to −log₂(your Cat guess)!',
      symbols: ['crossEntropy', 'log'],
    },
    {
      label: 'KL Divergence = extra wasted penalty above minimum entropy',
      latex: `D_{\\text{KL}}(p \\| q) = H(p, q) - H(p) = ${formatNum(activeCE, 2)} - ${formatNum(activeH, 2)} = \\textcolor{#FBBF24}{${formatNum(activeKL, 2)} \\text{ bits}}`,
      explanation: `Slide your model guess to match reality (${softTrue ? '70/20/10' : '100/0/0'}) and watch KL drop cleanly to 0.00!`,
      symbols: ['klDiv', 'entropy'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Entropy (Lesson 37) measured how surprising the real world naturally is when you know the true odds <span className="font-mono">p</span>. Now imagine a model guessing percentages <span className="font-mono">q</span>—say <strong>20% Cat, 70% Dog, 10% Bird</strong>—when the real photo is a <strong>Cat</strong>. It’s called <em>Cross</em>-Entropy because you <strong>cross</strong> reality’s true weights (<span className="font-mono">p</span>) with your model’s surprise (<span className="font-mono">−log₂ q</span>): giving 50% to Cat costs <span className="font-mono">1.00 bit</span>, while arrogantly giving 1% to Cat explodes to <span className="font-mono">6.64 bits</span>!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="crossEntropy" label="Cross-Entropy H(p, q)" /> always splits cleanly into two pieces: reality’s unavoidable noise <span className="font-mono">H(p)</span> plus <MathSymbol symbolId="klDiv" label="KL Divergence" /> (named after Kullback & Leibler)—the <em>extra wasted surprise</em> caused by guessing wrong. Notice why it’s called a <strong>divergence</strong> instead of a distance: swapping <span className="font-mono">p</span> and <span className="font-mono">q</span> gives a different number!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#6EE7B7]">Model guess: Cat</strong> from <span className="font-mono">90%</span> down to <span className="font-mono">5%</span>—watch the penalty explode past <strong>4 bits</strong>! Then toggle <strong>Soft: 70/20/10</strong> to see why <span className="font-mono">Cross-Entropy = True Entropy + KL gap</span> always holds.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every modern classifier and language model trains by shrinking Cross-Entropy loss—it’s the #1 scoreboard that punishes arrogant wrong predictions sharply while leaving honest right answers near zero loss!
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
          naiveWay="Grading probability guesses with plain flat difference |1 − q| (e.g., 0.1 vs 0.01)."
          whyItBreaks="A confident wrong answer (1% on the right label) looks almost the same as 10% linearly. Cross-entropy rockets upward near 0, giving steep gradients that fix arrogant mistakes fast!"
          laterTopics="Pairs directly with Softmax (Lesson 40), Logistic Regression (Lesson 43), and every neural classifier (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={38}
        prompt="When your AI model's predicted distribution q matches the true distribution p identically, what does KL Divergence equal?"
        contextLine="Hint: KL measures the extra wasted gap between q and p."
        correctId="zero"
        options={[
          { id: 'zero', label: 'Exact 0.00 bits — zero extra mismatch!', detail: 'Matching reality perfectly leaves zero wasted surprise.' },
          { id: 'one', label: '1.00 bit — because every probability sums to 1', detail: 'Sum of probabilities is 1, yet the gap between identical lists is 0.' },
          { id: 'neg', label: 'Negative infinity', detail: 'KL Divergence is NEVER negative (always ≥ 0)!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'zero';
          return {
            passed,
            headline: passed
              ? 'Yes — KL = 0 iff your prediction matches reality identically!'
              : 'Remember: Cross-Entropy is always ≥ True Entropy, so their gap is ≥ 0.',
            explanation:
              `Right now your Cross-Entropy is ${formatNum(ce, 2)} bits and KL gap is ${formatNum(kl, 2)} bits (with true H = ${formatNum(hTrue, 2)}). Matching p = q always drives KL straight to 0.`,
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
          Cross-Entropy & KL Gap Lab
        </h3>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSoftTrue(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              !softTrue ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            True: 100% Cat
          </button>
          <button
            type="button"
            onClick={() => setSoftTrue(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              softTrue ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            Soft: 70/20/10
          </button>
        </div>
      </div>

      {/* Stacked comparison bars */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-4">
        <div className="space-y-2.5">
          {CLASSES.map((label, i) => (
            <div key={label} className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-[#CBD5E1] font-medium">{label}</span>
                <span className="font-mono text-[#94A3B8]">
                  True: {Math.round(p[i] * 100)}% · Guess: <span className="text-white">{Math.round(pred[i] * 100)}%</span>
                </span>
              </div>
              <div className="space-y-1">
                <div className="h-2 rounded bg-[#182235] overflow-hidden">
                  <div style={{ width: `${p[i] * 100}%` }} className="h-full bg-[#34D399]/75 transition-all duration-200" />
                </div>
                <div className="h-2 rounded bg-[#182235] overflow-hidden">
                  <div style={{ width: `${pred[i] * 100}%` }} className="h-full bg-[#60A5FA] transition-all duration-150" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual decomposition bar: H(p) + KL = Cross-Entropy */}
        <div className="pt-3 border-t border-[#1E293B] space-y-1.5 text-xs">
          <div className="flex justify-between font-mono">
            <span className="text-[#6EE7B7]">True H: {activeH.toFixed(2)}</span>
            <span className="text-[#FCD34D]">KL gap: +{activeKL.toFixed(2)}</span>
            <span className="text-[#FDA4AF]">Total CE: {activeCE.toFixed(2)} bits</span>
          </div>
          <div className="h-6 rounded-lg overflow-hidden flex bg-[#161E2E] border border-[#243249]">
            <div
              style={{ width: `${Math.min(100, (activeH / 5) * 100)}%` }}
              className="bg-[#34D399]/75 transition-all duration-150"
              title="Unavoidable true entropy"
            />
            <div
              style={{ width: `${Math.min(100, (activeKL / 5) * 100)}%` }}
              className="bg-[#FBBF24]/80 transition-all duration-150"
              title="Extra wasted KL penalty"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l38-cat" className="text-[#6EE7B7] font-medium">Model guess: Cat</label>
            <span className="font-mono text-white">{catPct}%</span>
          </div>
          <input
            id="l38-cat"
            type="range"
            min={2}
            max={96}
            step={2}
            value={catPct}
            onChange={(e) => setCatPct(Number(e.target.value))}
            style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l38-dog" className="text-[#93C5FD] font-medium">Model guess: Dog</label>
            <span className="font-mono text-white">{safeDog}%</span>
          </div>
          <input
            id="l38-dog"
            type="range"
            min={1}
            max={Math.max(2, 97 - catPct)}
            step={1}
            value={safeDog}
            onChange={(e) => setDogPct(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'p, q', dims: [3], role: 'input' },
        ]}
        operator="H(p,q)"
        result={{ label: `${formatNum(activeCE, 2)} bits`, dims: [1], role: 'error' }}
        caption="Always non-negative: Cross-Entropy = True Entropy + KL gap"
      />
    </div>
  );

  return { narrative, sandbox };
}
