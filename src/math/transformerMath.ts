/**
 * Pure deterministic tiny Transformer forward pass & 1-step output-head training math.
 * Zero React/DOM dependencies so every matrix operation, softmax row, causal mask,
 * LayerNorm, GELU FFN, and gradient update can be unit-tested with node:test.
 *
 * Dimensions:
 * - dModel = 4
 * - nHeads = 2 (dHead = 2 per head)
 * - dFFN   = 8 (2x or 4x expansion; 8 keeps every matrix readable in the UI)
 */

export const D_MODEL = 4;
export const N_HEADS = 2;
export const D_HEAD = 2;
export const D_FFN = 8;

export interface TransformerSentencePreset {
  id: string;
  label: string;
  tokens: string[];
  targetNextWord: string;
  note: string;
}

export const TRANSFORMER_PRESETS: TransformerSentencePreset[] = [
  {
    id: 'cat',
    label: 'The cat sat on it',
    tokens: ['The', 'cat', 'sat', 'on', 'it'],
    targetNextWord: 'quietly',
    note: 'Pronoun "it" learns to look back at "cat" or "sat" via self-attention.',
  },
  {
    id: 'door',
    label: 'She opened the heavy door',
    tokens: ['She', 'opened', 'the', 'heavy', 'door'],
    targetNextWord: 'slowly',
    note: 'Adjective "heavy" pairs directly with noun "door", shifting its final meaning vector.',
  },
  {
    id: 'gravity',
    label: 'Why does gravity pull down',
    tokens: ['Why', 'does', 'gravity', 'pull', 'down'],
    targetNextWord: 'objects',
    note: 'Causal mask forces each word to attend strictly to earlier words—never peeking ahead.',
  },
];

// Compact shared vocabulary for token IDs and output unembedding logits
export const VOCAB_WORDS: string[] = [
  'The', 'cat', 'sat', 'on', 'it',
  'She', 'opened', 'the', 'heavy', 'door',
  'Why', 'does', 'gravity', 'pull', 'down',
  'quietly', 'slowly', 'objects', 'fast', 'floor',
  'mat', 'today', 'softly', 'again',
];

// Deterministic 4D embeddings crafted so semantically related words sit closer in dot-product space
const EMBED_MAP: Record<string, number[]> = {
  The:     [ 0.10, -0.40,  0.80,  0.20],
  the:     [ 0.12, -0.38,  0.78,  0.18],
  cat:     [ 0.90,  0.65, -0.15,  0.30],
  sat:     [-0.25,  0.70,  0.30,  0.85],
  on:      [-0.45, -0.20,  0.75,  0.10],
  it:      [ 0.82,  0.55, -0.10,  0.25],
  She:     [ 0.85,  0.40,  0.25, -0.15],
  opened:  [-0.30,  0.80,  0.15,  0.70],
  heavy:   [ 0.40, -0.25,  0.60,  0.55],
  door:    [ 0.80,  0.30,  0.45,  0.40],
  Why:     [-0.60,  0.30,  0.70, -0.45],
  does:    [-0.35, -0.10,  0.80,  0.15],
  gravity: [ 0.75, -0.35,  0.40,  0.75],
  pull:    [-0.20,  0.85,  0.20,  0.65],
  down:    [-0.50,  0.15,  0.30,  0.90],
};

// Head 1 (Syntax & local order): focuses on positions / modifiers
const W_Q1: number[][] = [
  [0.65, 0.20],
  [-0.30, 0.75],
  [0.55, -0.25],
  [0.10, 0.60],
];
const W_K1: number[][] = [
  [0.50, -0.20],
  [0.25, 0.70],
  [0.70, 0.15],
  [-0.15, 0.50],
];
const W_V1: number[][] = [
  [0.60, 0.15],
  [-0.20, 0.70],
  [0.40, -0.35],
  [0.15, 0.55],
];

// Head 2 (Semantic / subject-verb-object links)
const W_Q2: number[][] = [
  [0.80, -0.15],
  [0.35, 0.70],
  [-0.20, 0.45],
  [0.55, 0.25],
];
const W_K2: number[][] = [
  [0.85, -0.10],
  [0.30, 0.75],
  [-0.15, 0.35],
  [0.45, 0.30],
];
const W_V2: number[][] = [
  [0.70, 0.25],
  [0.10, 0.80],
  [-0.30, 0.20],
  [0.45, -0.15],
];

