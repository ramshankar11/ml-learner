import { useState } from 'react';
import { cosineSim } from '../../math/phase8Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

interface WordVec {
  word: string;
  group: string;
  vec: [number, number]; // [animal-ness, vehicle-ness]
  oneHot: [number, number, number, number];
  color: string;
}

const WORDS: WordVec[] = [
  { word: 'Cat', group: 'Pet', vec: [0.92, 0.14], oneHot: [1, 0, 0, 0], color: '#34D399' },
  { word: 'Dog', group: 'Pet', vec: [0.85, 0.25], oneHot: [0, 1, 0, 0], color: '#60A5FA' },
  { word: 'Car', group: 'Vehicle', vec: [0.15, 0.94], oneHot: [0, 0, 1, 0], color: '#FBBF24' },
  { word: 'Bus', group: 'Vehicle', vec: [0.22, 0.88], oneHot: [0, 0, 0, 1], color: '#FB7185' },
];

export function useLesson52Content(props: Phase1LessonProps) {
  const [idxA, setIdxA] = useState(0); // Cat
  const [idxB, setIdxB] = useState(1); // Dog
  const [mode, setMode] = useState<'embed' | 'onehot'>('embed');

  const a = WORDS[idxA];
  const b = WORDS[idxB];
  const sim = mode === 'embed' ? cosineSim(a.vec, b.vec) : cosineSim(a.oneHot, b.oneHot);

  const toX = (x: number) => 56 + x * 310;
  const toY = (y: number) => 204 - y * 168;

  const unfoldSteps = [
    {
      label: mode === 'embed' ? 'Dense embedding coordinates encode shared meaning' : 'One-hot vectors sit at rigid 90° corners',
      latex: mode === 'embed'
        ? `\\text{${a.word}}=[${a.vec[0].toFixed(2)}, ${a.vec[1].toFixed(2)}], \\quad \\text{${b.word}}=[${b.vec[0].toFixed(2)}, ${b.vec[1].toFixed(2)}]`
        : `\\text{${a.word}}=[${a.oneHot.join(',')}], \\quad \\text{${b.word}}=[${b.oneHot.join(',')}]`,
      explanation:
        mode === 'embed'
          ? 'Cat & Dog point almost the same way (high similarity!), while Cat & Car sit far apart!'
          : 'With one-hot, Cat and Dog share zero overlapping slots—cosine similarity collapses to exact 0.00 just like Cat and Car!',
      symbols: ['embedding', 'cosine'],
    },
    {
      label: 'Cosine similarity between selected pair',
      latex: `\\cos(\\text{${a.word}}, \\text{${b.word}}) = \\textcolor{#34D399}{${sim.toFixed(2)}}`,
      explanation: 'Flip between Dense Embeddings and One-Hot above to watch similarity between Cat and Dog jump from 0.00 to 0.99!',
      symbols: ['embedding', 'cosine'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Computers only understand numbers—never raw words like “Cat” or “Bus.” Yet assigning lazy IDs like <span className="font-mono">Cat = 1, Dog = 2, Car = 3</span> invents a fake ordering (“is a Dog literally halfway between a Cat and a Car?”). <strong>One-hot encoding</strong> gives every word its own isolated switch (<span className="font-mono">[1,0,0,0]</span>), removing fake order yet treating “Cat” and “Dog” as totally unrelated strangers!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="embedding" label="Dense Embeddings" /> solve both problems beautifully: each word gets a compact list of learned map coordinates where <strong>similar meanings automatically sit near each other</strong>—so angle measurements (Cosine Similarity, Lesson 11) immediately recognize that Cat ≈ Dog and Car ≈ Bus!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Select <strong>Cat</strong> and <strong>Dog</strong>, then toggle between <strong>Dense Embeddings</strong> and <strong>One-Hot</strong>! Watch their cosine similarity leap from <strong>0.00</strong> (strangers!) to <strong>0.99</strong> (neighbors!). Then compare <strong>Cat</strong> vs. <strong>Car</strong>.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every modern search engine, music recommender, and LLM starts by converting text tokens, songs, or user IDs into dense embeddings so related concepts cluster naturally in vector space.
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
          naiveWay="Numbering categories 1, 2, 3, 4 or leaving them as 50,000-slot one-hot checklists."
          whyItBreaks="Arbitrary integers invent fake math relationships (1 + 2 = 3), while huge one-hot tables waste memory and give zero clue which words share similar meaning."
          laterTopics="Feeds directly into Dense Matrix Layers (Lesson 53) and every semantic search system."
        />
      </section>

      <PredictChallenge
        lessonId={52}
        prompt="Why do Dense Embeddings outperform One-Hot vectors for words like 'Cat', 'Dog', and 'Kitten'?"
        contextLine="Hint: Compare cos(Cat, Dog) in both lab modes!"
        correctId="near"
        options={[
          { id: 'near', label: 'Similar meanings sit close together (cos ≈ 1) in compact coordinates', detail: 'Models can immediately generalize from "Cat" to "Kitten"!' },
          { id: 'order', label: 'They sort words strictly in alphabetical order A to Z', detail: 'Alphabetical order has zero relationship to meaning.' },
          { id: 'bigger', label: 'They always use 10× more empty zeros than one-hot', detail: 'Dense embeddings are dramatically SMALLER and richer than one-hot.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'near';
          return {
            passed,
            headline: passed
              ? 'Yes — dense geometry lets models treat related words as neighbors!'
              : 'Flip to One-Hot in the lab: Cat and Dog sit at 90° (similarity 0.00)!',
            explanation:
              'Learned embeddings pack rich meaning traits (pet? vehicle? size?) into compact vectors so math knows Cat is closer to Dog than to Bus.',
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
          One-Hot vs. Dense Embedding Map
        </h3>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('embed')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              mode === 'embed' ? 'bg-[#34D399]/18 border-[#34D399]/50 text-[#6EE7B7]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            Dense Embeddings
          </button>
          <button
            type="button"
            onClick={() => setMode('onehot')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              mode === 'onehot' ? 'bg-[#FB7185]/18 border-[#FB7185]/50 text-[#FDA4AF]' : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            One-Hot
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        {mode === 'embed' ? (
          <svg viewBox="0 0 420 226" className="w-full h-[218px] block">
            <line x1="56" y1="204" x2="380" y2="204" stroke="#334155" strokeWidth="1.2" />
            <line x1="56" y1="28" x2="56" y2="204" stroke="#334155" strokeWidth="1.2" />
            <text x="200" y="220" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Animal trait →</text>
            <text x="12" y="122" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace" transform="rotate(-90 12 122)">Vehicle trait →</text>

            {/* Vectors from origin */}
            {WORDS.map((w, i) => {
              const selected = i === idxA || i === idxB;
              return (
                <g key={w.word}>
                  <line
                    x1={toX(0)}
                    y1={toY(0)}
                    x2={toX(w.vec[0])}
                    y2={toY(w.vec[1])}
                    stroke={w.color}
                    strokeWidth={selected ? 2.8 : 1.3}
                    strokeOpacity={selected ? 1 : 0.35}
                  />
                  <circle
                    cx={toX(w.vec[0])}
                    cy={toY(w.vec[1])}
                    r={selected ? 6.5 : 4.5}
                    fill={w.color}
                    stroke="#0A0E16"
                    strokeWidth="1.5"
                  />
                  <text
                    x={toX(w.vec[0]) + (i === 0 ? 10 : i === 1 ? -10 : i === 2 ? -10 : 10)}
                    y={toY(w.vec[1]) + (i === 0 ? 6 : i === 1 ? -9 : i === 2 ? 3 : 5)}
                    textAnchor={i === 1 || i === 2 ? 'end' : 'start'}
                    fill={selected ? '#F8FAFC' : '#94A3B8'}
                    fontSize="11"
                    fontWeight={selected ? 600 : 400}
                    fontFamily="DM Sans, sans-serif"
                  >
                    {w.word}
                  </text>
                </g>
              );
            })}

            <rect x="210" y="10" width="194" height="24" rx="5" fill="rgba(10,14,22,0.88)" />
            <text x="218" y="26" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
              cos({a.word},{b.word}) = {sim.toFixed(2)}
            </text>
          </svg>
        ) : (
          <div className="h-[218px] flex flex-col justify-center space-y-3 px-2 font-mono text-xs">
            {WORDS.map((w, i) => {
              const sel = i === idxA || i === idxB;
              return (
                <div key={w.word} className={`flex items-center justify-between p-2 rounded-lg border ${sel ? 'bg-[#161E2E] border-[#60A5FA]/50' : 'bg-[#0D131F] border-[#1E293B]'}`}>
                  <span style={{ color: w.color }} className="w-12 font-semibold">{w.word}</span>
                  <div className="flex gap-2">
                    {w.oneHot.map((bit, j) => (
                      <span
                        key={j}
                        className={`w-7 h-7 rounded flex items-center justify-center ${
                          bit === 1 ? 'bg-[#34D399]/25 text-[#6EE7B7] border border-[#34D399]/50' : 'bg-[#0A0E16] text-[#475569] border border-[#1E293B]'
                        }`}
                      >
                        {bit}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
            <p className="text-center text-[#FDA4AF] text-[11px]">
              cos({a.word}, {b.word}) = {sim.toFixed(2)} — zero shared overlap!
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="space-y-1.5">
          <div className="text-[#94A3B8]">Compare word A</div>
          <div className="flex flex-wrap gap-1.5">
            {WORDS.map((w, i) => (
              <button
                key={`a-${w.word}`}
                type="button"
                onClick={() => setIdxA(i)}
                className={`px-2.5 py-1 rounded-md border ${
                  idxA === i ? 'bg-[#60A5FA]/20 border-[#60A5FA]/60 text-white' : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8]'
                }`}
              >
                {w.word}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="text-[#94A3B8]">with word B</div>
          <div className="flex flex-wrap gap-1.5">
            {WORDS.map((w, i) => (
              <button
                key={`b-${w.word}`}
                type="button"
                onClick={() => setIdxB(i)}
                className={`px-2.5 py-1 rounded-md border ${
                  idxB === i ? 'bg-[#34D399]/20 border-[#34D399]/60 text-white' : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8]'
                }`}
              >
                {w.word}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'token ID', dims: [1], role: 'input' }]}
        operator="lookup"
        result={{ label: 'embedding', dims: [mode === 'embed' ? 2 : 4], role: 'output' }}
        caption="In real AI models, vectors use 256–4,096 compact meaning dimensions"
      />
    </div>
  );

  return { narrative, sandbox };
}
