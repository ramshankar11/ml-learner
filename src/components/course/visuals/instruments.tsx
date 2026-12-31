import type { ReactNode } from 'react';
import { arrow, blue, dim, dot, gold, grid, label, lilac, mint, range, rect, rose, segment, white } from '../Stage';

// Positions are local to an example, so seeking, pausing or going backwards
// produces exactly the same drawing as a straight play-through.
export type Study = {
  title:string;
  count:number;
  render:(step:number)=>ReactNode;
  // Explicit row-to-frame mapping when an equation combines several operations.
  cues?:number[];
};
export type Sequence=Study|number[];
export type Plan={work:Study; sections:Record<number,Sequence>; figure?:Sequence};
export function plan(work:Study,sections:Record<number,Sequence>={},figure?:Sequence):Plan{
  return {work,sections,figure};
}
export function cue(study:Study,...cues:number[]):Study{return {...study,cues};}
export function study(title:string,count:number,render:Study['render']):Study{return {title,count,render};}
const colors=[blue,gold,mint,lilac,rose];
const color=(i:number)=>colors[i%colors.length];
const ink='#101e30';
const fmt=(n:number)=>Math.abs(n)>=1e5||n!==0&&Math.abs(n)<.001?n.toExponential(1):Number(n.toFixed(3)).toString();
export function fit(x:number,y:number,s:string|number,c:string,w:number,size=14){
  const width=Array.from(String(s)).reduce((n,t)=>n+(/[il .:,|·]/.test(t)?.34:/[WM@]/.test(t)?.95:.65),0)*size;
  return <text x={x} y={y} fill={c} style={{fontSize:size}} textLength={width>w?w:undefined} lengthAdjust="spacingAndGlyphs">{s}</text>;
}

type Row=[label:string,...values:number[]];
// Signed stacks keep a common zero. Each length is a real contribution,
// including the negative terms. The right column is the net sum.
export function bars(title:string,...rows:Row[]):Study{
  const totals=(positive:boolean)=>Math.max(0,...rows.map(r=>r.slice(1).reduce<number>((a,b)=>a+Math.max(0,Number(b)*(positive?1:-1)),0)));
  const left=totals(false),right=totals(true),unit=177/((left+right)||1),zero=100+left*unit;
  const h=Math.min(53,153/rows.length);
  return study(title,rows.length,n=><>
    {segment(zero,35,zero,185,dim,1,true)}
    {rows.map(([name,...values],i)=>{
      const cy=110+(i-(rows.length-1)/2)*h,active=i===n;
      let pos=zero,neg=zero;
      return <g key={i}>
        {fit(48,cy+5,name,active?white:dim,87,14)}
        {segment(100,cy,277,cy,grid,1.5)}
        {i<=n&&<g opacity={active?1:.77}>
          {values.map((value,j)=>{
            const w=Math.abs(value)*unit, x=value<0?neg-w:pos;
            if(value<0)neg-=w;else pos+=w;
            const fill=value<0?rose:values.length>1?color(j):color(i);
            return <g key={j}>
              {w>0?rect(x,cy-h*.26,Math.max(.7,w-.6),h*.52,fill,2):dot(x,cy,fill,4)}
              {values.length>1&&w>27&&fit(x+w/2,cy+4,fmt(value),ink,w-5,12)}
            </g>;
          })}
          {fit(307,cy+5,fmt(values.reduce((a,b)=>a+b,0)),active?mint:white,51,15)}
        </g>}
        {i>n&&label(308,cy+5,'?',dim)}
      </g>;
    })}
  </>);
}

