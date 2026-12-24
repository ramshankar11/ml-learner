import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { CURRICULUM } from '../curriculum';
import { FIRST_PRINCIPLES } from './index';

test('Every active lesson has a complete first-principles guide', () => {
  const active = CURRICULUM.filter(l => l.status === 'active');
  assert.deepEqual(Object.keys(FIRST_PRINCIPLES).map(Number).sort((a,b) => a-b), active.map(l => l.id).sort((a,b) => a-b));
  for (const lesson of active) {
    const g = FIRST_PRINCIPLES[lesson.id];
    for (const text of [g.problem, g.name, g.meaning, g.application, g.check.question, g.check.answer]) {
      assert.ok(text.trim(), 'Missing explanation in lesson ' + lesson.id);
    }
    assert.ok(g.formulas.length > 0);
    assert.ok(g.steps.length >= 3);
    assert.notEqual(g.check.question, g.check.answer);
    for (const prerequisite of lesson.prerequisites) {
      assert.ok(FIRST_PRINCIPLES[prerequisite], 'Missing prerequisite: ' + prerequisite);
    }
  }
});

test('Every complete formula renders as valid KaTeX', () => {
  for (const [id, guide] of Object.entries(FIRST_PRINCIPLES)) {
    for (const f of guide.formulas) {
      assert.ok(f.read.trim(), 'Missing symbol explanation in lesson ' + id);
      assert.doesNotThrow(() => katex.renderToString(f.latex, { throwOnError: true, strict: 'error' }),
        'Invalid formula in lesson ' + id + ': ' + f.latex);
    }
  }
});
