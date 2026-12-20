import { useState } from 'react';
import { traceGradientDescent, valleyLoss } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson46Content(props: Phase1LessonProps) {
  const [lr, setLr] = useState(0.16);
  const [momentum, setMomentum] = useState(0.0);

  const path = traceGradientDescent(-4.6, 2.1, lr, momentum, 18);
  const end = path[path.length - 1];
  const endLoss = valleyLoss(end.x, end.y);
  const diverged = Math.abs(end.y) > 4.5 || endLoss > 25;

  const toX = (x: number) => 210 + x * 34;
  const toY = (y: number) => 116 - y * 30;
  const poly = path.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ');

  const unfoldSteps = [
    {
      label: 'Update rule: step opposite the uphill gradient',
      latex: `v_{t+1} = \\textcolor{#60A5FA}{${momentum.toFixed(2)}}\\,v_t - \\textcolor{#FBBF24}{${lr.toFixed(2)}}\\,\\nabla L, \\qquad w \\leftarrow w + v_{t+1}`,
      explanation: 'Learning rate (η) scales step length; momentum (β) remembers past velocity so side-to-side zigzags cancel out!',
      symbols: ['gradientDescent', 'gradient'],
    },
    {
      label: diverged ? 'Overshoot! Step size bounced right off the valley' : 'Final loss after 18 downhill steps',
      latex: `\\text{End point: } (${end.x.toFixed(2)},\\, ${end.y.toFixed(2)}) \\Rightarrow L = \\textcolor{#34D399}{${endLoss.toFixed(2)}}`,
      explanation: diverged
        ? 'Too huge η jumps steeper up the opposite wall! Cut η down or add momentum.'
        : 'Try setting η = 0.24 with momentum = 0 (wild zigzag!) then slide momentum up to 0.70 and watch it glide straight home!',
      symbols: ['gradientDescent'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine standing blindfolded on a steep foggy canyon and trying to reach the lowest campsite at the center. You can’t see the whole map, yet you can feel which direction slopes downward under your boots—the negative gradient <span className="font-mono">−∇L</span> (Lesson 26).
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="gradientDescent" label="Gradient Descent" /> repeats one simple rhythm: feel the slope, take a step downhill, repeat. Your <strong>learning rate (η)</strong> decides stride length—too timid creeps forever, too bold bounces straight up the opposite cliff! Adding <strong>momentum</strong> gives your marble rolling weight so sideways canyon zigzags cancel out and speed straight toward the minimum.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Crank <strong className="text-[#FCD34D]">Learning rate (η)</strong> to <span className="font-mono">0.26</span> with <strong>Momentum = 0.00</strong> to watch wild canyon bouncing—then slide <strong className="text-[#93C5FD]">Momentum (β)</strong> up to <span className="font-mono">0.65</span> and watch the trail glide effortlessly right to the emerald center!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every modern AI optimizer—SGD with Momentum, RMSProp, and Adam/AdamW—is a refined version of this exact downhill compass + momentum loop running millions of times on GPUs.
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
          naiveWay="Setting learning rate as huge as possible hoping training finishes in 2 steps."
          whyItBreaks="On narrow curved valleys, oversized steps catapult right across the bottom onto higher walls—making loss explode to Infinity (NaN)!"
          laterTopics="Leads directly into Mini-Batch SGD (Lesson 47) and Backpropagation weight updates (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={46}
        prompt="Why does adding MOMENTUM help Gradient Descent inside a long narrow canyon?"
        contextLine="Hint: Side-to-side bounces flip sign (+/−) while downhill progress keeps pointing right!"
        correctId="cancel"
        options={[
          { id: 'cancel', label: 'Opposite sideways bounces cancel out while steady downhill speed adds up', detail: 'Smooths out zigzagging and speeds up flat-valley travel!' },
          { id: 'stop', label: 'It freezes the learning rate at exact zero after step 2', detail: 'Momentum keeps velocity moving rather than freezing early.' },
          { id: 'uphill', label: 'It forces weights strictly uphill toward higher loss', detail: 'We always descend along −∇L to lower loss.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'cancel';
          return {
            passed,
            headline: passed
              ? 'Nailed it — momentum averages away sideways chatter and rockets down the valley floor!'
              : 'Slide η to 0.24 and flip momentum from 0 to 0.65 to watch the vertical bounce shrink.',
            explanation:
              'Just like a heavy bowling ball rolling down a curved gutter, velocity builds along the consistent gentle slope while cancelling rapid side-wall jitter.',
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
          Canyon Descent & Momentum Lab
        </h3>
        <button
          type="button"
          onClick={() => {
            setLr(0.28);
            setMomentum(0.0);
          }}
          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#FB7185]/16 border border-[#FB7185]/45 text-[#FDA4AF] hover:bg-[#FB7185]/24 transition-colors"
        >
          Trigger Zigzag
        </button>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 232" className="w-full h-[226px] block">
          {/* Smooth elliptical valley contours */}
          {[1.2, 2.4, 3.8, 5.2, 6.8].map((r, i) => (
            <ellipse
              key={`c-${i}`}
              cx={210}
              cy={116}
              rx={r * 28}
              ry={r * 14}
              fill="none"
              stroke="#1E293B"
              strokeWidth={i === 0 ? 1.5 : 1}
              strokeOpacity={0.95 - i * 0.12}
            />
          ))}
          <circle cx={210} cy={116} r={5} fill="#34D399" />
          <text x={220} y={120} fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono, monospace">min (0,0)</text>

          {/* Path trace */}
          <polyline
            fill="none"
            stroke={diverged ? '#FB7185' : '#FBBF24'}
            strokeWidth="2.4"
            points={poly}
          />
          {path.map((p, i) => (
            <circle
              key={`st-${i}`}
              cx={toX(p.x)}
              cy={toY(p.y)}
              r={i === 0 ? 5 : i === path.length - 1 ? 5.5 : 2.6}
              fill={i === 0 ? '#60A5FA' : i === path.length - 1 ? (diverged ? '#FB7185' : '#34D399') : '#FBBF24'}
              stroke="#0A0E16"
              strokeWidth="1"
            />
          ))}

          <rect x="10" y="8" width="212" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="18" y="23" fill={diverged ? '#FDA4AF' : '#E2E8F0'} fontSize="11" fontFamily="JetBrains Mono, monospace">
            {diverged ? 'Diverged / Exploded!' : `Loss after 18 steps: ${endLoss.toFixed(2)}`}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l46-lr" className="text-[#FCD34D] font-medium">Learning rate (η)</label>
            <span className="font-mono text-white">{lr.toFixed(2)}</span>
          </div>
          <input
            id="l46-lr"
            type="range"
            min={0.04}
            max={0.34}
            step={0.01}
            value={lr}
            onChange={(e) => setLr(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l46-mom" className="text-[#93C5FD] font-medium">Momentum (β)</label>
            <span className="font-mono text-white">{momentum.toFixed(2)}</span>
          </div>
          <input
            id="l46-mom"
            type="range"
            min={0.0}
            max={0.85}
            step={0.05}
            value={momentum}
            onChange={(e) => setMomentum(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'weights', dims: [2], role: 'param' }]}
        operator="−η∇L"
        result={{ label: `L = ${endLoss.toFixed(2)}`, dims: [1], role: 'output' }}
        caption="Blue = start · Amber = steps · Emerald = valley minimum (0,0)"
      />
    </div>
  );

  return { narrative, sandbox };
}
