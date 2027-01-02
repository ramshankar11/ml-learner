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
    const review=recapTrack(key);
    assert.ok(review.every(b=>b.shot||b.visual),key);
    if(review.length<=9)assert.equal((html.match(/aria-label="Step \d+"/g)??[]).length,review.length);
    else assert.match(html,/aria-label="Lesson position"/);
    const practice=renderToStaticMarkup(createElement(FilmPlayer,{code:key,recall:true,practice:true}));
    assert.equal((practice.match(/aria-label="Step \d+"/g)??[]).length,film.frames.length);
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

import {lessonTrack,chapters,recapTrack} from '../lessonTrack';
import {derivations} from '../derivations';
import {readingText} from '../courseConnections';
import {workings} from '../workings';
import {GuidedBoard,companionScene} from '../../components/course/GuidedBoard';
import {plans,planId} from '../../components/course/visuals/Companion';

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
test('Every narrated step contains a drawing or a live visual demonstration and well-formed notation',()=>{
  for(const {key:code} of READINGS){
    const track=lessonTrack(code);
    for(const [index,b] of track.entries()){
      assert.ok(b.text.trim().length>0,code);
      if(b.equation)katex.renderToString(b.equation,{throwOnError:true,strict:'error'});
      const html=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index,pause:()=>{}}));
      assert.doesNotMatch(html,/katex-error|NaN|>undefined<|Infinity/,code+' '+index);
      const board=html.split('class="film-expression"')[0].split('class="film-caption"')[0];
      // Ignore KaTeX SVGs, icons and captions. A demonstration needs an
      // adjustable control as well as a visible representation of its state.
      if(/<svg\b/.test(board)){
        assert.match(board,/<(?:path|circle|line|rect|polyline|ellipse|polygon)\b/,code+' '+index);
      }else{
        assert.match(board,/class="atlas-(ratio|bars|mask)"/,code+' '+index);
        assert.match(board,/type="range"/,code+' '+index);
      }
      if(b.shot||b.visual)assert.match(html,/role="img"/);
    }
  }
});
test('Each reading has reachable scenes and the worked example changes shape',()=>{
  assert.equal(Object.keys(plans).length,READINGS.length);
  for(const {key} of READINGS){
    const plan=plans[planId(key)];
    const frames=lessonTrack(key);
    const seen=new Set<string>();
    const states=new Set<string>();
    if(plan.work.cues)assert.equal(plan.work.cues.length,workings[key].rows.length,key);
    for(const [i,beat] of frames.entries()){
      const s=companionScene(key,frames,i);
      if(!s)continue;
      seen.add(s.section);
      if(Array.isArray(s.seq)){
        assert.ok(frames.filter(b=>b.visual||b.shot)[s.n],key);
      }else{
        assert.ok(Number.isInteger(s.n)&&s.n>=0&&s.n<s.seq.count,key);
        if(beat.work!==undefined){
          const markup=renderToStaticMarkup(s.seq.render(s.n));
          states.add(markup.replace(/<text.*?<\/text>/g,''));
        }
      }
    }
    for(const start in plan.sections)assert.ok(seen.has('p'+start),key+' paragraph '+start);
    if(plan.figure)assert.ok(seen.has('figure'),key);
    assert.equal(states.size,workings[key].rows.length,key+' repeats a diagram across calculation steps');
  }
});