// Output projection W_O: [4 x 4] mixing Head 1 & Head 2 back into residual stream
const W_O: number[][] = [
  [ 0.55,  0.10,  0.20, -0.05],
  [ 0.05,  0.50, -0.10,  0.25],
  [ 0.25, -0.05,  0.55,  0.15],
  [-0.10,  0.20,  0.10,  0.50],
];

// Feed-forward MLP weights: W1 [4 x 8], b1 [8], W2 [8 x 4], b2 [4]
const W_FF1: number[][] = [
  [ 0.60, -0.40,  0.35,  0.20, -0.55,  0.45,  0.10, -0.30],
  [-0.25,  0.65,  0.50, -0.30,  0.40,  0.15, -0.45,  0.55],
  [ 0.30,  0.20, -0.50,  0.65,  0.25, -0.35,  0.60,  0.10],
  [ 0.45, -0.30,  0.25,  0.15,  0.55,  0.60, -0.20,  0.40],
];
const B_FF1: number[] = [0.1, -0.1, 0.05, 0.15, -0.05, 0.1, -0.15, 0.05];
const W_FF2: number[][] = [
  [ 0.40, -0.15,  0.20,  0.10],
  [-0.20,  0.45,  0.15, -0.10],
  [ 0.25,  0.30, -0.35,  0.20],
  [ 0.10, -0.25,  0.40,  0.15],
  [-0.30,  0.20,  0.10,  0.35],
  [ 0.35,  0.10, -0.20,  0.30],
  [ 0.05, -0.30,  0.35, -0.15],
  [-0.15,  0.35,  0.10,  0.25],
];
const B_FF2: number[] = [0.02, -0.02, 0.01, 0.03];

// Candidate next-token output matrix (6 shown in live bar chart for high clarity)
export const OUTPUT_CANDIDATES: string[] = [
  'quietly', 'slowly', 'objects', 'mat', 'floor', 'fast',
];

export function initOutputHeadWeights(): number[][] {
  // [6 x 4] rows = candidate word vector (aligned reasonably so training step visibly sharpens target)
  return [
    [ 0.55,  0.40,  0.25,  0.35], // quietly
    [ 0.40,  0.50,  0.30,  0.20], // slowly
    [ 0.35, -0.15,  0.45,  0.60], // objects
    [ 0.20,  0.35, -0.25,  0.10], // mat
    [-0.10,  0.15,  0.40,  0.30], // floor
    [ 0.10,  0.25, -0.15, -0.20], // fast
  ];
}

// ---------------------------------------------------------------------------
// Basic Linear Algebra & Activations
// ---------------------------------------------------------------------------
export function matMul(A: number[][], B: number[][]): number[][] {
  const rows = A.length;
  const inner = A[0]?.length ?? 0;
  const cols = B[0]?.length ?? 0;
  const out: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let k = 0; k < inner; k++) {
      const aik = A[i][k];
      for (let j = 0; j < cols; j++) {
        out[i][j] += aik * B[k][j];
      }
    }
  }
  return out;
}

export function softmax(values: number[], temperature = 1): number[] {
  const t = Math.max(0.15, temperature);
  const finiteVals = values.map((v) => (Number.isFinite(v) ? v / t : -Infinity));
  const maxVal = Math.max(...finiteVals);
  if (!Number.isFinite(maxVal)) return values.map(() => 0);
  const exps = finiteVals.map((v) => (v === -Infinity ? 0 : Math.exp(v - maxVal)));
  const sum = exps.reduce((a, b) => a + b, 0) || 1;
  return exps.map((e) => e / sum);
}

export function gelu(x: number): number {
  const c = Math.sqrt(2 / Math.PI);
  return 0.5 * x * (1 + Math.tanh(c * (x + 0.044715 * x * x * x)));
}

export interface LayerNormRow {
  input: number[];
  mean: number;
  variance: number;
  std: number;
  normalized: number[];
}

