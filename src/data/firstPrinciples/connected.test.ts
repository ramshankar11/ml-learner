import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { Reading, Supplement } from '../../components/course/Reading';
import { CHAPTERS } from '../chapters';
import { headingFor, adjacentReadings, matchesReading, READINGS, OPTIONAL, readingText, READING_PATH } from '../courseConnections';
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

test('Readings are self-contained prose, all maths renders, interactive supplements start closed', () => {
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
    assert.doesNotMatch(html,/<button|<details|<h[1-6]|<input|katex-error/);
  }
  const extra=renderToStaticMarkup(createElement(Supplement,{title:'Optional',children:'practice form'}));
  assert.doesNotMatch(extra,/practice form| open=/);
});

test('Search accepts topic, number and phrases from an explanation',()=>{
  for (const q of ['29','Z-score','signed deviations','mean squared error','gradient']) {
    assert.ok(READINGS.some(s=>matchesReading(s,q)),q);
  }
  assert.ok(matchesReading(stepAt('lesson-29')!, 'z-score'));
  assert.ok(matchesReading(stepAt('lesson-82')!, 'softmax'));
});