test('Unequal bin widths preserve the 4 to 1 ratio of areas',()=>{
  const diagram=plans[28].sections[7];
  assert.ok(!Array.isArray(diagram));
  const html=renderToStaticMarkup(diagram.render(diagram.count-1));
  const [[w1,h1],[w2,h2]]=Array.from(html.matchAll(/<rect[^>]*width="([\d.]+)" height="([\d.]+)"/g),m=>[Number(m[1]),Number(m[2])]);
  assert.equal(w2,3*w1);
  assert.ok(Math.abs(w1*h1/(w2*h2)-4)<1e-8);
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

test('Every reading starts with a visual argument that survives removing the labels',()=>{
  for(const {key:code} of READINGS){
    const track=recapTrack(code);
    assert.ok(track.length>=5,code);
    assert.deepEqual(lessonTrack(code).filter(b=>!b.opening&&!b.example).slice(0,track.length),track,code);
    assert.ok(track.slice(0,-1).some(b=>b.text.endsWith('?')),code);
    const diagrams=new Set<string>(),geometry=new Set<string>(),lines=new Set<string>();
    for(const [index,beat] of track.entries()){
      assert.ok(beat.equation?.trim(),code);
      assert.doesNotMatch(beat.text,/[\\$<>{}]/,code);
      lines.add(beat.text);
      const html=renderToStaticMarkup(createElement(GuidedBoard,{code,track,index,pause:()=>{}}));
      const svg=html.match(/<svg[^>]*>(.*?)<\/svg>/s)?.[1];
      assert.ok(svg,code);
      diagrams.add(svg);
      geometry.add(svg.replace(/<text.*?<\/text>/gs,''));
    }
    assert.equal(lines.size,track.length,code);
    assert.ok(diagrams.size>=5,code);
    assert.ok(geometry.size>=3,code);
  }
});

test('Follow-up experiments keep the prediction separate from the reveal',()=>{
  for(const {key} of READINGS){
    const track=lessonTrack(key);
    if(derivations[key]){
      assert.ok(track.filter(b=>b.shot).length>=5,key);
      assert.ok(!track.some(b=>b.experiment),key);
    } else {
      const [ask,answer]=track.slice(-3,-1);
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

test('The diagrams preserve the quantities used to explain each transformation',()=>{
  function illustration(id:number,index:number){
    const code='lesson-'+id,track=recapTrack(code);
    return renderToStaticMarkup(createElement(GuidedBoard,{code,track,index,pause:()=>{}}))
      .match(/<svg.*?<\/svg>/s)![0];
  }
  // The transformed square must retain the area of the two-step event.
  const area=(index:number,color:string)=>{
    const svg=illustration(104,index);
    const rect=svg.match(new RegExp('<rect[^>]*width="([^"]+)" height="([^"]+)"[^>]*fill="'+color+'"'));
    assert.ok(rect);
    return Number(rect[1])*Number(rect[2]);
  };
  const event=area(1,'#76e9ca'),square=area(2,'#ffca7f');
  assert.ok(Math.abs(event-square)<1e-6);
  assert.ok(Math.abs(square/136**2-0.25*0.5)<1e-9);
  // A shift multiplies both masses by two, unlike changing temperature.
  for(const [index,count,share] of [[2,4,75],[4,10,90],[5,8,75]]){
    const board=illustration(40,index);
    const tiles=board.match(/<rect [^>]*width="21" height="14"[^>]*>/g)??[];
    assert.equal(tiles.length,count);
    assert.equal(100*tiles.filter(t=>t.includes('#76e9ca')).length/count,share);
    assert.ok(board.includes(share+'%'));
  }
  for(const [i,gamma] of [0.5,0.25,1/3].entries()){
    const value=2+6*gamma;
    assert.ok(illustration(96,i+2).includes('B counts for '+value));
  }
});

import {explanations} from '../explanations';
import {spoken} from '../../components/course/Speech';
import {matchesReading} from '../courseConnections';

test('The reading and player share one explanation per calculation and a practical closing question',()=>{
  assert.deepEqual(Object.keys(explanations).sort(),READINGS.map(r=>r.key).sort());
  for(const step of READINGS){
    const {key}=step;
    const guide=explanations[key];
    const track=lessonTrack(key);
    const rows=track.filter(b=>b.work!==undefined&&b.equation);
    assert.deepEqual(rows.map(b=>b.text),guide.steps,key);
    for(const [i,b] of rows.entries()){
      assert.notEqual(b.text,workings[key].rows[i][0]);
      assert.ok(b.text.length>42,key+' row '+i);
      assert.doesNotMatch(b.text,/[\\$]/);
      assert.ok(spoken(b).length>42,key);
    }
    assert.match(guide.question,/\?$/);
    assert.ok(matchesReading(step,guide.question),key);
    const end=track.at(-1)!;
    assert.ok(end.application);
    assert.equal(end.title,guide.question);
    assert.equal(end.text,guide.application);
    assert.ok(spoken(end).includes('?'));
    assert.equal(companionScene(key,track,track.length-1)?.n,
      companionScene(key,track,track.indexOf(rows.at(-1)!))?.n,key);
  }
});
test('The GRU worked example and gate experiment use the same bounded states',()=>{
  const blend=(z:number)=>(1-z)*.4+z*.8;
  const key='lesson-75';
  assert.ok(workings[key].rows.at(-1)![1].endsWith('='+blend(.25)));
  const experiment=lessonTrack(key).find(b=>b.experiment)!.experiment!;
  for(const [j,z] of [.25,.75].entries()){
    assert.ok(Math.abs(experiment.pairs[j][1]-blend(z))<1e-12);
  }
});
