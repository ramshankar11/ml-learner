import { useState } from 'react';
import { broadcastAddRow, hadamard, transpose } from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const BASE_TABLE: number[][] = [
  [2, 5, 1],
  [4, 0, 3],
];

const MASK_TABLE: number[][] = [
  [1, 0, 2],
  [0, 3, 1],
];

const BIAS_ROW: number[] = [10, -2, 5];

export function useLesson14Content(props: Phase1LessonProps) {
  const [op, setOp] = useState<'transpose' | 'hadamard' | 'broadcast'>('broadcast');
  const [stretch, setStretch] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<[number, number]>([0, 1]);

  const transposed = transpose(BASE_TABLE);
  const hadOut = hadamard(BASE_TABLE, MASK_TABLE)!;
  const bcOut = broadcastAddRow(BASE_TABLE, BIAS_ROW)!;
  const [r, c] = selectedSlot;

  const unfoldSteps =
    op === 'transpose'
      ? [
          {
            label: 'Swap row and column addresses',
            latex: `\\textcolor{#60A5FA}{A} \\text{ has shape } (2 \\times 3) \\;\\longrightarrow\\; \\textcolor{#34D399}{A^\\top} \\text{ has shape } (3 \\times 2)`,
            explanation: 'Flips the table diagonally so every row becomes a standing column.',
            symbols: ['transpose'],
          },
          {
            label: `Track clicked cell (${r + 1}, ${c + 1})`,
            latex: `A[${r + 1}, ${c + 1}] = ${BASE_TABLE[r][c]} \\;\\longrightarrow\\; A^\\top[${c + 1}, ${r + 1}] = \\textcolor{#34D399}{${transposed[c][r]}}`,
            explanation: 'Notice zero values changed—only row and column indices traded places so future shapes can line up!',
            symbols: ['transpose'],
          },
        ]
      : op === 'hadamard'
      ? [
          {
            label: 'Require identical shapes cell-by-cell',
            latex: `\\textcolor{#60A5FA}{A} \\;(2 \\times 3) \\;\\odot\\; \\textcolor{#FBBF24}{M} \\;(2 \\times 3) \\;\\longrightarrow\\; \\textcolor{#34D399}{\\text{Out}} \\;(2 \\times 3)`,
            explanation: 'Unlike full matrix multiplication, no rows get mixed with columns here!',
            symbols: ['hadamard'],
          },
          {
            label: `Multiply slot (${r + 1}, ${c + 1}) in place`,
            latex: `\\textcolor{#60A5FA}{${BASE_TABLE[r][c]}} \\times \\textcolor{#FBBF24}{${MASK_TABLE[r][c]}} = \\textcolor{#34D399}{${hadOut[r][c]}}`,
            explanation: MASK_TABLE[r][c] === 0
              ? 'Multiplying by 0 switches that slot completely off—that’s how AI masks out missing data or padded words!'
              : 'Each cell updates strictly from its matching twin in the second grid.',
            symbols: ['hadamard'],
          },
        ]
      : [
          {
            label: 'Spot the mismatched shape: (2 × 3) + (1 × 3)',
            latex: `\\textcolor{#60A5FA}{A} \\;(2 \\times 3) + \\textcolor{#FBBF24}{b} \\;(1 \\times 3) \\;\\xrightarrow{\\text{stretch}}\\; (2 \\times 3)`,
            explanation: 'Instead of wasting RAM copying the bias row 2 (or 2,000!) times, broadcasting virtually stretches it across every row.',
            symbols: ['broadcast'],
          },
          {
            label: `Add slot (${r + 1}, ${c + 1})`,
            latex: `\\textcolor{#60A5FA}{${BASE_TABLE[r][c]}} + (\\textcolor{#FBBF24}{${BIAS_ROW[c]}}) = \\textcolor{#34D399}{${bcOut[r][c]}}`,
            explanation: 'Every sample in the batch receives the exact same column offset automatically.',
            symbols: ['broadcast'],
          },
        ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Besides full matrix multiplication, AI code relies constantly on three tiny everyday table moves:
        </p>
        <ul className="space-y-1.5 text-[14px] leading-relaxed text-[#CBD5E1] list-disc pl-5">
          <li>
            <MathSymbol symbolId="transpose" label="Transpose (Aᵀ)" />: turn a table on its diagonal side so rows become columns.
          </li>
          <li>
            <MathSymbol symbolId="hadamard" label="Element-wise multiply (A ⊙ B)" />: multiply matching cells directly in place—never mixing neighbors.
          </li>
          <li>
            <MathSymbol symbolId="broadcast" label="Broadcasting (A + b)" />: virtually stretch a single row across every row of a table at once.
          </li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Switch between <strong className="text-[#E6EBF5]">Broadcasting</strong>, <strong className="text-[#E6EBF5]">Transpose</strong>, and <strong className="text-[#E6EBF5]">Element-wise ⊙</strong>. Toggle the ghost-copy stretch in Broadcasting, and click any cell in the blue table to inspect its exact transformation.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every neural layer adds one shared <span className="font-mono">bias</span> row to an entire batch of 128 inputs via <strong>broadcasting</strong>. Feature masks zero out hidden cells via <strong>⊙</strong>. And backward training flips weight tables sideways via <strong>Aᵀ</strong>!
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
          naiveWay="Confusing A ⊙ B with A · B, or manually duplicating bias arrays in memory."
          whyItBreaks="Multiplying cell-by-cell keeps shapes identical (2×3) while matrix multiply mixes rows and columns. Without broadcasting, adding offsets to large batches wastes massive memory."
          laterTopics="Completes Phase 2! Next up in Phase 3: higher-rank tensors, determinants, inverses, and eigenvectors."
        />
      </section>

      <PredictChallenge
        lessonId={14}
        prompt="Suppose you have a batch of 64 sentences with 128 features each → shape (64 × 128). You broadcast-add one bias row of shape (1 × 128). What shape comes out?"
        contextLine="Hint: Broadcasting copies the single row virtually down all 64 rows."
        correctId="64x128"
        options={[
          {
            id: '65x128',
            label: '(65 × 128) — stacks the bias as an extra row',
            detail: 'Appends instead of adding into existing rows.',
          },
          {
            id: '64x128',
            label: '(64 × 128) — every row gets the same 128 offsets added',
            detail: 'The 1 stretches virtually to match 64.',
          },
          {
            id: '1x128',
            label: '(1 × 128) — collapses the batch to one row',
            detail: 'Shrinks the table down to the smaller shape.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '64x128';
          return {
            passed,
            headline: passed
              ? 'Yes — broadcasting stretches 1 → 64 silently!'
              : 'Remember: broadcasting adds the row to every existing row.',
            explanation:
              'Shape (1 × 128) aligns with the columns of (64 × 128) and adds cleanly to all 64 rows without creating a physical copy in memory—output shape stays (64 × 128).',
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
          Table Operations Lab
        </h3>
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'broadcast', label: 'Broadcast +' },
            { id: 'transpose', label: 'Transpose Aᵀ' },
            { id: 'hadamard', label: 'Element-wise ⊙' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setOp(tab.id as typeof op)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                op === tab.id
                  ? 'bg-[#34D399]/14 border-[#34D399]/45 text-[#6EE7B7]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#0B101A] border border-[#1E293B] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#94A3B8]">
            Click any blue cell to trace its exact partner
          </span>
          {op === 'broadcast' && (
            <button
              type="button"
              onClick={() => setStretch((s) => !s)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#FBBF24]/14 border border-[#FBBF24]/40 text-[#FCD34D]"
            >
              {stretch ? 'Hide ghost copy' : 'Show ghost copy'}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Base Table A */}
          <div className="space-y-1">
            <span className="block text-[10px] text-center text-[#93C5FD]">A (2×3)</span>
            <div className="grid grid-cols-3 gap-1 p-1.5 rounded-lg border border-[#60A5FA]/35 bg-[#0D131F]">
              {BASE_TABLE.map((row, ri) =>
                row.map((val, ci) => {
                  const active = ri === r && ci === c;
                  return (
                    <button
                      key={`t-a-${ri}-${ci}`}
                      type="button"
                      onClick={() => setSelectedSlot([ri, ci])}
                      className={`w-10 h-9 rounded font-mono text-xs tabular-nums transition-colors ${
                        active
                          ? 'bg-[#60A5FA] text-[#0A0E16] font-bold'
                          : 'bg-[#161E2E] text-[#93C5FD] hover:bg-[#60A5FA]/20'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {op === 'broadcast' && (
            <>
              <span className="font-mono text-lg text-[#64748B]">+</span>
              <div className="space-y-1">
                <span className="block text-[10px] text-center text-[#FCD34D]">
                  Bias b (1×3{stretch ? ' → 2×3' : ''})
                </span>
                <div className="grid grid-cols-3 gap-1 p-1.5 rounded-lg border border-[#FBBF24]/35 bg-[#0D131F]">
                  {BIAS_ROW.map((val, ci) => (
                    <div
                      key={`b0-${ci}`}
                      className={`w-10 h-9 flex items-center justify-center rounded font-mono text-xs tabular-nums ${
                        r === 0 && ci === c
                          ? 'bg-[#FBBF24] text-[#0A0E16] font-bold'
                          : 'bg-[#FBBF24]/18 text-[#FCD34D]'
                      }`}
                    >
                      {val}
                    </div>
                  ))}
                  {stretch &&
                    BIAS_ROW.map((val, ci) => (
                      <div
                        key={`b1-${ci}`}
                        className={`w-10 h-9 flex items-center justify-center rounded font-mono text-xs tabular-nums border border-dashed transition-opacity ${
                          r === 1 && ci === c
                            ? 'bg-[#FBBF24]/80 border-[#FBBF24] text-[#0A0E16] font-bold'
                            : 'bg-[#FBBF24]/8 border-[#FBBF24]/45 text-[#FCD34D]/80'
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                </div>
              </div>
            </>
          )}

          {op === 'hadamard' && (
            <>
              <span className="font-mono text-lg text-[#64748B]">⊙</span>
              <div className="space-y-1">
                <span className="block text-[10px] text-center text-[#FCD34D]">Mask M (2×3)</span>
                <div className="grid grid-cols-3 gap-1 p-1.5 rounded-lg border border-[#FBBF24]/35 bg-[#0D131F]">
                  {MASK_TABLE.map((row, ri) =>
                    row.map((val, ci) => {
                      const active = ri === r && ci === c;
                      return (
                        <div
                          key={`m-${ri}-${ci}`}
                          className={`w-10 h-9 flex items-center justify-center rounded font-mono text-xs tabular-nums ${
                            active
                              ? 'bg-[#FBBF24] text-[#0A0E16] font-bold'
                              : val === 0
                              ? 'bg-[#FB7185]/14 text-[#FDA4AF]'
                              : 'bg-[#161E2E] text-[#FCD34D]'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </>
          )}

          <span className="font-mono text-lg text-[#64748B]">→</span>

          {/* Output Grid */}
          <div className="space-y-1">
            <span className="block text-[10px] text-center text-[#6EE7B7]">
              {op === 'transpose' ? 'Aᵀ (3×2)' : 'Out (2×3)'}
            </span>
            {op === 'transpose' ? (
              <div className="grid grid-cols-2 gap-1 p-1.5 rounded-lg border border-[#34D399]/35 bg-[#0D131F]">
                {transposed.map((row, ri) =>
                  row.map((val, ci) => {
                    const active = ri === c && ci === r;
                    return (
                      <div
                        key={`tr-${ri}-${ci}`}
                        className={`w-10 h-9 flex items-center justify-center rounded font-mono text-xs tabular-nums ${
                          active
                            ? 'bg-[#34D399] text-[#0A0E16] font-bold'
                            : 'bg-[#161E2E] text-[#6EE7B7]'
                        }`}
                      >
                        {val}
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1 p-1.5 rounded-lg border border-[#34D399]/35 bg-[#0D131F]">
                {(op === 'hadamard' ? hadOut : bcOut).map((row, ri) =>
                  row.map((val, ci) => {
                    const active = ri === r && ci === c;
                    return (
                      <div
                        key={`out-${ri}-${ci}`}
                        className={`w-10 h-9 flex items-center justify-center rounded font-mono text-xs tabular-nums ${
                          active
                            ? 'bg-[#34D399] text-[#0A0E16] font-bold'
                            : 'bg-[#161E2E] text-[#6EE7B7]'
                        }`}
                      >
                        {val}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <ShapeBadge
        tokens={
          op === 'transpose'
            ? [{ label: 'A', dims: [2, 3], role: 'input' }]
            : op === 'hadamard'
            ? [
                { label: 'A', dims: [2, 3], role: 'input' },
                { label: 'M', dims: [2, 3], role: 'param' },
              ]
            : [
                { label: 'A', dims: [2, 3], role: 'input' },
                { label: 'b', dims: [1, 3], role: 'param' },
              ]
        }
        operator={op === 'transpose' ? 'ᵀ' : op === 'hadamard' ? '⊙' : '+'}
        result={{
          label: op === 'transpose' ? 'Aᵀ' : 'Out',
          dims: op === 'transpose' ? [3, 2] : [2, 3],
          role: 'output',
        }}
        caption={
          op === 'broadcast'
            ? 'Virtual stretch adds row b to every sample'
            : op === 'transpose'
            ? 'Rows and columns swap places cleanly'
            : 'Strict cell-by-cell multiply (0 masks slots off)'
        }
      />
    </div>
  );

  return { narrative, sandbox };
}
