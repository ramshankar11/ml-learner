import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { challenges, FinalReview } from '../../components/course/FinalReview';
import { WorkedMath } from '../../components/course/Working';
import { PracticeText } from '../../components/course/MathText';
import { REASONING } from '../lessonReasoning';
import { stepAt } from '../course';
import { READINGS, readingText } from '../courseConnections';
import { workings } from '../workings';

test('Review prompts precede solutions and cover independent calculations',()=>{
  const initial=renderToStaticMarkup(createElement(FinalReview,{openLesson:()=>{}}));
  assert.match(initial,/Show solution/);
  assert.doesNotMatch(initial,/worked-value|Worked solution/);
  const expected=[(15-6)/3,((1.7-2)**2+(4.7-6)**2)/2,4*3+3,2*0*3+5*1*2,2/(2+8),(3+9)/2,(1+2)/2,-0.1*3*(0.5-1),2/4,Math.sqrt(.5*.5/400)];
  assert.equal(challenges.length,expected.length);
  challenges.forEach((item,i)=>{
    assert.ok(Math.abs(item.answer-expected[i])<1e-9);
    assert.ok(READINGS.some(s=>s.kind==='lesson' && s.after===item.lesson));
    assert.doesNotMatch(renderToStaticMarkup(createElement(WorkedMath,{item})),/katex-error/);
    for (const [,math] of item.rows) katex.renderToString(math,{throwOnError:true,strict:'error'});
  });
});

test('Worked examples link the same data across lessons',()=>{
  assert.deepEqual(Object.keys(workings).sort(),READINGS.map(s=>s.key).sort());
  const loss=(w:number,b:number)=>((b-w-3)**2+(b+w-7)**2)/2;
  for (const [w,b] of [[0,0],[1,2.5],[1.5,3.75]]) {
    const r=w/4;
    assert.equal(loss(w,b),29*(1-2*r)**2);
  }
  assert.ok(workings['lesson-46'].rows.some(([,m])=>m.includes('=6.75')));
  const h=1+Math.tanh(1), score=0.1*h*h/2;
  const probability=1/(1+Math.exp(-2*score));
  assert.ok(workings['lesson-131'].rows.at(-1)![1].endsWith((-Math.log(probability)).toFixed(3)));
});

test('Practice questions spell out the assumptions needed by the answer key',()=>{
  assert.match(REASONING[18].question,/horizontal unit/);
  assert.match(REASONING[45].question,/λw²/);
  assert.equal(REASONING[45].answer,2*.5*(-3));
  assert.equal(REASONING[55].answer,8*.5**2);
  assert.equal(REASONING[95].answer,5/6);
  assert.match(REASONING[78].question,/mean/);
  assert.doesNotMatch(readingText(stepAt('lesson-70')!).join(' '),/test set for the final choice/);
  assert.match(renderToStaticMarkup(createElement(PracticeText,{text:REASONING[90].question})),/latent mean /);
});
