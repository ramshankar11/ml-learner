import { useState } from 'react';
import { denseLayerOutputShape } from '../../math/phase8Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson53Content(props: Phase1LessonProps) {
  const [batchSize, setBatchSize] = useState(32);
  const [inFeat, setInFeat] = useState(8);
  const [outFeat, setOutFeat] = useState(4);

  const info = denseLayerOutputShape(batchSize, inFeat, outFeat);

  const unfoldSteps = [
    {
      label: 'Check inner dimensions lock together cleanly',
      latex: `[\\textcolor{#60A5FA}{${batchSize} \\times ${inFeat}}] \\cdot [\\textcolor{#FBBF24}{${inFeat} \\times ${outFeat}}] + [\\textcolor{#FBBF24}{${outFeat}}] = [\\textcolor{#34D399}{${batchSize} \\times ${outFeat}}]`,
      explanation: `Inner dimension ${inFeat} matches! Every single one of the ${batchSize} rows gets turned into ${outFeat} neuron scores at once.`,
      symbols: ['denseLayer', 'matMul'],
    },
    {
      label: 'Count exact trainable knobs (weights + biases)',
      latex: `\\text{Params} = (${inFeat} \\times ${outFeat}) + ${outFeat} = \\textcolor{#FBBF24}{${info.paramCount.toLocaleString()}}`,
      explanation: 'Notice batch size changes output height (rows), NOT how many weights the layer stores!',
      symbols: ['denseLayer'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          In Lesson 51, one neuron scored one row using one dot product. Real neural networks run <strong>hundreds or thousands of neurons side by side</strong> on a whole batch of examples at once! Instead of writing messy nested loops, we stack every neuron’s weights as columns inside a single grid <strong>W</strong>.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That transforms an entire <MathSymbol symbolId="denseLayer" label="Dense Layer" /> into one lightning-fast matrix multiply: <span className="font-mono">Y = XW + b</span>. Every inner dimension lines up like puzzle pieces, allowing GPUs to crunch an entire batch of 32 or 1,024 items simultaneously!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#93C5FD]">Batch size (B)</strong>, <strong className="text-[#93C5FD]">Inputs (in)</strong>, and <strong className="text-[#FCD34D]">Neurons (out)</strong>—notice how changing Batch size never adds a single extra trainable parameter!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A single dense MLP layer inside a modern LLM multiplies <span className="font-mono">[4096] × [4096 × 11008]</span>—over <strong>45 million parameters</strong> executed as one single GPU tensor multiply!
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
          naiveWay="Running one Python for-loop over every neuron and every item in the batch."
          whyItBreaks="Loops run thousands of times slower than hardware-accelerated matrix multiplication on GPUs."
          laterTopics="Next: pass data forward through these shapes, then trace Backpropagation backward (Lesson 54)."
        />
      </section>

      <PredictChallenge
        lessonId={53}
        prompt="Suppose a Dense Layer has 10 inputs and 4 output neurons. If you double Batch Size from 32 to 64, how many extra weights does the layer need?"
        contextLine="Hint: Check the shape of W in the lab while dragging Batch Size!"
        correctId="zero"
        options={[
          { id: 'zero', label: '0 extra weights — every row in the batch shares the exact same W matrix', detail: 'Still exactly 10 × 4 + 4 = 44 parameters!' },
          { id: 'double', label: '2× as many weights (88 total)', detail: 'Weights only depend on in_features and out_features.' },
          { id: 'plus32', label: '32 extra weights (one per new row)', detail: 'Batch rows are data examples, not model weights!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'zero';
          return {
            passed,
            headline: passed
              ? 'Yes — batch size only changes how many items pass through simultaneously!'
              : 'Slide Batch Size in the lab and watch the amber Parameter count stay frozen.',
            explanation:
              'All B rows share the exact same weight matrix W (shape [in, out]) and broadcast bias b (shape [out]).',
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
        Dense Layer Matrix Shape Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-5 space-y-4">
        {/* Visual matrix blocks */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-center">
          <div className="space-y-1.5">
            <div className="text-[#93C5FD]">Batch X</div>
            <div className="w-24 h-20 rounded-lg bg-[#60A5FA]/18 border border-[#60A5FA]/50 flex flex-col items-center justify-center">
              <span className="text-white font-semibold">{batchSize} × {inFeat}</span>
              <span className="text-[10px] text-[#93C5FD]">rows × in</span>
            </div>
          </div>

          <span className="text-[#64748B] text-lg font-semibold">×</span>

          <div className="space-y-1.5">
            <div className="text-[#FCD34D]">Weights W</div>
            <div className="w-24 h-20 rounded-lg bg-[#FBBF24]/18 border border-[#FBBF24]/50 flex flex-col items-center justify-center">
              <span className="text-white font-semibold">{inFeat} × {outFeat}</span>
              <span className="text-[10px] text-[#FCD34D]">in × out</span>
            </div>
          </div>

          <span className="text-[#64748B] text-lg font-semibold">+</span>

          <div className="space-y-1.5">
            <div className="text-[#FCD34D]">Bias b</div>
            <div className="w-16 h-20 rounded-lg bg-[#FBBF24]/12 border border-[#FBBF24]/40 flex flex-col items-center justify-center">
              <span className="text-white font-semibold">{outFeat}</span>
              <span className="text-[10px] text-[#FCD34D]">bcast</span>
            </div>
          </div>

          <span className="text-[#64748B] text-lg font-semibold">=</span>

          <div className="space-y-1.5">
            <div className="text-[#6EE7B7]">Output Y</div>
            <div className="w-24 h-20 rounded-lg bg-[#34D399]/18 border border-[#34D399]/50 flex flex-col items-center justify-center">
              <span className="text-white font-semibold">{batchSize} × {outFeat}</span>
              <span className="text-[10px] text-[#6EE7B7]">rows × out</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[#1E293B] text-center font-mono text-xs">
          <span className="text-[#94A3B8]">Total trainable parameters: </span>
          <span className="text-[#FCD34D] font-semibold">{info.paramCount.toLocaleString()}</span>
          <span className="text-[#64748B]"> ({inFeat}×{outFeat} weights + {outFeat} biases)</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l53-b" className="text-[#93C5FD]">Batch B</label>
            <span className="font-mono text-white">{batchSize}</span>
          </div>
          <input
            id="l53-b"
            type="range"
            min={1}
            max={128}
            step={1}
            value={batchSize}
            onChange={(e) => setBatchSize(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l53-in" className="text-[#93C5FD]">Inputs</label>
            <span className="font-mono text-white">{inFeat}</span>
          </div>
          <input
            id="l53-in"
            type="range"
            min={2}
            max={32}
            step={1}
            value={inFeat}
            onChange={(e) => setInFeat(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
          <div className="flex justify-between">
            <label htmlFor="l53-out" className="text-[#FCD34D]">Neurons</label>
            <span className="font-mono text-white">{outFeat}</span>
          </div>
          <input
            id="l53-out"
            type="range"
            min={1}
            max={16}
            step={1}
            value={outFeat}
            onChange={(e) => setOutFeat(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'X', dims: [batchSize, inFeat], role: 'input' },
          { label: 'W', dims: [inFeat, outFeat], role: 'param' },
        ]}
        operator="×"
        result={{ label: 'Y', dims: [batchSize, outFeat], role: 'output' }}
        caption="Inner dimensions always match · bias b broadcasts down every row"
      />
    </div>
  );

  return { narrative, sandbox };
}
