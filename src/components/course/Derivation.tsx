import {arrow,box,rect} from './Stage';
import type {ReactNode} from 'react';
import type {Experiment} from '../../data/experiments';

const mint='#76e9ca',gold='#ffca7f',blue='#99c4ff',rose='#ffa7b5',grid='#344b62',white='#e5efff';
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
function label(x:number,y:number,s:string|number,c=white,size=14){
  return <text x={x} y={y} fill={c} style={{fontSize:size}}>{s}</text>;
}
function segment(x:number,y:number,a:number,b:number,color=grid,w=1,dashed=false){
  return <line x1={x} y1={y} x2={a} y2={b} stroke={color} strokeWidth={w} strokeDasharray={dashed?'4 4':undefined}/>;
}
function dot(x:number,y:number,color:string,r=4){
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#0d1927" strokeWidth={1}/>;
}
function board(title:string,body:ReactNode){
  return <svg viewBox="0 0 340 198" role="img" aria-label={title} className="film-art derivation">{body}</svg>;
}
function curve(x:(n:number)=>number,y:(n:number)=>number,lo:number,hi:number,color=blue){
  return <polyline className="ink" pathLength="1" fill="none" stroke={color} strokeWidth="2.5"
    points={range(101).map(i=>{const t=lo+(hi-lo)*i/100;return x(t)+','+y(t);}).join(' ')}/>;
}

function Fit({n,kind}:{n:number;kind:string}){
  const regression=kind==='reg',knob=kind==='knob';
  const lift=knob?[0,0,2,0,1,1,1,1][n]:regression?(n<3||n===5?1:4/3):n<4?0:1;
  const w=knob&&n<3?1:2;
  const x=(v:number)=>30+v*(regression?62:66),y=(v:number)=>167-v*(regression?18:16);
  const rows=knob?n===6?[2]:n===7?[2,3]:[1,3]:[1,2,3];
  const targets=regression?[3,6,7]:[3,5,7];
  const visible=knob||regression?n>0:n>=2;
  return board('Gold points are measurements. The green line is the current prediction.',<>
    {segment(30,10,30,167)}{segment(30,167,regression?236:324,167)}
    {range(regression?4:5).map(i=><g key={i}>{label(x(i),186,i)}{segment(x(i),165,x(i),169,blue)}</g>)}
    {kind==='fit'&&n===0&&<>
      {label(85,25,'Measured answer',gold)}
      {label(270,156,'Input',blue)}
      {rows.map(i=><g key={i}>
        {segment(x(i),165,x(i),y(targets[i-1])+6,blue,1.5,true)}
        {segment(31,y(targets[i-1]),x(i)-6,y(targets[i-1]),grid,1,true)}
      </g>)}
    </>}
    {kind==='fit'&&n===1&&[1,2].map(i=><g key={i}>{segment(x(i),y(i*2+1),x(i+1),y(i*2+1),blue,2)}
      {segment(x(i+1),y(i*2+1),x(i+1),y(i*2+3),blue,2)}{label(x(i+1)+17,y(i*2+2)+5,'+2',blue)}</g>)}
    {visible&&segment(x(0),y(lift),x(regression?3.3:knob?3.75:4),y(w*(regression?3.3:knob?3.75:4)+lift),mint,2.5)}
    {rows.map(i=>{
      const t=targets[i-1],p=w*i+lift,size=Math.abs(y(t)-y(p));
      return <g key={i}>
        {visible&&segment(x(i),y(t),x(i),y(p),rose,2,true)}
        {regression&&n>=2&&<rect x={x(i)} y={y(Math.max(p,t))} width={size} height={size} fill={rose} opacity=".5"/>}
        {dot(x(i),y(t),gold,5)}{label(x(i)-12,y(t)-9,t,gold)}
        {visible&&dot(x(i),y(p),mint,3.8)}
        {visible&&!regression&&n<4&&label(x(i)+13,y(p)+14,p,mint)}
      </g>;
    })}
    {knob&&n>=6&&<>
      {segment(x(0),y(3),x(4),y(7),blue,2.5)}
      {label(13,y(3)+5,3,blue)}{label(13,y(1)+5,1,mint)}
      {n===7&&<>{dot(x(3),y(6),blue,5)}{label(x(3)+8,y(6)+17,6,blue)}</>}
    </>}
    {knob&&n===5&&<>{dot(x(0),y(1),mint,5)}{label(13,y(1)+4,1,mint)}</>}
    {kind==='fit'&&n>=5&&<><circle cx={x(4)} cy={y(9)} r={6} stroke={mint} strokeWidth={2} fill="none"/>
      {label(x(4)+16,y(9)+3,9,mint)}{n>=6&&<>{dot(x(4),y(8),gold)}{label(x(4)+16,y(8)+6,8,gold)}</>}</>}
    {regression&&n>=2&&n<5&&<>
      {label(286,45,'Area',rose)}
      {range(9).map(i=><rect key={i} x={250+i%3*24} y={60+24*Math.floor(i/3)} width={22} height={22}
        fill={n===2?rose:i<4?rose:i<6?mint:grid}/>)}
      {label(284,153,n===2?'9 ninths':'6 ninths')}
    </>}
    {regression&&n>=5&&n<8&&<>
      {label(285,36,'Cost')}{segment(239,151,335,151)}
      {curve(t=>280+t*50,t=>132-65*t*t,-.8,1.05)}
      {dot(n===5?253:280,n===5?113:132,mint,5)}{label(281,171,'Lift t')}
    </>}
    {regression&&n>=8&&<>
      {n>=10&&<>{segment(5,y(16/3),225,y(16/3),gold,1,true)}{segment(x(2),y(16/3)-42,x(2),167,gold,1,true)}
      <circle cx={x(2)} cy={y(16/3)} r="7" stroke={gold} strokeWidth="2" fill="none"/></>}
      {n<14?<>{label(276,31,n<12?'Errors':'Centred',blue)}
        {(n<12?['+ ⅓','− ⅔','+ ⅓']:['−1   −7/3','0     2/3','1     5/3']).map((s,i)=>
          <g key={i}>{label(276,62+31*i,s,n<12?rose:mint)}</g>)}
        {n===13&&[1,3].map(i=><g key={i}>
          {segment(x(2),y(16/3),x(i),y(16/3),blue,3)}
          {segment(x(i),y(16/3),x(i),y(targets[i-1]),mint,3)}
        </g>)}
      </>:n<16?<>{label(285,31,'Products',blue)}
        {['u²','uv'].map((s,j)=><g key={s}>
          {label(278,60+54*j,s,white)}
          {rect(240,68+54*j,j?42:18,19,blue,2)}
          {rect(j?282:258,68+54*j,j?30:18,19,gold,2)}
        </g>)}
        {n===15&&label(279,169,'4 ÷ 2 = 2',mint)}
      </>:<>
        {segment(x(0),y(16/3),x(0),y(4/3),blue,4)}
        {dot(x(0),y(4/3),mint,5)}
        {label(62,157,'b = 4/3',mint)}
        {label(283,85,'At x = 0',blue)}{label(283,111,'Drop 4',white)}
      </>}
    </>}
  </>);
}

