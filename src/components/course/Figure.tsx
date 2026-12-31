import { Sketch } from './Sketch';
import { useId, useState, type ReactNode } from 'react';
import type { Demo, Illustration, Picture } from '../../data/visualLessons';

const mint = '#70e2bd', gold = '#ffcb82', sky = '#87bfff', lilac = '#ceadff';
const palette = [sky, gold, mint, lilac];
const round = (v:number, digits=2) => Number(v.toFixed(digits));
type Point = [number, number];
type Bounds = [number,number,number,number];
type Axes = { x:(n:number)=>number; y:(n:number)=>number };

function Grid({bounds, children, equal=false}:{
  bounds: Bounds; children: (axis:Axes)=>ReactNode; equal?:boolean
}) {
  const [left,right,low,high]=bounds;
  const scale = Math.min(284/(right-left),154/(high-low));
  const dx = equal ? scale : 284/(right-left), dy=equal ? scale : 154/(high-low);
  const x=(value:number)=>177+dx*(value-(left+right)/2);
  const y=(value:number)=>92-dy*(value-(low+high)/2);
  const ticks=(l:number,r:number)=> {
    const step=[0.1,0.25,0.5,1,2,3,4,5,10,20].find(n=>(r-l)/n<=6 && (!equal||Number.isInteger(n))) ?? 25;
    const out:number[]=[];
    for(let i=Math.ceil(l/step)*step;i<=r;i+=step)out.push(i);
    return out;
  };
  return <svg viewBox="0 0 340 196" className="atlas-plot" aria-hidden="true">
    {ticks(left,right).map(t=><g key={t}>
      <path d={`M${x(t)} ${y(low)}V${y(high)}`} stroke={t===0?'#688094':'#2b4053'}/>
      <text x={x(t)} y={y(low)+18} textAnchor="middle">{round(t)}</text>
    </g>)}
    {ticks(low,high).map(t=><g key={t}>
      <path d={`M${x(left)} ${y(t)}H${x(right)}`} stroke={t===0?'#688094':'#2b4053'}/>
      <text x={x(left)-7} y={y(t)+4} textAnchor="end">{round(t)}</text>
    </g>)}
    {children({x,y})}
  </svg>;
}
function stroke({x,y}:Axes, points:Point[],color:string,dash=false) {
  return <polyline fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round"
    strokeDasharray={dash?'5 5':undefined} points={points.map(([a,b])=>x(a)+','+y(b)).join(' ')}/>;
}
function dot({x,y}:Axes, a:number,b:number,color=gold) {
  return <circle cx={x(a)} cy={y(b)} r={4.5} fill={color} stroke="#0e1c2b" strokeWidth={1.5}/>;
}
function Legend({items}:{items:[string,string][]}) {
  return <div className="atlas-legend">{items.map(([color,label])=>
    <span key={label}><i style={{background:color}}/>{label}</span>)}</div>;
}
function Vectors({vectors,area}:Extract<Picture,{kind:'plane'}>) {
  const xs=vectors.map(p=>p[0]), ys=vectors.map(p=>p[1]);
  const bounds:Bounds=[Math.min(...xs,0)-0.5,Math.max(...xs,0)+0.5,Math.min(...ys,0)-0.5,Math.max(...ys,0)+0.5];
  const id=useId();
  return <>
    <Grid bounds={bounds} equal>{({x,y})=><>
      {area && <polygon points={[2,0,-1,1].map(i=>i<0?x(0)+','+y(0):x(xs[i])+','+y(ys[i])).join(' ')}
        fill="#70e2bd22" stroke="#80c1b6" strokeDasharray="4 3"/>}
      {vectors.map(([a,b],i)=><g key={i}>
        <defs><marker id={id+i} markerWidth="5" markerHeight="5" refX="4" refY="2" orient="auto">
          <path d="M0 0L4 2L0 4Z" fill={palette[i]}/></marker></defs>
        <path d={`M${x(0)} ${y(0)}L${x(a)} ${y(b)}`} stroke={palette[i]} strokeWidth={2.6} markerEnd={'url(#'+id+i+')'}/>
        <text x={x(a)+(a>0?8:-8)} y={y(b)+(b<0?13:-5)} textAnchor={a>0?'start':'end'} fill={palette[i]}>{String.fromCharCode(65+i)}</text>
      </g>)}
    </>}</Grid>
    <Legend items={vectors.map(([a,b],i)=>[palette[i],String.fromCharCode(65+i)+' ['+a+', '+b+']'])}/>
  </>;
}

