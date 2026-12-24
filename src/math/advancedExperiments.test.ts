import assert from 'node:assert/strict';
import test from 'node:test';
import { ACTIVE_LESSONS, ORIGINAL_LESSON_COUNT, PHASES, getAdjacentLesson, getLessonById, getLessonsForPhase } from '../data/curriculum';
import { ADVANCED_EXPERIMENTS as experiments } from './advancedExperiments';

const close = (actual: number, expected: number, tol=1e-8) => assert.ok(Math.abs(actual-expected) < tol, `${actual} != ${expected}`);
const vals = (id: number, x: number) => experiments[id].calculate(x).map(([,v])=>v);

test('expanded roadmap has unique contiguous IDs, valid earlier prerequisites and phase membership', () => {
  assert.equal(ACTIVE_LESSONS.length, 132);
  assert.equal(PHASES.length, 18);
  assert.deepEqual(ACTIVE_LESSONS.map(l=>l.id),Array.from({length:132},(_,i)=>i+1));
  for (const lesson of ACTIVE_LESSONS) {
    assert.ok(PHASES.some(p=>p.id===lesson.phase));
    assert.ok(getLessonsForPhase(lesson.phase).includes(lesson));
    for (const id of lesson.prerequisites) {
      assert.ok(getLessonById(id), `missing prerequisite ${id}`);
      // Original authored graph has its own prerequisites. All added lessons are acyclic by construction.
      if (lesson.id>ORIGINAL_LESSON_COUNT) assert.ok(id<lesson.id, `forward dependency ${lesson.id} -> ${id}`);
    }
  }
  assert.equal(getAdjacentLesson(56,1)?.id,57);
  assert.equal(getAdjacentLesson(57,-1)?.id,56);
  assert.equal(getAdjacentLesson(130,1)?.id,131);
  assert.equal(getAdjacentLesson(132,1),undefined);
  assert.equal(getAdjacentLesson(1,-1),undefined);
});

test('every added lesson has an independent numeric experiment, finite throughout its slider range', () => {
  const advanced = ACTIVE_LESSONS.filter(l=>l.id>ORIGINAL_LESSON_COUNT);
  assert.deepEqual(Object.keys(experiments).map(Number).sort((a,b)=>a-b),advanced.map(l=>l.id));
  for (const l of advanced) {
    const e=experiments[l.id];
    assert.ok(e.min<=e.initial&&e.initial<=e.max&&e.step>0);
    for (let i=0;i<=Math.round((e.max-e.min)/e.step);i++) {
      const x=Math.min(e.max,e.min+i*e.step);
      const output=e.calculate(x);
      assert.ok(output.length, `no result on L${l.id}`);
      assert.ok(output.every(([label,v])=>label&&Number.isFinite(v)), `nonfinite L${l.id} input ${x}`);
    }
  }
});

test('AdamW, attention, causal mask, LoRA, denoising, PPO, GRPO and capstone computations match hand calculations', () => {
  close(vals(62,.01)[2],1.898);
  const attention=vals(82,1);
  close(attention[0]+attention[1],1);
  close(attention[2],2/(1+Math.exp(-1)));
  assert.deepEqual(vals(83,2),[.5,.5,0,0,0]);
  close(vals(93,-1)[1],2);
  close(vals(100,.6)[2],1.2*2.6);
  assert.deepEqual(vals(106,8).slice(0,2),[131072,6144]);
  assert.deepEqual(vals(111,10),[320,640]);
  close(vals(125,1)[2], Math.log(1+Math.E));
  close(vals(127,2)[1],1/Math.sqrt(2/3+1e-8));
  close(vals(131,.2)[0],.5);
  close(vals(131,.2)[3], Math.log(1+Math.exp(-1)));
});