function Slope({n}:{n:number}){
  const x=(v:number)=>24+90*v,y=(v:number)=>172-16*v*v;
  const h=[1,1,.5,.1,-.1,0][n],m=4+h;
  return board('A secant pivots towards the tangent at x equals two from either side.',<>
    {segment(24,6,24,172)}{segment(24,172,327,172)}
    {curve(x,y,0,3.2,mint)}
    {[1,2,3].map(k=><g key={k}>{label(x(k),190,k)}</g>)}
    {n>0&&<>
      {segment(x(1.3),y(2)+.7*m*16,x(3),y(2)-16*m,gold,2)}
      {segment(x(2),y(2),x(2+h),y(2),blue,2,true)}
      {segment(x(2+h),y(2),x(2+h),y(2+h),blue,2,true)}
      {dot(x(2+h),y(2+h),gold,5)}
      {label(94,31,'Slope '+m,gold)}{label(94,55,n===5?'Limit':'Step '+h,blue)}
    </>}
    {dot(x(2),y(2),white,4)}{label(161,102,'(2, 4)')}
  </>);
}
function Square({n}:{n:number}){
  const h=n===2?11:43;
  return board('The rise in area consists of two rectangular strips and one corner.',<>
    <rect x={62} y={69} width={106} height={106} fill={grid}/>
    <rect x={62} y={69-h} height={h} width={106} fill={blue}/>
    <rect x={168} y={69} width={h} height={106} fill={blue}/>
    <rect x={168} y={69-h} width={h} height={h} fill={gold}/>
    {label(115,126,'2 × 2')}{label(115,192,'2')}{label(42,129,'2')}
    {label(168+h/2,192,'h',gold)}{label(42,73-h/2,'h',gold)}
    {n>0&&<>{segment(168+h*.6,69-h*.5,238,39,gold)}{label(269,43,'h²',gold)}
      {segment(168+h*.65,113,239,113,blue)}{label(271,118,'2h',blue)}
      {n===1&&label(113,52,'2h','#0b1d28')}</>}
  </>);
}
function Chain({n}:{n:number}){
  const limit=n===6;
  const amounts=limit?[1,3,24]:[.01,.03,.2409];
  return board(limit?'For each unit of input change, the local rates are one, three and twenty-four.':
    'The top row stays fixed. The bars measure changes from that row on one scale.',<>
    {n>=2&&segment(13,169,327,169)}
    {['Input x','Middle u','Loss L'].map((s,i)=>{
      const x=47+123*i,h=amounts[i]*(limit?2.75:275),known=i!==2||n>2;
      return <g key={i}>
        {label(x,17,s,blue)}
        {box(x,38,84,26,n>0||i===0?[2,4,16][i]:'?',blue)}
        {i<2&&arrow(x+44,38,x+77,38,blue)}
        {n>=2&&!limit&&box(x,69,84,26,known?[2.01,4.03,16.2409][i]:'?',mint)}
        {n>=2&&known&&<>
          {rect(x-9,169-h,18,h,i===1&&n===5?blue:gold,1)}
          {label(x,163-h,(limit?'×':'+')+amounts[i],gold)}
        </>}
      </g>;
    })}
    {n>=4&&[0,1].map(i=><g key={i}>
      {arrow(62+123*i,132,155+123*i,132,mint)}
      {label(108+123*i,122,i===0?'× 3':limit?'× 8':'× 8.03',mint)}
    </g>)}
    {n===5&&<>{segment(47,174,47,182,mint)}{arrow(47,182,293,182,mint)}{segment(293,174,293,182,mint)}</>}
    {limit&&label(170,189,'Local rates at x = 2',white)}
  </>);
}

