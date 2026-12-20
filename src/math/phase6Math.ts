export function surprisalBits(p: number): number {
  const safe = Math.max(1e-12, Math.min(1, p));
  return -Math.log2(safe);
}

export function entropyBits(probs: number[]): number {
  let h = 0;
  for (const p of probs) {
    if (p > 1e-12) h += -p * Math.log2(p);
  }
  return h;
}

export function crossEntropyBits(trueProbs: number[], predProbs: number[]): number {
  const n = Math.min(trueProbs.length, predProbs.length);
  let ce = 0;
  for (let i = 0; i < n; i++) {
    const p = trueProbs[i];
    if (p > 1e-12) {
      const q = Math.max(1e-9, Math.min(1, predProbs[i]));
      ce += -p * Math.log2(q);
    }
  }
  return ce;
}

export function klDivergenceBits(trueProbs: number[], predProbs: number[]): number {
  return Math.max(0, crossEntropyBits(trueProbs, predProbs) - entropyBits(trueProbs));
}

export function mutualInfoFromJoint(joint: number[][]): {
  hx: number;
  hy: number;
  hxy: number;
  mi: number;
} {
  const rows = joint.length;
  const cols = joint[0]?.length ?? 0;
  const px = Array<number>(rows).fill(0);
  const py = Array<number>(cols).fill(0);
  const flat: number[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const val = joint[r][c];
      px[r] += val;
      py[c] += val;
      flat.push(val);
    }
  }
  const hx = entropyBits(px);
  const hy = entropyBits(py);
  const hxy = entropyBits(flat);
  return { hx, hy, hxy, mi: Math.max(0, hx + hy - hxy) };
}

export function softmaxStable(logits: number[], temperature = 1): number[] {
  const t = Math.max(0.05, temperature);
  const scaled = logits.map((z) => z / t);
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - maxVal));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

export function logSumExpStable(logits: number[]): number {
  const maxVal = Math.max(...logits);
  const sumExp = logits.reduce((acc, z) => acc + Math.exp(z - maxVal), 0);
  return maxVal + Math.log(sumExp);
}

export function argmaxIndex(values: number[]): number {
  if (values.length === 0) return -1;
  let bestIdx = 0;
  for (let i = 1; i < values.length; i++) {
    if (values[i] > values[bestIdx]) bestIdx = i;
  }
  return bestIdx;
}
