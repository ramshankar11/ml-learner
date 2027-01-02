import assert from 'node:assert/strict';
import test from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import App from '../../App';
import {READINGS, OPTIONAL, linkedLesson, playerDestination, matchesReading} from '../courseConnections';
import {examples} from '../inlineLessons';
import {exampleArt} from '../../components/course/visuals/inline';
import {lessonTrack, restorePosition, restoreV3} from '../lessonTrack';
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
  assert.ok(next.find(b=>b.shot)?.equation?.includes('k_2=[0,5]'));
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

test('Older bookmarks keep the original calculation after inserting worked examples and openings',()=>{
  for(const {key} of READINGS){
    const frames=lessonTrack(key);
    const original=frames.filter(b=>!b.example&&!b.opening);
    for(let i=1;i<original.length;i++){
      assert.equal(frames[restorePosition(frames,i)],original[i],key);
    }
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

test('A visual question and answer lead into the first equation in every lesson',()=>{
  const scripts=new Set<string>();
  for (const {key:code} of READINGS){
    const track=lessonTrack(code);
    assert.ok(track[0].text.endsWith('?'),code);
    assert.equal(track[0].title,track[1].title);
    const views=track.slice(0,2).map((b,index)=>{
      assert.ok(b.opening&&!b.equation,code);
      assert.doesNotMatch(b.text,/[$\\]/,code);
      assert.ok(!scripts.has(b.text),code);
      scripts.add(b.text);
      const html=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index,pause:()=>{}}));
      assert.doesNotMatch(html,/film-expression|katex/,code);
      return html.match(/<svg.*?<\/svg>/s)?.[0].replace(/aria-label=".*?"/g,'');
    });
    assert.ok(views[0]&&views[1],code);
    assert.notEqual(views[0],views[1],code);
    assert.ok(track[2].equation&&(track[2].visual||track[2].shot),code);
  }
});

test('Moved material does not interrupt the surrounding topic or displace old bookmarks',()=>{
  const one=lessonTrack('lesson-1');
  assert.ok(one.findIndex(b=>b.example?.id==='math-1')<one.findIndex(b=>b.shot==='order0'));
  assert.equal(one[restoreV3('lesson-1',one,24)].example?.id,'math-1');
  for(const [from,to,id,start,len] of [
    [29,32,'math-8',37,3],[39,33,'proof-30',19,10],[79,80,'math-15',38,4],[85,132,'compare-1',22,3]
  ] as const){
    const key='lesson-'+from;
    const track=lessonTrack(key);
    assert.ok(!track.some(b=>b.example?.id===id));
    assert.ok(lessonTrack('lesson-'+to).some(b=>b.example?.id===id));
    assert.equal(restoreV3(key,track,start),start+2);
    assert.equal(restoreV3(key,track,start+len),start+2);
  }
  for(const {key} of READINGS){
    const track=lessonTrack(key);
    assert.equal(restoreV3(key,track,0),0);
    assert.equal(restoreV3(key,track,-1),0);
    assert.equal(restoreV3(key,track,NaN),0);
    assert.equal(restoreV3(key,track,1),3);
  }
});