function Ruler({n}:{n:number}){
  if(n>=4&&n<=6)return board('A five-unit distance creates twenty-five times the area of a one-unit distance.',<>
    {[1,5].map((s,i)=><g key={i}>
      {range(s*s).map(j=><rect key={j} x={i?181+j%5*24:67} y={148-Math.floor(j/s)*24-24} width={23} height={23} fill={i?blue:mint} opacity=".82"/>)}
      {label(i?240:79,172,n===4?'Gap '+s:n===5?'Variance '+s*s:'Spread '+s,i?blue:mint)}
      {n===6&&segment(i?181:67,149,i?301:91,149,gold,3)}
    </g>)}
    {label(168,17,n===6?'Measure a side':'One square per gap',gold)}
  </>);
  return board('Both groups have the same centre. Their standard deviations define different rulers.',<>
    {[1,5].map((s,i)=>{
      const y=49+i*95,c=i?blue:mint,active=n<7||n>=9||i===n-7;
      return <g key={i} opacity={active?1:.4}>
        {segment(16,y,324,y,grid,2)}
        {range(13).map(j=>{
          const off=j-6;
          return (n>=7&&off%s!==0)?null:<g key={j}>{segment(170+off*24,y-5,170+off*24,y+6,off?c:white,1.6)}</g>;
        })}
        {[-1,1].map(j=><g key={j}>
          {dot(170+24*j*s,y,c,5)}{label(170+24*j*s,y+23,n<2||n>=7?(10+j*s)*(n===10?100:1):(j===1?'+':'')+(j*s),c)}
        </g>)}
        {label(170,y+(n===10?40:23),n<2||n>=7?n===10?'1000':'10':'0')}
        {n===3?label(169,y-18,'Signed average = 0',c):<>
          {segment(170,y-13,218,y-13,gold,2)}{dot(218,y-13,gold)}
          {label(218,y-24,n===10?'1200':n>=2&&n<4?'+2':12,gold)}
          {n>=7&&label(58,y-18,'Step '+s*(n===10?100:1),c)}
        </>}
      </g>;
    })}
  </>);
}
function Bayes({n}:{n:number}){
  // Triple the second population so no expected frequency is rounded to a dot.
  const second=n>=9,N=second?300:100,per=second?15:10,step=second?8.5:15;
  const a=second?150:10,hit=second?120:8,falseAlarm=second?20:12;
  return board('The counted population changes with the condition. Each dot is one observation.',<>
    {range(N).map(i=>{
      const good=i<hit,positive=i<a,flag=good||(i>=a&&i<a+falseAlarm);
      const keep=n===1||n===4?positive:n===3||n===5||n===7||n===10?flag:true;
      const c=n===0?(positive?mint:grid):good?mint:positive?gold:flag?blue:grid;
      return <circle key={i} cx={16+i%per*step} cy={(second?15:29)+Math.floor(i/per)*step} r={step*.35} fill={c} opacity={keep?1:.13}/>;
    })}
    {label(246,25,second?'300 cases':'100 cases',white)}
    {n===0?label(246,80,'10 positive',mint):<>
      {label(246,57,hit+' caught',mint)}
      {label(246,84,(a-hit)+' missed',gold)}
      {n>=2&&label(246,111,falseAlarm+' false flags',blue)}
      {label(246,155,n===1||n===4?'8 of 10':second?'120 of 140':n===3||n===5||n===7?'8 of 20':hit+' in both',white,16)}
    </>}
    {second&&label(246,180,'3 batches of 100',blue,12)}
  </>);
}

