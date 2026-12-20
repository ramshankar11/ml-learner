import { useState } from 'react';
import { mutualInfoFromJoint } from '../../math/phase6Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson39Content(props: Phase1LessonProps) {
  const [linkStrength, setLinkStrength] = useState(80); // 0 = totally independent, 100 = perfect lockstep

  // Symmetric 2x2 joint table: Clouds vs Rain
  const s = linkStrength / 100;
  const diag = 0.25 + 0.25 * s;
  const off = 0.25 - 0.25 * s;
  const joint = [
    [diag, off],
    [off, diag],
  ];
  const res = mutualInfoFromJoint(joint);

  const unfoldSteps = [
    {
      label: 'Compare confusion alone vs. confusion together',
      latex: `H(X) = ${formatNum(res.hx, 2)}, \\quad H(Y) = ${formatNum(res.hy, 2)}, \\quad H(X, Y) = ${formatNum(res.hxy, 2)} \\text{ bits}`,
      explanation: 'If X and Y are independent, their total joint confusion simply equals H(X) + H(Y) = 2.00 bits!',
      symbols: ['entropy', 'mutualInfo'],
    },
    {
      label: 'Mutual Information = overlap of shared clues',
      latex: `I(X; Y) = H(X) + H(Y) - H(X, Y) = \\textcolor{#34D399}{${formatNum(res.mi, 3)} \\text{ bits}}`,
      explanation: 'When I = 1.00 bit, knowing “cloudy?” eliminates 100% of your uncertainty about “rain?”!',
      symbols: ['mutualInfo'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Back in Lesson 31, we spotted a sneaky flaw in straight-line correlation: if points form a clean <strong>U-shape</strong> (<span className="font-mono">y = x²</span>), knowing <span className="font-mono">x</span> determines <span className="font-mono">y</span> 100%, yet correlation still scores <span className="font-mono">r = 0</span> because the curve isn’t a straight ramp!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="mutualInfo" label="Mutual Information I(X; Y)" /> asks a deeper question using entropy: <strong>“How many bits of confusion about Y vanish the instant you tell me X?”</strong> It’s called <em>mutual</em> because it’s completely two-way symmetric (<span className="font-mono">I(X; Y) = I(Y; X)</span>): learning X trims the exact same uncertainty from Y as learning Y trims from X—catching straight lines, U-curves, clusters, and arbitrary rule tables alike.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#6EE7B7]">clue strength</strong> from <span className="font-mono">0%</span> (all four squares equal 25%, pure coincidence) up to <span className="font-mono">100%</span> (diagonal hits 50% each—seeing clouds tells you rain with 100% certainty!). Watch the overlapping Venn diagram merge smoothly!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Feature selection tools compute Mutual Information to rank which spreadsheet columns actually help predict customer churn—even when the relationship bends in weird nonlinear ways that plain correlation overlooks!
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
          naiveWay="Filtering out ML features solely using straight-line Pearson correlation r."
          whyItBreaks="Any curvy, circular, or threshold clue gets wrongly deleted even when it predicts the target accurately."
          laterTopics="Connects entropy directly to feature ranking, decision splits, and information gain in Phase 7."
        />
      </section>

      <PredictChallenge
        lessonId={39}
        prompt="Suppose two coin flips X and Y are completely independent (knowing X tells you zero about Y). What is their Mutual Information I(X; Y)?"
        contextLine="Hint: How many bits of confusion about Y disappear when you learn X?"
        correctId="zero"
        options={[
          { id: 'zero', label: '0.00 bits — zero shared clues!', detail: 'Every square equals 25%, so H(X,Y) = H(X) + H(Y).' },
          { id: 'half', label: '0.50 bits — halfway between 0 and 1', detail: 'Halfway only happens when X gives a partial clue.' },
          { id: 'one', label: '1.00 bit — maximum overlap', detail: '1.00 bit means X predicts Y with 100% certainty!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'zero';
          return {
            passed,
            headline: passed
              ? 'Yes — independent variables share 0 bits of information!'
              : 'Slide clue strength to 0% in the lab to watch the Venn circles separate.',
            explanation:
              'When X and Y are independent, H(X, Y) = H(X) + H(Y), leaving an overlap of exactly 0.00 bits.',
          };
        }}
        isAlreadyPassed={props.isPassed}
        onPass={props.onPass}
        onNextLesson={props.onNextLesson}
        nextLessonTitle={props.nextLessonTitle}
      />
    </>
  );

  const vennShift = 44 - (res.mi / 1) * 38; // circles merge completely at MI = 1

  const sandbox = (
    <div className="p-5 space-y-4">
      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
        Shared Clues & Joint Table Lab
      </h3>

      {/* Venn overlap diagram */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3">
        <svg viewBox="0 0 380 128" className="w-full h-[126px] block">
          <circle cx={190 - vennShift} cy={64} r={50} fill="#60A5FA" fillOpacity="0.28" stroke="#60A5FA" strokeWidth="2" />
          <circle cx={190 + vennShift} cy={64} r={50} fill="#FBBF24" fillOpacity="0.28" stroke="#FBBF24" strokeWidth="2" />
          <text x={190 - vennShift - 26} y={68} textAnchor="middle" fill="#93C5FD" fontSize="11.5" fontWeight="600" fontFamily="DM Sans, sans-serif">X</text>
          <text x={190 + vennShift + 26} y={68} textAnchor="middle" fill="#FCD34D" fontSize="11.5" fontWeight="600" fontFamily="DM Sans, sans-serif">Y</text>
          {res.mi > 0.05 && (
            <text x="190" y="68" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              {res.mi.toFixed(2)}b
            </text>
          )}
        </svg>

        {/* 2x2 Joint Probability Table */}
        <div className="grid grid-cols-3 gap-1.5 text-xs font-mono text-center">
          <div />
          <div className="text-[#FCD34D] py-1">Rain</div>
          <div className="text-[#FCD34D] py-1">Dry</div>

          <div className="text-[#93C5FD] flex items-center justify-end pr-2">Cloudy</div>
          <div className="rounded-lg bg-[#34D399]/20 border border-[#34D399]/40 py-2.5 text-white">
            {Math.round(diag * 100)}%
          </div>
          <div className="rounded-lg bg-[#161E2E] border border-[#243249] py-2.5 text-[#94A3B8]">
            {Math.round(off * 100)}%
          </div>

          <div className="text-[#93C5FD] flex items-center justify-end pr-2">Sunny</div>
          <div className="rounded-lg bg-[#161E2E] border border-[#243249] py-2.5 text-[#94A3B8]">
            {Math.round(off * 100)}%
          </div>
          <div className="rounded-lg bg-[#34D399]/20 border border-[#34D399]/40 py-2.5 text-white">
            {Math.round(diag * 100)}%
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l39-link" className="text-[#6EE7B7] font-medium">Clue link strength (Clouds ↔ Rain)</label>
          <span className="font-mono text-white">{linkStrength}%</span>
        </div>
        <input
          id="l39-link"
          type="range"
          min={0}
          max={100}
          step={5}
          value={linkStrength}
          onChange={(e) => setLinkStrength(Number(e.target.value))}
          style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: 'joint 2×2', dims: [2, 2], role: 'input' }]}
        operator="I(X;Y)"
        result={{ label: `${formatNum(res.mi, 2)} bits`, dims: [1], role: 'output' }}
        caption="Works on straight lines AND curvy nonlinear rules alike"
      />
    </div>
  );

  return { narrative, sandbox };
}
