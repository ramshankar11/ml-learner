import { useState } from 'react';
import { tinyNeuronBackprop } from '../../math/phase8Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson54Content(props: Phase1LessonProps) {
  const [x, setX] = useState(2.0);
  const [w, setW] = useState(1.5);
  const [b, setB] = useState(0.5);
  const [yTrue] = useState(5.0);
  const [pass, setPass] = useState<'forward' | 'backward'>('backward');

  const bp = tinyNeuronBackprop(x, w, b, yTrue);

  const unfoldSteps = [
    {
      label: 'Forward pass (left → right): compute prediction & squared error',
      latex: `\\hat{y} = \\textcolor{#FBBF24}{${w.toFixed(1)}}(${x.toFixed(1)}) + ${b.toFixed(1)} = \\textcolor{#34D399}{${bp.yPred.toFixed(2)}} \\Rightarrow L = \\tfrac{1}{2}(\\hat{y}-5)^2 = \\textcolor{#FB7185}{${bp.loss.toFixed(2)}}`,
      explanation: `Prediction error = ${bp.err.toFixed(2)} (positive means too high, negative means too low!).`,
      symbols: ['backprop'],
    },
    {
      label: 'Backward pass (right → left): multiply local slopes by Chain Rule',
      latex: `\\frac{\\partial L}{\\partial w} = \\text{err} \\cdot x = (${bp.err.toFixed(2)})(${x.toFixed(1)}) = \\textcolor{#FB7185}{${bp.dLossDw.toFixed(2)}}, \\qquad \\frac{\\partial L}{\\partial b} = \\textcolor{#FB7185}{${bp.dLossDb.toFixed(2)}}`,
      explanation: `If ∂L/∂w is negative, nudging w UP lowers loss! If positive, nudging w DOWN lowers loss!`,
      symbols: ['backprop', 'chainRule'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          When a neural network makes a terrible guess, how do you know which of its <em>millions</em> of knobs to turn up or down? You could wiggle knob #1 alone and re-run the whole network, then knob #2, then knob #3—taking literally centuries!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="backprop" label="Backpropagation" /> solves this with one brilliant sweep using the Chain Rule (Lesson 22): first push numbers <strong>forward</strong> (left to right) to compute the mistake, then send coral blame arrows <strong>backward</strong> (right to left), multiplying each step’s tiny local slope! Every weight learns its exact nudge in just <strong>one single backward pass</strong>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Toggle between <strong>Forward Pass</strong> (emerald values flowing right) and <strong>Backward Blame</strong> (coral gradient arrows flowing left). Slide <strong className="text-[#FCD34D]">Weight (w)</strong> up to <span className="font-mono">2.25</span> so <span className="font-mono">ŷ = 5.00</span> and watch every single blame gradient collapse straight to <strong>0.00</strong>!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every modern deep learning library (like automatic differentiation inside PyTorch/JAX) builds this exact computational graph silently while running your forward code, then executes <span className="font-mono">loss.backward()</span> in milliseconds.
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
          naiveWay="Wiggling one weight by +0.0001 at a time (finite differences) to estimate slopes."
          whyItBreaks="With 1 billion weights, that requires 1 billion separate forward runs per training step—backpropagation computes ALL 1 billion gradients in just ONE backward sweep!"
          laterTopics="Next: see why long backward multiplication chains can vanish or explode (Lesson 55)."
        />
      </section>

      <PredictChallenge
        lessonId={54}
        prompt="In the computational graph (u = w · x), the target is y = 5 and current prediction is ŷ = 3.5 (so error = −1.5). Which way should weight w move?"
        contextLine="Hint: Since x = +2.0, ∂L/∂w = (−1.5) × 2.0 = −3.0 (negative slope!)."
        correctId="up"
        options={[
          { id: 'up', label: 'Nudge w UP — negative gradient (−3.0) means increasing w drops loss', detail: 'Gradient Descent always steps opposite the slope (−η · ∂L/∂w)!' },
          { id: 'down', label: 'Nudge w DOWN — because the gradient sign is negative', detail: 'A negative slope runs DOWNHILL to the right, so move right (UP)!' },
          { id: 'zero', label: 'Do not move w at all', detail: 'Prediction is still off by 1.5, so loss is positive!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'up';
          return {
            passed,
            headline: passed
              ? 'Yes — opposite the negative gradient moves w smoothly up toward 2.25!'
              : 'Remember: w ← w − η · (−3.0) = w + 3.0η (w climbs upward to lift ŷ from 3.5 to 5.0!).',
            explanation:
              'That exact sign check drives every single automated weight update across deep neural networks.',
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
          Forward ↔ Backward Graph Lab
        </h3>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setPass('forward')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              pass === 'forward' ? 'bg-[#34D399]/18 border-[#34D399]/50 text-[#6EE7B7]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            Forward →
          </button>
          <button
            type="button"
            onClick={() => setPass('backward')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              pass === 'backward' ? 'bg-[#FB7185]/18 border-[#FB7185]/50 text-[#FDA4AF]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            ← Backward Blame
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4">
        <svg viewBox="0 0 420 164" className="w-full h-[160px] block">
          {/* Connections */}
          <line x1="88" y1="68" x2="152" y2="68" stroke={pass === 'backward' ? '#FB7185' : '#34D399'} strokeWidth="2.4" />
          <line x1="216" y1="68" x2="278" y2="68" stroke={pass === 'backward' ? '#FB7185' : '#34D399'} strokeWidth="2.4" />
          <line x1="342" y1="68" x2="366" y2="68" stroke={pass === 'backward' ? '#FB7185' : '#34D399'} strokeWidth="2.4" />

          {/* Node 1: w * x */}
          <rect x="20" y="42" width="68" height="52" rx="10" fill="#161E2E" stroke="#60A5FA" strokeWidth="1.6" />
          <text x="54" y="64" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono, monospace">x={x.toFixed(1)}</text>
          <text x="54" y="81" textAnchor="middle" fill="#FCD34D" fontSize="10" fontFamily="JetBrains Mono, monospace">w={w.toFixed(2)}</text>

          {/* Node 2: Multiply */}
          <rect x="152" y="42" width="64" height="52" rx="10" fill="#161E2E" stroke="#34D399" strokeWidth="1.6" />
          <text x="184" y="64" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">w × x</text>
          <text x="184" y="81" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">{bp.u.toFixed(2)}</text>

          {/* Node 3: Add b */}
          <rect x="278" y="42" width="64" height="52" rx="10" fill="#161E2E" stroke="#34D399" strokeWidth="1.6" />
          <text x="310" y="64" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">+ b({b.toFixed(1)})</text>
          <text x="310" y="81" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">ŷ={bp.yPred.toFixed(2)}</text>

          {/* Node 4: Loss */}
          <rect x="366" y="42" width="46" height="52" rx="10" fill="#161E2E" stroke="#FB7185" strokeWidth="1.6" />
          <text x="389" y="64" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily="JetBrains Mono, monospace">Loss</text>
          <text x="389" y="81" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontFamily="JetBrains Mono, monospace">{bp.loss.toFixed(2)}</text>

          {/* Direction banner + gradients */}
          {pass === 'forward' ? (
            <text x="210" y="132" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
              Forward → predicting ŷ = {bp.yPred.toFixed(2)} vs target y = {yTrue.toFixed(1)}
            </text>
          ) : (
            <g>
              <text x="118" y="124" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                ← ∂L/∂w = {bp.dLossDw.toFixed(2)}
              </text>
              <text x="282" y="124" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                ← ∂L/∂b = {bp.dLossDb.toFixed(2)}
              </text>
              <text x="210" y="148" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                Local slope multiplies backward: (ŷ − y) × x = ({bp.err.toFixed(2)}) × ({x.toFixed(1)})
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l54-x" className="text-[#93C5FD]">Input x</label>
            <span className="font-mono text-white">{x.toFixed(1)}</span>
          </div>
          <input
            id="l54-x"
            type="range"
            min={-2}
            max={4}
            step={0.1}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l54-w" className="text-[#FCD34D]">Weight w</label>
            <span className="font-mono text-white">{w.toFixed(2)}</span>
          </div>
          <input
            id="l54-w"
            type="range"
            min={-1}
            max={4}
            step={0.05}
            value={w}
            onChange={(e) => setW(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l54-b" className="text-[#FCD34D]">Bias b</label>
            <span className="font-mono text-white">{b.toFixed(1)}</span>
          </div>
          <input
            id="l54-b"
            type="range"
            min={-2}
            max={4}
            step={0.1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'loss', dims: [1], role: 'error' }]}
        operator="chain rule"
        result={{ label: '∂L/∂w, ∂L/∂b', dims: [2], role: 'output' }}
        caption="One backward sweep gives exact gradients for EVERY weight simultaneously"
      />
    </div>
  );

  return { narrative, sandbox };
}