// Equal-width probability strips. Unfilled space is meaningful here.
export function shares(title:string,...rows:Row[]):Study{
  const h=Math.min(56,151/rows.length);
  return study(title,rows.length,n=><>
    {rows.map(([name,...values],i)=>{
      const cy=105+(i-(rows.length-1)/2)*h;
      let x=99;
      return <g key={i}>
        {fit(49,cy+5,name,i===n?white:dim,89)}
        {rect(99,cy-h*.29,228,h*.58,'#192f47',4,grid)}
        {segment(213,cy-h*.29,213,cy+h*.29,dim,1,true)}
        {i<=n&&values.map((v,j)=>{
          const start=x,w=228*v;x+=w;
          return <g key={j}>
            {rect(start,cy-h*.29,Math.max(0,w-.6),h*.58,color(j),2)}
            {w>=26&&fit(start+w/2,cy+4,fmt(v*100)+'%',ink,w-3,13)}
          </g>;
        })}
        {i>n&&label(212,cy+5,'?',dim)}
      </g>;
    })}
    {label(99,192,'0',dim,12)}{label(327,192,'1',dim,12)}
  </>);
}

// Every cell is a position, feature or unit. In a numeric array the tint
// shows sign and magnitude. Successive rows retain their alignment.
type Cell=number|string;
export function tiles(title:string,...rows:[string,...Cell[]][]):Study{
  const w=230/Math.max(...rows.map(r=>r.length-1));
  const h=Math.min(49,155/rows.length);
  const max=Math.max(.001,...rows.flat().map(v=>typeof v==='number'?Math.abs(v):0));
  return study(title,rows.length,n=><>
    {rows.map(([name,...items],i)=>{
      const y=110+h*(i-(rows.length-1)/2);
      return <g key={i}>
        {fit(46,y+4,name,i===n?white:dim,84)}
        {items.map((v,j)=>{
          const cx=98+w*(j+.5),numerical=typeof v==='number',c=numerical?v<0?rose:v===0?dim:mint:color(j);
          return <g key={j}>
            {rect(cx-w/2+2,y-h*.36,w-4,h*.72,'#122437',4,i===n?c:grid)}
            {i<=n&&<>
              <g opacity={numerical?.46*Math.abs(v)/max:.21}>{rect(cx-w/2+2,y-h*.36,w-4,h*.72,c,4)}</g>
              {fit(cx,y+5,numerical?fmt(v):v,white,w-9,14)}
            </>}
            {i>n&&label(cx,y+4,'·',dim)}
          </g>;
        })}
      </g>;
    })}
  </>);
}

// A two-dimensional trace. Keep axes equally scaled and distinguish
// absolute vectors from tip-to-tail increments.
type Vector=[x:number,y:number,name:string,fromX?:number,fromY?:number];
export function vectors(title:string,...arrows:Vector[]):Study{
  const xs=[0,...arrows.flatMap(a=>[a[0],a[3]??0])],ys=[0,...arrows.flatMap(a=>[a[1],a[4]??0])];
  const lo=Math.min(...xs),hi=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
  const scale=Math.min(156/(hi-lo||.01),126/(top-bottom||.01));
  const x=(v:number)=>98+scale*(v-(lo+hi)/2),y=(v:number)=>109-scale*(v-(bottom+top)/2);
  return study(title,arrows.length,n=><>
    {segment(8,y(0),190,y(0),dim)}{segment(x(0),33,x(0),188,dim)}{dot(x(0),y(0),white,3)}
    {arrows.map(([a,b,name,u=0,v=0],i)=>{
      const c=color(i),cy=108+Math.min(53,arrows.length===5?33:152/arrows.length)*(i-(arrows.length-1)/2);
      return <g key={i}>
        {i===n&&<>{segment(x(a),y(v),x(a),y(b),c,1.4,true)}{segment(x(u),y(b),x(a),y(b),c,1.4,true)}</>}
        {i<=n&&<g opacity={n===i?1:.66}>
          {arrow(x(u),y(v),x(a),y(b),c,n===i?3:2)}
          {dot(x(a),y(b),c,3)}
        </g>}
        {fit(264,cy-4,name,i<=n?c:dim,129,arrows.length>4?13:14)}
        {fit(264,cy+14,i<=n?'['+fmt(a-u)+', '+fmt(b-v)+']':'?',i===n?white:dim,129,arrows.length>4?13:14)}
      </g>;
    })}
  </>);
}

