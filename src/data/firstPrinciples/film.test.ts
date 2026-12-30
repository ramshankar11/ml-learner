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
    const lesson=renderToStaticMarkup(createElement(FilmPlayer,{code:key}));
    assert.match(lesson,/aria-label="Lesson position"/);
    assert.doesNotMatch(lesson,/katex-error|NaN|undefined/);
    const html=renderToStaticMarkup(createElement(FilmPlayer,{code:key,recall:true}));
    assert.match(lesson,/aria-label="Play"/);
    assert.match(lesson,/aria-label="Next step"/);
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

import {lessonTrack,chapters} from '../lessonTrack';
import {derivations} from '../derivations';
import {readingText} from '../courseConnections';
import {workings} from '../workings';
import {GuidedBoard} from '../../components/course/GuidedBoard';

test('The player reaches the entire lesson and every line of its worked example',()=>{
  for(const step of READINGS){
    const code=step.key;
    const track=lessonTrack(code);
    const covered=derivations[code]?.covered??0;
    assert.ok(track.length>films[code].frames.length);
    assert.equal(chapters(track)[0].start,0);
    assert.ok(chapters(track).length>=2);
    for(const [p,raw] of readingText(step).entries()){
      if(p<covered)continue;
      const inTrack=track.filter(beat=>beat.paragraph===p+1);
      if(/^\$[^$]+\$$/.test(raw)){
        assert.equal(inTrack[0].equation,raw.slice(1,-1));
        assert.ok(inTrack[0].text.length>30);
      }else assert.equal(inTrack.map(t=>t.text).join(' '),raw,code);
    }
    const work=workings[code];
    assert.deepEqual(track.filter(b=>b.work!==undefined&&b.equation).map(b=>b.equation),work.rows.map(r=>r[1]));
    assert.ok(track.some(b=>b.work===work.rows.length));
    if(covered===0)assert.ok(track.some(b=>b.picture==='explain'));
  }
});
test('Every narrated step has a valid diagram or text and well-formed notation',()=>{
  for(const {key:code} of READINGS){
    const track=lessonTrack(code);
    for(const [index,b] of track.entries()){
      assert.ok(b.text.trim().length>0,code);
      if(b.equation)katex.renderToString(b.equation,{throwOnError:true,strict:'error'});
      const html=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index,pause:()=>{}}));
      assert.doesNotMatch(html,/katex-error|NaN|>undefined<|Infinity/,code+' '+index);
      if(b.shot)assert.match(html,/role="img"/);
    }
  }
});
test('The reasoning from measured perturbations to an actual update agrees numerically',()=>{
  const loss=(a:number,b:number)=>(2*a*b-3)**2;
  const check=(key:string,value:number)=>{
    const beat=lessonTrack('lesson-54').find(b=>b.shot===key)!;
    assert.ok(beat.equation?.includes(value.toFixed(key==='bp10'?3:4)),key);
  };
  check('bp3',loss(1.01,2));
  check('bp4',loss(1,2.01));
  check('bp10',loss(1-.01*8,2-.01*4));
  const s=Math.exp(2/Math.sqrt(2)),a=s/(s+1);
  assert.ok((1-a)*10>a*2);
  assert.ok(lessonTrack('lesson-82').find(b=>b.shot==='att7')?.equation?.includes((2*a+10*(1-a)).toFixed(2)));
});

test('Every reading has either a directed sequence or a two-stage transfer question',()=>{
  for(const {key} of READINGS){
    const track=lessonTrack(key);
    if(derivations[key]){
      assert.ok(track.filter(b=>b.shot).length>=5,key);
      assert.ok(!track.some(b=>b.experiment),key);
    } else {
      const [ask,answer]=track.slice(-2);
      assert.ok(ask.experiment,key);
      assert.equal(ask.experiment,answer.experiment);
      assert.equal(ask.reveal,false);
      assert.equal(answer.reveal,true);
      assert.match(ask.text,/\?/,key);
      assert.ok(answer.text.length>=50,key);
      for(const pair of ask.experiment.pairs){
        assert.ok(pair[0].length);
        assert.ok(pair.slice(1).every(Number.isFinite));
      }
    }
  }
});
