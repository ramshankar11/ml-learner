import { useState } from 'react';
import {
  applyActivation,
  singleNeuronOutput,
  type ActivationType,
} from '../../math/phase8Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson51Content(props: Phase1LessonProps) {
  const [x1, setX1] = useState(2.0);
  const [w1, setW1] = useState(1.2);
  const [bias, setBias] = useState(-0.6);
  const [activation, setActivation] = useState<ActivationType>('relu');

  const res = singleNeuronOutput([x1, 1.0], [w1, 0.0], bias, activation);
  const toX = (z: number) => 42 + ((z + 4) / 8) * 350;
  const toY = (v: number) => {
    if (activation === 'sigmoid') return 188 - v * 140;
    return 126 - v * 18;
  };

  const curvePts = Array.from({ length: 81 }, (_, i) => {
    const z = -4 + (i / 80) * 8;
    const v = Math.max(-4.5, Math.min(4.5, applyActivation(z, activation)));
    return `${toX(z).toFixed(1)},${toY(v).toFixed(1)}`;
  }).join(' ');

  const clampedPre = Math.max(-4, Math.min(4, res.pre));
  const clampedOut = activation === 'sigmoid' ? res.out : Math.max(-4.5, Math.min(4.5, res.out));

  const unfoldSteps = [
    {
      label: 'Step 1: Weighted sum + bias (a plain straight line!)',
      latex: `z = \\textcolor{#FBBF24}{${w1.toFixed(1)}} \\cdot \\textcolor{#60A5FA}{${x1.toFixed(1)}} + (\\textcolor{#FBBF24}{${bias.toFixed(1)}}) = \\textcolor{#CBD5E1}{${res.pre.toFixed(2)}}`,
      explanation: 'Notice this is literally the exact dot product + bias from Phases 1 and 2!',
      symbols: ['relu', 'dot'],
    },
    {
      label: `Step 2: Apply ${activation.toUpperCase()} activation bend`,
      latex: `a = \\text{${activation}}(\\textcolor{#CBD5E1}{${res.pre.toFixed(2)}}) = \\textcolor{#34D399}{${res.out.toFixed(2)}}`,
      explanation:
        activation === 'linear'
          ? 'With NO bend (linear), stacking 50 layers collapses mathematically back into ONE single straight line!'
          : activation === 'relu'
            ? 'ReLU turns negatives cleanly to 0 while passing positives unchanged—creating sharp hinges that combine into any curve!'
            : 'Sigmoid bends outputs softly between 0 and 1—identical to Logistic Regression (Lesson 43)!',
      symbols: ['relu'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          You already know how to build an artificial neuron—you just learned it in pieces! Take an input number (say “coffee cups”), multiply it by an importance knob (<strong>weight</strong>), add a baseline skepticism offset (<strong>bias</strong>), and run that score through a tiny <strong>bend</strong> (<MathSymbol symbolId="relu" label="ReLU" /> or Sigmoid).
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Why does that tiny bend matter so much? Because without an activation bend, a line stacked on top of another line is <em>still just one flat line</em>—a 100-layer “deep” network would be no smarter than Lesson 2! Adding a simple hinge like ReLU (<span className="font-mono">max(0, z)</span>) lets layers snap together like folded paper to sculpt curves, faces, and language!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Switch between <strong>ReLU</strong>, <strong>Sigmoid</strong>, and <strong>Linear</strong> while dragging <strong className="text-[#93C5FD]">Input (x)</strong>, <strong className="text-[#FCD34D]">Weight (w)</strong>, and <strong className="text-[#FCD34D]">Bias (b)</strong>. Push <span className="font-mono">z</span> below zero in ReLU mode and watch the output snap cleanly flat at <strong>0.00</strong>!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every feed-forward block inside modern image models and language models fires millions of ReLU-family neurons (ReLU, GELU, SwiGLU) right after matrix multiplications to carve rich nonlinear features.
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
          naiveWay="Removing activations entirely and just stacking 50 linear matrix multiplications."
          whyItBreaks="Multiplying matrices without nonlinear bends collapses mathematically into ONE single matrix (A·B·C = M)—zero ability to learn curves!"
          laterTopics="Scales directly to Dense Layers (Lesson 53) and Backpropagation (Lesson 54)."
        />
      </section>

      <PredictChallenge
        lessonId={51}
        prompt="What happens if you stack 10 neural layers together with NO nonlinear activation function (pure Linear)?"
        contextLine="Hint: A straight line plugged into another straight line produces..."
        correctId="oneLine"
        options={[
          { id: 'oneLine', label: 'The entire 10-layer stack collapses into ONE single straight line', detail: 'Matrix × Matrix = just one matrix! Depth adds zero curve power.' },
          { id: 'curve', label: 'It automatically bends into a super-detailed wiggly curve', detail: 'Only nonlinear bends like ReLU or Sigmoid create curves.' },
          { id: 'zero', label: 'Every output permanently becomes zero', detail: 'Linear layers still output numbers—just strictly flat ones!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'oneLine';
          return {
            passed,
            headline: passed
              ? 'Exact! Nonlinear activations are what give deep learning its true curve power.'
              : 'Remember: stacking linear functions always produces another flat linear function.',
            explanation:
              'Even a tiny hinge like ReLU (turn negatives to 0, keep positives) unlocks universal curve-fitting when stacked!',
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
          Single Neuron & Activation Bend Lab
        </h3>
        <div className="flex gap-1.5">
          {(['relu', 'sigmoid', 'linear'] as ActivationType[]).map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => setActivation(kind)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                activation === kind
                  ? 'bg-[#34D399]/18 border-[#34D399]/50 text-[#6EE7B7]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
              }`}
            >
              {kind === 'relu' ? 'ReLU' : kind === 'sigmoid' ? 'Sigmoid' : 'Linear'}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 220" className="w-full h-[214px] block">
          <line x1="42" y1={activation === 'sigmoid' ? 188 : 126} x2="392" y2={activation === 'sigmoid' ? 188 : 126} stroke="#334155" strokeWidth="1.2" />
          <line x1="217" y1="24" x2="217" y2="202" stroke="#1E293B" strokeWidth="1.1" strokeDasharray="3 4" />
          <polyline fill="none" stroke="#34D399" strokeWidth="3" points={curvePts} />

          {/* Active point on activation curve */}
          <circle
            cx={toX(clampedPre)}
            cy={toY(clampedOut)}
            r={6.5}
            fill="#0A0E16"
            stroke="#FBBF24"
            strokeWidth="3"
          />

          <rect x="46" y="8" width="246" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="54" y="23" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
            z = {res.pre.toFixed(2)} → <tspan fill="#6EE7B7">out = {res.out.toFixed(2)}</tspan>
          </text>
          <text x="42" y="212" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">z = −4</text>
          <text x="210" y="212" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0</text>
          <text x="368" y="212" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">+4</text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l51-x" className="text-[#93C5FD]">Input x</label>
            <span className="font-mono text-white">{x1.toFixed(1)}</span>
          </div>
          <input
            id="l51-x"
            type="range"
            min={-3}
            max={3}
            step={0.1}
            value={x1}
            onChange={(e) => setX1(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l51-w" className="text-[#FCD34D]">Weight w</label>
            <span className="font-mono text-white">{w1.toFixed(1)}</span>
          </div>
          <input
            id="l51-w"
            type="range"
            min={-2}
            max={2}
            step={0.1}
            value={w1}
            onChange={(e) => setW1(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l51-b" className="text-[#FCD34D]">Bias b</label>
            <span className="font-mono text-white">{bias.toFixed(1)}</span>
          </div>
          <input
            id="l51-b"
            type="range"
            min={-3}
            max={3}
            step={0.1}
            value={bias}
            onChange={(e) => setBias(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'x', dims: [1], role: 'input' }, { label: 'w,b', dims: [2], role: 'param' }]}
        operator={activation}
        result={{ label: `${res.out.toFixed(2)}`, dims: [1], role: 'output' }}
        caption="Weighted sum + bias → bend = universal neural Lego brick"
      />
    </div>
  );

  return { narrative, sandbox };
}
