import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addVec2,
  scaleVec2,
  linearCombination,
  isDependent2D,
  l1Norm,
  l2Norm,
  normalizeVec2,
  dotVec2,
  cosineSimilarity,
  angleDegrees,
  applyMat2,
  matMul,
  transpose,
  hadamard,
  broadcastAddRow,
} from './phase2Math';

test('vector addition, scaling, and linear combinations match geometry', () => {
  assert.deepEqual(addVec2({ x: 2, y: 1 }, { x: -1, y: 3 }), { x: 1, y: 4 });
  assert.deepEqual(scaleVec2({ x: 2, y: -3 }, 2.5), { x: 5, y: -7.5 });
  assert.deepEqual(linearCombination(2, { x: 1, y: 0 }, 3, { x: 0, y: 1 }), { x: 2, y: 3 });
  assert.equal(isDependent2D({ x: 2, y: 1 }, { x: 4, y: 2 }), true);
  assert.equal(isDependent2D({ x: 1, y: 0 }, { x: 0, y: 1 }), false);
});

test('L1 and L2 norms and unit vector normalization', () => {
  const v = { x: 3, y: 4 };
  assert.equal(l1Norm(v), 7);
  assert.equal(l2Norm(v), 5);
  const unit = normalizeVec2(v);
  assert.ok(Math.abs(l2Norm(unit) - 1) < 1e-10);
});

test('dot product and scale-invariant cosine similarity', () => {
  const a = { x: 2, y: 1 };
  const b = { x: -1, y: 2 };
  assert.equal(dotVec2(a, b), 0);
  assert.ok(Math.abs(cosineSimilarity(a, b)) < 1e-10);
  assert.ok(Math.abs(angleDegrees(a, b) - 90) < 1e-6);

  // Scaling an arrow 5x multiplies dot product 5x, leaves cosine unchanged!
  const aScaled = scaleVec2(a, 5);
  const ref = { x: 3, y: 1 };
  assert.ok(Math.abs(dotVec2(aScaled, ref) - 5 * dotVec2(a, ref)) < 1e-10);
  assert.ok(Math.abs(cosineSimilarity(aScaled, ref) - cosineSimilarity(a, ref)) < 1e-10);
});

test('2x2 linear transformation maps basis vectors to columns', () => {
  const rot90 = [
    [0, -1],
    [1, 0],
  ] as const;
  assert.deepEqual(applyMat2(rot90, { x: 1, y: 0 }), { x: 0, y: 1 });
  assert.deepEqual(applyMat2(rot90, { x: 0, y: 1 }), { x: -1, y: 0 });
});

test('matrix multiplication, transpose, hadamard, and broadcast', () => {
  const A = [
    [1, 2],
    [3, 4],
    [5, 6],
  ]; // 3x2
  const B = [
    [2, 0, 1],
    [1, 3, -1],
  ]; // 2x3
  const C = matMul(A, B);
  assert.ok(C !== null);
  assert.equal(C.length, 3);
  assert.equal(C[0].length, 3);
  assert.deepEqual(C[0], [4, 6, -1]);

  assert.equal(matMul(A, [[1, 2]]), null); // 3x2 * 1x2 mismatch

  assert.deepEqual(transpose([[1, 2, 3], [4, 5, 6]]), [
    [1, 4],
    [2, 5],
    [3, 6],
  ]);

  assert.deepEqual(hadamard([[2, 3], [4, 5]], [[10, 0], [1, 2]]), [
    [20, 0],
    [4, 10],
  ]);

  assert.deepEqual(broadcastAddRow([[1, 2], [3, 4]], [10, 20]), [
    [11, 22],
    [13, 24],
  ]);
});
