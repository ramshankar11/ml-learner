import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import {
  D_FFN,
  D_HEAD,
  D_MODEL,
  initOutputHeadWeights,
  N_HEADS,
  runTransformerForward,
  stepTransformerOutputHead,
  TRANSFORMER_PRESETS,
  type TransformerForwardTrace,
} from '../../math/transformerMath';
import { MathSymbol } from '../engine/MathSymbol';

export interface TransformerLiveSnapshot {
  trace: TransformerForwardTrace;
  headIdx: number;
  causalMask: boolean;
  queryTokenIdx: number;
  trainStepCount: number;
}

interface TransformerLabStageProps {
  guided?: boolean;
  activeStepIdx: number;
  requestedStep: { idx: number; seq: number } | null;
  requestedTokenIdx?: number | null;
  onChangeStep: (idx: number) => void;
  onSnapshot?: (snap: TransformerLiveSnapshot) => void;
}

const STAGES = [
  { id: 0, label: '1. Tokens', shape: '[5 IDs]', termId: 'tokenization' },
  { id: 1, label: '2. Embed + Pos', shape: '[5×4]', termId: 'positionalEncoding' },
  { id: 2, label: '3. Q / K / V', shape: '[5×2]', termId: 'qkv' },
  { id: 3, label: '4. Attention', shape: '[5×5]', termId: 'selfAttention' },
  { id: 4, label: '5. Multi-Head', shape: '[5×4]', termId: 'multiHead' },
  { id: 5, label: '6. Add & Norm', shape: '[5×4]', termId: 'layerNorm' },
  { id: 6, label: '7. FFN MLP', shape: '[5×8→4]', termId: 'feedForward' },
  { id: 7, label: '8. Logits & Loss', shape: '[6 words]', termId: 'kvCache' },
] as const;

const f2 = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : '−∞');

