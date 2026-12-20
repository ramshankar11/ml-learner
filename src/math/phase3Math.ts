import type { Mat2, Vec2 } from './phase2Math';
import { applyMat2, normalizeVec2 } from './phase2Math';

export function det2(m: Mat2): number {
  return m[0][0] * m[1][1] - m[0][1] * m[1][0];
}

export function rank2(m: Mat2, eps = 1e-3): 0 | 1 | 2 {
  if (Math.abs(det2(m)) >= eps) return 2;
  const maxEntry = Math.max(
    Math.abs(m[0][0]),
    Math.abs(m[0][1]),
    Math.abs(m[1][0]),
    Math.abs(m[1][1])
  );
  return maxEntry < eps ? 0 : 1;
}

export function inverse2(m: Mat2, eps = 1e-4): Mat2 | null {
  const d = det2(m);
  if (Math.abs(d) < eps) return null;
  return [
    [m[1][1] / d, -m[0][1] / d],
    [-m[1][0] / d, m[0][0] / d],
  ];
}

export function mulMat2(a: Mat2, b: Mat2): Mat2 {
  return [
    [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
    [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]],
  ];
}

export function matFromCols(c1: Vec2, c2: Vec2): Mat2 {
  return [
    [c1.x, c2.x],
    [c1.y, c2.y],
  ];
}

export function toBasisCoords(b1: Vec2, b2: Vec2, standardVec: Vec2): Vec2 | null {
  const P = matFromCols(b1, b2);
  const Pinv = inverse2(P);
  if (!Pinv) return null;
  return applyMat2(Pinv, standardVec);
}

export function changeOfBasisMatrix(b1: Vec2, b2: Vec2, actionInStandard: Mat2): Mat2 | null {
  const P = matFromCols(b1, b2);
  const Pinv = inverse2(P);
  if (!Pinv) return null;
  return mulMat2(Pinv, mulMat2(actionInStandard, P));
}

export function isOnSameSpanLine(v: Vec2, mv: Vec2, eps = 0.08): boolean {
  const lv = Math.hypot(v.x, v.y);
  const lmv = Math.hypot(mv.x, mv.y);
  if (lv < 1e-4) return false;
  if (lmv < 1e-4) return true; // mapped to origin stays on its line
  const cross = Math.abs(v.x * mv.y - v.y * mv.x);
  return cross / (lv * lmv) < eps;
}

export function realEigen2x2(m: Mat2): Array<{ value: number; vector: Vec2 }> {
  const a = m[0][0];
  const b = m[0][1];
  const c = m[1][0];
  const d = m[1][1];

  const trace = a + d;
  const det = a * d - b * c;
  const disc = trace * trace - 4 * det;

  if (disc < -1e-6) return [];

  const sqrtDisc = Math.sqrt(Math.max(0, disc));
  const lambdas =
    sqrtDisc < 1e-6 ? [trace / 2] : [(trace + sqrtDisc) / 2, (trace - sqrtDisc) / 2];

  const results: Array<{ value: number; vector: Vec2 }> = [];
  for (const lam of lambdas) {
    let vec: Vec2;
    if (Math.abs(b) > 1e-6) {
      vec = { x: b, y: lam - a };
    } else if (Math.abs(c) > 1e-6) {
      vec = { x: lam - d, y: c };
    } else {
      // Diagonal matrix
      if (Math.abs(a - d) < 1e-6) {
        results.push({ value: lam, vector: { x: 1, y: 0 } });
        results.push({ value: lam, vector: { x: 0, y: 1 } });
        break;
      }
      vec = Math.abs(a - lam) < 1e-6 ? { x: 1, y: 0 } : { x: 0, y: 1 };
    }
    const unit = normalizeVec2(vec);
    if (Math.hypot(unit.x, unit.y) > 0.5) {
      results.push({ value: lam, vector: unit });
    }
  }
  return results;
}

export function tensorTotalElements(shape: number[]): number {
  if (shape.length === 0) return 1; // 0D scalar holds 1 number
  return shape.reduce((acc, dim) => acc * dim, 1);
}

export function tensorRankName(dims: number): string {
  switch (dims) {
    case 0:
      return 'Scalar (0D)';
    case 1:
      return 'Vector / List (1D)';
    case 2:
      return 'Matrix / Table (2D)';
    case 3:
      return 'Cube / Color Photo (3D)';
    default:
      return 'Batch of Cubes (4D)';
  }
}
