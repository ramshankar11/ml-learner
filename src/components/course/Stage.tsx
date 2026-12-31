// Shared geometric primitives. Lesson components decide what moves and why.
export const mint='#76e9ca',gold='#ffca7f',blue='#99c4ff',rose='#ffa7b5',
  grid='#344b62',white='#e5efff',dim='#99afc8',lilac='#d5b3ff';
export const range=(n:number)=>Array.from({length:n},(_,i)=>i);
export function label(x:number,y:number,text:string|number,color=white,size=14,anchor:'middle'|'start'|'end'='middle'){
  return <text x={x} y={y} fill={color} style={{fontSize:size,textAnchor:anchor}}>{text}</text>;
}
export function segment(x:number,y:number,x2:number,y2:number,color=grid,width=1,dashed=false){
  return <line x1={x} y1={y} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeDasharray={dashed?'5 4':undefined}/>;
}
export function dot(x:number,y:number,color=mint,r=4){
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#0d1927" strokeWidth={1}/>;
}
export function rect(x:number,y:number,w:number,h:number,fill=grid,rx=4,stroke='none'){
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke}/>;
}
export function box(cx:number,cy:number,w:number,h:number,text:string|number,color=mint,active=true,size=14){
  return <g>{rect(cx-w/2,cy-h/2,w,h,active?'#1c3449':'#122234',6,active?color:grid)}
    {label(cx,cy+size*.34,text,active?color:dim,size)}</g>;
}
export function arrow(x:number,y:number,x2:number,y2:number,color=blue,width=2,dashed=false){
  const t=Math.atan2(y2-y,x2-x),l=Math.min(8,Math.hypot(x2-x,y2-y)*.5);
  return <g>{segment(x,y,x2-l*.75*Math.cos(t),y2-l*.75*Math.sin(t),color,width,dashed)}
    <path d={'M0 0L-'+l+' -'+l/2+'L-'+l+' '+l/2+'Z'} transform={'translate('+x2+' '+y2+') rotate('+t*180/Math.PI+')'} fill={color}/></g>;
}
export function path(d:string,color=mint,width=2,fill='none',dashed=false){
  return <path d={d} stroke={color} strokeWidth={width} fill={fill} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed?'5 4':undefined}/>;
}
export function curve(x:(v:number)=>number,y:(v:number)=>number,lo:number,hi:number,color=blue,width=2.5){
  return <polyline className="ink" pathLength="1" fill="none" stroke={color} strokeWidth={width}
    points={range(101).map(i=>{const t=lo+(hi-lo)*i/100;return x(t)+','+y(t);}).join(' ')}/>;
}
