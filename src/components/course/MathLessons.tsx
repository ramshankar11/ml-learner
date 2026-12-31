import {arrow,blue,box,curve,dim,dot,gold,grid,label,mint,path,range,rect,rose,segment,white} from './Stage';

// Coordinates in the examples use a conventional upward vertical axis.
// The same scale on both axes keeps directions and lengths comparable.
function plane(ox:number,oy:number,u:number){
  const x=(v:number)=>ox+v*u,y=(v:number)=>oy-v*u;
  const axes=(left:number,right:number,bottom:number,top:number)=> <>
    {segment(x(left),oy,x(right),oy,grid,1.5)}{segment(ox,y(bottom),ox,y(top),grid,1.5)}
  </>;
  const vector=(a:number,b:number,c:string,fromX=0,fromY=0)=>arrow(x(fromX),y(fromY),x(a),y(b),c,2.6);
  const join=(a:number,b:number,k:number,m:number,c=grid)=>segment(x(a),y(b),x(k),y(m),c,1.5,true);
  return {x,y,axes,vector,join};
}
function polygon(points:number[][],c:string,opacity=.26){
  return <polygon points={points.map(p=>p.join(',')).join(' ')} stroke={c} strokeWidth={1.7} fill={c} fillOpacity={opacity}/>;
}
function slope(n:number){
  const x=(v:number)=>44+73*v,y=(v:number)=>171-19*v;
  return <>
    {segment(22,171,320,171)}{segment(44,174,44,9)}
    {[0,1,2,3].map(v=><g key={v}>{label(x(v),190,v,dim)}{segment(x(v),171,x(v),y(2*v+1),grid,1,true)}</g>)}
    {segment(x(1),y(3),x(3),y(7),mint,2.5)}
    {n>=1&&arrow(x(3),y(3),x(3),y(7),gold,2)}{n>=1&&label(293,81,'+4',gold)}
    {n>=2&&arrow(x(1),y(3),x(3),y(3),blue)}{n>=2&&label(x(2),135,'+2',blue)}
    {n>=3&&<>{arrow(x(1),y(3),x(2),y(3),blue)}{arrow(x(2),y(3),x(2),y(5),gold)}
      {label(x(2)-18,104,'+2',gold)}{label(x(1.5),135,'+1',blue)}{segment(x(2),y(5),x(3),y(5),blue,1,true)}</>}
    {n===4&&<>{segment(x(1),y(3),x(0),y(1),mint,2.5)}{dot(x(0),y(1),mint,5)}{label(25,155,'1',mint)}</>}
    {[1,3].map(v=><g key={v}>{dot(x(v),y(2*v+1),mint,5)}{label(x(v)-20,y(2*v+1)-12,'('+v+', '+(2*v+1)+')',mint)}</g>)}
  </>;
}
function powers(n:number){
  return <>
    {[1+2*n,2**n].map((count,i)=>{
      const start=i?count/2:count-2, c=i?gold:mint;
      return <g key={i}>
        {label(22,27+86*i,(i?'Double':'Add two')+'    ·    '+count,c,15,'start')}
        {range(count).map(j=><g key={j}>{rect(24+18*j,43+86*i,15,31,n&&j>=start?c:grid,2,c)}</g>)}
      </g>;
    })}
    {label(170,189,n?'Filled tiles were just added':'Both start at one',white,13)}
  </>;
}
function logs(n:number){
  const x=(v:number)=>35+33*(2**v),y=(v:number)=>35+66*(v+1);
  return <>
    {label(17,19,'Value',blue,14,'start')}{segment(35,58,311,58,grid,2)}
    {n>0&&<>{segment(20,140,311,140,grid,2)}{label(17,189,'Doublings from one',mint,14,'start')}</>}
    {[0,1,2,3,-1,.5].map((v,i)=>{
      if(i===4&&n<2||i===5&&n<4)return null;
      const c=(n===1&&v===3||n===2&&v===-1||n===3&&[1,3].includes(v)||v===.5)?gold:blue;
      return <g key={v}>
        {n>0&&segment(x(v),58,y(v),140,c,1.35,true)}
        {dot(x(v),58,c)}{label(x(v),v===.5?26:45,['1','2','4','8','½','√2'][i],c)}
        {n>0&&<>{dot(y(v),140,c===blue?mint:gold)}{label(y(v),161,v,c===blue?mint:gold)}</>}
      </g>;
    })}
    {n===3&&<>{arrow(y(0),130,y(1),130,gold)}{arrow(y(1),130,y(3),130,gold)}{label(y(2),118,'+2',gold)}</>}
  </>;
}
function indices(n:number){
  const sizes=[2,5,3],starts=[0,2,7],colors=[blue,mint,gold];
  return <>
    {sizes.map((v,i)=>{
      const px=18+104*i;
      return <g key={i} opacity={n===1&&i!==1?.35:1}>
        {label(px+43,23,'Pile '+(i+1),colors[i])}
        {n<=2&&range(v*(n===0||n===1&&i!==1?1:v)).map(j=><g key={j}>
          {rect(px+43-8*v+j%v*16,149-Math.floor(j/v)*16,14,14,colors[i],1)}
        </g>)}
        {n<=2&&label(px+43,187,n===0||n===1&&i!==1?v:v+' × '+v,white)}
      </g>;
    })}
    {n>=3&&sizes.flatMap((v,i)=>sizes.map((w,j)=><g key={3*i+j}>
      {rect(96+starts[i]*15,34+starts[j]*15,15*v-1,15*w-1,i===j?colors[i]:n===4?rose:grid,1)}
      {(i===j||n===4)&&label(95+(starts[i]+v/2)*15,38+(starts[j]+w/2)*15,v*w,'#112136',13)}
    </g>))}
  </>;
}
function rounding(n:number){
  const narrow=n===4;
  return <>
    {label(170,25,narrow?'Cancel first, then add one':'Three significant digits',white,16)}
    {range(3).map(j=><g key={j}>{box(79+53*j,58,41,34,j?0:1,j===2?gold:blue)}</g>)}
    {dot(105,67,gold,2.7)}{label(250,63,narrow?'× 10⁰':'× 10³',blue,17)}
    {segment(37,126,303,126,grid,2)}
    {[0,1].map(i=><g key={i}>{segment(52+235*i,119,52+235*i,135,gold,2)}
      {label(52+235*i,152,narrow?(i?'1.01':'1'):i?'1,010':'1,000',gold)}</g>)}
    {n===0&&dot(52,126,mint,5)}
    {n===1&&<>{arrow(52,108,287,108,gold)}{label(170,99,'One stored step = 10',gold)}</>}
    {n>=2&&n<4&&<>{dot(75.5,126,rose,5)}{arrow(75.5,114,52,114,mint)}{label(85,100,'1,001',rose)}{dot(52,126,mint,4)}</>}
    {n===4&&dot(52,126,mint,6)}
    {n>=3&&label(170,185,n===3?'Stored difference = 0':'Stored answer = 1',mint,16)}
  </>;
}
function vectors(n:number){
  const {x,y,axes,join,vector}=plane(76,118,32);
  return <>
    {axes(-1,4,-2,3.5)}
    {vector(2,3,mint)}{label(112,19,'[2, 3]',mint)}
    {join(2,3,2,0)}{join(2,3,0,3)}
    {n>=1&&<>{vector(3,2,blue)}{label(204,53,'[3, 2]',blue)}{join(3,2,3,0)}</>}
    {n>=2&&vector(3,2,gold,2,3)}
    {n>=3&&<>{vector(1,-1,gold)}{label(153,148,'[1, −1]',gold)}</>}
    {n===4&&<>{vector(2,-2,gold,1,-1)}{label(183,186,'[2, −2]',gold)}</>}
    {label(x(4.2),y(0)+6,'x',dim)}{label(x(0)-13,14,'y',dim)}
  </>;
}
function span(n:number){
  const {x,y,axes,join,vector}=plane(147,149,27);
  return <>
    {axes(-5,6.6,-1,4.7)}
    {n===1&&range(10).map(i=><g key={i}>{join(i-4,0,i-4,4)}{i<5&&join(-4,i,5,i)}</g>)}
    {n===3&&<>{segment(x(-5),149,x(6),149,rose,5)}
      {label(171,30,'Every second coordinate stays zero',rose)}</>}
    {n===4&&<>{vector(6,3,blue)}{vector(2,3,mint,6,3)}{label(x(4),53,'−4u',mint)}{label(292,112,'3v',blue)}</>}
    {n===1&&<>{vector(2,0,mint)}{vector(2,3,blue,2,0)}</>}
    {n!==1&&<>{vector(n<2?0:2,n<2||n===4?1:0,blue)}{vector(1,0,mint)}</>}
    {dot(x(2),y(3),gold,5)}{label(x(2)-33,y(3)-11,'[2, 3]',gold)}
    {label(168,186,n<2?'u = [1, 0]        v = [0, 1]':n===4?'u = [1, 0]        v = [2, 1]':'u = [1, 0]        v = [2, 0]',white)}
  </>;
}
function distance(n:number){
  if(n<2){
    const {x,y,axes,join}=plane(79,163,23),a=n?0:1,b=n?0:2;
    return <>
      {axes(-1,7,-1,6.8)}{join(a,b,a+3,b)}{join(a+3,b,a+3,b+4)}
      {label(x(a+1.5),y(b)+19,'3',blue)}{label(x(a+3)+14,y(b+2),'4',blue)}
      {segment(x(a),y(b),x(a+3),y(b+4),gold,3)}{dot(x(a),y(b),mint)}{dot(x(a+3),y(b+4),mint)}
      {label(x(a)-16,y(b)-9,n?'0':'A',mint)}{label(x(a+3)+20,y(b+4),n?'[3, 4]':'B',mint)}
    </>;
  }
  return <>
    <g transform="translate(55,20) scale(22)">
      <rect x={0} y={0} width={7} height={7} fill="none" stroke={blue} strokeWidth={.08}/>
      {range(4).map(i=><g key={i} transform={'rotate('+90*i+' 3.5 3.5)'}>
        <polygon points="0,0 3,0 0,4" fill={blue} fillOpacity={n===2?.6:.19} stroke={blue} strokeWidth={.06}/>
      </g>)}
      <polygon points="3,0 7,3 4,7 0,4" fill={gold} fillOpacity={n===2?.05:.3} stroke={gold} strokeWidth={.09}/>
    </g>
    {label(91,15,'3',blue)}{label(168,15,'4',blue)}
    {label(131,104,n===2?'?':'25',gold,21)}
    {label(272,84,n===2?'Total':'Triangles',blue)}
    {label(272,108,n===2?'7 × 7':'4 × 6',blue)}
    {n===4&&label(274,148,'Side = 5',gold)}
  </>;
}
function dotProduct(n:number){
  const x=(v:number)=>30+35*v;
  return <>
    {label(80,28,'Each unit adds 4',mint)}{label(246,28,'Each unit costs 1',gold)}
    {segment(x(0),113,x(8),113,grid,2)}
    {range(9).map(i=><g key={i}>{segment(x(i),107,x(i),119,grid)}{label(x(i),138,i,dim)}</g>)}
    {n>0&&[0,4].map(u=><g key={u}>{arrow(x(u),75,x(u+4),75,mint,3)}{label(x(u+2),63,'+4',mint)}</g>)}
    {n>1&&range(n===4?4:3).map(i=><g key={i}>{arrow(x(8-i),99,x(7-i),99,gold,3)}{label(x(7.5-i),91,'−1',gold,12)}</g>)}
    {dot(x(n===0?0:n===1?8:n===4?4:5),113,n===4?gold:mint,6)}
    {n>=3&&<>{arrow(x(0),165,x(n===4?4:5),165,blue,3)}{label(100,187,n===4?'Score 4':'Score 5',blue)}</>}
  </>;
}
function cosine(n:number){
  const zoom=n>=2,scale=zoom?75:41,{x,y,axes,vector}=plane(zoom?130:41,zoom?103:138,scale);
  const a=n>=3?1/Math.sqrt(2):1;
  return <>
    {axes(zoom?-1.25:-.3,zoom?1.4:6.6,zoom?-1.15:-.7,zoom?1.2:2.8)}
    {zoom&&<circle cx={x(0)} cy={y(0)} r={scale} fill="none" stroke={dim} strokeDasharray="4 4"/>}
    {vector(a,a,mint)}{vector(zoom?1:6,0,gold)}
    {label(x(a)+25,y(a)-6,n>=3?'Unit u':'u',mint)}
    {label(x(zoom?1:6)+22,y(0)-9,zoom?'1':'6',gold)}
    {n===1&&<>{label(157,32,'u · u = 2',mint,16)}{label(157,57,'u · v = 6',gold,16)}</>}
    {n===4&&<>{segment(x(a),y(a),x(a),y(0),mint,1.5,true)}
      {segment(x(0),y(0),x(a),y(0),mint,5)}{label(160,127,'≈ 0.707',mint)}
      {path('M158 103 A28 28 0 0 0 150 83',blue)}
    </>}
  </>;
}