export function layerNormMatrix(mat: number[][], eps = 1e-5): {
  output: number[][];
  stats: LayerNormRow[];
} {
  const stats: LayerNormRow[] = [];
  const output = mat.map((row) => {
    const n = row.length || 1;
    const mean = row.reduce((a, b) => a + b, 0) / n;
    const variance = row.reduce((a, v) => a + (v - mean) ** 2, 0) / n;
    const std = Math.sqrt(variance + eps);
    const normalized = row.map((v) => (v - mean) / std);
    stats.push({ input: row, mean, variance, std, normalized });
    return normalized;
  });
  return { output, stats };
}

export function sinusoidalPositionalEncoding(seqLen: number, dModel = D_MODEL): number[][] {
  const pe: number[][] = [];
  for (let pos = 0; pos < seqLen; pos++) {
    const row: number[] = [];
    for (let i = 0; i < dModel; i++) {
      const freq = Math.pow(10000, (2 * Math.floor(i / 2)) / dModel);
      row.push(i % 2 === 0 ? Math.sin(pos / freq) : Math.cos(pos / freq));
    }
    pe.push(row);
  }
  return pe;
}

export function tokenizeSentence(tokens: string[]): Array<{ pos: number; token: string; id: number; embedding: number[] }> {
  return tokens.map((token, pos) => {
    const id = Math.max(0, VOCAB_WORDS.indexOf(token));
    const embedding = [...(EMBED_MAP[token] ?? [0.1, 0.2, 0.3, 0.4])];
    return { pos, token, id, embedding };
  });
}

// ---------------------------------------------------------------------------
// Scaled Dot-Product Attention (Single Head)
// ---------------------------------------------------------------------------
export interface AttentionHeadTrace {
  headIndex: 1 | 2;
  name: string;
  focusLabel: string;
  Q: number[][];
  K: number[][];
  V: number[][];
  rawScores: number[][];
  scaledScores: number[][];
  maskedScores: number[][]; // future cells are -Infinity when causalMask = true
  weights: number[][];      // softmax rows summing to 1
  output: number[][];       // weights @ V
}

export function computeAttentionHead(
  X: number[][],
  WQ: number[][],
  WK: number[][],
  WV: number[][],
  headIndex: 1 | 2,
  causalMask: boolean,
  temperature: number
): AttentionHeadTrace {
  const Q = matMul(X, WQ);
  const K = matMul(X, WK);
  const V = matMul(X, WV);
  const scale = Math.sqrt(D_HEAD);
  const T = X.length;

  const rawScores: number[][] = [];
  const scaledScores: number[][] = [];
  const maskedScores: number[][] = [];
  const weights: number[][] = [];

  for (let i = 0; i < T; i++) {
    const rRow: number[] = [];
    const sRow: number[] = [];
    const mRow: number[] = [];
    for (let j = 0; j < T; j++) {
      let dot = 0;
      for (let d = 0; d < D_HEAD; d++) dot += Q[i][d] * K[j][d];
      const sc = dot / scale;
      rRow.push(dot);
      sRow.push(sc);
      mRow.push(causalMask && j > i ? -Infinity : sc);
    }
    rawScores.push(rRow);
    scaledScores.push(sRow);
    maskedScores.push(mRow);
    weights.push(softmax(mRow, temperature));
  }

  const output = matMul(weights, V);
  return {
    headIndex,
    name: headIndex === 1 ? 'Head 1 · Local Syntax' : 'Head 2 · Meaning Links',
    focusLabel: headIndex === 1 ? 'Tracks word order & nearby modifiers' : 'Connects pronouns, subjects & actions',
    Q,
    K,
    V,
    rawScores,
    scaledScores,
    maskedScores,
    weights,
    output,
  };
}

// ---------------------------------------------------------------------------
// Complete Forward Pass + Output Head Training Step
// ---------------------------------------------------------------------------
export interface TransformerForwardTrace {
  tokens: string[];
  tokenInfos: Array<{ pos: number; token: string; id: number; embedding: number[] }>;
  embeddings: number[][];
  posEncodings: number[][];
  inputX: number[][]; // E + PE
  head1: AttentionHeadTrace;
  head2: AttentionHeadTrace;
  concatHeads: number[][]; // [T x 4]
  attnProjected: number[][]; // concat @ W_O
  residual1: number[][]; // X + attnProjected
  norm1: { output: number[][]; stats: LayerNormRow[] };
  ffnHiddenPre: number[][]; // [T x 8]
  ffnHiddenAct: number[][]; // GELU
  ffnOut: number[][];       // [T x 4]
  residual2: number[][];
  norm2: { output: number[][]; stats: LayerNormRow[] };
  lastHidden: number[];     // final token vector predicting next word
  candidateWords: string[];
  logits: number[];
  probs: number[];
  targetWord: string;
  targetIndex: number;
  crossEntropyLoss: number;
}

