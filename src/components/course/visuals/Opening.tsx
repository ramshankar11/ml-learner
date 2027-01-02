import type {Moment, Sketch} from '../../../data/openings';
import {arrow,blue,dim,dot,gold,grid,label,lilac,mint,range,rect,segment,white} from '../Stage';
import {fit} from './instruments';

const palette=[mint,gold,blue,lilac];
const color=(i:number)=>palette[i%palette.length];
const extent=(values:number[])=>[Math.min(...values),Math.max(...values)];
const mid=(i:number,total:number)=>99+(i-(total-1)/2)*Math.min(62,166/total);

function SketchArt({sketch:s}:{sketch:Sketch}){
  if('description' in s){
    if(s.kind==='layers')return <>
      {label(170,20,'Two paths to the same output')}
      {[0,1].map(i=>{
        const y=i?157:60,c=color(i);
        return <g key={i}>
          {arrow(51,106,143,y,c)}{arrow(184,y,284,106,c)}
          {label(91,y,i?'× 1':'× 4',c,17)}{label(238,y,i?'× 3':'× 2',c,17)}
          {dot(164,y,c,19)}{label(164,y+6,i?1:4,'#102338',17)}
        </g>;
      })}
      {dot(32,106,blue,19)}{label(32,112,1,'#102338',17)}
      {dot(305,106,blue,20)}{label(305,112,11,'#102338',17)}
    </>;
    if(s.kind==='cube')return <>
      {label(170,19,'Three faces grow at once')}
      <g stroke="#101e2f" strokeWidth="1.5">
        <path d="M85 80h102v102H85z M85 80l56 -33h102l-56 33z M187 80l56 -33v102l-56 33z" fill="#354d69"/>
        <path d="M85 80l56 -33h102l-56 33z M85 80v-10l56 -33h102v10l-56 33Z" fill={mint}/>
        <path d="M187 80l56 -33h10v102l-56 33h-10z" fill={blue}/>
        <path d="M85 80h102v102l-12 8H73V88z" fill={gold}/>
      </g>
      {label(131,140,'Front','#14283c',17)}{label(160,64,'Top','#14283c',14)}
      {label(221,119,'Side','#14283c',15)}
    </>;
    if(s.kind==='attention')return <>
      {label(63,26,'Value')}{label(169,26,'Share')}{label(277,26,'Arrives')}
      {[2,10].map((v,i)=>{
        const y=71+i*74,c=color(i),share=i?.2:.8;
        return <g key={i}>
          {rect(16,y-14,8*v,28,c,4)}
          {label(61,y+31,v,c)}
          {arrow(119,y,217,y,c,share*13)}
          {label(168,y-14,share*100+'%',c)}
          {rect(235,y-14,8*v*share,28,c,4)}
          {label(277,y+31,v*share,c)}
        </g>;
      })}
    </>;
    const sampling=s.kind==='shares';
    const counts=sampling?[5,3,2]:[6,2,2];
    return <>
      {label(170,35,sampling?'One draw from ten equal regions':'Ten examples, three different jobs')}
      {range(10).map(i=><g key={i}>
        {rect(20+30*i,78,27,38,color(i<counts[0]?0:i<8?1:2),4)}
      </g>)}
      {counts.map((n,i)=>{
        const x=19+30*(counts.slice(0,i).reduce((a,b)=>a+b,0)+n/2);
        return <g key={i}>
          {label(x,140,(sampling?['A','B','C']:['Fit','Choose','Test'])[i],color(i),16)}
          {label(x,163,sampling?n*10+'%':n,color(i))}
        </g>;
      })}
      {sampling&&arrow(192,49,192,74,white,2)}
    </>;
  }
  if(s.kind==='bars'){
    const max=Math.max(...s.bars.map(([,n])=>n));
    const step=153/s.bars.length;
    return <>
      {fit(170,24,s.title,white,310,16)}
      {s.bars.map(([name,n],i)=>{
        const y=38+step*(i+.5),width=150*n/max;
        return <g key={i}>
          {fit(68,y+5,name,white,122)}
          {rect(138,y-8,150,16,'#1d3349',5)}
          {rect(138,y-8,width,16,color(i),Math.min(5,width/2))}
          {fit(313,y+5,n,color(i),40,15)}
        </g>;
      })}
    </>;
  }
  if(s.kind==='pixels'){
    return <>{s.rows.map(([title,rows],i)=>{
      const x=85+i*170,w=129/Math.max(rows.length,rows[0].length);
      return <g key={i}>
        {fit(x,23,title,white,153,16)}
        {rows.map((row,j)=>Array.from(row,(value,k)=><g key={j+'-'+k}>
          {rect(x+(k-row.length/2)*w,107+(j-rows.length/2)*w,w-2,w-2,value==='0'?'#223851':color(+value-1),4)}
        </g>))}
      </g>;
    })}</>;
  }
  if(s.kind==='lines'||s.kind==='arrows'){
    const lines=s.kind==='lines';
    const vals=s.rows.flatMap(([,v])=>v);
    const [lo,hi]=extent(lines?vals:[0,...vals]);
    const y=(n:number)=>163-114*(n-lo)/(hi-lo);
    const origin=y(Math.max(lo,0));
    const series=s.rows.map(([name,values],i)=>({name,values,i}));
    if(!lines)series.sort((a,b)=>Math.hypot(...b.values)-Math.hypot(...a.values));
    return <>
      {segment(51,37,51,170,grid,1.5)}
      {segment(51,origin,323,origin,grid,1.5)}
      {label(26,51,hi,dim)}{label(26,168,lo,dim)}
      {series.map(({name,values,i})=>{
        const c=color(i),x=(n:number)=>54+n*253/(values.length-1);
        const [a,b]=values;
        return <g key={i}>
          {fit(85+170*i,20,name,c,151,15)}
          {lines?<><polyline fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round"
            points={values.map((v,j)=>x(j)+','+y(v)).join(' ')}/>
            {values.map((v,j)=><g key={j}>{dot(x(j),y(v),c,i?3.5:5)}</g>)}</>:
            <>{arrow(51,origin,51+114*a/hi,y(b),c,3)}
              {dot(51+114*a/hi,y(b),c,3)}
              {label(82+114*a/hi,y(b)-6,a+', '+b,c,13)}</>}
        </g>;
      })}
      {lines&&<>{label(52,190,'Start',dim,13)}{label(303,190,'End',dim,13)}</>}
    </>;
  }
  if(s.kind==='scale'){
    const [lo,hi]=extent(s.rows.flatMap(([,v])=>v));
    const x=(v:number)=>117+201*(v-lo)/(hi-lo||1);
    return <>{s.rows.map(([name,values],i)=>{
      const y=mid(i,s.rows.length)-6;
      return <g key={i}>
        {fit(54,y+5,name,white,95)}
        {segment(110,y,325,y,grid,2)}
        {values.map((v,j)=><g key={j}>{dot(x(v),y-10*values.slice(0,j).filter(u=>u===v).length,color(i),5.5)}</g>)}
        {[...new Set(values)].map(v=><g key={v}>{fit(x(v),y+21,v,color(i),39,13)}</g>)}
      </g>;
    })}</>;
  }
  const path=s.kind==='path';
  const columns=Math.max(...s.rows.map(([,values])=>values.length));
  return <>{s.rows.map(([name,values],i)=>{
    const y=mid(i,s.rows.length);
    const step=223/(path?values.length:columns);
    const width=step-(path?17:5);
    return <g key={i}>
      {fit(53,y+5,name,white,94)}
      {values.map((item,j)=>{
        const entry=String(item);
        const x=108+step*(j+.5),hot=entry.startsWith('*'),value=hot?entry.slice(1):entry;
        const c=hot?gold:value==='?'?dim:color(i);
        return <g key={j}>
          {path&&j>0&&arrow(x-step+width/2+1,y,x-width/2-1,y,blue,1.6)}
          {rect(x-width/2,y-18,width,36,hot?'#473924':'#14293d',7,hot?gold:grid)}
          {fit(x,y+5,value,c,width-8,16)}
        </g>;
      })}
    </g>;
  })}</>;
}

export function OpeningBoard({moment}:{moment:Moment}){
  const s=moment.sketch;
  const desc='description' in s?[s.description]:s.kind==='bars'?[s.title,...s.bars.map(([k,n])=>k+' '+n)]:
    s.rows.map(([k,values])=>k+' '+values.join(', ').replaceAll('*',''));
  return <svg className="film-art derivation lesson-visual" viewBox="0 0 340 198" role="img" aria-label={desc.join('. ')}>
    <SketchArt sketch={s}/>
  </svg>;
}