function matrix(n:number){
  const {x,y,axes,vector}=plane(37,168,13.4);
  const a=n===0?1:2,b=n===0?0:1,c=n<2?1:3;
  const pt=(i:number,j:number):[number,number]=>[x(a*i),y(b*i+c*j)];
  return <>
    {axes(-1,10,-.5,11.5)}
    {range(5).map(i=><g key={i}>{segment(...pt(i,0),...pt(i,2),grid,1.5)}</g>)}
    {range(3).map(i=><g key={i}>{segment(...pt(0,i),...pt(4,i),grid,1.5)}</g>)}
    {vector(a,b,mint)}{vector(0,c,gold)}
    {n>0&&vector(8,4,mint)}
    {(n===0||n>=2)&&vector(4*a,4*b+2*c,gold,4*a,4*b)}
    {n!==1&&dot(...pt(4,2),white,5)}
    {label(253,55,'4 × ['+a+', '+b+']',mint,17)}
    {label(253,89,'2 × [0, '+c+']',gold,17)}
    {n!==1&&segment(194,105,308,105,dim)}
    {n!==1&&label(253,135,n===0?'[4, 2]':n===2?'[?, ?]':'[8, 10]',white,18)}
    {n===4&&<>{segment(x(8),y(10),x(0),y(10),blue,1,true)}
      {segment(x(8),y(10),x(8),y(0),blue,1,true)}
      {label(x(8),189,8,blue)}{label(17,y(10)+4,10,blue)}</>}
  </>;
}
function multiply(n:number){
  return <>
    {label(39,21,'Start',white)}{label(170,21,'Two routes',blue)}{label(302,21,'End',white)}
    {[0,1].map(i=>{
      const y=57+96*i,c=i?gold:mint,done=n>1+i;
      return <g key={i}>
        {arrow(62,101,146,y,n?c:grid,n>0?2.5:1.5)}
        {arrow(194,y,278,101,done?c:grid,done?2.5:1.5)}
        {box(170,y,47,35,n?i?1:4:'?',c,n>0,17)}
        {n>0&&label(93,i?149:63,i?'× 1':'× 4',c)}
        {done&&label(243,i?149:63,i?'× 3':'× 2',c)}
        {done&&label(222,i?112:95,i?3:8,c)}
      </g>;
    })}
    {box(36,101,46,36,n?1:'x',blue)}
    {box(303,101,46,36,n===4?'11':'?',blue,n===4)}
    {label(170,192,n===4?'Routes meet at the same output':'B first                      A second',dim,13)}
  </>;
}
function transpose(n:number){
  const turned=n===2;
  return <>
    {n>=3&&[10,20,30].map((v,i)=><g key={i}>
      {label(81+89*i,23,'+'+v,i===2?gold:blue)}
      {arrow(81+89*i,29,81+89*i,61,i===2?gold:blue)}
    </g>)}
    {range(6).map(i=>{
      const row=Math.floor(i/3),col=i%3,t=turned||n===1&&i===2;
      const cx=t?129+row*80:81+col*89,cy=t?35+50*col:n===1?28+45*row:84+48*row;
      return <g key={i}>{box(cx,cy,66,39,1+i+(n===4?(col+1)*10:0),col===2?gold:mint,n>=3||col===2,18)}</g>;
    })}
    {n===1&&<>{path('M288 48 H308 V118 H184',gold,2,'none',true)}{arrow(184,118,166,132,gold,2)}{rect(226,8,66,39,'none',6,gold)}</>}
    {label(170,184,['2 rows, 3 features','(1, 3) → (3, 1)','3 features, 2 examples','Match each feature','Two rows share the same shifts'][n],white)}
  </>;
}
function tensor(n:number){
  return <>
    {range(5).map(i=><g key={i} opacity={n===0||n===4||i===1?1:.3}>
      {label(48+i*61,28,i+1,blue)}
      {range(12).map(j=>{
        const r=Math.floor(j/3),f=j%3;
        const active=n===0||((n===4||i===1)&&(n<=1||r===2)&&(n<=2||f===0));
        return <g key={j}>{rect(21+i*61+18*f,48+28*r,15,23,active?(n===0?blue:n===1?mint:n===2?gold:rose):grid,3)}</g>;
      })}
    </g>)}
    {label(170,183,['5 examples','4 positions, 3 features each','3 feature values','1 selected value','5 values of the same feature'][n])}
  </>;
}
function determinant(n:number){
  const {x,y,axes,vector}=plane(65,171,34);
  const shear=n===0||n===4?0:n===1?.25:.5;
  const point=(a:number,b:number)=>[x(a),y(b-shear*a)];
  return <>
    {axes(-.5,4,-.4,4.7)}
    {polygon([point(0,0),point(2,1),point(3,4),point(1,3)],mint)}
    {n>=1&&n<4&&range(11).map(i=>{
      const h=(i+1)/4,lo=h<=2?h/2:1+3*(h-2),hi=h<=1?3*h:3+(h-1)/2;
      return <g key={i}>{segment(x(h),y(lo-h*shear),x(h),y(hi-h*shear),blue,2)}</g>;
    })}
    {vector(2,1-2*shear,n===4?gold:mint)}{vector(1,3-shear,n===4?mint:gold)}
    {n>=2&&n<4&&<>
      {segment(48,y(2.5),48,y(0),gold,1.5)}{label(27,y(1.25)+5,'2.5',gold)}
      {label(x(1),190,'2',mint)}
    </>}
    {label(261,51,n===4?'v first':'u first',mint)}
    {label(261,78,n===4?'u second':'v second',gold)}
    {label(261,121,['Area ?','Slide','Height 2.5','Area 5','Area 5'][n],white,15)}
    {n===4&&label(261,149,'Sign flips',rose)}
  </>;
}
function inverse(n:number){
  const {x,y,axes}=plane(48,165,29);
  return <>
    {axes(-.5,8,-.4,5)}{segment(x(4),y(0),x(4),y(5),mint,4)}
    {label(x(4),185,4,mint)}
    {n>=1&&n<=2&&segment(x(0),y(10/3),x(8),y(2/3),gold,3)}
    {n===2&&<>{dot(x(4),y(2),white,6)}{label(x(4)+40,y(2)-18,'[4, 2]')}</>}
    {n>=3&&segment(x(4),y(0),x(4),y(5),gold,4,true)}
    {n===4&&[1,2,3,4].map(j=><g key={j}>{dot(x(4),y(j),white,4)}
      {label(x(4)+34,y(j)+4,'[4, '+j+']')}</g>)}
    {label(91,28,'2x₁ = 8',mint)}
    {n>0&&label(256,28,n<=2?'x₁ + 3x₂ = 10':'4x₁ = 16',gold)}
  </>;
}
function basis(n:number){
  const {x,y,axes,vector,join}=plane(83,128,44);
  return <>
    {axes(-1,5,-1.3,2.6)}
    {n===0&&<>{vector(3,0,blue)}{vector(3,1,blue,3,0)}{label(x(1.5),149,'3',blue)}{label(236,111,'1',blue)}</>}
    {n>0&&<>{vector(1,1,mint)}{vector(1,-1,gold)}{label(108,78,'u',mint)}{label(107,178,'v',gold)}</>}
    {n>=2&&<>{join(3,1,3,0)}{join(3,1,0,1)}{label(216,148,'3',blue)}{label(61,89,'1',blue)}</>}
    {n>=3&&<>{vector(2,2,mint,1,1)}{vector(3,1,gold,2,2)}{label(169,26,'2u',mint)}</>}
    {n===4&&<>{vector(3,0,blue)}{vector(3,1,blue,3,0)}</>}
    {dot(x(3),y(1),gold,6)}{label(254,87,'[3, 1]',gold)}
  </>;
}
function eigen(n:number){
  const {x,y,axes,vector,join}=plane(139,104,26);
  return <>
    {axes(-4,4,-3,3.7)}
    {(n===1||n>=3)&&join(-2,-2,3,3,dim)}
    {n>=2&&join(-2,2,3,-3,dim)}
    {n===0&&<>{vector(1,0,blue)}{vector(2,1,mint)}{label(218,71,'[2, 1]',mint)}{label(177,124,'[1, 0]',blue)}</>}
    {(n===1||n===3)&&<>{vector(3,3,mint)}{vector(1,1,blue)}{label(245,32,'× 3',mint,17)}</>}
    {(n===2||n===3)&&<>{vector(1,-1,gold)}{label(196,130,'× 1',gold,17)}</>}
    {n===4&&<>{vector(1,0,blue)}{vector(.5,.5,blue)}{vector(1,0,blue,.5,.5)}
      {vector(1.5,1.5,mint)}{vector(2,1,gold,1.5,1.5)}{vector(2,1,white)}
      {label(257,79,'[2, 1]')}{label(98,43,'× 3',mint)}{label(222,53,'× 1',gold)}
    </>}
  </>;
}
function cube(n:number){
  // Each added cuboid corresponds to a term of (x + h)³.
  const h=n>=3?n===3?10:2:22;
  const cell=(i:number,j:number,k:number,c:string)=>{
    const x=33+88*i+37*k,y=81+88*j-37*k,w=i?h:88,v=j?h:88,d=k?h*37/88:37;
    return <>
      {polygon([[x,y],[x+d,y-d],[x+w+d,y-d],[x+w,y]],c,.5)}
      {polygon([[x+w,y],[x+w+d,y-d],[x+w+d,y+v-d],[x+w,y+v]],c,.43)}
      {polygon([[x,y],[x+w,y],[x+w,y+v],[x,y+v]],c,.38)}
    </>;
  };
  return <>
    {cell(0,0,0,dim)}
    {n>0&&<>{cell(0,0,1,mint)}{cell(1,0,0,mint)}{cell(0,1,0,mint)}</>}
    {n>=2&&<>{cell(1,0,1,gold)}{cell(0,1,1,gold)}{cell(1,1,0,gold)}{cell(1,1,1,rose)}</>}
    {label(77,130,'x³',white,19)}
    {label(260,55,n>=3?'Per unit h':'New volume',white)}
    {n>=1&&label(261,90,n>=3?'3x²':'3 slabs',mint)}
    {n>=2&&label(261,122,n===4?'→ 0':n===3?'3xh':'3 edges',gold)}
    {n>=2&&label(261,155,n===4?'→ 0':n===3?'h²':'1 corner',rose)}
  </>;
}

