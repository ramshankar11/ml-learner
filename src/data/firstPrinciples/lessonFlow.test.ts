import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuidedBoard } from '../../components/course/GuidedBoard';
import { headingFor, READINGS } from '../courseConnections';
import { lessonGuide } from '../lessonGuide';
import { searchLessons } from '../lessonSearch';
import { chapters, lessonTrack } from '../lessonTrack';

test('Each lesson has one opening, a worked explanation and a closing answer with visible maths',()=>{
  assert.deepEqual(Object.keys(lessonGuide),READINGS.map(s=>s.key));
  for(const step of READINGS){
    const code=step.key;
    const track=lessonTrack(code);
    assert.ok(track[0].opening && track[1].opening,code);
    assert.ok(track.findIndex(b=>b.work===0)>1,code);
    assert.equal(track.filter(b=>b.application).length,1,code);
    const end=track.at(-1)!;
    assert.ok(end.application && end.equation,code);
    assert.doesNotMatch(end.text,/^(Yes|No|It depends)[.,!]/i,code);
    const html=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index:track.length-1,pause:()=>{}}));
    assert.match(html,/class="film-expression"/,code);
    assert.match(html,/<strong>[^<]+\.<\/strong><span>.+<\/span>/,code);
    for(const [p,title] of Object.entries(lessonGuide[code].headings??{})){
      const first=track.find(b=>b.paragraph===Number(p));
      assert.equal(first?.title,title,code+' paragraph '+p);
    }
    for(const beat of track.filter(b=>b.paragraph))assert.notEqual(beat.title,headingFor(step),code);
  }
});

test('Outline finds familiar terms, exact lesson numbers and historical equation text',()=>{
  const topics:Record<string,number>={
    'z score':29,'Z-score':29,SGD:47,PCA:49,backprop:54,LSTM:74,QKV:81,
    'kv cache':111,'grouped-query attention':125,'X^T G':54,'4.113/5.113':82,
    'lesson 54':54,'learning rate':63,'logarithm':4,'softmax':40,
  };
  for(const [query,id] of Object.entries(topics)){
    assert.equal(searchLessons(query)[0]?.step.key,'lesson-'+id,query);
  }
  assert.equal(searchLessons('54').length,1);
  assert.equal(searchLessons('999').length,0);
  assert.equal(searchLessons('PCA')[0].section,undefined);
});

test('Every section title can be found on its own playback timeline',()=>{
  for(const {key} of READINGS){
    const track=lessonTrack(key);
    for(const {title} of chapters(track)){
      const result=searchLessons(title).find(r=>r.step.key===key);
      assert.ok(result,key+' '+title);
      if(result.section){
        assert.equal(result.section.title,title,key);
        assert.equal(track[result.section.start].title,title,key);
      }
    }
  }
  for(const [query,key,shot] of [
    ['where the transpose comes','lesson-54','batch0'],
    ['X^T G','lesson-54','batch0'],
    ['why divide by the square root','lesson-82','width0'],
  ]){
    const hit=searchLessons(query)[0];
    assert.equal(hit.step.key,key);
    assert.ok(hit.section,query);
    assert.equal(lessonTrack(key)[hit.section.start].shot,shot);
  }
});
