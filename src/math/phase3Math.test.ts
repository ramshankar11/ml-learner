import assert from 'node:assert/strict';
import test from 'node:test';
import { applyMat2, type Mat2 } from './phase2Math';
import {
  changeOfBasisMatrix,
  det2,
  inverse2,
  isOnSameSpanLine,
  mulMat2,
  rank2,
  realEigen2x2,
  tensorRankName,
  tensorTotalElements,
  toBasisCoords,
} from './phase3Math';

test('determinant reflects scaling, flipping, and collapsing', () => {
  assert.equal(det2([[2, 0], [0, 3]]), 6);
  assert.equal(det2([[1, 0], [0, -1]]), -1); // mirror flip
  assert.equal(det2([[1, 2], [2, 4]]), 0); // squished flat
});

test('rank distinguishes full plane, line, and origin point', () => {
  assert.equal(rank2([[1, 0], [0, 1]]), 2);
  assert.equal(rank2([[1, 2], [2, 4]]), 1);
  assert.equal(rank2([[0, 0], [0, 0]]), 0);
});

test('inverse rewinds invertible matrix back to identity and rejects singular', () => {
  const M: Mat2 = [[2, 1], [1, 3]];
  const inv = inverse2(M);
  assert.ok(inv !== null);
  const id = mulMat2(inv, M);
  assert.ok(Math.abs(id[0][0] - 1) < 1e-6);
  assert.ok(Math.abs(id[1][1] - 1) < 1e-6);
  assert.ok(Math.abs(id[0][1]) < 1e-6);
  assert.ok(Math.abs(id[1][0]) < 1e-6);

  assert.equal(inverse2([[1, 2], [2, 4]]), null);
});

test('change of basis translates vectors and matrix actions cleanly', () => {
  const b1 = { x: 2, y: 1 };
  const b2 = { x: -1, y: 1 };
  const coords = toBasisCoords(b1, b2, { x: 3, y: 0 });
  assert.ok(coords !== null);
  // 1 * [2, 1] + (-1) * [-1, 1] = [3, 0]
  assert.ok(Math.abs(coords.x - 1) < 1e-6);
  assert.ok(Math.abs(coords.y - -1) < 1e-6);

  const rot90: Mat2 = [[0, -1], [1, 0]];
  const translated = changeOfBasisMatrix(b1, b2, rot90);
  assert.ok(translated !== null);
  // Identity basis keeps matrix identical
  const same = changeOfBasisMatrix({ x: 1, y: 0 }, { x: 0, y: 1 }, rot90);
  assert.ok(same !== null);
  assert.ok(Math.abs(same[0][1] - -1) < 1e-6);
});

test('eigenvectors remain on their own span line after transformation', () => {
  const M: Mat2 = [[3, 1], [0, 2]];
  const eigen = realEigen2x2(M);
  assert.equal(eigen.length, 2);
  for (const e of eigen) {
    const out = applyMat2(M, e.vector);
    assert.ok(isOnSameSpanLine(e.vector, out, 1e-4));
    assert.ok(Math.abs(out.x - e.value * e.vector.x) < 1e-4);
    assert.ok(Math.abs(out.y - e.value * e.vector.y) < 1e-4);
  }

  // Pure 90° rotation has no real eigenvectors
  const rot90: Mat2 = [[0, -1], [1, 0]];
  assert.equal(realEigen2x2(rot90).length, 0);
});

test('tensor helpers count elements and name ranks 0D through 4D', () => {
  assert.equal(tensorTotalElements([]), 1);
  assert.equal(tensorTotalElements([4]), 4);
  assert.equal(tensorTotalElements([2, 3, 4]), 24);
  assert.equal(tensorTotalElements([16, 28, 28, 3]), 37632);
  assert.equal(tensorRankName(0), 'Scalar (0D)');
  assert.equal(tensorRankName(4), 'Batch of Cubes (4D)');
});