export function runTransformerForward(
  preset: TransformerSentencePreset,
  causalMask: boolean,
  attnTemp: number,
  outputTemp: number,
  outputHeadW: number[][]
): TransformerForwardTrace {
  const tokenInfos = tokenizeSentence(preset.tokens);
  const embeddings = tokenInfos.map((t) => t.embedding);
  const posEncodings = sinusoidalPositionalEncoding(preset.tokens.length, D_MODEL);
  const inputX = embeddings.map((row, i) => row.map((v, d) => v + posEncodings[i][d]));

  const head1 = computeAttentionHead(inputX, W_Q1, W_K1, W_V1, 1, causalMask, attnTemp);
  const head2 = computeAttentionHead(inputX, W_Q2, W_K2, W_V2, 2, causalMask, attnTemp);

  const concatHeads = head1.output.map((r1, i) => [...r1, ...head2.output[i]]);
  const attnProjected = matMul(concatHeads, W_O);

  const residual1 = inputX.map((row, i) => row.map((v, d) => v + attnProjected[i][d]));
  const norm1 = layerNormMatrix(residual1);

  const ffnPreMat = matMul(norm1.output, W_FF1).map((row) =>
    row.map((v, j) => v + B_FF1[j])
  );
  const ffnActMat = ffnPreMat.map((row) => row.map(gelu));
  const ffnOut = matMul(ffnActMat, W_FF2).map((row) =>
    row.map((v, j) => v + B_FF2[j])
  );

  const residual2 = norm1.output.map((row, i) => row.map((v, d) => v + ffnOut[i][d]));
  const norm2 = layerNormMatrix(residual2);

  const lastHidden = norm2.output[norm2.output.length - 1] ?? [0, 0, 0, 0];
  const logits = outputHeadW.map((wRow) =>
    wRow.reduce((acc, w, d) => acc + w * lastHidden[d], 0)
  );
  const probs = softmax(logits, outputTemp);
  const targetIndex = Math.max(0, OUTPUT_CANDIDATES.indexOf(preset.targetNextWord));
  const targetProb = Math.max(1e-9, probs[targetIndex] ?? 1e-9);
  const crossEntropyLoss = -Math.log(targetProb);

  return {
    tokens: preset.tokens,
    tokenInfos,
    embeddings,
    posEncodings,
    inputX,
    head1,
    head2,
    concatHeads,
    attnProjected,
    residual1,
    norm1,
    ffnHiddenPre: ffnPreMat,
    ffnHiddenAct: ffnActMat,
    ffnOut,
    residual2,
    norm2,
    lastHidden,
    candidateWords: OUTPUT_CANDIDATES,
    logits,
    probs,
    targetWord: preset.targetNextWord,
    targetIndex,
    crossEntropyLoss,
  };
}

/**
 * Exact 1-step cross-entropy gradient descent update on the unembedding matrix W_U.
 * ∂L/∂W_U[c] = (p_c − y_c) * h_last
 */
export function stepTransformerOutputHead(
  trace: TransformerForwardTrace,
  outputHeadW: number[][],
  lr = 0.45
): { nextW: number[][]; grads: number[][]; targetGradNorm: number } {
  const grads: number[][] = outputHeadW.map((row, c) => {
    const err = trace.probs[c] - (c === trace.targetIndex ? 1 : 0);
    return row.map((_, d) => err * trace.lastHidden[d] || 0);
  });
  const nextW = outputHeadW.map((row, c) =>
    row.map((w, d) => w - lr * grads[c][d])
  );
  const tGrad = grads[trace.targetIndex] ?? [0, 0, 0, 0];
  const targetGradNorm = Math.sqrt(tGrad.reduce((a, g) => a + g * g, 0));
  return { nextW, grads, targetGradNorm };
}