function Descent({n}:{n:number}){
  if(n===10){
    const x=(v:number)=>170+44*v,y=(v:number)=>159-13*v*v;
    return board('The loss is now centred at zero. With curvature two and learning rate one quarter, each step halves the distance.',<>
      {segment(x(-3.4),159,x(3.4),159,grid)}{segment(x(0),24,x(0),171,grid)}
      {curve(x,y,-3.15,3.15,mint)}
      {[-3,-2,-1,0,1,2,3].map(i=><g key={i}>{label(x(i),183,i,i===0?mint:white)}</g>)}
      {label(170,22,'a = 2,  η = ¼',blue,16)}
      {label(170,48,'2 → 1 → ½ → ¼',gold)}
      {[2,1,.5,.25].map((w,i)=><g key={w}>
        {i>0&&segment(x(2*w),y(2*w),x(w),y(w),gold,1.6,true)}
        {dot(x(w),y(w),gold,4)}
      </g>)}
    </>);
  }
  const walks=[[1],[1,1.1],[1],[1],[1,2],[1,2,2.5],[1,2,2.5],[1,4,2.5,3.25],[1,5,1,5],[1,6]];
  const steps=walks[n],w=steps.at(-1)!,x=(v:number)=>25+46*v,y=(v:number)=>161-13*(v-3)**2;
  return board('The horizontal axis is the current weight. The vertical axis is its squared loss.',<>
    {segment(25,160,324,160)}{segment(25,15,25,160)}
    {curve(x,y,0,6,mint)}
    {range(7).map(i=><g key={i}>{label(x(i),181,i,i===3?mint:white)}</g>)}
    {label(165,20,'Loss '+Number(((w-3)**2).toFixed(3)),gold,15)}
    {n>=1&&n<=3&&segment(x(0),y(1)-52,x(2),y(1)+52,gold,2)}
    {steps.map((v,i)=><g key={i}>
      {i>0&&segment(x(steps[i-1]),y(steps[i-1]),x(v),y(v),blue,1.6,true)}
      {dot(x(v),y(v),blue)}
    </g>)}
    {dot(x(w),y(w),gold,5)}
    {n>=6&&label(166,48,steps.join(' → '),blue)}
  </>);
}
function Backward({n}:{n:number}){
  const a=n===3?1.01:n>=9?.92:1,b=n===4?2.01:n>=9?1.96:2;
  const h=a*2,p=h*b,loss=(p-3)**2;
  const active=n>=5&&n<9;
  const nums=[2,h,p,loss];
  return board('The forward pass saves each value. The reverse pass multiplies local slopes along each path.',<>
    {['Input','Hidden','Guess','Loss'].map((t,i)=>{
      const x=35+90*i;
      return <g key={t}>
        {i!==3&&segment(x+25,87,x+65,87,active&&i>=8-n?gold:blue,2)}
        <rect x={x-32} y="64" width="64" height="46" rx="10" fill="#1c3449" stroke={(n===3&&i>0||n===4&&i>1||n>=9&&i>0)?gold:grid}/>
        {label(x,93,n===0&&i>0||n===1&&i===3?'?':Number(nums[i].toFixed(4)),mint,i===3?13:15)}
        {label(x,52,t)}
        {i<2&&label(x+45,21,(i?'b = '+b:'a = '+a),i===0&&n===3||i===1&&n===4?gold:blue)}
      </g>;
    })}
    {label(270,21,'Target 3',blue,12)}
    {active&&<>
      {label(260,137,'← 2',gold)}
      {n>=6&&label(169,138,n===6?'b gets 4':'← 4',gold)}
      {n>=8&&label(73,138,'a gets 8',gold)}
      {label(170,177,['Square gives 2','b multiplies h','h multiplies b','a multiplies x'][n-5],white)}
    </>}
    {!active&&label(170,158,n===3?'Only a changed by +0.01':n===4?'Only b changed by +0.01':n>=9?'Update both together':'Forward pass →',gold)}
  </>);
}
function Branch({n}:{n:number}){
  return board('Two losses contribute opposing slopes to the same hidden value.',<>
    {[0,1].map(i=><g key={i}>
      {segment(70,93,206,45+i*96,i?blue:gold,2)}
      {label(253,50+i*96,i?'(h − 4)²':'(h − 1)²',i?blue:gold,16)}
      {n>0&&label(127,44+i*110,i?'−4':'+2',i?blue:gold,17)}
    </g>)}
    {label(39,98,'h = 2',mint,16)}{n>=2&&label(170,185,'Return  +2 − 4 = −2',mint,16)}
  </>);
}
function Batch({n}:{n:number}){
  return board('An input feature column is paired with a column of returning slopes.',<>
    {[['X',[1,2,3,4]],['G',[0,1,1,1]],['Weight slopes',[3,4,4,6]]].map(([name,entries],i)=>
      <g key={i}>
        {label(56+112*i,26,n>=2&&i===0?'Xᵀ':String(name),white,13)}
        {(entries as number[]).map((v,j)=>{
          const on=n>0&&(i<2?j%2===0:j===0);
          const k=i===0&&n>=2?[0,2,1,3][j]:j;
          const x=17+112*i+40*(k%2),y=40+42*Math.floor(k/2);
          return <g key={j}>
            <rect x={x} y={y} width="37" height="39" rx="6" fill={on?(i===1?'#654428':'#1a534d'):'#203548'}/>
            {label(x+18,y+25,i===2&&n<2&&!(j===0&&n===1)?'?':v,on?(i===1?gold:mint):white)}
          </g>;
        })}
      </g>)}
    {label(167,158,n>=2?'Xᵀ  ×  G':'One weight, two paths',blue,16)}
    {label(167,182,n===0?'Which entries connect?':n===3?'Bias slopes   [1, 2]':'1 × 0  +  3 × 1  =  3',mint)}
  </>);
}
function Attention({n}:{n:number}){
  if(n>=9)return board('Each query has its own row of shares. The same values can produce different mixtures.',<>
    {['Query','Key 1','Key 2','Output'].map((s,i)=><g key={s}>{label(45+i*83,25,s,blue)}</g>)}
    {[['First','0.8044','0.1956','3.56'],['Second',n===12?'1':'0.75',n===12?'0':'0.25',n===12?'2':'4']].map((row,i)=>
      <g key={i}>
        {row.map((s,j)=><g key={j}><rect x={7+83*j} y={42+i*49} width={77} height={42} fill={i===1&&n===10?'#2d544c':'#1b3446'} rx={7}/>
          {label(45+83*j,68+i*49,j===3&&n<11||i===1&&j>0&&n<10?'?':s,j===3?gold:white)}</g>)}
      </g>)}
    {label(170,169,n===12?'Second row can only read key 1':'Values    2   and   10',mint)}
  </>);
  const data=[
    ['[2, 1]','[0, 5]'],['2','[0, 5]'],['2','0'],['1.414','0'],['4.113','1'],['80.44%','19.56%'],['80.44%','19.56%'],['80.44%','19.56%'],['80.44%','19.56%'],
  ][n];
  return board('Two keys compete for a share. Each share multiplies its own value before the contributions are added.',<>
    {label(66,20,n<2?'Match':n<4?'Score':n===4?'Mass':'Share',white)}
    {label(166,20,'Value',white)}{label(282,20,'Sent',white)}
    {data.map((v,i)=>{
      const c=i?gold:mint,y=58+i*62,amount=n===8&&i?'0.39':i?'1.96':'1.61';
      return <g key={i}>
        {segment(108,y,232,y,c,n<5?2:i?4:15)}
        <rect x={144} y={y-20} width={44} height={40} rx="9" fill="#172e42" stroke={c}/>
        {label(66,y+5,v,c,16)}{label(166,y+5,i&&n!==8?10:2,c,17)}
        {label(280,y+5,n>=6?'≈ '+amount:'?',c,16)}
      </g>;
    })}
    {label(170,175,n<3?'Query  [1, 0]':n===3?'Key width = 2':n<5?'Divide the mass by its total':n<7?'The shares must add to 1':n===7?'Sum before rounding ≈ 3.56':'Same shares, new sum = 2',blue)}
  </>);
}
function Extras({kind,n}:{kind:string;n:number}){
  if(kind==='width'){
    const d=[1,4,16,16][n];
    return board('The spread of the sum grows with the square root of the number of products.',<>
      {range(d).map(i=><rect key={i} x={12+i%4*29} y={34+Math.floor(i/4)*29} width={25} height={25} rx={4} fill={blue}/>)}
      {label(69,177,d+' terms')}
      {segment(166,137,322,137)}
      {curve(t=>244+18*t,t=>137-82*Math.exp(-t*t/(2*(n===3?1:d))),-4.3,4.3,gold)}
      {label(242,36,'Spread '+(n===3?1:Math.sqrt(d)),mint)}
      {label(242,177,n===3?'After scaling':'Before scaling')}
    </>);
  }
  const vals=[[1,0,2,9],[1,0,2,9],[1,0,2,9],[2.2,.6,5,0],[3.4,1.2,8,9]][n];
  if(n===5)return board('The velocity keeps part of the old direction and adds the current gradient.',<>
    {label(170,35,'Velocity',blue)}
    <rect x={47} y={60} width={60} height={41} fill={mint}/><rect x={107} y={60} width={180} height={41} fill={gold}/>
    {label(77,129,'Kept 1',mint)}{label(197,129,'Added 3',gold)}{label(170,172,'Total 4')}
  </>);
  return board('The weight and bias have different effects on a single prediction.',<>
    {label(55,40,'w = '+vals[0],mint)}{label(55,138,'b = '+vals[1],gold)}
    {segment(89,41,161,83,mint,3)}{segment(89,133,161,91,gold,2)}
    {label(125,43,'× 2',mint)}{label(125,143,'× 1',gold)}
    {label(191,93,vals[2],white,21)}{segment(208,88,250,88,blue,2)}
    {(n===1||n===2)&&arrow(249,103,205,103,rose,2)}
    {n===2&&<>{arrow(157,75,99,40,rose,3)}{arrow(157,102,99,134,rose,2)}</>}
    {n>=3&&<>
      {segment(208,136,318,136,grid,2)}{dot(263,136,gold,5)}
      {dot(263+(vals[2]-5)*16,136,mint,n===3?3:6)}
      {n===4&&segment(269,136,304,136,rose,2,true)}
    </>}
    {label(286,93,'Loss '+vals[3],blue)}{label(171,181,n===2?'Weight slope −12    Bias slope −6':n===1?'Prediction slope −6':'Target 5')}
  </>);
}
export function DerivationBoard({state}:{state:string}){
  const [,kind,step]=/^([a-z]+)(\d+)$/.exec(state)!;
  const n=Number(step);
  switch(kind){
    case 'func':case 'domain':case 'order':return <Functions kind={kind} n={n}/>;
    case 'rows':return <Dataset n={n}/>;
    case 'blocks':return <Blocks n={n}/>;
    case 'miss':return <Errors n={n}/>;
    case 'cost':return <Trade n={n}/>;
    case 'held':return <Holdout n={n}/>;
    case 'near':return <Neighbour n={n}/>;
    case 'pipe':return <Pipeline n={n}/>;
    case 'knob':case 'fit':case 'reg':return <Fit n={n} kind={kind}/>;
    case 'slope':return <Slope n={n}/>;
    case 'tile':return <Square n={n}/>;
    case 'chain':return <Chain n={n}/>;
    case 'spread':return <Ruler n={n}/>;
    case 'cases':return <Bayes n={n}/>;
    case 'descent':return <Descent n={n}/>;
    case 'bp':return <Backward n={n}/>;
    case 'fork':return <Branch n={n}/>;
    case 'batch':return <Batch n={n}/>;
    case 'att':return <Attention n={n}/>;
    case 'width':case 'grad':return <Extras kind={kind} n={n}/>;
    default:throw Error('Unknown drawing '+state);
  }
}

