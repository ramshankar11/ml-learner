import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { parseRatings, CodeTrace, Derivation } from '../../components/engine/DepthGuide';
import { answerMatches } from '../../components/engine/IndependentCheck';
import { ACTIVE_LESSONS, getLessonById, PHASES } from '../curriculum';
import { WALKTHROUGHS } from '../depth/walkthroughs';
import { WORKSHOPS } from '../depth/workshops';
import { ARGUMENTS } from '../depth/proofs';
import { phaseTrace, TRACE_VARIANTS } from '../depth/traces';

test('Every lesson has three reasoning steps and an independent explanation prompt', () => {
  assert.deepEqual(Object.keys(WALKTHROUGHS).map(Number),ACTIVE_LESSONS.map(l=>l.id));
  const seen = new Set<string>();
  for (const {id} of ACTIVE_LESSONS) {
    const card = WALKTHROUGHS[id];
    assert.equal(card.steps.length,3);
    for (const line of [...card.steps,card.trace,card.question,card.explanation]) {
      assert.ok(line.trim().length>0 && !seen.has(line), 'Missing or repeated text at '+id);
      seen.add(line);
    }
    const html = renderToStaticMarkup(createElement(CodeTrace,{id}));
    assert.match(html,/Compare my reasoning/);
    assert.doesNotMatch(html,/I explained it/);
    const derivation = renderToStaticMarkup(createElement(Derivation,{id,onOpen:()=>{}}));
    assert.match(derivation,/Where does this rule come from/);
    if (ARGUMENTS[id]) assert.match(derivation,/Go further/);
  }
});

test('Workshop and extra proof links resolve, with later reading explicitly identified', () => {
  assert.equal(new Set(WORKSHOPS.map(w=>w.title)).size,18);
  for (const workshop of WORKSHOPS) {
    assert.ok(workshop.idea && workshop.example && workshop.question && workshop.solution);
    assert.ok(workshop.lessons.length);
    assert.equal(new Set(workshop.lessons).size,workshop.lessons.length);
    for (const id of workshop.lessons) assert.equal(getLessonById(id)?.status,'active');
  }
  for (const [id, argument] of Object.entries(ARGUMENTS)) {
    assert.ok(getLessonById(Number(id)) && argument.steps.length>=3);
    if (argument.revisit) assert.ok(argument.revisit>Number(id) && getLessonById(argument.revisit));
  }
});

test('Self-ratings preserve only known lessons and rating types', () => {
  assert.deepEqual(parseRatings('broken'),{});
  assert.deepEqual(parseRatings('null'),{});
  assert.deepEqual(parseRatings('{"1":"review","2":"explained","3":"passed","999":"review"}'),
    {1:'review',2:'explained'});
});

test('Every phase has five distinct paper programs and accepts its rounded answers', () => {
  for (const phase of PHASES) {
    const programs = new Set<string>();
    for (let i=0;i<TRACE_VARIANTS;i++) {
      const t=phaseTrace(phase.id,i);
      assert.equal(getLessonById(t.lesson)?.phase,phase.id);
      assert.ok(t.reason && t.task && t.python.includes('print('));
      assert.ok(answerMatches(t.answer.toFixed(3),t.answer));
      programs.add(t.python);
    }
    assert.equal(programs.size,5);
  }
  assert.throws(()=>phaseTrace(0,0));
  assert.throws(()=>phaseTrace(1,TRACE_VARIANTS));
});

test('Check Bessel, softmax, variance and Gaussian examples independently',()=>{
  const pairs = [[0,0],[0,2],[2,0],[2,2]];
  const average = pairs.reduce((total,[a,b])=>total + (a-b)**2/2,0)/4;
  assert.equal(average,1);
  assert.ok(Math.abs(.8*(1-.8)-.16)<1e-10);
  assert.ok(Math.abs(.8*(1-.8)+(1-.8)-(1-.8*.8))<1e-10);
  assert.equal(Number(((1+.25-1-Math.log(.25))/2).toFixed(3)),.818);
  const logLoss = (x:number)=>Math.log(1+Math.exp(-2*x));
  assert.ok(Math.abs((logLoss(.01)-logLoss(-.01))/.02+1)<1e-10);
});

test('The training example reproduces both updates and keeps test rows out of scaling',()=>{
  const inputs = [10,14], labels = [3,7];
  const mean = (inputs[0]+inputs[1])/2;
  const spread = Math.sqrt(inputs.reduce((s,x)=>s+(x-mean)**2,0)/2);
  const z = inputs.map(x=>(x-mean)/spread);
  let w=0, b=0;
  for (const expected of [[29,-4,-10],[7.25,-2,-5]]) {
    const errors = z.map((x,i)=>w*x+b-labels[i]);
    const dw = errors.reduce((s,v,i)=>s+v*z[i],0);
    const db = errors[0]+errors[1];
    assert.deepEqual([errors.reduce((s,v)=>s+v**2,0)/2,dw,db],expected);
    w -= .25*dw;
    b -= .25*db;
  }
  assert.deepEqual([16,18].map(x=>w*(x-mean)/spread+b),[6.75,8.25]);
});
