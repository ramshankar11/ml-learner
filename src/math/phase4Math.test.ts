import assert from 'node:assert/strict';
import test from 'node:test';
import {
  chainExample,
  evalSurface,
  numDerivative,
  numSecondDerivative,
  powerDeriv,
  riemannMidpointSum,
  secantSlope,
  taylorQuad,
} from './phase4Math';

test('secant slope converges toward exact derivative of x^2', () => {
  const sq = (x: number) => x * x;
  const wide = secantSlope(sq, 3, 1); // (16 - 9) / 1 = 7
  const tight = secantSlope(sq, 3, 0.001); // ~6.001
  assert.equal(wide, 7);
  assert.ok(Math.abs(tight - 6) < 0.01);
  assert.ok(Math.abs(numDerivative(sq, 3) - 6) < 1e-4);
});

test('power rule and curvature match analytic formulas', () => {
  assert.ok(Math.abs(powerDeriv(2, 3) - 12) < 1e-6); // d/dx x^3 at 2 = 3*4 = 12
  const cube = (x: number) => x * x * x;
  assert.ok(Math.abs(numSecondDerivative(cube, 2) - 12) < 0.01); // d^2/dx^2 x^3 = 6x = 12
});

test('chain rule matches finite difference on neuron squared error', () => {
  const x = 2;
  const w = 1.5;
  const b = 1;
  const target = 6;
  const c = chainExample(x, w, b, target);
  // u = 1.5*2 + 1 = 4, err = -2, loss = 4, dL/du = -4, dL/dw = -8, dL/db = -4
  assert.equal(c.u, 4);
  assert.equal(c.loss, 4);
  assert.equal(c.dL_dw, -8);
  assert.equal(c.dL_db, -4);

  const numW = numDerivative((ww) => chainExample(x, ww, b, target).loss, w);
  assert.ok(Math.abs(numW - c.dL_dw) < 1e-4);
});

test('Riemann midpoint sum converges to exact integral of x^2 from 0 to 3 (= 9)', () => {
  const sq = (x: number) => x * x;
  const coarse = riemannMidpointSum(sq, 0, 3, 4);
  const fine = riemannMidpointSum(sq, 0, 3, 120);
  assert.ok(Math.abs(fine - 9) < 0.005);
  assert.ok(Math.abs(fine - 9) < Math.abs(coarse - 9));
});

test('Taylor quadratic hugs sin(x) closely near expansion point', () => {
  const approx = taylorQuad(Math.sin, 0, 0.25);
  assert.ok(Math.abs(approx - Math.sin(0.25)) < 0.005);
});

test('surface partial derivatives match finite differences for bowl and saddle', () => {
  const b = evalSurface('bowl', 2, -1);
  assert.equal(b.dx, 1);
  assert.equal(b.dy, -1);

  const s = evalSurface('saddle', 2, 3);
  const ndx = numDerivative((xx) => evalSurface('saddle', xx, 3).z, 2);
  const ndy = numDerivative((yy) => evalSurface('saddle', 2, yy).z, 3);
  assert.ok(Math.abs(s.dx - ndx) < 1e-4);
  assert.ok(Math.abs(s.dy - ndy) < 1e-4);
});
