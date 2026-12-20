import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { matMul } from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const HOUSES: number[][] = [
  [2, 3], // House 1: [size(k sqft), bedrooms]
  [1, 2], // House 2
  [3, 4], // House 3
];

const WEIGHTS: number[][] = [
  [10, -2, 5, 1], // weight for size across 4 hidden scores
  [4, 6, -1, 3],  // weight for bedrooms across 4 hidden scores
];

export function useLesson13Content(props: Phase1LessonProps) {
  const [m, setM] = useState(3);
  const [n, setN] = useState(2);
  const [nRight, setNRight] = useState(2);
  const [k, setK] = useState(4);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0]);

  const shapeMatch = n === nRight;
  const outputMatrix = matMul(HOUSES, WEIGHTS)!;
  const [selR, selC] = selectedCell;
  const activeRow = HOUSES[selR];
  const activeCol = WEIGHTS.map((r) => r[selC]);
  const cellVal = outputMatrix[selR][selC];

  const unfoldSteps = [
    {
      label: `Pick output cell [${selR + 1}, ${selC + 1}]`,
      latex: `\\textcolor{#60A5FA}{\\text{Row }${selR + 1}} = [${activeRow.join(', ')}], \\quad \\textcolor{#FBBF24}{\\text{Col }${selC + 1}} = [${activeCol.join(', ')}]`,
      explanation: `Every output cell is simply the dot product of House ${selR + 1}’s row with Neuron ${selC + 1}’s column.`,
      symbols: ['dot', 'matrix'],
    },
    {
      label: 'Multiply matching slots and add',
      latex: `(${activeRow[0]} \\times ${activeCol[0]}) + (${activeRow[1]} \\times ${activeCol[1]}) = ${activeRow[0] * activeCol[0]} + (${activeRow[1] * activeCol[1]}) = \\textcolor{#34D399}{${formatNum(cellVal, 0)}}`,
      explanation: 'That’s why the inner dimensions MUST match: 2 numbers in the house row must pair cleanly with 2 weights in the column!',
      symbols: ['dot'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          What happens when you feed a <em>whole batch</em> of houses—not just one arrow—through several scoring rules at once? You pack the houses as rows in table <strong className="text-[#93C5FD]">A</strong> and the rule weights as columns in table <strong className="text-[#FCD34D]">B</strong>.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Every cell in the green output table simply runs a{' '}
          <MathSymbol symbolId="dot" label="dot product" /> between one row of A and one column of B. For those pairs to line up without leftover numbers, the <strong>inner dimensions must match</strong>: <span className="font-mono text-[#E6EBF5]">(m × n) · (n × k) → (m × k)</span>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          First test the <strong className="text-[#E6EBF5]">Shape Matcher</strong> sliders—try making the inner dimensions disagree to see the shape alarm fire. Then click <strong className="text-[#6EE7B7]">any cell in the green output table</strong> to watch its row × column dot product highlight and unfold!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Sending a batch of 3 houses × 2 features through a 2 → 4 neural layer is literally one <span className="font-mono">(3 × 2) · (2 × 4) → (3 × 4)</span> matrix multiply. GPUs accelerate AI by running millions of these row-by-column dot products simultaneously!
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
          naiveWay="Writing slow nested loops to run one house through one rule at a time."
          whyItBreaks="Modern datasets hold millions of items and billions of weights. Matrix multiplication packs every dot product into one unified hardware-friendly shape."
          laterTopics="Powers dense layers, embeddings, linear regression, and every forward/backward pass in Phase 8."
        />
      </section>

      <PredictChallenge
        lessonId={13}
        prompt="You have a batch of 16 photos, each described by 64 numbers → shape (16 × 64). You multiply by a layer matrix of shape (64 × 10). What is the output shape?"
        contextLine="Hint: The matching inner numbers (64 and 64) fuse together and disappear."
        correctId="16x10"
        options={[
          {
            id: '64x64',
            label: '(64 × 64) — keeps the inner numbers',
            detail: 'Drops the batch size and output size.',
          },
          {
            id: '16x10',
            label: '(16 × 10) — 16 photos, each now has 10 new scores',
            detail: 'Outer dimensions survive: rows from left, cols from right.',
          },
          {
            id: 'error',
            label: 'Impossible — shapes do not match',
            detail: 'Needs square matrices to multiply.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '16x10';
          return {
            passed,
            headline: passed
              ? 'Yes — outer shapes (16 × 10) survive!'
              : 'Look at the two inner numbers: both are 64.',
            explanation:
              '(16 × 64) · (64 × 10) fuses the matching 64s inside each dot product, producing 16 rows × 10 columns—10 category scores for each of your 16 photos.',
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
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
            Shape Matcher (m × n) · (n × k)
          </h3>
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium ${
              shapeMatch ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'
            }`}
          >
            {shapeMatch ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
            {shapeMatch ? 'Inner shapes match' : 'Mismatch!'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {[
            { id: 'l13-m', label: 'Rows m (batch)', val: m, set: setM, accent: '#60A5FA' },
            { id: 'l13-n', label: 'Cols n (inner)', val: n, set: setN, accent: shapeMatch ? '#34D399' : '#FB7185' },
            { id: 'l13-nr', label: 'Rows n (inner)', val: nRight, set: setNRight, accent: shapeMatch ? '#34D399' : '#FB7185' },
            { id: 'l13-k', label: 'Cols k (out)', val: k, set: setK, accent: '#FBBF24' },
          ].map((ctrl) => (
            <div key={ctrl.id} className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1">
              <div className="flex justify-between text-[11px] text-[#94A3B8]">
                <label htmlFor={ctrl.id}>{ctrl.label}</label>
                <span className="font-mono text-[#E6EBF5]">{ctrl.val}</span>
              </div>
              <input
                id={ctrl.id}
                type="range"
                min={1}
                max={6}
                step={1}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                style={{ '--slider-accent': ctrl.accent } as React.CSSProperties}
                className="w-full atlas-slider"
              />
            </div>
          ))}
        </div>

        <ShapeBadge
          tokens={[
            { label: 'A', dims: [m, n], role: 'input', highlightRight: true },
            { label: 'B', dims: [nRight, k], role: 'param', highlightLeft: true },
          ]}
          operator="·"
          result={
            shapeMatch ? { label: 'Out', dims: [m, k], role: 'output' } : undefined
          }
          compatible={shapeMatch}
          caption={
            shapeMatch
              ? `Inner ${n} = ${nRight} snap together`
              : `Cannot pair ${n} with ${nRight}!`
          }
        />
      </div>

      {/* Live Clickable Matrix Multiplier Grid */}
      <div className="p-4 rounded-xl bg-[#0B101A] border border-[#1E293B] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#E6EBF5]">
            Live AI Layer: 3 houses × 2 features → 4 neuron scores
          </span>
          <span className="text-[11px] text-[#94A3B8]">Click any green cell</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Matrix A: Houses */}
          <div className="space-y-1">
            <span className="block text-[10px] text-center text-[#93C5FD]">Houses (3×2)</span>
            <div className="grid grid-cols-2 gap-1 p-1.5 rounded-lg border border-[#60A5FA]/30 bg-[#0D131F]">
              {HOUSES.map((row, rIdx) =>
                row.map((val, cIdx) => (
                  <div
                    key={`a-${rIdx}-${cIdx}`}
                    className={`w-9 h-8 flex items-center justify-center rounded font-mono text-xs tabular-nums transition-colors ${
                      rIdx === selR
                        ? 'bg-[#60A5FA]/25 text-white ring-1 ring-[#60A5FA]'
                        : 'bg-[#161E2E] text-[#94A3B8]'
                    }`}
                  >
                    {val}
                  </div>
                ))
              )}
            </div>
          </div>

          <span className="font-mono text-lg text-[#64748B]">×</span>

          {/* Matrix B: Weights */}
          <div className="space-y-1">
            <span className="block text-[10px] text-center text-[#FCD34D]">Weights (2×4)</span>
            <div className="grid grid-cols-4 gap-1 p-1.5 rounded-lg border border-[#FBBF24]/30 bg-[#0D131F]">
              {WEIGHTS.map((row, rIdx) =>
                row.map((val, cIdx) => (
                  <div
                    key={`b-${rIdx}-${cIdx}`}
                    className={`w-9 h-8 flex items-center justify-center rounded font-mono text-xs tabular-nums transition-colors ${
                      cIdx === selC
                        ? 'bg-[#FBBF24]/25 text-white ring-1 ring-[#FBBF24]'
                        : 'bg-[#161E2E] text-[#94A3B8]'
                    }`}
                  >
                    {val}
                  </div>
                ))
              )}
            </div>
          </div>

          <span className="font-mono text-lg text-[#64748B]">=</span>

          {/* Output Matrix: Clickable */}
          <div className="space-y-1">
            <span className="block text-[10px] text-center text-[#6EE7B7]">Scores (3×4)</span>
            <div className="grid grid-cols-4 gap-1 p-1.5 rounded-lg border border-[#34D399]/35 bg-[#0D131F]">
              {outputMatrix.map((row, rIdx) =>
                row.map((val, cIdx) => {
                  const active = rIdx === selR && cIdx === selC;
                  return (
                    <button
                      key={`out-${rIdx}-${cIdx}`}
                      type="button"
                      data-testid={`l13-cell-${rIdx}-${cIdx}`}
                      onClick={() => setSelectedCell([rIdx, cIdx])}
                      className={`w-9 h-8 flex items-center justify-center rounded font-mono text-xs tabular-nums transition-colors ${
                        active
                          ? 'bg-[#34D399] text-[#0A0E16] font-bold'
                          : 'bg-[#161E2E] text-[#6EE7B7] hover:bg-[#34D399]/20'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return { narrative, sandbox };
}