function Dataset({n}:{n:number}){
  if(n>=7)return board('Counting items measures a distance. The names on a switch can be exchanged.',<>
    {n===7&&segment(45,103,298,103,blue,3)}
    {(n===7?[0,1,2,3]:[0,1]).map((v,i)=>{
      const x=n===7?45+i*84:98+i*144;
      return <g key={i}>{label(x,60,v,blue,19)}{n===7?dot(x,103,i===1?mint:blue,7):
        <rect x={x-50} y={87} width={100} height={35} rx={17} fill={i?mint:grid}/>}
        {label(x,157,n===7?v+(v===1?' item':' items'):i?'on':'off')}</g>;
    })}
  </>);
  const extra=n>=5;
  return board('One target belongs to each row, however many input columns we add.',<>
    {label(60,24,extra?'Feature 1':'Input',blue)}
    {label(269,24,'Target',gold)}
    {(extra||n===2||n===3)&&label(163,24,extra?'Feature 2':'Prediction',extra?blue:mint)}
    {range(n===6?4:3).map(i=>{
      const y=50+i*39;
      return <g key={i} opacity={n<4&&i!==1?.22:1}>
        {[i+1,extra?[4,7,3,6][i]:i===1&&(n===2||n===3)?4:null,i===1&&(n===1||n===2)?'?':[3,5,7,8][i]].map((v,j)=>{
          const x=60+j*104;
          return v!==null&&<g key={j}>
            <rect x={x-43} y={y-16} width={86} height={33} rx={6} fill={j===2?'#55432e':j===1&&!extra?'#194944':'#213b59'}/>
            {label(x,y+6,v,j===2?gold:j===1&&!extra?mint:blue,17)}
          </g>;
        })}
      </g>;
    })}
    {n===3&&label(216,164,'Short by 1',rose)}
  </>);
}
function Blocks({n}:{n:number}){
  const count=n===6?2:3;
  return board('The extra block doubles only when it belongs inside the group.',<>
    {[0,1].map(j=>{
      const x=28+127*j;
      return <g key={j}>
        {label(x+41,32,n===2?'3 + 1':n===0||n===3?'x':count,blue,18)}
        <rect x={x-6} y={45} width={n===2?115:89} height={40} fill="#1e3851" stroke={blue} rx={7}/>
        {n===0||n===3?label(x+39,71,'?',blue,20):range(count).map(i=>
          <rect key={i} x={x+i*26} y={53} width={24} height={24} fill={blue} rx={2}/>)}
        {n===2&&<rect x={x+78} y={53} width={24} height={24} fill={gold} rx={2}/>}
      </g>;
    })}
    {n!==2&&n!==4&&n!==5&&<>{label(295,32,1,gold,18)}<rect x={283} y={53} width={24} height={24} fill={gold} rx={2}/></>}
    {n===0?label(170,149,'Two equal groups and one extra'):range(n===2?8:7).map(i=>
      <rect key={i} x={37+34*i} y={126} width={30} height={30} rx={4}
        stroke={n===6&&i>=5?rose:grid} fill={n===4||n===5?i===6?'none':blue:n===6&&i>=5?'none':n===2?(i===3||i===7?gold:blue):n===3?white:i===6?gold:blue}/>)}
    {n>0&&label(155,182,n===6?'Two missing':n===2?'Eight altogether':n===4||n===5?'Six left':'Seven altogether',n===6?rose:mint)}
  </>);
}
function Errors({n}:{n:number}){
  const axis=(x:number)=>87+20*x;
  return board('Opposite directions can cancel. Areas add even when directions disagree.',<>
    {n<4?<>{segment(axis(-3),105,axis(8),105,blue,2)}
      {range(12).map(i=><g key={i}>{segment(axis(i-3),99,axis(i-3),112,blue)}
        {label(axis(i-3),132,i-3)}</g>)}
      {n<2?<>
        {range(5).map(i=><g key={i}>{segment(axis((n?7:3)-i),88,axis((n?7:3)-i-1),88,gold,2)}
          {label(axis((n?7:3)-i)-10,92,'‹',gold,20)}</g>)}
        {dot(axis(n?7:3),105,blue,5)}{dot(axis(n?2:-2),105,gold,6)}
        {label(164,44,n?'From 7, go left 5':'From 3, go left 5',gold,16)}
      </>:<>
        {segment(axis(-2),72,axis(0),72,gold,6)}{segment(axis(0),72,axis(2),72,mint,6)}
        {label(axis(-1),51,n===2?'−2':'2',gold,18)}{label(axis(1),51,n===2?'+2':'2',mint,18)}
        {label(167,172,n===2?'Opposite signs':'Two equal distances')}
      </>}
    </>: [2,n===6?4:2].map((side,j)=>{
      const x=84+j*163;
      return <g key={j}>{label(x,25,n===6?'Side '+side:j?'Error +2':'Error −2',j?mint:gold)}
        {range(side*side).map(i=><rect key={i} x={x-side*13+i%side*26} y={94-side*13+Math.floor(i/side)*26}
          width={24} height={24} fill={j?mint:gold} rx={2}/>)}
        {label(x,175,'Area '+side*side,white,16)}</g>;
    })}
  </>);
}
function Trade({n}:{n:number}){
  const guess=n>=2?3:0;
  return board('Compare each miss as a length and as a square with that side length.',<>
    {[0,0,9].map((v,i)=>{
      const x=12+i*108,side=Math.abs(v-guess)*10;
      return <g key={i}>{label(x+47,22,'Target '+v,i===2?gold:blue)}
        <rect x={x+(94-side)/2} y={126-side} width={side} height={side} fill={i===2?gold:blue} opacity={n%2?.86:.13}/>
        {segment(x+(94-side)/2,126,x+(94+side)/2,126,i===2?gold:blue,4)}
        {label(x+47,150,n%2?'Area '+(side/10)**2:'Gap '+side/10)}
      </g>;
    })}
    {label(170,185,'Predict '+guess+' on every row',mint)}
  </>);
}
function Holdout({n}:{n:number}){
  const bias=n<2||n>=5?0:1;
  return board('The held-out answer stays hidden until after the prediction. Once we use it, we need a new test.',<>
    {['Input','Prediction','Target','Error²'].map((v,i)=><g key={v}>{label(41+85*i,20,v,blue)}</g>)}
    {[3,5,7,8,null].map((v,i)=>{
      if(i===4&&n<6)return null;
      const y=44+31*i,p=2*(i+1)+bias,hidden=i===4||(i===3&&n<4),fresh=i>=3&&!(n===6&&i===3);
      return <g key={i}>
        <rect x={7} y={y-16} width={324} height={28} rx={6} fill={fresh?'#473e34':'#16394c'}/>
        {label(41,y+4,i+1)}{label(126,y+4,!n||i===3&&n<3||i===4?'?':p,mint)}
        {label(211,y+4,hidden?'Hidden':v!,fresh?gold:white)}
        {!!n&&!hidden&&rect(268,y-13,56,22,p===v?'#174f48':'#653949',5,p===v?mint:rose)}
        {label(296,y+4,!n||hidden?'–':(p-v!)**2,p===v?mint:rose)}
      </g>;
    })}
    {segment(7,n<6?119:150,331,n<6?119:150,gold,1,true)}
    {n<6&&label(170,184,n>=4?'Test answer revealed':'Test answer hidden',gold)}
  </>);
}
function Neighbour({n}:{n:number}){
  const x=(t:number)=>46+118*(t-1),y=(t:number)=>163-18*t;
  return board('A nearest example gives five. A line between the observations gives five point four.',<>
    {segment(20,163,318,163)}
    {n===3&&segment(x(.9),y(2.8),x(3.2),y(7.4),mint,2)}
    {[1,2,3].map(v=><g key={v}>
      {label(x(v),183,v)}{dot(x(v),y(2*v+1),gold,6)}{label(x(v)-9,y(2*v+1)-13,2*v+1,gold,17)}
    </g>)}
    {n>=1&&<>{dot(x(2.2),163,blue,6)}{label(x(2.2)+8,182,'2.2',blue)}
      {segment(x(2.2),163,x(2.2),y(n===3?5.4:5),blue,2,true)}
      {n===2&&<>{segment(x(2),y(5),x(2.2),y(5),mint,3)}{segment(x(2),134,x(2.2),134,mint,3)}
        {segment(x(2.2),134,x(3),134,rose,3)}{label(x(2),125,'0.2',mint)}{label(x(2.7),125,'0.8',rose)}</>}
      {n>=2&&dot(x(2.2),y(n===3?5.4:5),mint,5)}
      {label(x(2.2)+22,y(n===3?5.4:5)-(n===3?20:9),n===1?'?':n===2?5:'5.4',mint,16)}
    </>}
  </>);
}
function Pipeline({n}:{n:number}){
  return board('One less at the intermediate step removes a row and a column from the final square.',<>
    {label(30,23,'Input')}{label(120,23,'First rule')}{label(254,23,'Square')}
    {label(30,102,3,white,22)}{segment(48,96,85,96,blue,2)}
    {label(120,70,n<2?'× 2 + 1':'× 2',blue)}
    {label(120,102,n<2?7:6,mint,22)}{segment(146,96,184,96,blue,2)}
    {n===0?label(254,102,'?',gold,22):range(49).map(i=>
      <rect key={i} x={195+i%7*17} y={42+Math.floor(i/7)*17} width={15} height={15}
        fill={n>=2&&(i%7===6||i>=42)?rose:mint} opacity={n===2&&(i%7===6||i>=42)?.2:1}/>)}
    {label(250,184,n===0?'':n===1?'7 × 7':n===2?'6 × 6':'7 + 6 removed',n===3?rose:white)}
  </>);
}

