import assert from 'node:assert/strict';
import test from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import katex from 'katex';
import {films} from '../films';
import {READINGS} from '../courseConnections';
import {dueReadings,parseSchedule,rate,today} from '../recap';
import {drawing} from '../../components/course/Motion';
import {FilmPlayer} from '../../components/course/Film';

test('Every reading opens with its own question and a playable explanation',()=>{
  assert.deepEqual(Object.keys(films),READINGS.map(s=>s.key));
  const seen=new Set<string>();
  for(const {key} of READINGS){
    const film=films[key];
    assert.ok(film.frames.length>=3,key);
    if(seen.size)assert.ok(film.earlier && seen.has(film.earlier),key);
    seen.add(key);
    assert.match(film.frames[0][1],/\?/,key);
    const html=renderToStaticMarkup(createElement(FilmPlayer,{code:key}));
    assert.match(html,/aria-label="Play"/);
    assert.match(html,/aria-label="Next step"/);
    assert.doesNotMatch(html,/katex-error|NaN|undefined/);
    assert.equal((html.match(/aria-label="Step \d+"/g)??[]).length,film.frames.length);
  }
});

test('All equations compile, every drawing renders, and voice lines are plain speech',()=>{
  const lines=new Set();
  for(const [key,{frames}] of Object.entries(films)){
    for(const [i,[expr,line]] of frames.entries()){
      assert.ok(expr.trim().length>0 && line.length>15,key);
      assert.ok(!lines.has(line),key);
      lines.add(line);
      assert.doesNotMatch(line,/[\\$<>{}]/);
      katex.renderToString('\\displaystyle '+expr,{throwOnError:true,strict:'error'});
      const diagram=drawing(key,i);
      assert.ok(diagram,key);
      if(diagram){
        const html=renderToStaticMarkup(diagram);
        assert.match(html,/role="img" aria-label=/);
        assert.doesNotMatch(html,/NaN|undefined|Infinity/);
      }
    }
  }
});

test('Recall does not pull in unseen lessons and struggles take priority over new cards',()=>{
  const keys=['intro-1','intro-2','lesson-12','lab-decision-tree'];
  let state=rate({},'lesson-12',false,100);
  state=rate(state,'intro-2',true,100);
  assert.deepEqual(dueReadings(keys,state,100).map(s=>s.key),['lesson-12','intro-1']);
  assert.deepEqual(dueReadings(keys,state,101).map(s=>s.key),['lesson-12','intro-2','intro-1']);
  assert.deepEqual(parseSchedule(JSON.stringify(state)),state);
  assert.deepEqual(parseSchedule('{"intro-1":{"due":-1,"level":2},"lesson-111":{"level":9,"due":0}}'),{});
  assert.deepEqual(parseSchedule('bad'),{});
});

test('Recall spacing follows local calendar days and cannot be accelerated by replay',()=>{
  let state={};
  let day=today(new Date(2026,11,31,23,59));
  assert.equal(today(new Date(2027,0,1,0,1)),day+1);
  for(const delay of [1,3,7,14,30,30]){
    const result=rate(state,'intro-1',true,day);
    assert.equal(result['intro-1'].due,day+delay);
    assert.equal(rate(result,'intro-1',true,day),result);
    state=result;
    day+=delay;
  }
  assert.equal(rate(state,'intro-1',false,day)['intro-1'].level,0);
});
