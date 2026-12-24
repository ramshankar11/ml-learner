import { useState } from 'react';
import { kMeansStep, knnPredict, type Point2D } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const CLUSTER_PTS: Point2D[] = [
  { x: 1.2, y: 1.5 }, { x: 1.8, y: 2.1 }, { x: 2.1, y: 1.1 }, { x: 1.5, y: 2.4 },
  { x: 6.2, y: 6.0 }, { x: 6.8, y: 5.5 }, { x: 7.3, y: 6.6 }, { x: 6.5, y: 6.9 },
  { x: 2.2, y: 6.2 }, { x: 2.9, y: 6.7 }, { x: 1.8, y: 7.0 }, { x: 2.6, y: 5.7 },
];

const LABELED_PTS: Array<Point2D & { cls: 0 | 1 }> = [
  { x: 2.0, y: 2.0, cls: 0 }, { x: 2.8, y: 3.1, cls: 0 }, { x: 3.2, y: 2.1, cls: 0 },
  { x: 3.9, y: 3.8, cls: 0 }, { x: 5.1, y: 4.5, cls: 1 }, { x: 5.9, y: 3.9, cls: 1 },
  { x: 6.3, y: 5.5, cls: 1 }, { x: 7.0, y: 4.8, cls: 1 }, { x: 4.4, y: 4.9, cls: 1 },
];

const INIT_CENTROIDS: Point2D[] = [
  { x: 4.0, y: 2.0 },
  { x: 4.2, y: 4.4 },
  { x: 4.8, y: 6.8 },
];

const COLORS = ['#60A5FA', '#34D399', '#FBBF24'];