function Functions({kind,n}:{kind:string;n:number}){
  if(kind==='func')return board('Move within one column to change the input. Change columns to change the rule.',<>
    {['Input','2x + 1','5x + 1'].map((v,i)=><g key={i}>{label(58+i*110,32,v,i===2?gold:blue,17)}</g>)}
    {[3,4].map((x,i)=><g key={i}>
      {[x,x*2+1,x*5+1].map((v,j)=>{
        const hot=n===3||((i===1)===(n===1)&&(j<2||n===2));
        return <g key={j} opacity={hot?1:.4}>
          <rect x={10+j*110} y={49+i*59} width="96" height="53" rx="8" fill={j===2?'#53422c':'#1c3952'}/>
          {label(58+j*110,82+i*59,j===2&&n<2?'?':v,j===2?gold:mint,18)}
        </g>;
      })}
    </g>)}
    {label(165,185,n===2?'Same input, different rules':'One rule per output column')}
  </>);
  if(kind==='domain'){
    if(n<=2)return board('Two different inputs have one square. Restrict the domain to make the input unique.',<>
      {[-3,3].map((v,i)=><g key={v} opacity={!i&&n===2?.15:1}>{label(58,51+100*i,v,blue,24)}
        {segment(88,45+100*i,261,95,i?mint:gold,3)}</g>)}
      {label(279,102,9,white,26)}{label(169,28,n===2?'Zero or above':'Square')}
      {label(174,181,n===0?'Work backwards':n===1?'Two possibilities':'One possibility')}
    </>);
    if(n===3)return board('Open circles mark excluded numbers.',<>
      {[3,0].map((v,i)=><g key={v}>
        {label(170,27+90*i,i?'Allowed for 1 / x':'Less than three')}
        {segment(20,54+90*i,i?320:260,54+90*i,mint,3)}
        {[0,1,2,3].map((j)=><g key={j}>
          <circle cx={80+60*j} cy={54+90*i} r={5} stroke={j===v?gold:mint} strokeWidth={2} fill={j===v?'#0f1928':mint}/>
          {label(80+60*j,78+90*i,j)}
        </g>)}
        {label(16,59+90*i,'‹',mint,23)}{i===1&&label(324,149,'›',mint,23)}
      </g>)}
    </>);
    return board('The two sets share only the number two.',<>
      {[0,1].map(i=><g key={i}><circle cx={125+90*i} cy={99} r={79} stroke={i?gold:blue} fill={i?gold:blue} fillOpacity={.11}/>
        {label(63+214*i,26,i?'B':'A',i?gold:blue,18)}</g>)}
      {[1,2,3].map((v,i)=><g key={i}>
        {(n===6||(n===5&&v===2))&&<circle cx={88+i*82} cy="99" r="24" stroke={mint} strokeWidth="2" fill="#1d4743"/>}
        {label(88+i*82,107,v,white,23)}
      </g>)}
    </>);
  }
  if(n>=5)return board('Two strips of four squares each fill the space between the large square and the corner.',<>
    {range(25).map(i=><rect key={i} x={30+(i%5)*31} y={19+Math.floor(i/5)*31} width={29} height={29} rx={3}
      fill={i===24?gold:i%5===4||i>=20?blue:mint}/>)}
    {label(261,55,'4 × 4 = 16',mint,17)}
    {label(261,100,n===5?'Two strips?':'4 + 4 = 8',blue,17)}
    {label(261,145,'1 × 1 = 1',gold,17)}
  </>);
  const zero=n===4;
  return board('Sending three through the line first gives forty-nine. Squaring first gives nineteen.',<>
    {[0,1].map(i=><g key={i} opacity={n===3&&i===1?.35:1}>
      {segment(36,52+96*i,303,52+96*i,grid,2)}
      {[zero?0:3,zero?i?0:1:i?9:7,zero?1:i?19:49].map((v,j)=>
        <g key={j}>{dot(34+136*j,52+96*i,'#1c3a50',25)}
          {label(34+136*j,59+96*i,n<=i&&j>0?'?':v,white,20)}</g>)}
      {[0,1].map(j=><g key={j}>
        {label(102+j*136,31+i*96,i===j?'× 2 + 1':'square',i===j?gold:mint)}
        {label(102+j*136,58+i*96,'→',white,20)}
      </g>)}
    </g>)}
  </>);
}