function MatrixTable({
  title,
  rowLabels,
  colLabels,
  matrix,
  accentColor = '#93C5FD',
  highlightRow,
  onSelectRow,
}: {
  title: string;
  rowLabels: string[];
  colLabels: string[];
  matrix: number[][];
  accentColor?: string;
  highlightRow?: number;
  onSelectRow?: (idx: number) => void;
}) {
  return (
    <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3 overflow-x-auto">
      <div className="text-[11px] font-medium mb-2" style={{ color: accentColor }}>
        {title}
      </div>
      <table className="w-full text-left font-mono text-[10.5px] tabular-nums border-collapse">
        <thead>
          <tr className="text-[#64748B] border-b border-[#1E293B]">
            <th className="py-1 pr-2 font-sans font-normal">Token</th>
            {colLabels.map((c) => (
              <th key={c} className="py-1 px-1.5 text-right font-normal whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#162033]">
          {matrix.map((row, rIdx) => {
            const isHi = rIdx === highlightRow;
            return (
              <tr
                key={`${rowLabels[rIdx]}-${rIdx}`}
                onClick={() => onSelectRow?.(rIdx)}
                className={`${onSelectRow ? 'cursor-pointer' : ''} ${
                  isHi ? 'bg-[#162238]' : 'hover:bg-[#111724]'
                }`}
              >
                <td className="py-1 pr-2 font-sans font-medium text-[#E6EBF5] whitespace-nowrap">
                  {rowLabels[rIdx]}
                </td>
                {row.map((val, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-1 px-1.5 text-right ${
                      !Number.isFinite(val)
                        ? 'text-[#64748B]'
                        : val >= 0
                        ? 'text-[#6EE7B7]'
                        : 'text-[#FDA4AF]'
                    }`}
                  >
                    {f2(val)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function TransformerLabStage({
  guided,
  activeStepIdx,
  requestedStep,
  requestedTokenIdx,
  onChangeStep,
  onSnapshot,
}: TransformerLabStageProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(3); // Open directly on Self-Attention so wow-moment is immediate
  const [selectedHead, setSelectedHead] = useState<1 | 2>(1);
  const [causalMask, setCausalMask] = useState(true);
  const [attnTemp, setAttnTemp] = useState(1.0);
  const [outTemp, setOutTemp] = useState(1.0);
  const [queryTokenIdx, setQueryTokenIdx] = useState(4); // Last token ("it" / "door" / "down")
  const [outputW, setOutputW] = useState<number[][]>(() => initOutputHeadWeights());
  const [lossHistory, setLossHistory] = useState<number[]>([]);
  const [trainStepCount, setTrainStepCount] = useState(0);
  const [playing, setPlaying] = useState(false);

  const preset = TRANSFORMER_PRESETS[presetIdx];

  const trace = useMemo(
    () => runTransformerForward(preset, causalMask, attnTemp, outTemp, outputW),
    [preset, causalMask, attnTemp, outTemp, outputW]
  );

  const activeHead = selectedHead === 1 ? trace.head1 : trace.head2;

  useEffect(() => {
    if (requestedTokenIdx === null || requestedTokenIdx === undefined) return;
    setQueryTokenIdx(Math.max(0, Math.min(trace.tokens.length - 1, requestedTokenIdx)));
  }, [requestedTokenIdx, trace.tokens.length]);

  useEffect(() => {
    onSnapshot?.({
      trace,
      headIdx: selectedHead - 1,
      causalMask,
      queryTokenIdx,
      trainStepCount,
    });
  }, [trace, selectedHead, causalMask, queryTokenIdx, trainStepCount, onSnapshot]);

  // Respond to right-hand walkthrough step clicks (0..3 map across 8 stages)
  useEffect(() => {
    if (!requestedStep) return;
    setPlaying(false);
    const map = [1, 2, 3, 7];
    setStageIdx(map[requestedStep.idx] ?? 0);
  }, [requestedStep]);

  // Playback walks end-to-end through all 8 stages
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStageIdx((s) => {
        const next = (s + 1) % STAGES.length;
        onChangeStep(next <= 1 ? 0 : next === 2 ? 1 : next <= 4 ? 2 : 3);
        return next;
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, [playing, onChangeStep]);

  function handleTrainStep() {
    const { nextW } = stepTransformerOutputHead(trace, outputW, 0.45);
    setLossHistory((prev) => [...prev.slice(-19), trace.crossEntropyLoss]);
    setOutputW(nextW);
    setTrainStepCount((c) => c + 1);
    setStageIdx(7);
    onChangeStep(3);
  }

  function handleReset() {
    setPlaying(false);
    setCausalMask(true);
    setAttnTemp(1.0);
    setOutTemp(1.0);
    setOutputW(initOutputHeadWeights());
    setLossHistory([]);
    setTrainStepCount(0);
    setQueryTokenIdx(4);
    setStageIdx(3);
    onChangeStep(2);
  }

  function stepDelta(dir: -1 | 1) {
    setPlaying(false);
    setStageIdx((s) => {
      const next = (s + dir + STAGES.length) % STAGES.length;
      onChangeStep(next <= 1 ? 0 : next === 2 ? 1 : next <= 4 ? 2 : 3);
      return next;
    });
  }

  const visibleStages = guided ? STAGES : [STAGES[stageIdx]];

  return (
    <div className="p-4 sm:p-5 space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
            End-to-End Transformer Block (d={D_MODEL}, {N_HEADS} Heads, dₖ={D_HEAD}, FFN={D_FFN})
          </h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            {preset.note}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!guided && <>
          <button
            type="button"
            onClick={() => stepDelta(-1)}
            aria-label="Step backward"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#243249] text-[#CBD5E1] hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium border whitespace-nowrap transition-colors ${
              playing
                ? 'bg-[#FBBF24]/18 border-[#FBBF24]/50 text-[#FCD34D]'
                : 'bg-[#60A5FA]/15 border-[#60A5FA]/45 text-[#93C5FD] hover:text-white'
            }`}
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Walk Stages'}
          </button>
          <button
            type="button"
            onClick={() => stepDelta(1)}
            aria-label="Step forward"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#243249] text-[#CBD5E1] hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          </>}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset lab"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#243249] text-[#94A3B8] hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sentence selector + global switches */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {TRANSFORMER_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetIdx(idx);
                setOutputW(initOutputHeadWeights());
                setLossHistory([]);
                setTrainStepCount(0);
              }}
              className={`px-2.5 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${
                idx === presetIdx
                  ? 'bg-[#162238] border-[#60A5FA]/60 text-white'
                  : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8] hover:text-white'
              }`}
            >
              “{p.label}”
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#0D131F] border border-[#1E293B] text-[#CBD5E1] cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={causalMask}
            onChange={(e) => setCausalMask(e.target.checked)}
            className="accent-[#FB7185]"
          />
          <span>Causal Mask {causalMask ? 'ON (−∞)' : 'OFF'}</span>
        </label>
      </div>

      {/* 8-Stage Interactive Pipeline Flow Bar */}
      {!guided && <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="tablist" aria-label="Transformer pipeline stages">
        {STAGES.map((st) => {
          const active = st.id === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setStageIdx(st.id);
                onChangeStep(st.id <= 1 ? 0 : st.id === 2 ? 1 : st.id <= 4 ? 2 : 3);
              }}
              className={`text-left px-2.5 py-2 rounded-lg border transition-colors ${
                active
                  ? 'bg-[#162238] border-[#34D399]/70 text-white'
                  : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8] hover:text-white hover:border-[#334666]'
              }`}
            >
              <div className="text-[11.5px] font-medium whitespace-nowrap truncate">{st.label}</div>
              <div className="font-mono text-[10px] text-[#64748B] mt-0.5">{st.shape}</div>
            </button>
          );
        })}
      </div>}

      {visibleStages.map(stageMeta => (
      <div key={stageMeta.id}
        data-testid={`transformer-stage-${stageMeta.id}`}
        className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-4 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A2334] pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-sm font-semibold text-white">
              Stage {stageMeta.label}
            </span>
            <MathSymbol symbolId={stageMeta.termId} label="Plain English" />
          </div>
          <span className="font-mono text-[11px] text-[#6EE7B7]">
            Tensor shape {stageMeta.shape}
          </span>
        </div>

        {/* STAGE 0: TOKENIZATION */}
        {stageMeta.id === 0 && (
          <div className="space-y-3">
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Neural nets cannot read letters directly. We break the sentence into tokens, map each to its integer ID in the vocabulary, and prepare to pull its 4-number meaning vector.
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {trace.tokenInfos.map((info) => (
                <div
                  key={info.pos}
                  className="rounded-xl bg-[#0A0E16] border border-[#243249] p-3 text-center space-y-1"
                >
                  <div className="font-mono text-[10px] text-[#64748B]">pos {info.pos}</div>
                  <div className="font-display text-base font-semibold text-white">“{info.token}”</div>
                  <div className="font-mono text-xs text-[#93C5FD]">ID #{info.id}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STAGE 1: EMBEDDINGS + SINUSOIDAL POSITIONAL ENCODING */}
        {stageMeta.id === 1 && (
          <div className="space-y-3">
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Because Transformers read all 5 tokens in parallel, order would vanish without adding sine/cosine position waves onto each word embedding: <strong>X = E + PE</strong>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <MatrixTable
                title="1. Token Embeddings E [5×4]"
                rowLabels={trace.tokens}
                colLabels={['d₀', 'd₁', 'd₂', 'd₃']}
                matrix={trace.embeddings}
                accentColor="#60A5FA"
              />
              <MatrixTable
                title="2. Sinusoidal Positional PE [5×4]"
                rowLabels={trace.tokens.map((t, i) => `${i}: ${t}`)}
                colLabels={['sin₀', 'cos₀', 'sin₁', 'cos₁']}
                matrix={trace.posEncodings}
                accentColor="#FBBF24"
              />
            </div>
            <MatrixTable
              title="3. Combined Input Matrix X = E + PE [5×4]"
              rowLabels={trace.tokens}
              colLabels={['d₀', 'd₁', 'd₂', 'd₃']}
              matrix={trace.inputX}
              accentColor="#34D399"
            />
          </div>
        )}

        {/* STAGE 2: Q, K, V PROJECTIONS */}
        {stageMeta.id === 2 && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#CBD5E1]">
                Project <strong>X [5×4]</strong> into three specialized 2D roles per head:
              </span>
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#0A0E16] border border-[#1E293B]">
                {([1, 2] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setSelectedHead(h)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                      selectedHead === h ? 'bg-[#1E2B42] text-white' : 'text-[#94A3B8]'
                    }`}
                  >
                    Head {h}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <MatrixTable title="Q = X · W_Q (What I seek)" rowLabels={trace.tokens} colLabels={['q₀', 'q₁']} matrix={activeHead.Q} accentColor="#60A5FA" />
              <MatrixTable title="K = X · W_K (What I offer)" rowLabels={trace.tokens} colLabels={['k₀', 'k₁']} matrix={activeHead.K} accentColor="#FBBF24" />
              <MatrixTable title="V = X · W_V (What I send)" rowLabels={trace.tokens} colLabels={['v₀', 'v₁']} matrix={activeHead.V} accentColor="#34D399" />
            </div>
          </div>
        )}

        {/* STAGE 3: SCALED DOT-PRODUCT SELF-ATTENTION */}
        {stageMeta.id === 3 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#0A0E16] border border-[#1E293B]">
                {([1, 2] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setSelectedHead(h)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                      selectedHead === h ? 'bg-[#1E2B42] text-white' : 'text-[#94A3B8]'
                    }`}
                  >
                    Head {h}: {h === 1 ? 'Syntax' : 'Meaning'}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 min-w-[180px]">
                <label htmlFor="tf-attn-temp" className="text-[#94A3B8] whitespace-nowrap">Temp T={attnTemp.toFixed(1)}</label>
                <input
                  id="tf-attn-temp"
                  type="range"
                  min={0.3}
                  max={2.0}
                  step={0.1}
                  value={attnTemp}
                  onChange={(e) => setAttnTemp(Number(e.target.value))}
                  style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
                  className="w-28 atlas-slider"
                />
              </div>
            </div>

            {/* Interactive SVG attention arc diagram for clicked query token */}
            <svg viewBox="0 0 560 128" className="w-full h-auto block bg-[#0A0E16] rounded-xl border border-[#1E293B]">
              <text x="280" y="18" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif">
                Click any word below to see where its query pulls context from (Query = “{trace.tokens[queryTokenIdx]}”)
              </text>
              {trace.tokens.map((tok, j) => {
                const w = activeHead.weights[queryTokenIdx]?.[j] ?? 0;
                const x1 = 64 + queryTokenIdx * 108;
                const x2 = 64 + j * 108;
                const midX = (x1 + x2) / 2;
                const archH = Math.min(46, Math.max(14, Math.abs(x1 - x2) * 0.11));
                const isSelf = j === queryTokenIdx;
                return (
                  <g key={`arc-${j}`}>
                    {w > 0.001 && !isSelf && (
                      <path
                        d={`M${x1},82 Q${midX},${82 - archH - 12} ${x2},82`}
                        fill="none"
                        stroke={causalMask && j > queryTokenIdx ? '#475569' : '#34D399'}
                        strokeWidth={Math.max(1.2, w * 7)}
                        strokeOpacity={Math.max(0.28, w)}
                      />
                    )}
                    <g
                      className="cursor-pointer"
                      onClick={() => setQueryTokenIdx(j)}
                    >
                      <rect
                        x={x2 - 36}
                        y="82"
                        width="72"
                        height="32"
                        rx="8"
                        fill={j === queryTokenIdx ? '#162238' : '#111724'}
                        stroke={j === queryTokenIdx ? '#FBBF24' : '#243249'}
                        strokeWidth={j === queryTokenIdx ? 2 : 1.2}
                      />
                      <text x={x2} y="98" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                        {tok}
                      </text>
                      <text x={x2} y="110" textAnchor="middle" fill={w > 0 ? '#6EE7B7' : '#64748B'} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
                        {causalMask && j > queryTokenIdx ? 'masked' : `${(w * 100).toFixed(0)}%`}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Full 5x5 Softmax Attention Heatmap */}
            <div className="overflow-x-auto">
              <div className="text-[11px] font-medium text-[#6EE7B7] mb-1.5">
                Softmax Attention Weights: softmax(Q·Kᵀ / √{D_HEAD} + Mask) — every row sums to 100%
              </div>
              <table className="w-full text-center font-mono text-[11px] tabular-nums border-collapse">
                <thead>
                  <tr className="text-[#94A3B8]">
                    <th className="py-1 pr-2 text-left font-sans font-normal">Query ↓ / Key →</th>
                    {trace.tokens.map((t, j) => (
                      <th key={`hk-${j}`} className="py-1 px-1.5 font-sans font-medium">{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trace.tokens.map((rowTok, i) => (
                    <tr
                      key={`hr-${i}`}
                      onClick={() => setQueryTokenIdx(i)}
                      className="cursor-pointer"
                    >
                      <td className={`py-1.5 pr-2 text-left font-sans font-medium ${i === queryTokenIdx ? 'text-[#FCD34D]' : 'text-[#E6EBF5]'}`}>
                        {rowTok}
                      </td>
                      {trace.tokens.map((_, j) => {
                        const isMasked = causalMask && j > i;
                        const w = activeHead.weights[i][j];
                        const alpha = isMasked ? 0 : Math.min(0.82, 0.08 + w * 0.9);
                        return (
                          <td
                            key={`hc-${i}-${j}`}
                            title={`raw=${activeHead.rawScores[i][j].toFixed(2)}, scaled=${activeHead.scaledScores[i][j].toFixed(2)}`}
                            className={`py-2 px-1.5 border border-[#0D131F] rounded ${
                              isMasked ? 'text-[#475569] bg-[#090C12]' : 'text-white'
                            } ${i === queryTokenIdx ? 'ring-1 ring-inset ring-[#FBBF24]/35' : ''}`}
                            style={!isMasked ? { backgroundColor: `rgba(52, 211, 153, ${alpha.toFixed(2)})` } : undefined}
                          >
                            {isMasked ? '−∞' : `${(w * 100).toFixed(0)}%`}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* STAGE 4: MULTI-HEAD CONCAT & W_O */}
        {stageMeta.id === 4 && (
          <div className="space-y-3">
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Head 1 (order/syntax) and Head 2 (semantic links) run in parallel. We glue their 2D outputs side by side into <strong>[5×4]</strong>, then multiply by learned mixing matrix <strong>Wₒ</strong>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <MatrixTable title="Concat(Head 1, Head 2) [5×4]" rowLabels={trace.tokens} colLabels={['h1₀', 'h1₁', 'h2₀', 'h2₁']} matrix={trace.concatHeads} accentColor="#60A5FA" />
              <MatrixTable title="Mixed Output (Concat · Wₒ) [5×4]" rowLabels={trace.tokens} colLabels={['d₀', 'd₁', 'd₂', 'd₃']} matrix={trace.attnProjected} accentColor="#FBBF24" />
            </div>
          </div>
        )}

        {/* STAGE 5: RESIDUAL STREAM + LAYERNORM */}
        {stageMeta.id === 5 && (
          <div className="space-y-3">
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Add the untouched input <strong>X</strong> directly to attention output (skip highway preventing vanishing gradients), then apply <strong>LayerNorm</strong> so every row has mean 0.00 and std 1.00.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <MatrixTable title="Residual Stream (X + Attn) [5×4]" rowLabels={trace.tokens} colLabels={['d₀', 'd₁', 'd₂', 'd₃']} matrix={trace.residual1} accentColor="#FBBF24" />
              <MatrixTable title="After LayerNorm (μ≈0, σ≈1) [5×4]" rowLabels={trace.tokens} colLabels={['d₀', 'd₁', 'd₂', 'd₃']} matrix={trace.norm1.output} accentColor="#34D399" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-[10.5px]">
              {trace.norm1.stats.map((st, i) => (
                <div key={i} className="rounded-lg bg-[#0A0E16] border border-[#1E293B] p-2">
                  <div className="font-sans text-[#E6EBF5] font-medium">{trace.tokens[i]}</div>
                  <div className="text-[#94A3B8]">raw μ={st.mean.toFixed(2)}</div>
                  <div className="text-[#94A3B8]">raw σ={st.std.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STAGE 6: FEED-FORWARD MLP (4 -> 8 -> 4) */}
        {stageMeta.id === 6 && (
          <div className="space-y-3">
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Attention lets words swap messages; the <strong>Feed-Forward MLP</strong> expands each word vector privately from 4 → 8 neurons, bends through smooth <strong>GELU</strong>, contracts back to 4, then adds & LayerNorms again!
            </p>
            <MatrixTable
              title="Expanded Hidden Layer GELU(W₁z + b₁) [5×8]"
              rowLabels={trace.tokens}
              colLabels={['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7']}
              matrix={trace.ffnHiddenAct}
              accentColor="#60A5FA"
            />
            <MatrixTable
              title="Final Block Output LN(Z + FFN) [5×4]"
              rowLabels={trace.tokens}
              colLabels={['d₀', 'd₁', 'd₂', 'd₃']}
              matrix={trace.norm2.output}
              accentColor="#34D399"
            />
          </div>
        )}

        {/* STAGE 7: OUTPUT LOGITS, SOFTMAX & REAL 1-STEP TRAINING */}
        {stageMeta.id === 7 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5">
                <div className="font-medium text-white">
                  Predicting word after “{preset.tokens.join(' ')} …”
                </div>
                <div className="text-[#94A3B8]">
                  Target next word: <strong className="text-[#6EE7B7]">“{trace.targetWord}”</strong> · Loss = −log P(target) ={' '}
                  <strong className="font-mono text-[#FDA4AF]">{trace.crossEntropyLoss.toFixed(3)}</strong>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <label htmlFor="tf-out-temp" className="text-[#94A3B8]">T={outTemp.toFixed(1)}</label>
                  <input
                    id="tf-out-temp"
                    type="range"
                    min={0.2}
                    max={2.0}
                    step={0.1}
                    value={outTemp}
                    onChange={(e) => setOutTemp(Number(e.target.value))}
                    style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
                    className="w-20 atlas-slider"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleTrainStep}
                  className="px-3.5 py-1.5 rounded-lg bg-[#FBBF24]/18 border border-[#FBBF24]/55 text-[#FCD34D] font-semibold hover:brightness-110 whitespace-nowrap transition-all"
                >
                  Take 1 Training Step
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {trace.candidateWords.map((word, cIdx) => {
                const prob = trace.probs[cIdx];
                const isTarget = cIdx === trace.targetIndex;
                return (
                  <div key={word} className="flex items-center gap-3 text-xs">
                    <span className={`w-16 font-medium ${isTarget ? 'text-[#6EE7B7]' : 'text-[#CBD5E1]'}`}>
                      {word}{isTarget ? ' ★' : ''}
                    </span>
                    <div className="flex-1 h-5 rounded-md bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{
                          width: `${Math.max(2, prob * 100)}%`,
                          backgroundColor: isTarget ? '#34D399' : '#60A5FA',
                          opacity: isTarget ? 0.95 : 0.65,
                        }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono text-[#E6EBF5] tabular-nums">
                      {(prob * 100).toFixed(1)}%
                    </span>
                    <span className="w-14 text-right font-mono text-[10.5px] text-[#64748B] tabular-nums">
                      z={trace.logits[cIdx].toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            {lossHistory.length > 0 && (
              <div className="rounded-lg bg-[#0A0E16] border border-[#1E293B] px-3 py-2 flex items-end gap-1 h-12">
                {lossHistory.map((lv, i) => {
                  const maxL = Math.max(2.2, ...lossHistory);
                  return (
                    <div
                      key={i}
                      title={`Step ${i}: CE loss ${lv.toFixed(3)}`}
                      className="flex-1 bg-[#FB7185]/80 rounded-t-sm"
                      style={{ height: `${Math.max(12, Math.round((lv / maxL) * 100))}%` }}
                    />
                  );
                })}
                <div className="bg-[#34D399] rounded-t-sm flex-1" title={`Current loss ${trace.crossEntropyLoss.toFixed(3)}`} style={{ height: `${Math.max(12, Math.round((trace.crossEntropyLoss / Math.max(2.2, ...lossHistory)) * 100))}%` }} />
                <span className="text-[10.5px] font-mono text-[#94A3B8] pl-2 whitespace-nowrap">
                  Step {trainStepCount}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
      ))}

      {/* Live Equation Trace Footer */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#93C5FD]">
          Active token “{trace.tokens[queryTokenIdx]}” → max weight{' '}
          {(Math.max(...(activeHead.weights[queryTokenIdx] ?? [0])) * 100).toFixed(0)}%
        </span>
        <span className="text-[#FCD34D]">
          Next-word CE Loss: {trace.crossEntropyLoss.toFixed(3)} · Top pick: “
          {trace.candidateWords[trace.probs.indexOf(Math.max(...trace.probs))]}”
        </span>
      </div>
    </div>
  );
}
