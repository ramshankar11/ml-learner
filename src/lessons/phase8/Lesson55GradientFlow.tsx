import { useState } from 'react';
import { gradientChainScale, layerNorm } from '../../math/phase8Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const RAW_SIGNAL = [12, 24, 38, 96];

export function useLesson55Content(props: Phase1LessonProps) {
  const [factor, setFactor] = useState(0.5);
  const layers = 10;
  const scales = gradientChainScale(factor, layers);
  const norm = layerNorm(RAW_SIGNAL);

  const finalScale = scales[layers - 1];
  const status = finalScale < 0.05 ? 'Vanished (dead early layers!)' : finalScale > 10 ? 'Exploded (NaN crash!)' : 'Healthy flow ≈ 1.0';

  const maxBar = Math.max(1, ...scales.map((v) => Math.min(v, 40)));

  const unfoldSteps = [
    {
      label: 'Multiply local slope repeatedly across 10 stacked layers',
      latex: `\\text{Signal}_{10} = (\\textcolor{#FBBF24}{${factor.toFixed(2)}})^{10} = \\textcolor{${finalScale < 0.05 || finalScale > 10 ? '#FB7185' : '#34D399'}}{${finalScale >= 1000 ? finalScale.toExponential(1) : finalScale.toFixed(4)}}`,
      explanation: 'At 0.5, signals shrink by 1,000×! At 1.5, they blow up 57×! Only right near 1.0 do signals travel safely.',
      symbols: ['gradientFlow'],
    },
    {
      label: 'LayerNorm re-centers each layer (z-score from Lesson 29!)',
      latex: `\\text{Raw } [12,24,38,96] \\;\\xrightarrow{\\text{LayerNorm}}\\; [${norm.normalized.map((v) => v.toFixed(2)).join(',\\;')}]`,
      explanation: 'Mean becomes exact 0.00 and spread becomes exact 1.00—keeping gradients healthy from layer 1 to layer 100!',
      symbols: ['gradientFlow', 'zScore'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Backpropagation multiplies one local slope per layer all the way back through the network—just like a 10-person game of telephone! If every person whispers at <strong>half volume (0.5×)</strong>, the message hits person #10 at <span className="font-mono">0.5¹⁰ ≈ 0.001</span> (completely <strong>vanished!</strong>). If everyone shouts at <strong>1.5× volume</strong>, it explodes to <strong>57× static</strong>!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          To keep deep networks trainable, engineers place <MathSymbol symbolId="gradientFlow" label="LayerNorm" /> between layers—literally reusing the z-score (<span className="font-mono">(x − μ) / σ</span>) from Lesson 29 across features of each example. Before learned scaling and shifting, the result has mean zero and approximately unit spread when variance is large compared with ε. Constant features normalize to zero.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#FCD34D]">Per-layer slope factor</strong> from <strong>0.50</strong> (watch the bars vanish flat by Layer 6!) up to <strong>1.00</strong> (steady healthy green bars!) and then <strong>1.40</strong> (coral explosion!).
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Normalization (LayerNorm / RMSNorm) combined with careful weight initialization and residual skip paths is what unlocked training networks 50–100+ layers deep without exploding into NaN.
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
          naiveWay="Initializing deep weights randomly with arbitrary huge or tiny numbers and skipping normalization."
          whyItBreaks="Early layers either receive zero learning signal (stuck forever!) or blow straight into ∞ / NaN on the very first batch!"
          laterTopics="Directly ties back to Lesson 6 (overflow/underflow) and Lesson 29 (z-scores)."
        />
      </section>

      <PredictChallenge
        lessonId={55}
        prompt="Suppose a 10-layer neural network has a slope factor of 0.5 at every layer during backprop. What reaches Layer 1?"
        contextLine="Hint: Remember how multiplying numbers < 1 shrinks exponentially!"
        correctId="vanish"
        options={[
          { id: 'vanish', label: 'A microscopic ~0.001 signal — early layers basically stop learning', detail: '0.5¹⁰ = 1 / 1024 ≈ 0.00098 (vanishing gradient!).' },
          { id: 'same', label: 'Exactly 1.00 — multiplication never shrinks values', detail: 'Only 1.0¹⁰ stays at 1.00!' },
          { id: 'explode', label: 'A massive 1,000+ signal that crashes to NaN', detail: 'Explosion happens when the factor is > 1.0, like 1.5¹⁰ ≈ 57.7!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'vanish';
          return {
            passed,
            headline: passed
              ? 'Yes — ten halves shrink the gradient over 1,000× smaller!'
              : 'Look at the default 0.50 bars inside the lab: Layer 10 barely registers above zero.',
            explanation:
              'Keeping layer variances near 1.0 via LayerNorm and smart initialization prevents both vanishing and exploding signals.',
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
          10-Layer Gradient Flow & LayerNorm Lab
        </h3>
        <div className="flex gap-1.5">
          {[
            { label: 'Vanish (0.5)', val: 0.5 },
            { label: 'Stable (1.0)', val: 1.0 },
            { label: 'Explode (1.4)', val: 1.4 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setFactor(preset.val)}
              className="px-2 py-1 rounded-lg text-[11px] font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3">
        <div className="flex items-end justify-between gap-1.5 h-[132px] px-1">
          {scales.map((val, i) => {
            const capped = Math.min(val, 40);
            const hPct = Math.max(2, (capped / maxBar) * 100);
            const bad = val < 0.08 || val > 8;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  style={{ height: `${hPct}%` }}
                  className={`w-full rounded-t transition-all duration-150 ${
                    bad ? 'bg-[#FB7185]/80' : 'bg-[#34D399]/80'
                  }`}
                />
                <span className="text-[9.5px] font-mono text-[#64748B]">L{i + 1}</span>
              </div>
            );
          })}
        </div>
        <div className="pt-2 border-t border-[#1E293B] flex justify-between text-[11px] font-mono">
          <span className={finalScale < 0.05 || finalScale > 10 ? 'text-[#FDA4AF]' : 'text-[#6EE7B7]'}>
            {status}
          </span>
          <span className="text-white">
            L10 = {finalScale >= 1000 ? finalScale.toExponential(1) : finalScale.toFixed(3)}×
          </span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l55-f" className="text-[#FCD34D] font-medium">Per-layer slope multiplier</label>
          <span className="font-mono text-white">{factor.toFixed(2)}×</span>
        </div>
        <input
          id="l55-f"
          type="range"
          min={0.4}
          max={1.5}
          step={0.05}
          value={factor}
          onChange={(e) => setFactor(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      {/* LayerNorm reset preview */}
      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] text-[11.5px] font-mono space-y-1">
        <div className="flex justify-between text-[#94A3B8]">
          <span>Raw layer values:</span>
          <span className="text-[#CBD5E1]">[{RAW_SIGNAL.join(', ')}] (μ=42.5, σ=32.2)</span>
        </div>
        <div className="flex justify-between text-[#6EE7B7]">
          <span>After LayerNorm:</span>
          <span>[{norm.normalized.map((v) => v.toFixed(2)).join(', ')}] (μ=0.0, σ=1.0)</span>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'signal', dims: [4], role: 'input' }]}
        operator="LayerNorm"
        result={{ label: 'μ=0, σ=1', dims: [4], role: 'output' }}
        caption="Keeps deep gradients steady instead of vanishing or exploding"
      />
    </div>
  );

  return { narrative, sandbox };
}