type Series = [label:string, fn:(x:number)=>number, color:string];
function sample(from:number,to:number,fn:(v:number)=>number):Point[] {
  return Array.from({length:121},(_,i)=>{const u=from+(to-from)*i/120;return [u,fn(u)];});
}
function Plot({bounds,series,children}:{bounds:Bounds;series:Series[];children?:(axis:Axes)=>ReactNode}) {
  return <>
    <Grid bounds={bounds}>{axis=><>
      {series.map(([name,f,color],i)=><g key={name}>{stroke(axis,sample(bounds[0],bounds[1],f),color,i>0)}</g>)}
      {children?.(axis)}
    </>}</Grid>
    <Legend items={series.map(([name,,color])=>[color,name])}/>
  </>;
}
const bell=(n:number)=>Math.exp(-n*n/2)/Math.sqrt(2*Math.PI);
function Curve({fn}:Extract<Picture,{kind:'curve'}>) {
  switch(fn){
    case 'powers':return <Plot bounds={[0,4,0,16]} series={[[ 'Double · 2ˣ',x=>2**x,mint],['Add two · 2x + 1',x=>2*x+1,gold]]}/>;
    case 'log':return <Plot bounds={[1,8,0,3]} series={[['Number of doublings · log₂ x',Math.log2,mint]]}>
      {axis=>[1,2,4,8].map(n=><g key={n}>{dot(axis,n,Math.log2(n))}</g>)}</Plot>;
    case 'normal':return <Plot bounds={[-3,3,0,0.5]} series={[['Standard normal density',bell,mint]]}>
      {({x,y})=><polygon fill="#70e2bd40" points={[[ -1,0],...sample(-1,1,bell),[1,0]].map(([u,v])=>x(u)+','+y(v)).join(' ')}/>}</Plot>;
    case 'area':return <Plot bounds={[0,2,0,4]} series={[['Rate = 2x',x=>2*x,mint]]}>
      {({x,y})=>[0,0.5,1,1.5].map(n=><rect key={n} x={x(n)} y={y(n*2)} width={x(0.5)-x(0)} height={y(0)-y(n*2)} fill="#ffcb8230" stroke={gold}/>)}</Plot>;
    case 'square':return <Plot bounds={[1,3,0,9]} series={[['x²',x=>x*x,mint],['Tangent · 4x − 4',x=>4*x-4,gold]]}>
      {a=>dot(a,2,4)}</Plot>;
    case 'sigmoid':return <Plot bounds={[-6,6,0,1]} series={[['Probability at each score',x=>1/(1+Math.exp(-x)),mint]]}>{a=>dot(a,0,0.5)}</Plot>;
    case 'saddle':return <Plot bounds={[-2,2,-4,4]} series={[['Along x',x=>x*x,mint],['Along y',y=>-y*y,gold]]}/>;
    case 'tanh':return <Plot bounds={[-3,3,-1,3]} series={[['tanh',Math.tanh,mint],['ReLU',x=>Math.max(0,x),gold]]}/>;
  }
}

