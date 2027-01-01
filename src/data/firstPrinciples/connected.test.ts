import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { Reading } from '../../components/course/Reading';
import { workings } from '../workings';
import { CHAPTERS } from '../chapters';
import { figureFor, headingFor, adjacentReadings, matchesReading, READINGS, OPTIONAL, readingText, READING_PATH } from '../courseConnections';
import { COURSE, moveCourse, parseCourse, stepAt } from '../course';
import { ACTIVE_LESSONS } from '../curriculum';
import { INTRO } from '../courseActivities';

test('Continue follows the introduction and every concept in order, without activity detours', () => {
  assert.deepEqual(READINGS.map(s=>s.key), [
    ...INTRO.map((_,i)=>'intro-'+(i+1)),
    ...ACTIVE_LESSONS.map(l=>'lesson-'+l.id),
  ]);
  assert.equal(READING_PATH.at(-1)?.kind,'finish');
  let progress = parseCourse(null);
  for(const [i,s] of READING_PATH.entries()){
    assert.equal(progress.current,s.key);
    const {previous,next}=adjacentReadings(s);
    assert.equal(previous,READING_PATH[i-1]);
    assert.equal(next,READING_PATH[i+1]);
    if(next) progress=moveCourse(progress,next,s);
  }
  assert.deepEqual(progress.studied,READINGS.map(s=>s.key));
  assert.deepEqual(progress.python,[]);
});

test('Saved optional steps keep their place and reconnect to the adjacent readings', () => {
  assert.equal(OPTIONAL.length+READING_PATH.length,COURSE.length);
  for (const s of OPTIONAL) {
    const state = {current:s.key,studied:['intro-1',s.key],python:['trace-1']};
    assert.deepEqual(parseCourse(JSON.stringify(state)),state);
    const {previous,next}=adjacentReadings(s);
    assert.equal(previous,stepAt('lesson-'+s.after));
    assert.equal(next,stepAt('lesson-'+(s.after+1))??stepAt('finish-1'));
  }
});

test('Each paragraph and equation is rendered directly in the reading', () => {
  assert.deepEqual(Object.keys(CHAPTERS).map(Number), ACTIVE_LESSONS.map(l=>l.id));
  const seen = new Set<string>();
  for (const step of READINGS) {
    assert.ok(headingFor(step),step.key);
    const paragraphs=readingText(step);
    assert.ok(paragraphs.length>=2);
    for (const p of paragraphs) {
      assert.ok(p.trim() && !seen.has(p),step.key);
      seen.add(p);
      assert.doesNotMatch(p,/Meera|lunch|delivery|rider|pickup|shop|receipt|₹|quiz|unlock|tap to|click to/i);
      const parts=p.split('$');
      assert.equal(parts.length%2,1,step.key);
      for(let i=1;i<parts.length;i+=2) {
        assert.ok(parts[i].length);
        katex.renderToString(parts[i],{throwOnError:true,strict:'error'});
      }
    }
    const html=renderToStaticMarkup(createElement(Reading,{step}));
    assert.match(html,/<article/);
    const work=workings[step.key];
    assert.ok(work.title && work.conclusion && work.rows.length>=2,step.key);
    assert.ok(!work.after || (work.after>0 && work.after<=paragraphs.length));
    assert.ok(matchesReading(step,work.title),step.key);
    assert.ok(html.includes('class="worked"'));
    for(const [operation,math] of work.rows){
      assert.ok(operation && math);
      katex.renderToString(math,{throwOnError:true,strict:'error'});
    }
    const maths = [...paragraphs,work.conclusion].flatMap(p=>p.split('$').filter((_,i)=>i%2));
    const blocks = paragraphs.filter(p=>/^\$[^$]+\$$/.test(p));
    assert.equal(html.match(/<p>/g)?.length ?? 0, paragraphs.length-blocks.length,step.key);
    const content=html.replace(/<section class="worked"[\s\S]*?<\/section>/,'');
    const inline = paragraphs.flatMap(p=>p.split('$').filter((_,i)=>i%2));
    assert.equal(content.match(/class="katex"/g)?.length ?? 0,inline.length,step.key);
    for (const item of maths) katex.renderToString(item,{throwOnError:true,strict:'error'});
    assert.equal(html.match(/class="worked-value"/g)?.length,work.rows.length);
    for (const p of paragraphs) assert.doesNotMatch(p.split('$').filter((_,i)=>i%2===0).join(' '),/[=×÷]/,step.key);
    // Skip quoted attribute values. "A hidden variable" inside an SVG's
    // accessible description is not the HTML hidden attribute.
    assert.doesNotMatch(html, /<summary|<(?:[^>"]|"[^"]*")*\shidden\b|display:\s*none/);
    assert.doesNotMatch(html,/<button|<details|katex-error|NaN|Infinity/);
    assert.match(html, /<figure /);
    assert.match(html, /<figcaption>/);
    assert.doesNotMatch(html, /<input(?![^>]*type="range")/);
    const example=figureFor(step)!;
    assert.ok(example.after>0 && example.after<=paragraphs.length,step.key);
    assert.equal(html.match(/<h2[ >]/g)?.length,example.headings.length+2,step.key);
    assert.ok(matchesReading(step,example.question));
    for (const [index,heading] of example.headings) {
      assert.ok(index>=1 && index<=paragraphs.length,step.key);
      assert.ok(matchesReading(step,heading));
    }
    if (example.picture.kind==='table') {
      const rows=example.picture.rows;
      assert.ok(rows.length>1 && rows.every(row=>row.length===rows[0].length),step.key);
    }
  }
});

test('Search accepts topic, number and phrases from an explanation',()=>{
  for (const q of ['29','Z-score','signed deviations','mean squared error','gradient']) {
    assert.ok(READINGS.some(s=>matchesReading(s,q)),q);
  }
  assert.ok(matchesReading(stepAt('lesson-29')!, 'z-score'));
  assert.ok(matchesReading(stepAt('lesson-82')!, 'softmax'));
});

test('Worked reasoning stays on the main path from scaling through the backward pass',()=>{
  const steps: Record<number,string[]> = {
    29: ['[9, 11]', '(12-10)/1=2', '(12-10)/5=0.4'],
    42: ['6t-2', '\\partial w', '16/3-4=4/3', '12/13'],
    54: ['\\partial W_{ij}', 'X^T G', 'GW^T'],
    82: ['4.113/5.113', '3.56'],
    83: ['19.6%', 'negative infinity'],
    131: ['-0.0802', '+0.0401', 'finite difference'],
    132: ['2(4)+12=20', 'ten highest scores'],
  };
  for(const [id,terms] of Object.entries(steps)) {
    const page = READINGS.find(s=>s.key==='lesson-'+id)!;
    for (const term of terms) assert.ok(matchesReading(page,term),id+' '+term);
  }
});

test('Initial visual answers agree with the numerical examples',()=>{
  const figure = (id:number) => renderToStaticMarkup(createElement(Reading,{step:stepAt('lesson-'+id)!})).split('<figure ')[1].split('</figure>')[0];
  assert.match(figure(29),/z = 2</);
  assert.match(figure(29),/z = 0.4</);
  assert.match(figure(42),/Sum of squared errors = 6\/9/);
  assert.match(figure(54),/2 × 2 × 2 = 8/);
  const attention = (2*Math.exp(Math.SQRT2)+10)/(Math.exp(Math.SQRT2)+1);
  assert.ok(figure(82).includes(attention.toFixed(2)));
  assert.match(figure(132),/10 × 4 = 40 versus 2 × 4 \+ 12 = 20/);
});
