import assert from 'node:assert/strict';
import test from 'node:test';
import { answerMatches, readNumber } from '../../components/engine/IndependentCheck';
import { PROJECTS } from '../../components/engine/Projects';
import { ALGORITHMS_CATALOG } from '../algorithmsCatalog';
import { ACTIVE_LESSONS } from '../curriculum';
import { MODERN_AI_BRIDGES, SELF_CHECK_QUESTIONS, UNIVERSAL_AI_TRICKS } from '../deepMastery';
import { GLOSSARY, getGlossaryById } from '../glossary';
import { REASONING } from '../lessonReasoning';
import { BLOCK_ROUTES, CHECK_ROUTES, DESIGN_ROUTES, MODERN_ROUTES } from '../studyRoutes';

const lessons = ACTIVE_LESSONS.map(l => l.id);

function checkLinks(ids: number[]) {
  assert.ok(ids.length);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(lessons.includes(id), 'Missing lesson ' + id);
}

test('Each lesson has a distinct practice problem and an explanation before its formulas', () => {
  assert.deepEqual(Object.keys(REASONING).map(Number), lessons);
  const questions = new Set<string>();
  for (const {id, prerequisites} of ACTIVE_LESSONS) {
    if (prerequisites.length) checkLinks(prerequisites);
    assert.ok(prerequisites.every(p => p < id), 'Forward dependency in L' + id);
    const {question, why, solution, answer} = REASONING[id];
    assert.ok(question && why && solution && Number.isFinite(answer));
    assert.ok(answerMatches(String(answer), answer));
    questions.add(question);
  }
  assert.equal(questions.size, lessons.length);
});

test('Independent answers accept decimal input and reject blank or malformed guesses', () => {
  for (const bad of ['', ' ', '0x10', 'NaN', 'Infinity', '1e999', '2+2', '4abc', '.']) {
    assert.equal(readNumber(bad), null);
    assert.equal(answerMatches(bad, 0), false);
  }
  assert.equal(answerMatches(' −.75 ', -.75), true);
  assert.equal(answerMatches('0.333', 1/3), true);
  assert.equal(answerMatches('0.334', 1/3), false);
});

test('Recalculate selected results across the learning path', () => {
  const results = {
    1: 2 * 5 + 4, 29: (4 + 0 + 4) / 3, 42: 2 * (2 * 3 - 8) * 3,
    74: .5 * 4 + .25 * -.8, 82: 12 / Math.sqrt(9), 106: 10 * 2 + 2 * 20,
    131: 2 * -.25 + -1 * .25, 132: (4 + 5 + 6 - 2 - 4 - 6) / 3,
  };
  for (const [id, value] of Object.entries(results)) {
    assert.ok(answerMatches(String(value), REASONING[Number(id)].answer), 'Incorrect result for L' + id);
  }
});

test('All foundation cards and paper projects link to active lessons', () => {
  function checkRoutes(items: {id:string}[], routes: Record<string, number[]>) {
    assert.deepEqual(Object.keys(routes).sort(), items.map(i=>i.id).sort());
    Object.values(routes).forEach(checkLinks);
  }
  checkRoutes(UNIVERSAL_AI_TRICKS, BLOCK_ROUTES);
  checkRoutes(MODERN_AI_BRIDGES, MODERN_ROUTES);
  checkRoutes(SELF_CHECK_QUESTIONS, CHECK_ROUTES);
  Object.values(DESIGN_ROUTES).forEach(checkLinks);
  assert.equal(PROJECTS.length, 10);
  for (const [, ids, task, steps, prompt, explanation] of PROJECTS) {
    checkLinks(ids);
    assert.ok(task && steps.length >= 2 && prompt && explanation);
  }
});

test('Algorithms reach the intended lessons and all their glossary terms resolve', () => {
  assert.equal(new Set(GLOSSARY.map(t=>t.id)).size, GLOSSARY.length);
  for (const term of GLOSSARY) if (term.lessonId) checkLinks([term.lessonId]);
  for (const id of ['matMul','nabla','eigen']) assert.ok(getGlossaryById(id));
  const targets = Object.fromEntries(ALGORITHMS_CATALOG.map(a=>[a.id, a.linkedLessonId]));
  assert.deepEqual(targets, {
    'linear-reg':42, 'logistic-reg':43, knn:50, 'decision-tree':66, boosting:67,
    svm:68, 'naive-bayes':50, kmeans:50, pca:49, 'neural-net':54, transformer:85,
  });
  for (const a of ALGORITHMS_CATALOG) {
    checkLinks([a.linkedLessonId,...a.relatedLessons]);
    for (const t of [...a.coreTerms,...a.mathPlainBreakdown]) assert.ok(getGlossaryById(t.symbolId));
  }
});
