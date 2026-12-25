import assert from 'node:assert/strict';
import test from 'node:test';
import { COURSE, COURSE_TOTAL, LABELS, PHASE_GROUPS, moveCourse, parseCourse, stepAt } from '../course';
import { ACTIVE_LESSONS, PHASES } from '../curriculum';
import { ALGORITHMS_CATALOG } from '../algorithmsCatalog';
import { INTRO, PROJECTS } from '../courseActivities';
import { WORKSHOPS } from '../depth/workshops';
import { ARGUMENTS } from '../depth/proofs';
import { MODERN_AI_BRIDGES, SELF_CHECK_QUESTIONS, UNIVERSAL_AI_TRICKS } from '../deepMastery';
import { CHECK_ROUTES, MODERN_ROUTES } from '../studyRoutes';
import { phaseTrace } from '../depth/traces';

const ofKind = (kind:keyof typeof LABELS)=>COURSE.filter(s=>s.kind===kind);
const index = (key:string)=>COURSE.indexOf(stepAt(key)!);

test('One continuous course covers the complete catalog with stable unique destinations',()=>{
  assert.equal(COURSE[0].key,'intro-1');
  assert.equal(COURSE.at(-1)?.kind,'finish');
  assert.equal(new Set(COURSE.map(s=>s.key)).size,COURSE.length);
  assert.deepEqual(PHASE_GROUPS.flatMap(p=>p.steps),COURSE.slice(0,-1));
  assert.deepEqual(ofKind('lesson').map(s=>s.after),ACTIVE_LESSONS.map(l=>l.id));
  for (const s of COURSE) assert.ok(s.title && LABELS[s.kind],s.key);
  const sources = {intro:INTRO,math:WORKSHOPS,lab:ALGORITHMS_CATALOG,block:UNIVERSAL_AI_TRICKS,
    bridge:MODERN_AI_BRIDGES,oral:SELF_CHECK_QUESTIONS,project:PROJECTS};
  for (const [kind,source] of Object.entries(sources)) {
    assert.deepEqual(ofKind(kind as keyof typeof LABELS).map(s=>s.index).sort((a,b)=>a-b),source.map((_,i)=>i));
  }
  for (const kind of ['training','compare','finish'] as const) assert.equal(ofKind(kind).length,1);
  assert.ok(ofKind('lab').every(s=>index(s.key)<index('compare-1')));
});

test('Applications, proofs, projects and phase checkpoints follow their prerequisites',()=>{
  let last = 0;
  for (const s of COURSE) {
    if (s.kind==='lesson') last++;
    assert.equal(s.after,last);
    if (s.kind==='lab') assert.equal(ALGORITHMS_CATALOG[s.index].linkedLessonId,last);
    if (s.kind==='math') assert.equal(WORKSHOPS[s.index].afterLesson,last);
    if (s.kind==='project') assert.equal(Math.max(...PROJECTS[s.index][1]),last);
    if (s.kind==='oral') assert.ok(CHECK_ROUTES[SELF_CHECK_QUESTIONS[s.index].id].every(id=>id<=last));
    if (s.kind==='bridge') {
      const topic = MODERN_AI_BRIDGES[s.index];
      assert.ok([...topic.prerequisiteLessons,...MODERN_ROUTES[topic.id]].every(id=>id<=last));
    }
  }
  for (const [id,a] of Object.entries(ARGUMENTS)) {
    if (a.revisit) assert.equal(stepAt('proof-'+id)?.after,a.revisit);
  }
  for (const p of PHASES) {
    const lastStep = PHASE_GROUPS[p.id].steps.at(-1)!;
    assert.equal(lastStep.key,'trace-'+p.id);
    assert.ok(phaseTrace(p.id,0).lesson<=lastStep.after);
  }
  assert.equal(COURSE[index('lesson-42')+1].key,'lab-linear-reg');
  assert.equal(COURSE[index('lesson-46')+1].key,'training-1');
  assert.equal(COURSE[index('training-1')+1].key,'project-1');
});

test('Only Continue records a study step. Back, jumping and revisiting do not duplicate credit',()=>{
  let state = parseCourse(null);
  state = moveCourse(state,COURSE[1],COURSE[0]);
  state = moveCourse(state,COURSE[0]);
  state = moveCourse(state,COURSE[1],COURSE[0]);
  state = moveCourse(state,stepAt('lab-linear-reg')!);
  assert.deepEqual(state.studied,['intro-1']);
  assert.deepEqual(parseCourse(JSON.stringify(state)),state);
  for (let i=0;i<COURSE_TOTAL;i++) state=moveCourse(state,COURSE[i+1],COURSE[i]);
  assert.equal(state.studied.length,COURSE_TOTAL);
  assert.equal(state.current,'finish-1');
  assert.deepEqual(state.python,[]);
});

test('Recover safely from corrupt data and keep only known study and Python step keys',()=>{
  const empty = parseCourse(null);
  assert.deepEqual(parseCourse('broken'),empty);
  assert.deepEqual(parseCourse('null'),empty);
  assert.deepEqual(parseCourse(JSON.stringify({current:'oops',studied:['lesson-5','lesson-5','unknown','finish-1'],
    python:['trace-1','lesson-1','trace-1','trace-55']})),
    {current:'intro-1',studied:['lesson-5'],python:['trace-1']});
});