function integration(n:number){
  const count=[0,1,2,8,0][n];
  const x=(v:number)=>47+117*v,y=(v:number)=>164-33*v;
  return <>
    {segment(x(0),164,311,164,grid,2)}{segment(x(0),21,x(0),164,grid,2)}
    {[0,1,2].map(i=><g key={i}>{label(x(i),184,i)}{i>0&&label(30,y(i*2)+4,i*2,blue)}</g>)}
    {range(count).map(i=>{
      const l=2*i/count,r=2*(i+1)/count;
      return <g key={i}>
        {rect(x(l),y(r*2),x(r)-x(l)-1,164-y(r*2),grid,0)}
        {polygon([[x(l),y(r*2)],[x(l),y(l*2)],[x(r),y(r*2)]],rose,.46)}
      </g>;
    })}
    {n>0&&polygon([[47,164],[281,32],[281,164]],mint,n===4?.5:.23)}
    {segment(x(0),y(0),x(2),y(4),mint,3)}
    {label(78,16,'Speed',blue)}{label(313,182,'sec',dim)}
    {n>0&&label(218,146,n===4?'Distance 4':'Area '+[0,8,6,4.5][n],white,16)}
    {n>0&&n<4&&label(201,17,'Extra '+[0,4,2,.5][n],rose)}
  </>;
}
function curvature(n:number){
  const x=(v:number)=>49+194*v,y=(v:number)=>164-(v-4)*26;
  if(n<3)return <>
    {segment(30,164,316,164,grid,1.5)}
    {curve(x,t=>y((2+t)**2),0,1.12,mint)}
    {segment(x(0),y(4),x(1.12),y(8.48),gold,2)}
    {label(108,28,'Height',white)}
    {dot(x(0),y(4),gold)}{label(x(0),184,2)}
    {n>0&&<>
      {segment(x(1),164,x(1),y(8),grid,1,true)}{label(x(1),184,'3')}
      {dot(x(1),y(8),gold,5)}{dot(x(1),y(9),mint,5)}
      {label(288,y(8)+5,'8',gold)}{label(288,y(9)+5,'9',mint)}
      {segment(270,y(8),270,y(9),blue,2)}
    </>}
    {n===2&&<>
      {segment(x(.75),y(9-6*.25),x(1.13),y(9+6*.13),blue,2.5)}
      {label(105,53,'Slope 4 → 6',blue)}
    </>}
  </>;
  const h=n===3?1:.1,a=(v:number)=>164-22*v;
  return <>
    {label(74,20,'Slope',white)}
    {segment(x(0),a(0),x(1),a(0),grid)}{segment(x(0),a(0),x(0),a(7),grid)}
    {rect(x(0),a(4),x(h)-x(0),88,grid,0)}
    {polygon([[x(0),a(4)],[x(h),a(4)],[x(h),a(4+2*h)]],gold,.5)}
    {segment(x(0),a(4),x(1),a(6),mint,2)}
    {segment(x(0),a(4),x(1),a(4),dim,1,true)}
    {label(30,a(4)+4,4,dim)}{label(265,a(6)+4,6,mint)}
    {label(x(0),184,'2')}{label(x(h),184,n===3?'3':'2.1')}
    {n===3?label(153,134,'Rise at fixed slope = 4'):arrow(152,111,67,78,gold,1.5)}
    {label(n===3?282:194,n===3?74:126,n===3?'Extra 1':'Extra 0.01',gold)}
  </>;
}
function partials(n:number){
  const x=(v:number)=>41+80*(v-7),y=(v:number)=>160-13*(v-10)**2;
  return <>
    {segment(21,160,313,160,grid,2)}
    {n>=3&&curve(x,y,6.8,10.45,mint)}
    {label(41,180,'7')}{label(281,180,'10',gold)}{dot(x(10),160,gold,5)}
    {n<3&&<>
      {label(167,25,'Distance to the target',white)}
      {segment(x(7),51,x(10),51,dim,1,true)}
      {dot(x(7),51,dim)}{dot(x(10),51,gold)}
      {label(161,77,'Gap 3',dim)}
      {[1,2].filter(i=>i<=n).map(i=>{
        const dx=i===1?.1:.3,c=i===1?blue:mint,h=i===1?99:131;
        return <g key={i}>{segment(x(7+dx),h,x(10),h,c,2)}{dot(x(7+dx),h,c,5)}
          {label(165,h-8,(i===1?'b moves · gap ':'w moves · gap ')+(3-dx),c,13)}</g>;
      })}
    </>}
    {n>=3&&<>
      {segment(x(7),y(7),x(7),160,dim,1,true)}
      {segment(x(7),y(7),x(8.5),160,gold,2,true)}
      {[0,.1,.3].map((d,i)=><g key={i}>{dot(x(7+d),y(7+d),[gold,blue,mint][i],4)}</g>)}
      {label(225,26,'Squared loss',white)}
      {label(224,54,n===3?'Initial loss 9':'Slope per setting',dim)}
      {label(226,78,n===3?'b moves → 8.41':'Bias     −6',blue)}
      {label(226,102,n===3?'w moves → 7.29':'Weight     −18',mint)}
    </>}
  </>;
}
function gradient(n:number){
  const {x,y,axes,vector}=plane(126,99,68);
  return <>
    {range(9).map(i=>{
      // Lines 3w + b = c. Euclidean normals point along (3,1).
      const c=(i-4)*.8;
      return <g key={i}>{segment(x((c+1.05)/3),y(-1.05),x((c-1.05)/3),y(1.05),grid,1.2)}</g>;
    })}
    {axes(-1.5,1.55,-1.2,1.2)}
    {label(253,104,'w',dim)}{label(111,17,'b',dim)}
    {n>0&&<circle cx="126" cy="99" r="68" fill="none" stroke={dim} strokeDasharray="3 3"/>}
    {n>=1&&vector(1,0,n===1?gold:blue)}
    {n>=2&&vector(0,1,n===2?gold:blue)}
    {n>=3&&vector(-3/Math.sqrt(10),-1/Math.sqrt(10),rose)}
    {n>=4&&vector(3/Math.sqrt(10),1/Math.sqrt(10),mint)}
    {dot(126,99,white,3)}
    {label(278,38,'Lower loss',mint)}
    {label(61,185,'Higher loss',rose)}
    {n===1&&label(184,86,'−0.18',gold)}{n===2&&label(96,61,'−0.06',gold)}
    {n>=3&&label(70,149,'Gradient',rose)}
    {n===4&&label(208,58,'Downhill',mint)}
  </>;
}
function saddle(n:number){
  return <>
    {label(170,18,n===4?'Surface above chord':'Two cuts through the same point',white)}
    {segment(31,99,309,99,grid)}
    {segment(170,26,170,182,grid)}
    {n>0&&<>{curve(t=>170+109*t,t=>99-57*t*t,-1,1,mint)}
      {label(32,47,'x',mint,18)}
    </>}
    {n>=2&&<>{curve(t=>170+109*t,t=>99+57*t*t,-1,1,rose)}
      {label(32,160,'y',rose,18)}
    </>}
    {n===3&&<>{segment(61,99,279,99,gold,3)}{label(288,93,'Diagonal',gold,13)}</>}
    {n===4&&<>{segment(61,156,279,156,gold,2.5)}{dot(61,156,rose)}{dot(279,156,rose)}
      {arrow(170,151,170,107,gold)}
      {label(170,181,'Chord height −1',gold)}</>}
    {n===0&&<>{segment(118,99,222,99,blue,2)}
      {label(170,138,'Both slopes zero',blue)}</>}
    {dot(170,99,white,5)}
  </>;
}
function distribution(n:number){
  const x=(t:number)=>29+16*t,mean=n===3?4:5;
  return <>
    {segment(29,122,317,122,dim,2)}
    {range(19).map(i=><g key={i}>{segment(x(i),122,x(i),130,dim)}</g>)}
    {[1,2,3,5,12,17].map(v=><g key={v}>{label(x(v),148,v,dim,13)}</g>)}
    {n===4&&rect(36,77,57,45,'none',6,mint)}
    {[1,2,2,3,n===3?12:17].map((v,i)=><g key={i}>{dot(x(v),i===2?96:113,
      i===2&&n===1?gold:v>3?rose:mint,7)}</g>)}
    {n===1&&<>{arrow(124,67,68,93,gold)}{label(163,63,'Middle dot',gold)}</>}
    {n>=2&&<>{polygon([[x(mean),122],[x(mean)-9,136],[x(mean)+9,136]],gold)}
      {label(168,179,'Balance at '+mean,gold)}
    </>}
    {(n===2||n===3)&&<>{segment(x(1),60,x(mean),60,mint,2)}{segment(x(mean),60,x(n===3?12:17),60,rose,2)}
      {label(77,45,n===2?'Total −12':'Total −8',mint)}
      {label(218,45,n===2?'+12':'+8',rose)}</>}
    {n===4&&label(109,48,'Four mistakes ≤ 3',mint)}
    {n===0&&label(176,55,'One isolated point',rose)}
  </>;
}
function choose(n:number,k:number){
  let result=1;
  for(let i=0;i<k;i++)result*= (n-i)/(i+1);
  return Math.round(result);
}
function normal(n:number){
  const count=[1,2,4,16,64][n],peak=choose(count,Math.floor(count/2));
  const x=(j:number)=>170+(j-count/2)*(n===4?8:224/count);
  return <>
    {label(170,20,count===1?'One draw':'Average of '+count+' draws')}
    {segment(26,155,314,155,dim,1.5)}
    {range(count+1).map(j=>{
      const total=choose(count,j),cx=x(j),c=j*2===count?gold:mint;
      if(cx<32||cx>308)return null;
      return <g key={j}>
        {count<=4?range(total).map(i=><g key={i}>{rect(cx-12,137-17*i,24,15,c,2)}</g>):
          rect(cx-(n===4?3.5:6),154-104*total/peak,n===4?7:12,104*total/peak,mint,1)}
        {count<=4&&label(cx,142-17*total,total,c)}
      </g>;
    })}
    {n===4&&curve(t=>170+32*t,t=>154-104*Math.exp(-t*t/2),-4,4,gold)}
    {(n===4?[-3,0,3]:[0,1,2]).map(j=><g key={j}>
      {label(n===4?170+32*j:58+112*j,175,j)}
    </g>)}
    {label(170,193,n===4?'Standard deviations from mean':'Observed average',dim,12)}
  </>;
}
function covariance(n:number){
  const {x,y,axes}=plane(165,98,32);
  const a=n===4?Math.sqrt(1.5):1,b=n===4?a:2;
  return <>
    {n===0?<>{segment(101,16,101,178,dim)}{segment(101,178,286,178,dim)}{label(93,193,0,dim,13)}</>:axes(-3,3,-2.65,2.65)}
    {[-1,0,1].map(i=>{
      const p=x(a*i),q=n===0?178-(4-2*i)*25:y(-b*i);
      return <g key={i}>
        {i!==0&&n>=2&&rect(Math.min(165,p),Math.min(98,q),a*32,b*32,'#573546',0,rose)}
        {i!==0&&n>=2&&n<4&&label((165+p)/2,(98+q)/2+4,'−2',rose,13)}
        {dot(p,q,mint,5)}
        {n<4&&label(n===0?p+40:i<0?p-42:p+43,q+(n>0&&i===0?-10:4),n===0?'['+(i+2)+', '+(4-2*i)+']':i===0?'Centre':'['+i+', '+(-2*i)+']',mint)}
      </g>;
    })}
    {n===4&&segment(x(-a*1.9),y(b*1.9),x(a*1.9),y(-b*1.9),gold,1.7,true)}
    {n===3&&label(263,32,'Sum −4',rose)}
    {n===4&&label(258,39,'Slope −1',gold)}
  </>;
}