export function ExperimentBoard({experiment,reveal}:{experiment:Experiment;reveal:boolean}){
  const {measure,pairs}=experiment;
  const entries=pairs.slice(0,reveal?2:1);
  const description=measure+'. '+entries.map(([name,x,y])=>name+' '+(y==null?x:[x,y].join(', '))).join('. ');
  if(pairs[0][2]!==undefined){
    const xs=pairs.map(pair=>pair[1]),ys=pairs.map(pair=>pair[2]!);
    const minX=Math.min(...xs,0),minY=Math.min(...ys,0);
    const scale=Math.min(121/(Math.max(...xs,0)-minX),127/(Math.max(...ys,0)-minY));
    const x=(t:number)=>21+(t-minX)*scale, y=(t:number)=>165-(t-minY)*scale;
    return board(description,<>
      {segment(9,y(0),159,y(0),grid,2)}{segment(x(0),180,x(0),20,grid,2)}
      {label(249,25,measure,white,15)}
      {pairs.map(([name,a,b],i)=>{
        const c=i?gold:mint,show=!i||reveal;
        const angle=Math.atan2(-b!,a)*180/Math.PI;
        return <g key={name}>
          {show&&<g className="enter">
            {segment(x(a),y(b!),x(a),y(0),c,1,true)}{segment(x(a),y(b!),x(0),y(b!),c,1,true)}
            <line x1={x(0)} y1={y(0)} x2={x(a)} y2={y(b!)} strokeWidth={i?2:4} stroke={c} className="ink" pathLength={1}/>
            <path d="M0 0L-9 -4L-9 4Z" transform={'translate('+x(a)+' '+y(b!)+') rotate('+angle+')'} fill={c}/>
          </g>}
          {label(249,65+i*68,name,c,13)}
          {label(249,92+i*68,show?'['+a+', '+b+']':'?',c,17)}
        </g>;
      })}
    </>);
  }
  const high=Math.max(/share|probability|fraction|recall/i.test(measure)?1:0,pairs[0][1],pairs[1][1]);
  const low=Math.min(0,pairs[0][1],pairs[1][1]);
  const scale=263/(high-low||1),x=(v:number)=>38+(v-low)*scale;
  return board(description,<>
    {label(170,25,measure,white,16)}
    {pairs.map(([name,value],i)=>{
      const c=i?gold:mint,show=!i||reveal,y=74+69*i;
      return <g key={name}>
        <text x={27} y={y-16} textAnchor="start" fill={c}>{name}</text>
        {label(279,y-16,show?String(value).replace('-','−'):'?',c,16)}
        {segment(38,y+4,301,y+4,grid,4)}
        {show&&<rect x={Math.min(x(0),x(value))} y={y-1} width={Math.abs(scale*value)} height={10} rx={4} fill={c}
          className="measured-bar" style={{transformOrigin:x(0)+'px center'}}/>}
        {show&&value===0&&dot(x(0),y+4,c,5)}
        {segment(x(0),y-6,x(0),y+14,white,1.5)}
      </g>;
    })}
    {label(x(0),182,'0',white,13)}
    {high>0&&label(x(high),182,high,white,13)}
    {low<0&&label(x(low),182,low,white,13)}
  </>);
}
