import assert from 'node:assert/strict';
import test from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import App from '../../App';
import {READINGS, OPTIONAL, linkedLesson, playerDestination, matchesReading} from '../courseConnections';
import {examples} from '../inlineLessons';
import {exampleArt} from '../../components/course/visuals/inline';
import {lessonTrack, restorePosition} from '../lessonTrack';
import {workingTerms} from '../symbolKeys';
import {GuidedBoard} from '../../components/course/GuidedBoard';

test('The course opens directly on one visual lesson, with no extra activity or article',()=>{
  const html=renderToStaticMarkup(createElement(App));
  assert.match(html,/data-step="intro-1"/);
  assert.equal(html.match(/aria-label="Visual explanation"/g)?.length,1);
  assert.match(html,/A model is a rule we use to make a prediction/);
  assert.doesNotMatch(html,/<article|More practice|Recap|Optional|quiz|<footer|Next lesson/i);
});

test('Old activity locations lead to a lesson, including saved workshop and lab URLs',()=>{
  for(const s of READINGS)assert.equal(playerDestination(s.key),s);
  for(const s of OPTIONAL){
    const target=playerDestination(s.key);
    assert.equal(target?.kind,'lesson',s.key);
    assert.equal(target?.after,s.after,s.key);
  }
  assert.equal(linkedLesson(new URLSearchParams('lesson=29'))?.key,'lesson-29');
  assert.equal(linkedLesson(new URLSearchParams('view=algorithms&algo=knn&lesson=4'))?.key,'lesson-50');
  assert.equal(linkedLesson(new URLSearchParams('step=intro-4&lesson=3'))?.key,'intro-4');
  assert.equal(playerDestination('finish-1')?.kind,'finish');
  assert.equal(playerDestination('bad-link'),undefined);
});

test('Every opening explains the topic before the first question in the picture',()=>{
  for(const {key:code} of READINGS){
    const track=lessonTrack(code);
    const html=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index:0,pause:()=>{}}));
    assert.match(html,/<strong>[^?]+\.<\/strong><span>.+<\/span>/,code);
  }
});

test('The second key and its value stay fixed when computing attention scores',()=>{
  const code='lesson-81',track=lessonTrack(code);
  for(const [index,beat] of track.entries()){
    if(beat.picture!=='explain')continue;
    const board=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index,pause:()=>{}}));
    assert.match(board,/>10<\/text>/);
    assert.doesNotMatch(board,/>100<\/text>/);
  }
  const next=lessonTrack('lesson-82');
  assert.ok(next[0].equation?.includes('k_2=[0,5]'));
  assert.ok(next.find(b=>b.shot==='att2')?.equation?.endsWith('1(0)+0(5)=0'));
  assert.deepEqual(workingTerms('lesson-81','k_1=[2,0],\\quad k_2=[0,2]'),[['k','what to match against']]);
});

test('Teaching from workshops, projects, proof revisits, comparisons and modern topics plays in place',()=>{
  const expected=OPTIONAL.filter(s=>['math','project','proof','compare','bridge'].includes(s.kind));
  assert.deepEqual(new Set(examples.map(e=>e.source)),new Set(expected.map(s=>s.key)));
  for(const entry of examples){
    const owner=playerDestination(entry.source)!;
    assert.equal(owner.after,entry.lesson,entry.id);
    assert.ok(matchesReading(owner,entry.title));
    const frames=lessonTrack(owner.key);
    const start=frames.findIndex(b=>b.example?.id===entry.id);
    assert.ok(start>0,entry.id);
    const art=exampleArt[entry.id];
    assert.equal(art.count,entry.frames.length,entry.id);
    const drawings=new Set<string>();
    for(const [i,[equation,text]] of entry.frames.entries()){
      const b=frames[start+i];
      assert.equal(b.example?.id,entry.id);
      assert.equal(b.example?.n,i);
      assert.equal(b.text,text);
      assert.equal(b.equation,equation);
      const html=renderToStaticMarkup(createElement(GuidedBoard,{code:owner.key,track:frames,index:start+i,pause:()=>{}}));
      assert.doesNotMatch(html,/<details|<summary|<select|<dialog|katex-error/);
      drawings.add(html.match(/<svg.*?<\/svg>/s)![0].replace(/aria-label=".*?"/g,'').replace(/<text.*?<\/text>/gs,''));
    }
    assert.ok(drawings.size>=2,entry.id);
  }
});

test('All existing slide positions resume on the same original step',()=>{
  for(const {key} of READINGS){
    const frames=lessonTrack(key);
    const original=frames.filter(b=>!b.example);
    original.forEach((beat,i)=>assert.equal(frames[restorePosition(frames,i)],beat,key));
    for(const invalid of [-1,0.5,NaN,original.length])assert.equal(restorePosition(frames,invalid),0);
  }
});

test('The player has no hidden teaching routes or chapter menus',()=>{
  const html=renderToStaticMarkup(createElement(App));
  assert.doesNotMatch(html,/<details|<summary|<select|Jump to part|More practice|Optional material/);
  for(const {key} of READINGS){
    for(const beat of lessonTrack(key)){
      assert.doesNotMatch(beat.text,/\b(optional|expand this|see below|open the lab|try the exercise|click here)\b/i,key);
    }
  }
});