function expectation(n:number){
  const copies=n===4?2:1;
  return <>
    {label(170,21,'Five equally likely slots')}
    {range(5).map(i=>{
      const costly=i>=5-copies;
      return <g key={i}>
        {box(54+58*i,46,46,29,costly?10:0,costly?gold:blue)}
        {n===3&&label(54+58*i,82,'1/5',dim)}
        {n>=2&&segment(54+58*i,95,54+58*i,114,dim,1,true)}
      </g>;
    })}
    {n>0&&range(10*copies).map(j=>{
      const group=Math.floor(j/10);
      const x=n===1?269+(j%2)*15:39+58*Math.floor(j%10/2)+15*(j%2);
      const y=n===1?149-16*Math.floor(j/2):149-16*group;
      return <g key={j}>{rect(x,y,13,13,group?mint:gold,2)}</g>;
    })}
    {n>=2&&range(5).map(i=><g key={i}>{label(54+i*58,184,copies*2,gold)}</g>)}
    {n===1&&label(114,111,'All ten units in one slot',gold)}
    {n===0&&label(170,116,'What should each slot pay?',dim)}
  </>;
}
function odds(n:number){
  const rev=n>=3;
  return <>
    {label(170,22,rev?'Two successes, eight failures':'Eight successes, two failures')}
    {range(10).map(i=>{
      const first=i<8,success=rev?!first:first;
      const x=n===0?44+i*28:n===1?145+i%2*50:66+32*Math.floor(i/2);
      const y=n===0?88:n===1?47+Math.floor(i/2)*24:59+33*(i%2);
      return <g key={i}>
        {dot(x,y,success?mint:rose,11)}{label(x,y+4,success?'S':'F','#122234',12)}
      </g>;
    })}
    {n===0&&label(170,148,'8 out of 10',mint,17)}
    {n===1&&label(170,180,'4 successes per failure',mint)}
    {n>=2&&n<4&&<>
      {label(267,57,n===2?'Four to':'One to',mint)}
      {label(266,90,n===2?'one':'four',rose)}
      {label(170,153,n===2?'Probability = 4 / 5':'Odds = 1 / 4',white,17)}
    </>}
    {n===4&&<>
      {segment(43,139,297,139,dim,2)}
      {[-1,0,1].map(i=><g key={i}>
        {dot(170+104*i,139,[rose,white,mint][i+1],5)}
        {label(170+104*i,168,['−1.386','0','+1.386'][i+1],[rose,white,mint][i+1])}
      </g>)}
    </>}
  </>;
}
function likelihood(n:number){
  const x=(v:number)=>40+256*v,L=(p:number)=>p**8*(1-p)**2,y=(p:number)=>153-12400*L(p),p=[0,.5,.8,1,.8][n];
  return <>
    {range(10).map(i=><g key={i}>
      {rect(24+i*30,7,24,22,i<8?mint:rose)}
      {label(36+i*30,23,i<8?'S':'F','#0d1927',13)}
      {n>0&&rect(24+i*30,34,24*(i<8?p:1-p),5,i<8?mint:rose,1)}
    </g>)}
    {segment(40,153,300,153,dim)}{segment(40,56,40,153,grid)}
    {[0,.5,.8,1].map(t=><g key={t}>{label(x(t),173,t,dim,13)}</g>)}
    {label(170,190,'Proposed chance of success',dim,12)}
    {n===0?label(175,104,'Which chance fits best?'):<>
      {curve(x,y,0,n===1?.5:n===2?.8:1,mint)}
      {segment(x(p),y(p),x(p),153,dim,1,true)}
      {dot(x(p),y(p),gold,5)}
      {label(119,75,'p = '+p,gold,15)}
      {label(111,100,['','0.00098','0.00671','Likelihood 0','Highest point'][n])}
      {n===4&&segment(x(.8)-34,y(.8),x(.8)+34,y(.8),gold,2)}
    </>}
  </>;
}
function tests(n:number){
  if(!n)return <>
    {label(170,24,'Five independent comparisons')}
    {range(5).map(i=><g key={i}>
      {box(50+60*i,74,42,32,'A',mint)}
      {box(50+60*i,126,42,32,'B',gold)}
      {label(50+60*i,51,'½',dim,12)}
      {label(50+60*i,164,'½',dim,12)}
    </g>)}
  </>;
  return <>
    {label(170,21,['','All 32 sequences','One extreme counts','Either extreme counts','Same evidence, different tests'][n])}
    {range(6).map(i=>{
      const chosen=i===5&&n>=2||i===0&&n>=3,x=45+i*50;
      return <g key={i}>
        {range(choose(5,i)).map(j=><g key={j}>{rect(x-16,138-j*11,32,9,chosen?(i===0?gold:mint):grid,2)}</g>)}
        {label(x,164,i,chosen?white:dim)}
        {chosen&&label(x,126,n===4?'3.125%':'1/32',i===0?gold:mint,12)}
      </g>;
    })}
    {label(170,187,'Wins for A',blue)}
  </>;
}
function information(n:number){
  const colors=[mint,blue,gold,rose];
  const idx=(i:number)=>i<4?0:i<6?1:i-4;
  return <>
    {range(8).map(i=>{
      const k=idx(i),x=30+i*40,c=colors[k];
      return <g key={i}>
        {box(x,31,34,30,'ABCD'[k],c)}
        {n>=1&&segment(x,47,x,70,mint,1.6)}
        {n>=2&&k>0&&segment(x,71,x,105,blue,1.6)}
        {n>=3&&k>1&&segment(x,106,x,140,gold,1.6)}
      </g>;
    })}
    {n>=1&&<>{box(90,71,154,25,n===4?'4 × 1 bit':'A',mint)}
      {box(250,71,154,25,'B, C or D',blue)}</>}
    {n>=2&&<>{box(210,106,74,25,n===4?'2 × 2':'B',blue)}
      {box(290,106,74,25,'C or D',gold)}</>}
    {n>=3&&<>{box(270,141,34,25,'C',gold)}{box(310,141,34,25,'D',rose)}</>}
    {n===4&&label(251,177,'2 × 3 bits',gold)}
    {n===0&&label(170,94,'Which question splits them evenly?',white)}
    {n>0&&label(90,133,n===4?'14 bits per 8 draws':'One answer here',mint,13)}
  </>;
}
function crossEntropy(n:number){
  const x=(i:number)=>61+73*i;
  const bits=[0,1,-Math.log2(.75),2];
  const y=(v:number)=>153-v*51;
  return <>
    {label(170,20,n===0?'Long-run proportions':'Surprise in bits')}
    {range(4).map(i=>{
      const v=bits[n===0?0:n===1?1:i<3?2:n===2?0:3];
      return <g key={i}>
        {box(x(i),176,53,27,i<3?'A':'B',i<3?mint:gold)}
        {n>0&&rect(x(i)-24,y(v),48,v*51,i<3?mint:gold,2)}
        {n>0&&label(x(i),y(v)-(n===4&&i<3?37:10),v===0?'?':+v.toFixed(3))}
        {n===0&&dot(x(i),100,i<3?mint:gold,12)}
      </g>;
    })}
    {n===4&&<>
      {segment(16,y(1),321,y(1),blue,2,true)}
      {segment(16,y(.811),321,y(.811),white,2)}
      {arrow(21,y(1),21,y(.811),gold)}
      {label(128,45,'Blue   ·   Guess a tie',blue,13)}
      {label(128,66,'White   ·   Match reality',white,13)}
    </>}
  </>;
}
function mutualInformation(n:number){
  const changed=n>=3;
  return <>
    {label(170,24,'Four zeros and four ones')}
    {n>0&&[0,1].map(i=><g key={i}>
      {rect(22+i*157,40,139,108,'none',9,blue)}
      {label(92+i*157,61,'X = '+i,blue)}
      {n>=2&&label(92+i*157,168,changed?'0 bits left':'1 bit left',white)}
    </g>)}
    {range(8).map(i=>{
      const one=i>=4,group=changed?Number(one):i%2;
      const j=changed?i%4:Math.floor(i/2);
      const x=n?66+group*157+52*(j%2):35+i*38,y=n?87+36*Math.floor(j/2):96;
      return <g key={i}>
        {dot(x,y,one?gold:mint,14)}{label(x,y+4,Number(one),'#0d1927')}
      </g>;
    })}
    {n===4&&label(171,191,'Knowing X reveals Y',mint,13)}
  </>;
}

const draw:Record<number,(n:number)=>React.ReactNode>={
  2:slope,3:powers,4:logs,5:indices,6:rounding,7:vectors,8:span,9:distance,
  10:dotProduct,11:cosine,12:matrix,13:multiply,14:transpose,15:tensor,16:determinant,
  17:inverse,18:basis,19:eigen,21:cube,23:integration,24:curvature,25:partials,
  26:gradient,27:saddle,28:distribution,30:normal,31:covariance,33:expectation,
  34:odds,35:likelihood,36:tests,37:information,38:crossEntropy,39:mutualInformation,
};
export function MathLesson({id,n}:{id:number;n:number}){
  return <>{draw[id](n)}</>;
}