function Table({rows}:{rows:(string|number)[][]}){
  const [head,...body]=rows;
  return <table className="atlas-data"><thead><tr>{head.map((v,j)=><th scope="col" key={j}>{v}</th>)}</tr></thead>
    <tbody>{body.map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody>
  </table>;
}
function Bars({values,unit}:Extract<Picture,{kind:'bars'}>){
  const min=Math.min(...values.map(v=>v[1]),0),max=Math.max(...values.map(v=>v[1]),0);
  const pos=(v:number)=>(v-min)*100/(max-min||1);
  return <div className="atlas-bars"><div>{unit}</div>{values.map(([label,v])=>
    <div key={label}><span>{label}</span><div>
      <i style={{left:pos(Math.min(0,v))+'%',width:Math.abs(pos(v)-pos(0))+'%',background:v<0?gold:mint}}/>
      <b style={{left:pos(0)+'%'}}/>
    </div><strong>{v}</strong></div>)}</div>;
}

function Slider({title,min,max,step=1,value,set}:{title:string;min:number;max:number;step?:number;value:number;set:(v:number)=>void}){
  return <label className="atlas-slider"><span>{title}</span><output>{value}</output>
    <input aria-label={title} type="range" min={min} max={max} step={step} value={value} onChange={e=>set(Number(e.target.value))}/>
  </label>;
}

function Spread({value}:{value:number}){
  return <>{[1,5].map(s=><div key={s} className="atlas-spread">
    <div>One step = {s}<strong>z = {round((value-10)/s)}</strong></div>
    <svg viewBox="0 0 300 55" aria-hidden="true">
      <path d="M15 25H285" stroke="#758ea4"/>
      <rect x={150-22*s} width={44*s} y={19} height={12} rx={5} fill="#70e2bd44"/>
      {[10-s,10,10+s].map(n=><g key={n}>
        <path d={`M${150+(n-10)*22} 17v16`} stroke={mint}/>
        <text x={150+(n-10)*22} y={49} textAnchor="middle">{n}</text>
      </g>)}
      <path d={`M150 12H${150+(value-10)*22}`} stroke={gold} strokeDasharray="3 2"/>
      <circle cx={150+(value-10)*22} cy={25} r={5} fill={gold}/>
    </svg>
    <div>({value} − 10) ÷ {s} = {round((value-10)/s)}</div>
  </div>)}</>;
}

function Experiment({name}:{name:Demo}){
  const [choice,move]=useState<number>();
  const [bias,setBias]=useState(1);
  function control(title:string,value:number,min:number,max:number,step=1){
    return <Slider {...{title,value,min,max,step,set:move}}/>;
  }
  switch(name){
    case 'pattern':{
      const b=choice??0;
      return <><Table rows={[[ 'Input','Double','After +'+b,'Target'],...[1,2,3].map(n=>[n,n*2,n*2+b,n*2+1])]}/>
        {control('Amount added after doubling',b,0,3)}
        <output>{b===1?'Every prediction now matches.':b===0?'All three predictions are low by 1.':'All three predictions are high by '+(b-1)+'.'}</output></>;
    }
    case 'line':{
      const w=choice??2;
      return <><Plot bounds={[0,4,-2,16]} series={[[`Output = ${w} × input + ${bias}`,x=>x*w+bias,mint]]}>
        {a=><>
          <path d={'M'+a.x(1)+' '+a.y(w+bias)+'H'+a.x(3)+'V'+a.y(3*w+bias)}
            fill="none" stroke={sky} strokeDasharray="4 3" strokeWidth="2"/>
          <text x={a.x(2)} y={a.y(w+bias)+16} style={{fill:sky}} textAnchor="middle">2 across</text>
          <text x={a.x(3)+6} y={a.y(2*w+bias)-6} style={{fill:gold}}>{2*w} up</text>
          {[0,1,2,3,4].map(n=><g key={n}>{dot(a,n,w*n+bias)}</g>)}
        </>}</Plot>
        {control('Multiplier',w,0,3)}
        <Slider title="Amount added" value={bias} min={0} max={3} set={setBias}/>
        <output>Input 3 gives {w} × 3 + {bias} = {w*3+bias}.</output></>;
    }
    case 'loss':{
      const p=choice??7;
      return <><Table rows={[[ 'Prediction','Target','Error','Square'],[3,5,'−2',4],[p,5,p-5,(p-5)**2]]}/>
        {control('Second prediction',p,3,9)}
        <output>Error sum = {p-7} · Mean square = {(4+(p-5)**2)/2}</output></>;
    }
    case 'spread':{
      const n=choice??12;
      return <>{control('Observation · gold dot',n,4,16)}<Spread value={n}/></>;
    }
    case 'fit':{
      // Keep thirds exact so the displayed squared errors add up to the displayed sum.
      const shift=choice??1;
      const errors=[shift,shift-3,shift];
      const total=errors.reduce((sum,n)=>sum+n*n,0);
      const intercept=['1','4/3','5/3','2'][shift];
      const fraction=(n:number,d:number)=>n%d===0?String(n/d):n+'/'+d;
      return <><Plot bounds={[0.5,3.5,2,9]} series={[[`Line · 2x + ${intercept}`,x=>2*x+1+shift/3,mint]]}>
        {a=>[3,6,7].map((v,i)=><g key={i}>
          {stroke(a,[[i+1,v],[i+1,v+errors[i]/3]],gold)}{dot(a,i+1,v)}
        </g>)}</Plot>
        {control('Shift up · thirds of a unit',shift,0,3)}
        <Table rows={[[ 'Input','Target','Prediction','Error²'],...[3,6,7].map((v,i)=>[
          i+1,v,fraction(3*v+errors[i],3),fraction(errors[i]**2,9),
        ])]}/>
        <output>Sum of squared errors = {fraction(total,9)} {shift===1?'· minimum for this slope':''}</output></>;
    }
    case 'slope':{
      const h=choice??1;
      return <><Plot bounds={[1,3,0,9]} series={[['x²',x=>x*x,mint],['Line through both points',x=>4+(4+h)*(x-2),gold]]}>
        {a=><>{dot(a,2,4)}{dot(a,2+h,(2+h)**2)}</>}</Plot>
        {control('Horizontal change h',h,0.01,1,0.01)}
        <output>Rise ÷ run = {round((2+h)**2-4,4)} ÷ {h} = {round(4+h)}</output></>;
    }
    case 'descent':{
      const rate=choice??0.25, w=1+4*rate;
      return <><Plot bounds={[0,6,0,9]} series={[[ 'Loss = (w − 3)²',x=>(x-3)**2,mint]]}>
        {a=><>{dot(a,1,4,sky)}{dot(a,w,(w-3)**2)}</>}</Plot>
        {control('Learning rate',rate,0,1.25,0.05)}
        <output>Start at 1 · New weight {round(w)} · Loss 4 → {round((w-3)**2)}</output></>;
    }
    case 'relu':{
      const t=choice??5;
      return <><Plot bounds={[0,10,-1,10]} series={[[ 'ReLU output',x=>Math.max(x-t,0),mint]]}>{a=>dot(a,t,0)}</Plot>
        {control('Activation threshold',t,0,10)}
        <output>Input 8 gives max(0, 8 − {t}) = {Math.max(8-t,0)}.</output></>;
    }
    case 'backward':{
      const b=choice??2, s=2*(2*b-3);
      return <><Table rows={[['Stage','Value ↓','Loss slope ↑'],['h = 1 × 2',2,s*b],['b × h',2*b,s],['Error²',(2*b-3)**2,1]]}/>
        {control('Second weight b',b,0,3,0.5)}
        <output>First weight slope = {s} × {b} × 2 = {s*b*2}</output></>;
    }
    case 'temperature':
    case 'attention':{
      const temp=name==='temperature',value=choice??(temp?1:2);
      const masses=temp?[1,Math.pow(3,1/value)]:[Math.exp(value/Math.sqrt(2)),1];
      const p=masses[0]/(masses[0]+masses[1]);
      return <>{temp?control('Temperature',value,0.25,3,0.25):control('First dot product',value,-4,4,0.5)}
        <Table rows={[['Position','Scaled score','Exp','Share'],...masses.map((m,i)=>[i+1,round(Math.log(m),3),round(m,3),round(i?1-p:p,4)])]}/>
        <div className="atlas-ratio"><i style={{width:p*100+'%'}}/></div>
        <Legend items={[[mint,'First · '+round(100*p,1)+'%'],[gold,'Second · '+round(100-100*p,1)+'%']]}/>
        {!temp&&<output>{round(p,4)} × 2 + {round(1-p,4)} × 10 ≈ {round(2*p+10*(1-p))}</output>}</>;
    }
    case 'mask':{
      const q=choice??2;
      return <>{control('Current position',q,1,4)}
        <table className="atlas-mask"><thead><tr><th>Reads</th>{[1,2,3,4].map(k=><th key={k}>{k}</th>)}</tr></thead>
          <tbody>{[1,2,3,4].map(i=><tr key={i} data-selected={q===i}><th>{i}</th>{[1,2,3,4].map(k=>
            <td key={k} data-allowed={k<=i} aria-label={k<=i?'visible':'blocked'}>{k<=i?'✓':'×'}</td>)}</tr>)}</tbody></table>
        <output>Position {q} can use {q} of the 4 inputs.</output></>;
    }
    case 'gate':{
      const z=choice??0.25;
      return <>{control('Update fraction',z,0,1,0.05)}
        <Bars kind="bars" unit="Contributions to the next state" values={[[ 'Keep old',round((1-z)*0.8,4)],['Write new',round(z*0.537,4)]]}/>
        <output>{round(1-z)} × 0.8 + {z} × 0.537 ≈ {round((1-z)*0.8+z*0.537,3)}</output></>;
    }
    case 'forecast':{
      const t=choice??3;
      const history=[4,7,10,9,6], window=history.slice(t-3,t);
      return <>{control('Last observed position',t,3,4)}
        <svg className="atlas-plot" role="img" aria-label={'Forecast from '+window.join(', ')+' compared with the next observation'} viewBox="0 0 340 145">
          <rect x={3+40*(t-3)} y="10" width="120" height="119" fill={sky} opacity=".09"/>
          <path d="M9 129H210" stroke={sky}/>
          <polyline points={history.slice(0,t).map((v,i)=>(23+40*i)+','+(129-v*10)).join(' ')} stroke={sky} fill="none" strokeWidth="2"/>
          {history.slice(0,t).map((v,i)=><g key={i} opacity={i<t-3?.35:1}>
            <circle cx={23+40*i} cy={129-v*10} r="4" fill={sky}/>
            <text x={23+40*i} y={118-v*10} textAnchor="middle">{v}</text>
          </g>)}
          {[history[t-1],history[t],window.reduce((a,b)=>a+b)/3].map((v,i)=>{
            const x=23+40*t,y=129-v*10,c=[gold,mint,lilac][i];
            return <g key={i}>
              {i!==1&&<path d={'M'+(x-40)+' '+y+'H'+x} strokeDasharray="4 3" stroke={c} strokeWidth="2"/>}
              <circle cx={x} cy={y} r="4" fill={c}/>
              <path d={'M'+(x+5)+' '+y+' L217 '+(30+i*38)} stroke={c}/>
              <text x="223" y={35+i*38} style={{fill:c}}>{['Last','Actual','Mean'][i]} {round(v)}</text>
            </g>;
          })}
        </svg>
        <output>Mean of {window.join(', ')} = {round(window.reduce((a,b)=>a+b)/3)}</output>
        <output>Last-value forecast = {history[t-1]} · Actual = {history[t]}</output></>;
    }
    case 'cost':{
      const c=choice??4;
      return <>{control('Cost per miss · false alarm costs 1',c,1,8)}
        <Bars kind="bars" unit="Total cost across 100 decisions" values={[[ 'Always negative',10*c],['Classifier',2*c+12]]}/>
        <output>10 × {c} = {10*c} versus 2 × {c} + 12 = {2*c+12}</output></>;
    }
  }
}

export function Diagram({picture:p}:{picture:Picture}){
  switch(p.kind){
    case 'plane':return <Vectors {...p}/>;
    case 'curve':return <Curve {...p}/>;
    case 'bars':return <Bars {...p}/>;
    case 'table':return <Table rows={p.rows}/>;
    case 'steps':return <ol className="atlas-steps">{p.rows.map(([action,value],i)=>
      <li key={i}><span>{action}</span><strong>{value}</strong></li>)}</ol>;
    case 'demo':return <Experiment name={p.name}/>;
  }
}

export function Figure({example}:{example:Illustration}) {
  const id=useId();
  return <figure className="atlas-figure" aria-labelledby={id}>
    <h2 id={id}>{example.question}</h2>
    <div className="atlas-board">
      {example.sketch && <div className="atlas-sketch"><Sketch name={example.sketch}/></div>}
      <Diagram picture={example.picture}/>
    </div>
    <figcaption>{example.insight}</figcaption>
  </figure>;
}
