import { useState } from 'react';
import { projectionVariance, type Point2D } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

// Tilted elliptical point cloud centered at origin (true PC1 ≈ 33°)
const CLOUD: Point2D[] = [
  { x: -3.1, y: -1.9 },
  { x: -2.4, y: -1.1 },
  { x: -1.9, y: -1.5 },
  { x: -1.2, y: -0.5 },
  { x: -0.8, y: -0.9 },
  { x: -0.2, y: 0.2 },
  { x: 0.3, y: -0.1 },
  { x: 0.9, y: 0.7 },
  { x: 1.4, y: 0.5 },
  { x: 1.9, y: 1.5 },
  { x: 2.5, y: 1.2 },
  { x: 3.1, y: 2.1 },
];

export function useLesson49Content(props: Phase1LessonProps) {
  const [angleDeg, setAngleDeg] = useState(0);
  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);

  const info = projectionVariance(CLOUD, rad);
  const keptPct = info.explainedRatio * 100;

  const toX = (x: number) => 210 + x * 44;
  const toY = (y: number) => 118 - y * 44;

  const unfoldSteps = [
    {
      label: 'Project every 2D point onto your tilted camera axis u',
      latex: `\\text{shadow}_i = u \\cdot x_i, \\qquad u = [\\cos(${angleDeg}^\\circ),\\, \\sin(${angleDeg}^\\circ)]`,
      explanation: 'Dropping perpendicular shadows squashes 2 columns into 1 summary coordinate per dot!',
      symbols: ['pca', 'dot'],
    },
    {
      label: 'Fraction of original spread (information) preserved',
      latex: `\\frac{\\text{Var}(u^\\top X)}{\\text{Total Var}} = \\textcolor{#34D399}{${keptPct.toFixed(1)}\\%}`,
      explanation: 'Rotate until that hits ~97% (around 33°)—you just discovered PC1, the main eigenvector of the covariance matrix!',
      symbols: ['pca', 'eigenvector'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine holding a pencil inside a sunlit room and casting its shadow onto a wall. Hold it broadside and the shadow captures the pencil’s full length; point it head-on and the shadow shrinks to a useless dot!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="pca" label="Principal Component Analysis (PCA)" /> spins a camera angle around your data cloud to find the <strong>single direction that keeps the widest shadow spread</strong> (variance)—directly using the covariance matrix’s eigenvectors from Lesson 19! That lets you shrink 100 overlapping columns down to just 2 or 3 crisp summary numbers while keeping nearly all the information.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Rotate <strong className="text-[#FCD34D]">Camera angle (θ)</strong> from <strong>0°</strong> to <strong>33°</strong> to align straight through the cloud (watching explained spread jump near <strong>97%</strong> and tiny coral drop lines shrink flat!)—then spin to <strong>123°</strong> to see information crash below 4%!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Visualizing 1,000-dimensional word embeddings in a 2D scatter chart, compressing noisy sensor arrays, and removing correlated duplicate features all rely on PCA.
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
          naiveWay="Simply deleting half your spreadsheet columns at random to save space."
          whyItBreaks="Randomly dropping columns throws away unique clues—while PCA blends correlated columns along their widest variance axes first."
          laterTopics="Unites Phase 2 (Dot Product & Projections), Phase 3 (Eigenvectors), and Phase 5 (Variance & Correlation)."
        />
      </section>

      <PredictChallenge
        lessonId={49}
        prompt="Which camera axis does PCA pick as Principal Component 1 (PC1)?"
        contextLine="Hint: Maximize the spread of projected dots—equivalently minimizing the coral drop distances!"
        correctId="max"
        options={[
          { id: 'max', label: 'The direction that maximizes variance (widest spread) along the projected shadow', detail: 'Minimizes reconstruction error at the exact same angle!' },
          { id: 'min', label: 'The direction where all dots collapse tightly onto one point', detail: 'That loses the most information—the last tiny PC axis.' },
          { id: 'zero', label: 'Always strictly the vertical y-axis regardless of data tilt', detail: 'PCA rotates freely to follow the cloud’s true diagonal stretch.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'max';
          return {
            passed,
            headline: passed
              ? 'Yes — widest shadow = PC1, the top eigenvector of the covariance matrix!'
              : 'Sweep the slider to 33° and 123° in the lab to watch information kept jump from 97% down to 3%.',
            explanation:
              'Preserving maximum variance and minimizing perpendicular drop-line error are mathematically the exact same winning direction!',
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
          Rotatable Shadow & PCA Axis Lab
        </h3>
        <button
          type="button"
          onClick={() => setAngleDeg(33)}
          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#34D399]/18 border border-[#34D399]/50 text-[#6EE7B7] hover:bg-[#34D399]/28 transition-colors"
        >
          Snap to PC1 (33°)
        </button>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 236" className="w-full h-[230px] block">
          <line x1="20" y1="118" x2="400" y2="118" stroke="#1E293B" strokeWidth="1" />
          <line x1="210" y1="16" x2="210" y2="220" stroke="#1E293B" strokeWidth="1" />

          {/* Tilted projection axis line */}
          <line
            x1={toX(-ux * 4.2)}
            y1={toY(-uy * 4.2)}
            x2={toX(ux * 4.2)}
            y2={toY(uy * 4.2)}
            stroke="#FBBF24"
            strokeWidth="2.4"
          />

          {/* Drop lines + shadows */}
          {CLOUD.map((p, idx) => {
            const proj = p.x * ux + p.y * uy;
            const px = proj * ux;
            const py = proj * uy;
            return (
              <g key={`pc-${idx}`}>
                <line
                  x1={toX(p.x)}
                  y1={toY(p.y)}
                  x2={toX(px)}
                  y2={toY(py)}
                  stroke="#FB7185"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle cx={toX(px)} cy={toY(py)} r={3.5} fill="#34D399" />
                <circle cx={toX(p.x)} cy={toY(p.y)} r={4.5} fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.2" />
              </g>
            );
          })}

          <rect x="12" y="8" width="224" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="20" y="23" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Spread kept: <tspan fill="#6EE7B7">{keptPct.toFixed(1)}%</tspan> · θ = {angleDeg}°
          </text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l49-ang" className="text-[#FCD34D] font-medium">Projection axis angle (θ)</label>
          <span className="font-mono text-white">{angleDeg}°</span>
        </div>
        <input
          id="l49-ang"
          type="range"
          min={0}
          max={175}
          step={1}
          value={angleDeg}
          onChange={(e) => setAngleDeg(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: 'X', dims: [12, 2], role: 'input' }]}
        operator="uᵀX"
        result={{ label: `${keptPct.toFixed(0)}% kept`, dims: [12, 1], role: 'output' }}
        caption="Blue = raw 2D · Emerald = 1D shadows · Coral = lost distance"
      />
    </div>
  );

  return { narrative, sandbox };
}
