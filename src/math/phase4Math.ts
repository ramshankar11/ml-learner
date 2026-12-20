export function secantSlope(fn: (x: number) => number, x: number, dx: number): number {
  if (Math.abs(dx) < 1e-9) return numDerivative(fn, x);
  return (fn(x + dx) - fn(x)) / dx;
}

export function numDerivative(fn: (x: number) => number, x: number, h = 1e-5): number {
  return (fn(x + h) - fn(x - h)) / (2 * h);
}

export function numSecondDerivative(fn: (x: number) => number, x: number, h = 1e-4): number {
  return (fn(x + h) - 2 * fn(x) + fn(x - h)) / (h * h);
}

export function powerDeriv(x: number, n: number): number {
  return n * Math.pow(x, n - 1);
}

export function chainExample(x: number, w: number, b: number, target: number) {
  // Simple 1-neuron squared loss: u = w*x + b, L = (u - target)^2
  const u = w * x + b;
  const err = u - target;
  const loss = err * err;
  const dL_du = 2 * err;
  const du_dw = x;
  const du_db = 1;
  return {
    u,
    err,
    loss,
    dL_du,
    du_dw,
    du_db,
    dL_dw: dL_du * du_dw,
    dL_db: dL_du * du_db,
  };
}

export function riemannMidpointSum(
  fn: (x: number) => number,
  a: number,
  b: number,
  slices: number
): number {
  const n = Math.max(1, Math.floor(slices));
  const width = (b - a) / n;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const mid = a + (i + 0.5) * width;
    total += fn(mid) * width;
  }
  return total;
}

export function taylorQuad(
  fn: (x: number) => number,
  x0: number,
  x: number
): number {
  const y0 = fn(x0);
  const d1 = numDerivative(fn, x0);
  const d2 = numSecondDerivative(fn, x0);
  const dx = x - x0;
  return y0 + d1 * dx + 0.5 * d2 * dx * dx;
}

export type SurfaceType = 'bowl' | 'saddle' | 'hill';

export function evalSurface(type: SurfaceType, x: number, y: number): {
  z: number;
  dx: number;
  dy: number;
} {
  if (type === 'bowl') {
    // Convex error bowl: z = 0.25*x^2 + 0.5*y^2
    return { z: 0.25 * x * x + 0.5 * y * y, dx: 0.5 * x, dy: y };
  }
  if (type === 'saddle') {
    // Saddle: z = 0.35*(x^2 - y^2)
    return { z: 0.35 * (x * x - y * y), dx: 0.7 * x, dy: -0.7 * y };
  }
  // Hill: z = 4 - 0.35*(x^2 + y^2)
  return { z: 4 - 0.35 * (x * x + y * y), dx: -0.7 * x, dy: -0.7 * y };
}

export function classifyCriticalPoint(type: SurfaceType): {
  label: string;
  description: string;
} {
  if (type === 'bowl') {
    return {
      label: 'Global minimum (convex valley)',
      description: 'Every direction bends upward—sliding downhill always lands at this single best bottom.',
    };
  }
  if (type === 'saddle') {
    return {
      label: 'Saddle point (flat trap!)',
      description: 'Slope is zero right at the center, yet it curves UP left/right and DOWN front/back.',
    };
  }
  return {
    label: 'Maximum (hilltop peak)',
    description: 'Every direction drops downward—great if maximizing score, terrible if minimizing error.',
  };
}
