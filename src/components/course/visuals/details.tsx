import { study } from './instruments';
import { arrow, blue, dot, gold, grid, label, mint, range, rect, rose, segment, white } from '../Stage';

// Keep the same two points in view while changing the order of subtraction.
export const residual=study('Which direction are we measuring?',5,n=>{
  const x=(v:number)=>28+43*v,y=(v:number)=>163-13*v;
  const input=n===1?3:4,predicted=2*input+1;
  const top=y(Math.max(8,predicted)),bottom=y(Math.min(8,predicted));
  return <>
    {segment(x(0),32,x(0),163,grid)}{segment(x(0),163,215,163,grid)}
    {segment(x(0),y(1),x(4),y(9),mint,3)}
    {range(5).map(i=><g key={i}>{label(x(i),182,i,blue,13)}</g>)}
    {dot(x(input),y(predicted),mint,5)}
    {n===0?<>{dot(x(0),y(1),gold,5)}{dot(x(1),y(3),gold,5)}
      {label(92,116,'(1, 3)',gold)}{label(268,92,'At input 0',blue)}
      {label(268,120,'height = 1',gold)}</>:<>
      {dot(x(input),y(8),gold,5)}
      {segment(x(input),top,x(input),bottom,rose,2)}
      {label(273,54,'Observed  8',gold)}
      {label(273,80,'Predicted  '+predicted,mint)}
      {arrow(229,n===1||n===3?128:109,229,n===1||n===3?109:128,rose)}
      {label(283,123,n===1?'8 − 7 = 1':n===3?'9 − 8 = 1':'8 − 9 = −1',white)}
      {label(273,151,n===3?'Error':'Residual',rose)}
    </>}
  </>;
});

// The sector is literally sandwiched between the triangles. All three
// share the same radius, so twice each area gives the compared lengths.
export const smallTurn=study('One turn, three areas',8,n=>{
  const h=n<5?.76:n===5?.4:n===6?.19:.65;
  const x=27,y=163,r=122,a=x+r*Math.cos(h),b=y-r*Math.sin(h),end=y-r*Math.tan(h);
  return <>
    <path d="M27 41 A122 122 0 0 1 149 163" fill="none" stroke={grid} strokeWidth="2"/>
    {n>=3&&n<6&&<polygon points={'27,163 149,163 149,'+end} fill={rose} fillOpacity=".28" stroke={rose}/>}
    {n>=2&&n<6&&<path d={'M27 163 H149 A122 122 0 0 0 '+a+' '+b+' Z'} fill={gold} fillOpacity=".5" stroke={gold}/>}
    {n>=1&&n<6&&<polygon points={'27,163 149,163 '+a+','+b} fill={blue} fillOpacity=".52" stroke={blue}/>}
    {segment(x,y,149,y,blue,2)}{segment(x,y,a,b,mint,2)}
    {segment(a,b,a,y,mint,2,true)}
    <path d={'M149 163 A122 122 0 0 0 '+a+' '+b} fill="none" stroke={gold} strokeWidth="3"/>
    {dot(a,b,mint)}{dot(149,163,white)}
    {label(78,184,'radius = 1',blue)}
    {n<6?<>{label(246,52,'Height = sin h',mint)}
      {n>=1&&label(246,80,'Inside   sin h / 2',blue)}
      {n>=2&&label(246,108,'Sector   h / 2',gold)}
      {n>=3&&label(246,136,'Outside   tan h / 2',rose)}
      {n>=4&&label(240,176,n===4?'sin h ≤ h ≤ tan h':'cos h ≤ sin h / h ≤ 1',white)}
    </>:n===6?<>{segment(a,y,149,y,rose,5)}
      {label(245,68,'h = 0.19',gold)}{label(245,96,'Up ≈ 0.189',mint)}
      {label(245,124,'Left ≈ 0.018',rose)}</>:<>
      {arrow(a,b,a-54*Math.sin(h),b-54*Math.cos(h),gold,3)}
      {label(245,69,'Turn by x',mint)}{label(245,102,'Velocity',gold)}
      {label(245,133,'[−sin x, cos x]',white)}</>}
  </>;
});

export const downhill=study('Can a nearby move lower the loss?',5,n=>{
  // L(u) = (1-u)^2, with x=0 and y=1. Screen y increases downwards.
  const t=[0,.5,.5,.22,.08][n],x=42+238*t,line=52+107*t,loss=159-107*(1-t)**2;
  return <>
    {segment(42,52,280,159,blue,2)}
    <path d="M42 52 Q161 159 280 159" fill="none" stroke={mint} strokeWidth="3"/>
    {segment(42,52,286,52,grid,1,true)}
    {dot(42,52,blue)}{dot(280,159,blue)}
    {label(31,45,'x',blue)}{label(295,164,'y',blue)}
    {label(234,43,'Loss at x',blue)}
    {n>0&&<>{segment(x,line,x,loss,gold,3)}
      {dot(x,line,gold)}{dot(x,loss,mint,5)}
      {segment(x,loss,x,162,grid,1,true)}
      {label(225,80,'Straight line',blue)}
      {label(92,151,'Actual loss',mint)}</>}
    {label(170,187,n?'Move '+Math.round(t*100)+'% of the way to y':'The loss at y is lower',white)}
  </>;
});

export const decodePrefix=study('One sequence, two kinds of positions',3,n=><>
  {['A','B','C','1','2'].map((v,j)=><g key={j}>
    {label(108+40*j,52,v,j<3?blue:gold)}
    {range(2).map(i=><g key={i}>
      {rect(91+40*j,65+42*i,34,34,j<3?blue:j>3+i?grid:n?gold:grid,4)}
      {j===4&&i===0&&label(268,88,'×',rose,20)}
    </g>)}
  </g>)}
  {label(44,86,'Output 1',gold)}{label(44,129,'Output 2',gold)}
  {label(170,175,['Both outputs can read A, B and C','Put the source first in the prefix','Only the future position is blocked'][n],white)}
</>);

export const solver=study('Recalculate speed after each step',7,n=>{
  const x=(v:number)=>28+90*(v-2);
  return <>
    {segment(21,123,319,123,grid,2)}
    {[2,3.5,4.5,5].map((v,i)=><g key={v} opacity={i===0||n>=3&&i===1||n>=4?1:0}>
      {dot(x(v),123,i>1?gold:blue,5)}{label(x(v),146,v,white)}
    </g>)}
    {n>=1&&<>{arrow(28,101,163,101,blue,3)}
      {label(95,87,n===1?'Speed 6':'6 × 0.25 = 1.5',blue)}</>}
    {n>=4&&<>{arrow(163,101,253,101,mint,3)}
      {label(238,87,'4 × 0.25 = 1',mint)}
      {arrow(28,57,298,57,gold,2,true)}{label(162,46,'6 × 0.5 = 3',gold)}</>}
    {label(170,181,['Start at 2 with no known endpoint','Use one local speed','Speed × time gives a change','After ¼ unit of time, ask again','Two steps reach 4.5 instead of 5','A shorter step can follow a bend','Two steps require two predictions'][n],white)}
  </>;
});
