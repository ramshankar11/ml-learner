import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { chainExample } from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson22Content(props: Phase1LessonProps) {
  const [x, setX] = useState(2);
  const [w, setW] = useState(1.5);
  const [b, setB] = useState(1);
  const [target, setTarget] = useState(6);

  const c = chainExample(x, w, b, target);

  const unfoldSteps = [
    {
      label: 'Forward pass: run the two chained boxes',
      latex: `u = \\textcolor{#FBBF24}{${formatNum(w, 1)}} \\cdot \\textcolor{#60A5FA}{${formatNum(x, 1)}} + \\textcolor{#FBBF24}{${formatNum(b, 1)}} = ${formatNum(c.u, 2)}, \\quad L = (${formatNum(c.u, 2)} - ${formatNum(target, 1)})^2 = \\textcolor{#34D399}{${formatNum(c.loss, 2)}}`,
      explanation: 'Box 1 predicts u. Box 2 scores how far u missed the target.',
      symbols: ['compose'],
    },
    {
      label: 'Backward pass: multiply local slopes (Chain Rule)',
      latex: `\\textcolor{#FB7185}{\\frac{dL}{dw}} = \\frac{dL}{du} \\times \\frac{du}{dw} = (${formatNum(c.dL_du, 2)}) \\times (${formatNum(c.du_dw, 1)}) = \\textcolor{#FB7185}{${formatNum(c.dL_dw, 2)}}`,
      explanation: `Read it like gears: nudging w shifts u by ${formatNum(c.du_dw, 1)}×, and nudging u shifts loss by ${formatNum(c.dL_du, 2)}× — so total effect multiplies!`,
      symbols: ['chainRule'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Picture three connected bicycle gears. Spin the pedal gear <strong>2×</strong> faster, and it spins the middle gear. If the middle gear spins the back wheel <strong>3×</strong> faster, how fast does the back wheel turn? Simply multiply: <strong>2 × 3 = 6×</strong>!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That exact multiplication of linked wiggle speeds is the{' '}
          <MathSymbol symbolId="chainRule" label="chain rule" />. (And for two multiplied knobs <span className="font-mono">a · b</span>, the twin product rule adds each wiggle holding the other steady: <span className="font-mono">a′·b + a·b′</span>.)
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#FCD34D]">weight knob w</strong> and watch the blue forward signal flow left → right, while the coral blame signal multiplies backward right → left! Try matching <span className="font-mono">u = target</span> to watch both loss and blame drop to <span className="font-mono">0</span>.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> This diagram is literally a <strong>1-neuron neural network running Backpropagation</strong>. Deep networks with 100 layers just chain 100 of these exact multiply-backward arrows together!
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
          naiveWay="Perturbing every single one of a million weights one-by-one to check how error moves."
          whyItBreaks="Re-running a giant AI model a million times just for ONE update step would take years. The chain rule reuses forward numbers to compute ALL weight slopes in ONE fast backward sweep!"
          laterTopics="Directly unlocks Backpropagation (Phase 8) and explains Vanishing/Exploding Gradients when you multiply many tiny slopes in a row."
        />
      </section>

      <PredictChallenge
        lessonId={22}
        prompt="Suppose nudging knob w by a tiny hair shifts middle value u by 3×, and nudging u shifts final loss L by −4×. By how much does w shift loss L?"
        contextLine="Hint: Chain Rule multiplies the two local steepness numbers."
        correctId="neg12"
        options={[
          { id: 'neg1', label: '−1× — add 3 + (−4)', detail: 'Adds instead of multiplying linked ratios.' },
          { id: 'neg12', label: '−12× — multiply 3 × (−4)', detail: 'Local sensitivities multiply through chained machines.' },
          { id: 'pos12', label: '+12× — signs cancel out', detail: 'One positive and one negative multiplier stays negative.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'neg12';
          return {
            passed,
            headline: passed
              ? 'Yes — chained sensitivities multiply: 3 × (−4) = −12!'
              : 'Think gears: 3× then −4× multiplies to −12×.',
            explanation:
              'Since u moves 3× faster than w, and L moves −4× faster than u, L moves 3 × (−4) = −12× as fast as w. The negative sign tells us increasing w will shrink loss!',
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
    <div className="p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Forward & Backward Chain Flow
        </h3>
        <button
          type="button"
          onClick={() => {
            setX(2);
            setW(1.5);
            setB(1);
            setTarget(6);
          }}
          aria-label="Reset chain rule"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Forward Pipe */}
      <div className="p-4 rounded-xl bg-[#0A0E16] border border-[#1E293B] space-y-4">
        <p className="text-[11px] font-medium text-[#93C5FD]">Forward pass (blue → green): compute loss</p>
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
          <div className="text-center px-3 py-2 rounded-lg bg-[#60A5FA]/12 border border-[#60A5FA]/40 min-w-[74px]">
            <span className="block text-[10px] text-[#93C5FD]">Input x</span>
            <span className="font-mono text-base font-semibold text-white">{formatNum(x, 1)}</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />
          <div className="flex-1 text-center px-3 py-2 rounded-lg bg-[#FBBF24]/10 border border-[#FBBF24]/35 min-w-[106px]">
            <span className="block text-[10px] text-[#FCD34D]">u = w·x + b</span>
            <span className="font-mono text-sm font-semibold text-white">{formatNum(c.u, 2)}</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />
          <div className="flex-1 text-center px-3 py-2 rounded-lg bg-[#34D399]/12 border border-[#34D399]/40 min-w-[116px]">
            <span className="block text-[10px] text-[#6EE7B7]">Loss (u − {target})²</span>
            <span className="font-mono text-base font-semibold text-white">{formatNum(c.loss, 2)}</span>
          </div>
        </div>

        {/* Backward Blame Pipe */}
        <div className="pt-3 border-t border-[#1A2334] space-y-2">
          <p className="text-[11px] font-medium text-[#FDA4AF]">Backward pass (coral ←): multiply local slopes</p>
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
            <div className="flex-1 text-center px-3 py-2 rounded-lg bg-[#FB7185]/16 border border-[#FB7185]/50">
              <span className="block text-[10px] text-[#FDA4AF]">Blame on w (dL/dw)</span>
              <span className="font-mono text-base font-bold text-[#FDA4AF]">
                {formatNum(c.dL_dw, 2)}
              </span>
            </div>
            <ArrowLeft className="w-4 h-4 text-[#FB7185] shrink-0" />
            <div className="text-center px-3 py-2 rounded-lg bg-[#161E2E] border border-[#26354E]">
              <span className="block text-[10px] text-[#94A3B8]">× du/dw</span>
              <span className="font-mono text-sm text-white">{formatNum(c.du_dw, 1)}</span>
            </div>
            <ArrowLeft className="w-4 h-4 text-[#FB7185] shrink-0" />
            <div className="flex-1 text-center px-3 py-2 rounded-lg bg-[#FB7185]/10 border border-[#FB7185]/35">
              <span className="block text-[10px] text-[#FDA4AF]">dL/du = 2(u−t)</span>
              <span className="font-mono text-sm font-semibold text-white">
                {formatNum(c.dL_du, 2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l22-w" className="text-[#FCD34D]">Weight w</label>
            <span className="font-mono text-[#E6EBF5]">{formatNum(w, 1)}</span>
          </div>
          <input id="l22-w" type="range" min={-2} max={5} step={0.1} value={w} onChange={(e) => setW(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l22-b" className="text-[#FCD34D]">Offset b</label>
            <span className="font-mono text-[#E6EBF5]">{formatNum(b, 1)}</span>
          </div>
          <input id="l22-b" type="range" min={-4} max={6} step={0.5} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l22-x" className="text-[#93C5FD]">Input x</label>
            <span className="font-mono text-[#E6EBF5]">{formatNum(x, 1)}</span>
          </div>
          <input id="l22-x" type="range" min={-3} max={4} step={0.5} value={x} onChange={(e) => setX(Number(e.target.value))} style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties} className="w-full atlas-slider" />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l22-t" className="text-[#6EE7B7]">True target</label>
            <span className="font-mono text-[#E6EBF5]">{formatNum(target, 1)}</span>
          </div>
          <input id="l22-t" type="range" min={-2} max={10} step={0.5} value={target} onChange={(e) => setTarget(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'dL/du', dims: [1], role: 'error' },
          { label: 'du/dw', dims: [1], role: 'param' },
        ]}
        operator="×"
        result={{ label: 'dL/dw', dims: [1], role: 'output' }}
        caption="Exact recommendation: nudge w opposite the sign of dL/dw"
      />
    </div>
  );

  return { narrative, sandbox };
}