export function useLesson50Content(props: Phase1LessonProps) {
  const [mode, setMode] = useState<'kmeans' | 'knn'>('kmeans');
  const [centroids, setCentroids] = useState<Point2D[]>(INIT_CENTROIDS);
  const [iter, setIter] = useState(0);
  const [k, setK] = useState(3);

  const km = kMeansStep(CLUSTER_PTS, centroids);
  const query: Point2D = { x: 4.1, y: 4.1 };
  const vote = knnPredict(LABELED_PTS, query, k);

  const toX = (x: number) => 26 + (x / 8.5) * 368;
  const toY = (y: number) => 210 - (y / 8.0) * 182;

  const unfoldSteps = [
    {
      label: mode === 'kmeans' ? 'K-Means alternates 2 tiny steps until pins stop moving' : 'k-NN skips training — polls the k nearest neighbors',
      latex: mode === 'kmeans'
        ? `\\text{Step ${iter}}: \\text{assign nearest pin } \\rightarrow \\text{ move pin to group mean}`
        : `k = \\textcolor{#FBBF24}{${k}} \\Rightarrow \\textcolor{#60A5FA}{${vote.votes0}\\text{ Blue}} \\text{ vs } \\textcolor{#34D399}{${vote.votes1}\\text{ Green}} \\rightarrow \\text{${vote.cls === 1 ? 'Green' : 'Blue'}}`,
      explanation: mode === 'kmeans'
        ? 'Click “Step Centroids” to watch each diamond slide straight to the center of its colored cluster!'
        : 'Also remember Naive Bayes (multiplying clue probabilities via Lesson 32) and Decision Trees (playing 20 Questions via Lesson 37 entropy drop)!',
      symbols: ['clustering', 'bayes', 'entropy'],
    },
    {
      label: 'Classic instincts vs. deep neural networks',
      latex: `\\text{Distance (L2)} \\quad \\text{vs.} \\quad \\text{Odds (Bayes)} \\quad \\text{vs.} \\quad \\text{Splits (Entropy)}`,
      explanation: 'On clean spreadsheets, Decision Trees & ensembles often rival or beat huge neural nets at a fraction of the compute cost.',
      symbols: ['clustering', 'norm'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Before neural networks stole the spotlight, four crystal-clear instincts solved most real-world ML tasks—and still run behind the scenes everywhere today:
        </p>
        <ul className="text-[14px] leading-relaxed text-[#CBD5E1] space-y-1.5 list-disc pl-5">
          <li><strong>K-Means</strong> (unsupervised): Drop K pins onto unlabeled dots, assign each dot to its nearest pin, move each pin to its group’s average—repeat!</li>
          <li><strong>k-NN</strong> (distance voting): Predict a new dot’s label simply by asking its <em>k</em> closest neighbors to vote.</li>
          <li><strong>Naive Bayes</strong> (Lesson 32 odds): Multiply word-clue probabilities together to score spam vs. ham blazingly fast.</li>
          <li><strong>Decision Trees</strong> (Lesson 37 entropy): Ask whichever yes/no question shrinks group confusion fastest—like smart 20 Questions!</li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          In <MathSymbol symbolId="clustering" label="K-Means mode" />, click <strong>Step Centroids</strong> twice to watch the 3 diamond pins walk cleanly into the exact heart of all 3 clusters! Then flip to <strong>k-NN mode</strong> and slide <strong>k</strong> from 1 to 7 to watch the neighborhood vote flip!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Banks run boosted Decision Trees on loan spreadsheets, e-commerce apps run K-Means to segment customer habits, and fast email filters still use Naive Bayes as their lightning-fast first pass.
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
          naiveWay="Throwing a giant 100-million-parameter neural network at every tiny 500-row spreadsheet."
          whyItBreaks="Classical models may train faster or generalize better on small tabular datasets. Interpretability and overfitting depend on the model, data, and settings."
          laterTopics="Completes Phase 7! Sets the exact stage for Phase 8: Neural Bricks (Lessons 51–56)."
        />
      </section>

      <PredictChallenge
        lessonId={50}
        prompt="Which of these four classic algorithms works WITHOUT any labeled training answers (unsupervised)?"
        contextLine="Hint: Which one simply discovers natural groups inside raw unlabeled dots?"
        correctId="kmeans"
        options={[
          { id: 'kmeans', label: 'K-Means — groups unlabeled points around K moving average pins', detail: 'Needs zero class labels—discovers structure automatically!' },
          { id: 'knn', label: 'k-NN — polls k closest labeled neighbors', detail: 'Needs labeled neighbor dots in order to cast a vote.' },
          { id: 'tree', label: 'Decision Tree — splits groups to drop label entropy', detail: 'Needs target labels to measure how pure each branch becomes.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'kmeans';
          return {
            passed,
            headline: passed
              ? 'Spot on — K-Means discovers clusters straight from raw coordinates with no labels!'
              : 'Remember: k-NN, Naive Bayes, and Decision Trees all rely on labeled training examples.',
            explanation:
              'Unlabeled clustering is called unsupervised learning—ideal for customer segmentation, topic discovery, and anomaly grouping.',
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
          Classic Instincts Lab (K-Means & k-NN)
        </h3>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('kmeans')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              mode === 'kmeans' ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            K-Means
          </button>
          <button
            type="button"
            onClick={() => setMode('knn')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              mode === 'knn' ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            k-NN Vote
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 226" className="w-full h-[222px] block">
          <line x1="26" y1="210" x2="394" y2="210" stroke="#1E293B" strokeWidth="1" />
          <line x1="26" y1="28" x2="26" y2="210" stroke="#1E293B" strokeWidth="1" />

          {mode === 'kmeans' ? (
            <>
              {CLUSTER_PTS.map((p, idx) => {
                const c = centroids[km.assignments[idx]];
                return (
                  <g key={`km-${idx}`}>
                    <line
                      x1={toX(p.x)}
                      y1={toY(p.y)}
                      x2={toX(c.x)}
                      y2={toY(c.y)}
                      stroke={COLORS[km.assignments[idx]]}
                      strokeOpacity="0.28"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={toX(p.x)}
                      cy={toY(p.y)}
                      r={5}
                      fill={COLORS[km.assignments[idx]]}
                      stroke="#0A0E16"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}
              {centroids.map((c, idx) => (
                <polygon
                  key={`cent-${idx}`}
                  points={`${toX(c.x)},${toY(c.y) - 9} ${toX(c.x) + 9},${toY(c.y)} ${toX(c.x)},${toY(c.y) + 9} ${toX(c.x) - 9},${toY(c.y)}`}
                  fill={COLORS[idx]}
                  stroke="#F8FAFC"
                  strokeWidth="2"
                />
              ))}
            </>
          ) : (
            <>
              {/* Lines from query to k nearest */}
              {vote.neighbors.map((nb, idx) => (
                <line
                  key={`nb-${idx}`}
                  x1={toX(query.x)}
                  y1={toY(query.y)}
                  x2={toX(nb.x)}
                  y2={toY(nb.y)}
                  stroke={nb.cls === 1 ? '#34D399' : '#60A5FA'}
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                />
              ))}
              {LABELED_PTS.map((p, idx) => (
                <circle
                  key={`lp-${idx}`}
                  cx={toX(p.x)}
                  cy={toY(p.y)}
                  r={5.5}
                  fill={p.cls === 1 ? '#34D399' : '#60A5FA'}
                  stroke="#0A0E16"
                  strokeWidth="1.3"
                />
              ))}
              {/* Query star */}
              <circle
                cx={toX(query.x)}
                cy={toY(query.y)}
                r={8}
                fill={vote.cls === 1 ? '#34D399' : '#60A5FA'}
                stroke="#F8FAFC"
                strokeWidth="2.4"
              />
              <text x={toX(query.x) + 12} y={toY(query.y) + 4} fill="#F8FAFC" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                Query → {vote.cls === 1 ? 'Green' : 'Blue'} ({vote.votes1}:{vote.votes0})
              </text>
            </>
          )}
        </svg>
      </div>

      {mode === 'kmeans' ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCentroids(km.nextCentroids);
              setIter((n) => n + 1);
            }}
            className="flex-1 py-2 px-3 rounded-lg text-xs font-medium bg-[#34D399]/18 border border-[#34D399]/50 text-[#6EE7B7] hover:bg-[#34D399]/28 transition-colors"
          >
            Step Centroids → (iteration {iter})
          </button>
          <button
            type="button"
            onClick={() => {
              setCentroids(INIT_CENTROIDS);
              setIter(0);
            }}
            className="py-2 px-3 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white transition-colors"
          >
            Reset
          </button>
        </div>
      ) : (
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
          <div className="flex justify-between">
            <label htmlFor="l50-k" className="text-[#FCD34D] font-medium">Number of nearest neighbors (k)</label>
            <span className="font-mono text-white">k = {k}</span>
          </div>
          <input
            id="l50-k"
            type="range"
            min={1}
            max={7}
            step={2}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      )}

      <ShapeBadge
        tokens={[{ label: 'points', dims: mode === 'kmeans' ? [12, 2] : [9, 2], role: 'input' }]}
        operator={mode === 'kmeans' ? 'K=3' : `k=${k}`}
        result={{ label: mode === 'kmeans' ? 'clusters' : vote.cls === 1 ? 'Green' : 'Blue', dims: [mode === 'kmeans' ? 3 : 1], role: 'output' }}
        caption="Contrast: distance grouping vs. Naive Bayes odds vs. Entropy splits"
      />
    </div>
  );

  return { narrative, sandbox };
}