type Layer=[name:string,...nodes:Cell[]];
// The fan-in and fan-out are part of the example. A diagonal bundle
// carries coordinates independently unless the author asks for dense links.
function network(dense:boolean,title:string,columns:Layer[]):Study{
  const dx=320/columns.length,w=dx*.72;
  const x=(i:number)=>10+dx*(i+.5),y=(i:number,j:number)=>116+(j-(columns[i].length-2)/2)*Math.min(48,135/(columns[i].length-1));
  return study(title,columns.length,n=><>
    {columns.map(([name,...nodes],i)=><g key={i}>
      {fit(x(i),45,name,i===n?white:color(i),dx-3,13)}
      {nodes.map((v,j)=>{
        const cy=y(i,j),h=Math.min(36,120/nodes.length);
        return <g key={j}>
          {i>0&&range(columns[i-1].length-1).map(k=>
            dense||k===j||nodes.length===1||columns[i-1].length===2?
            <g key={k}>{arrow(x(i-1)+w/2+1,y(i-1,k),x(i)-w/2-1,cy,i===n?gold:i<n?dim:grid,i===n?2.4:1.3,i>n)}</g>:null)}
          {rect(x(i)-w/2,cy-h/2,w,h,i<=n?'#19334a':'#101f31',6,i<=n?color(i):grid)}
          {fit(x(i),cy+5,i<=n?v:'?',i<=n?color(i):dim,w-8,15)}
        </g>;
      })}
    </g>)}
  </>);
}
export const flow=(title:string,...cols:Layer[])=>network(false,title,cols);
export const dense=(title:string,...cols:Layer[])=>network(true,title,cols);

type Point=[x:number,y:number];
export function plot(title:string,...points:Point[]):Study{
  return chart(title,points,points);
}
export function graph(title:string,fn:(x:number)=>number,lo:number,hi:number,...positions:number[]):Study{
  return chart(title,range(101).map(i=>{const x=lo+(hi-lo)*i/100;return [x,fn(x)];}),positions.map(x=>[x,fn(x)]));
}
function chart(title:string,points:Point[],stops:Point[]):Study{
  const xs=[...points,...stops].map(p=>p[0]),ys=[0,...points.map(p=>p[1]),...stops.map(p=>p[1])];
  const lo=Math.min(...xs),hi=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
  const x=(v:number)=>25+280*(v-lo)/(hi-lo||1),y=(v:number)=>151-106*(v-bottom)/(top-bottom||1);
  const d=points.map(([a,b])=>x(a)+','+y(b)).join(' ');
  return study(title,stops.length,n=>{
    const [a,b]=stops[n];
    return <>
      {segment(14,y(0),326,y(0),dim)}
      {lo<=0&&hi>=0&&segment(x(0),34,x(0),159,grid,1.3)}
      <polyline points={d} fill="none" stroke={blue} strokeWidth="2.4"/>
      {stops.slice(0,n).map(([u,v],i)=><g key={i}>{dot(x(u),y(v),blue,4)}</g>)}
      {segment(x(a),y(0),x(a),y(b),gold,2,true)}
      {segment(16,y(b),x(a),y(b),mint,1.4,true)}
      {dot(x(a),y(b),gold,6)}
      {fit(83,184,'Input  '+fmt(a),gold,134,15)}
      {arrow(156,179,183,179,dim)}
      {fit(256,184,'Output  '+fmt(b),mint,136,15)}
    </>;
  });
}

export function gridOf(title:string,rows:number,cols:number,...counts:number[]):Study{
  const w=Math.min(223/cols,144/rows,46);
  return study(title,counts.length,n=><>
    {range(rows*cols).map(i=><g key={i}>
      {rect(124+w*(i%cols-cols/2)+1,108+w*(Math.floor(i/cols)-rows/2)+1,w-2,w-2,i<counts[n]?mint:grid,Math.min(3,w*.15))}
    </g>)}
    {label(285,95,counts[n],mint,20)}{segment(257,107,313,107,dim)}
    {label(285,133,rows*cols,white,17)}
  </>);
}
