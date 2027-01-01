import { keys } from '../../data/symbolKeys';
import { useState } from 'react';
import { explanations } from '../../data/explanations';
import { Drawing, planId, plans, state } from './visuals/Companion';
import { Latex } from '../engine/Latex';
import { workings, type Working } from '../../data/workings';
import { MathText } from './MathText';

type Variation = {label:string; min:number; max:number; start:number; step:number; solve:(v:number)=>string};
const variations:Record<string, Variation> = {
  'intro-3': {label:'Try another input',min:0,max:8,start:3,step:1,
    solve:x=>'2('+x+'+1)='+(2*(x+1))+'\\quad 2('+x+')+1='+(2*x+1)},
  'lesson-20': {label:'Decimal places in the step size',min:1,max:4,start:1,step:1,
    solve:n=>'h='+(10**-n).toFixed(n)+'\\qquad 6+h='+(6+10**-n).toFixed(n)},
  'lesson-46': {label:'Try a different learning rate',min:0,max:1.25,start:0.25,step:0.05,
    solve:r=>'w='+Number((4*r).toFixed(2))+',\\ b='+Number((10*r).toFixed(2))+'\\quad L='+Number((29*(1-2*r)**2).toFixed(2))},
  'lesson-54': {label:'Change the first bias. Watch the first weight slope',min:-7,max:0,start:-5,step:1,
    solve:b=>b===-4?'z_1=0\\quad\\text{ReLU has a corner here}':
      'z_1='+(4+b)+'\\quad g=1('+Number(b>-4)+')+3(1)='+(3+Number(b>-4))},
  'lesson-66': {label:'Move the split between adjacent inputs',min:1.5,max:3.5,start:2.5,step:1,
    solve:t=>'\\text{Weighted impurity}='+(t===2.5?'0':'1/3')},
  'lesson-105': {label:'Prompt length in [A, B, A]',min:1,max:2,start:2,step:1,
    solve:n=>n===2?'[0,1]\\quad L\\approx0.693':'[1,1]\\quad L\\approx1.040'},
};
function TryChange({item}:{item:Variation}) {
  const [value,setValue]=useState(item.start);
  return <div className="worked-change">
    <label className="atlas-slider">{item.label}<output>{value}</output>
      <input type="range" min={item.min} max={item.max} step={item.step} value={value}
        onChange={e=>setValue(e.currentTarget.valueAsNumber)}/>
    </label>
    <output aria-live="polite"><Latex math={item.solve(value)}/></output>
  </div>;
}

export function WorkedMath({item,code}:{item:Working;code?:string}) {
  const [row,setRow]=useState(0);
  const guide=code?explanations[code]:undefined;
  const sequence=code?plans[planId(code)]?.work:undefined;
  const terms=code && keys[code];
  const interactive=code && variations[code];
  return <section className="worked" aria-label={item.title}>
    <h3>{item.title}</h3>
    {terms && <dl className="worked-terms">{terms.map(([name,description])=>
      <div key={name}><dt><Latex math={name}/></dt><dd>{description}</dd></div>)}</dl>}
    {guide&&sequence&&<div className="worked-explanation">
      <Drawing seq={sequence} n={state(sequence,row,item.rows.length)} caption={item.rows[row][0]}/>
      <div>
        <label className="atlas-slider"><span>{item.rows[row][0]}</span><output>{row+1} / {item.rows.length}</output>
          <input type="range" min={1} max={item.rows.length} value={row+1}
            aria-label="Worked example step" aria-valuetext={item.rows[row][0]}
            onChange={e=>setRow(e.currentTarget.valueAsNumber-1)}/>
        </label>
        <div aria-live="polite">{guide.steps[row]}</div>
      </div>
    </div>}
    <ol>{item.rows.map(([label,math],index)=>
      <li key={index} aria-current={guide&&index===row?"step":undefined}><span>{label}</span><Latex className="worked-value" math={'\\displaystyle '+math}/></li>)}</ol>
    <div className="worked-note"><MathText text={item.conclusion}/></div>
    {interactive && <TryChange item={interactive}/>}
  </section>;
}

export function Calculation({code}:{code:string}) {
  return <WorkedMath item={workings[code]} code={code}/>;
}
