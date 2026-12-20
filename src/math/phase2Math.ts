export interface Vec2 {
  x: number;
  y: number;
}

export type Mat2 = readonly [
  readonly [number, number],
  readonly [number, number]
];

export function addVec2(v: Vec2, w: Vec2): Vec2 {
  return { x: v.x + w.x, y: v.y + w.y };
}

export function scaleVec2(v: Vec2, s: number): Vec2 {
  return { x: v.x * s, y: v.y * s };
}

export function linearCombination(c1: number, b1: Vec2, c2: number, b2: Vec2): Vec2 {
  return {
    x: c1 * b1.x + c2 * b2.x,
    y: c1 * b1.y + c2 * b2.y,
  };
}

export function determinant2x2(b1: Vec2, b2: Vec2): number {
  return b1.x * b2.y - b1.y * b2.x;
}

export function isDependent2D(b1: Vec2, b2: Vec2, eps = 1e-2): boolean {
  return Math.abs(determinant2x2(b1, b2)) < eps;
}

export function l1Norm(v: Vec2): number {
  return Math.abs(v.x) + Math.abs(v.y);
}

export function l2Norm(v: Vec2): number {
  return Math.hypot(v.x, v.y);
}

export function normalizeVec2(v: Vec2): Vec2 {
  const len = l2Norm(v);
  if (len < 1e-9) return { x: 0, y: 0 };
  return { x: v.x / len, y: v.y / len };
}

export function dotVec2(a: Vec2, b: Vec2): number {
  return a.x * b.x + a.y * b.y;
}

export function projectVec2(a: Vec2, onto: Vec2): Vec2 {
  const denom = dotVec2(onto, onto);
  if (denom < 1e-9) return { x: 0, y: 0 };
  const scale = dotVec2(a, onto) / denom;
  return scaleVec2(onto, scale);
}

export function cosineSimilarity(a: Vec2, b: Vec2): number {
  const denom = l2Norm(a) * l2Norm(b);
  if (denom < 1e-9) return 0;
  return Math.max(-1, Math.min(1, dotVec2(a, b) / denom));
}

export function angleDegrees(a: Vec2, b: Vec2): number {
  const denom = l2Norm(a) * l2Norm(b);
  if (denom < 1e-9) return 0;
  return (Math.acos(cosineSimilarity(a, b)) * 180) / Math.PI;
}

export function applyMat2(m: Mat2, v: Vec2): Vec2 {
  // Columns are where i-hat and j-hat land
  return {
    x: m[0][0] * v.x + m[0][1] * v.y,
    y: m[1][0] * v.x + m[1][1] * v.y,
  };
}

export function lerpMat2(t: number, target: Mat2): Mat2 {
  const k = Math.max(0, Math.min(1, t));
  return [
    [1 + (target[0][0] - 1) * k, target[0][1] * k],
    [target[1][0] * k, 1 + (target[1][1] - 1) * k],
  ];
}

export function matMul(A: number[][], B: number[][]): number[][] | null {
  if (A.length === 0 || B.length === 0) return null;
  const colsA = A[0].length;
  const rowsB = B.length;
  if (colsA !== rowsB) return null;
  const colsB = B[0].length;

  const out: number[][] = [];
  for (let i = 0; i < A.length; i++) {
    const row: number[] = [];
    for (let j = 0; j < colsB; j++) {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += A[i][k] * B[k][j];
      }
      row.push(sum);
    }
    out.push(row);
  }
  return out;
}

export function transpose(A: number[][]): number[][] {
  if (A.length === 0) return [];
  const rows = A.length;
  const cols = A[0].length;
  const out: number[][] = [];
  for (let j = 0; j < cols; j++) {
    const row: number[] = [];
    for (let i = 0; i < rows; i++) {
      row.push(A[i][j]);
    }
    out.push(row);
  }
  return out;
}

export function hadamard(A: number[][], B: number[][]): number[][] | null {
  if (A.length !== B.length || A.length === 0 || A[0].length !== B[0].length) {
    return null;
  }
  return A.map((row, i) => row.map((v, j) => v * B[i][j]));
}

export function broadcastAddRow(A: number[][], rowVec: number[]): number[][] | null {
  if (A.length === 0 || A[0].length !== rowVec.length) return null;
  return A.map((row) => row.map((v, j) => v + rowVec[j]));
}
