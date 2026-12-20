import { useState } from 'react';
import { tensorRankName, tensorTotalElements } from '../../math/phase3Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

type RankTab = 0 | 1 | 2 | 3 | 4;

const TABS: Array<{ rank: RankTab; label: string; analogy: string }> = [
  { rank: 0, label: '0D', analogy: 'One pixel brightness' },
  { rank: 1, label: '1D', analogy: 'One row of pixels' },
  { rank: 2, label: '2D', analogy: 'One grayscale photo' },
  { rank: 3, label: '3D', analogy: 'One RGB color photo' },
  { rank: 4, label: '4D', analogy: 'Batch of color photos' },
];

export function useLesson15Content(props: Phase1LessonProps) {
  const [rank, setRank] = useState<RankTab>(3);
  const [batch, setBatch] = useState(3);
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(4);
  const [channels, setChannels] = useState(3);

  const shape =
    rank === 0
      ? []
      : rank === 1
      ? [cols]
      : rank === 2
      ? [rows, cols]
      : rank === 3
      ? [rows, cols, channels]
      : [batch, rows, cols, channels];

  const total = tensorTotalElements(shape);
  const activeTab = TABS[rank];

  const unfoldSteps = [
    {
      label: 'Read the shape tuple from outside to inside',
      latex:
        rank === 0
          ? `\\text{shape} = () \\quad \\longrightarrow \\quad \\text{1 single number}`
          : `\\text{shape} = (${shape.join(' \\times ')}) \\quad \\longrightarrow \\quad \\text{${rank} nested axes}`,
      explanation:
        rank === 0
          ? 'No list brackets needed—just a lone number like 0.72.'
          : rank === 1
          ? `A single line of ${cols} numbers.`
          : rank === 2
          ? `${rows} rows, each holding ${cols} numbers.`
          : rank === 3
          ? `${channels} stacked color sheets (R, G, B), each ${rows} × ${cols}.`
          : `${batch} separate color photos queued together, each ${rows} × ${cols} × ${channels}.`,
      symbols: ['tensor'],
    },
    {
      label: 'Multiply axis sizes to count every stored number',
      latex:
        rank === 0
          ? `\\text{Total values} = \\textcolor{#34D399}{1}`
          : `${shape.join(' \\times ')} = \\textcolor{#34D399}{${total.toLocaleString()}}`,
      explanation: 'Real GPUs move millions of these numbers at once by keeping every box strictly rectangular.',
      symbols: ['tensor'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          You already know a single number (<strong className="text-[#E6EBF5]">0D</strong>), a list of numbers (<strong className="text-[#E6EBF5]">1D</strong>), and a flat table (<strong className="text-[#E6EBF5]">2D</strong>). What happens when you stack three color sheets—Red, Green, and Blue—to store a color photo? You get a 3D cube of numbers. Put a stack of 32 photos into a folder to process together? That’s a 4D box!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Rather than inventing a brand-new word for 4D, 5D, and 6D boxes, mathematicians give <em>all</em> of them one cozy umbrella name: a{' '}
          <MathSymbol symbolId="tensor" label="tensor" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Click through <strong className="text-[#E6EBF5]">0D → 4D</strong> on the right and slide the axis sizes. Watch how each extra dimension simply wraps copies of the previous box!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A photo recognizer doesn’t look at one picture at a time. It feeds a <span className="font-mono">4D tensor</span> shaped <span className="font-mono">(Batch × Height × Width × 3 RGB)</span>—for instance <span className="font-mono">(32 × 224 × 224 × 3)</span> = 4.8 million brightness numbers in one neat package.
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
          naiveWay="Trying to visualize a 4D or 5D cube as a weird sci-fi geometric shape in your head."
          whyItBreaks="Humans can’t picture 5 spatial axes—and nobody in AI does! Engineers simply picture nested lists: a batch of folders, each containing color sheets of rows and columns."
          laterTopics="Tracking tensor shapes eliminates 90% of bugs when feeding text batches, video clips, or photo albums through Phase 8 neural layers."
        />
      </section>

      <PredictChallenge
        lessonId={15}
        prompt="Suppose you feed a batch of 10 tiny grayscale photos, each 8 pixels tall × 8 pixels wide (no RGB color channels), into a model. What is the tensor shape and how many total numbers does it hold?"
        contextLine="Hint: Count how many axes you need: Batch, Height, Width."
        correctId="3d-640"
        options={[
          {
            id: '2d-64',
            label: '2D shape (8 × 8) = 64 numbers',
            detail: 'Forgets the batch of 10 separate photos.',
          },
          {
            id: '3d-640',
            label: '3D shape (10 × 8 × 8) = 640 numbers',
            detail: '10 photos stacked, each an 8×8 grid.',
          },
          {
            id: '4d-1920',
            label: '4D shape (10 × 8 × 8 × 3) = 1,920 numbers',
            detail: 'Adds RGB color channels even though it is grayscale.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '3d-640';
          return {
            passed,
            headline: passed
              ? 'Spot on — 3 axes holding 640 brightness values!'
              : 'Count the axes carefully: grayscale has just 1 grid per photo.',
            explanation:
              '10 photos × 8 rows × 8 columns gives a 3D tensor of shape (10 × 8 × 8) with 10 × 64 = 640 numbers total.',
          };
        }}
        isAlreadyPassed={props.isPassed}
        onPass={props.onPass}
        onNextLesson={props.onNextLesson}
        nextLessonTitle={props.nextLessonTitle}
      />
    </>
  );

  // Small pixel grid helper for visual nesting
  const renderGrid = (accent: string, seedOffset: number) => (
    <div
      className="grid gap-0.5 p-1.5 rounded-md border"
      style={{
        gridTemplateColumns: `repeat(${Math.min(cols, 5)}, minmax(0, 1fr))`,
        borderColor: `${accent}55`,
        backgroundColor: `${accent}12`,
      }}
    >
      {Array.from({ length: Math.min(rows, 5) * Math.min(cols, 5) }).map((_, i) => {
        const val = (i * 3 + seedOffset * 2) % 9 + 1;
        return (
          <div
            key={i}
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-[3px] flex items-center justify-center font-mono text-[9px] tabular-nums"
            style={{
              backgroundColor: `${accent}${Math.min(60, 12 + val * 5).toString(16).padStart(2, '0')}`,
              color: '#F8FAFC',
            }}
          >
            {val}
          </div>
        );
      })}
    </div>
  );

  const channelColors = ['#FB7185', '#34D399', '#60A5FA', '#FBBF24'];
  const channelNames = ['R', 'G', 'B', 'A'];

  const sandbox = (
    <div className="p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Nested Box Visualizer (0D → 4D)
        </h3>
        <div className="flex items-center gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.rank}
              type="button"
              data-testid={`l15-tab-${tab.rank}d`}
              onClick={() => setRank(tab.rank)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                rank === tab.rank
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-white'
                  : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Visual Container */}
      <div className="min-h-[260px] p-5 rounded-xl bg-[#0A0E16] border border-[#1E293B] flex flex-col items-center justify-center gap-4">
        <div className="text-center">
          <p className="text-xs font-medium text-[#93C5FD]">
            {tensorRankName(rank)} · {activeTab.analogy}
          </p>
          <p className="text-[11px] text-[#64748B] mt-0.5 tabular-nums">
            Total stored numbers: <strong className="text-[#6EE7B7] font-mono">{total.toLocaleString()}</strong>
          </p>
        </div>

        {rank === 0 && (
          <div className="w-20 h-20 rounded-xl bg-[#60A5FA]/18 border-2 border-[#60A5FA] flex items-center justify-center font-mono text-2xl font-bold text-white">
            7
          </div>
        )}

        {rank === 1 && (
          <div className="flex items-center gap-1.5 p-2 rounded-xl border border-[#60A5FA]/45 bg-[#60A5FA]/10">
            {Array.from({ length: cols }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-md bg-[#60A5FA]/28 border border-[#60A5FA]/55 flex items-center justify-center font-mono text-sm text-white"
              >
                {(i * 2 + 1) % 9 + 1}
              </div>
            ))}
          </div>
        )}

        {rank === 2 && renderGrid('#60A5FA', 0)}

        {rank === 3 && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            {Array.from({ length: channels }).map((_, ch) => (
              <div key={ch} className="space-y-1 text-center">
                <span
                  className="block font-mono text-[10px] font-semibold"
                  style={{ color: channelColors[ch % channelColors.length] }}
                >
                  Channel {channelNames[ch % channelNames.length]}
                </span>
                {renderGrid(channelColors[ch % channelColors.length], ch + 1)}
              </div>
            ))}
          </div>
        )}

        {rank === 4 && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            {Array.from({ length: Math.min(batch, 3) }).map((_, bIdx) => (
              <div
                key={bIdx}
                className="p-2.5 rounded-xl border border-dashed border-[#FBBF24]/50 bg-[#FBBF24]/6 space-y-2"
              >
                <span className="block font-mono text-[10px] text-[#FCD34D] text-center">
                  Photo #{bIdx + 1} ({rows}×{cols}×{channels})
                </span>
                <div className="flex gap-1.5 items-center justify-center">
                  {Array.from({ length: channels }).map((_, ch) => (
                    <div
                      key={ch}
                      className="w-8 h-8 rounded border flex items-center justify-center font-mono text-[10px] font-semibold text-white"
                      style={{
                        borderColor: `${channelColors[ch % channelColors.length]}88`,
                        backgroundColor: `${channelColors[ch % channelColors.length]}26`,
                      }}
                    >
                      {channelNames[ch % channelNames.length]}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {batch > 3 && (
              <span className="font-mono text-xs text-[#94A3B8]">
                + {batch - 3} more photo{batch - 3 === 1 ? '' : 's'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Axis Size Controls */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        {rank >= 4 && (
          <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1">
            <div className="flex justify-between text-[#FCD34D]">
              <label htmlFor="l15-b">Batch</label>
              <span className="font-mono">{batch}</span>
            </div>
            <input
              id="l15-b"
              type="range"
              min={1}
              max={8}
              step={1}
              value={batch}
              onChange={(e) => setBatch(Number(e.target.value))}
              style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        )}
        {rank >= 2 && (
          <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1">
            <div className="flex justify-between text-[#93C5FD]">
              <label htmlFor="l15-r">Height</label>
              <span className="font-mono">{rows}</span>
            </div>
            <input
              id="l15-r"
              type="range"
              min={2}
              max={5}
              step={1}
              value={rows}
              onChange={(e) => setRows(Number(e.target.value))}
              style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        )}
        {rank >= 1 && (
          <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1">
            <div className="flex justify-between text-[#93C5FD]">
              <label htmlFor="l15-c">Width</label>
              <span className="font-mono">{cols}</span>
            </div>
            <input
              id="l15-c"
              type="range"
              min={2}
              max={5}
              step={1}
              value={cols}
              onChange={(e) => setCols(Number(e.target.value))}
              style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        )}
        {rank >= 3 && (
          <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1">
            <div className="flex justify-between text-[#6EE7B7]">
              <label htmlFor="l15-ch">Channels</label>
              <span className="font-mono">{channels}</span>
            </div>
            <input
              id="l15-ch"
              type="range"
              min={1}
              max={4}
              step={1}
              value={channels}
              onChange={(e) => setChannels(Number(e.target.value))}
              style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        )}
      </div>

      <ShapeBadge
        tokens={[
          {
            label: 'Tensor',
            dims: rank === 0 ? [1] : shape,
            role: 'input',
          },
        ]}
        result={{ label: 'values', dims: [total], role: 'output' }}
        caption={`${rank}D rank · multiply axis sizes to get total elements`}
      />
    </div>
  );

  return { narrative, sandbox };
}
