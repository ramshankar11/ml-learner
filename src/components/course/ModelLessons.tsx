import {mint, gold, blue, rose, grid, white, dim, lilac, range, label, segment, dot, rect, box, arrow, path, curve} from './Stage';

type Frame = {n:number};

function Share({n}:Frame){
  const count=n===4?10:n===5?8:4;
  const a=n===5?2:1;
  return <>
    {label(70,22,'A',blue)}{label(247,22,'B',mint)}
    {box(70,47,96,30,n===5?'0 + ln 2':'0',blue)}
    {box(247,47,120,30,n===5?'ln 3 + ln 2':n===3||n===4?'2 × ln 3':'ln 3')}
    {n===0?label(170,133,'How much of one whole?',gold):<>
      {[0,1].map(i=><g key={i}>
        {arrow(i?247:70,66,i?247:70,85,dim)}
        {range(i?count-a:a).map(j=><g key={j}>
          {rect((i?223:70)+(j%3)*24-10,91+Math.floor(j/3)*17,21,14,i?mint:blue,2)}
        </g>)}
      </g>)}
      {n===3?label(170,172,'Do the shares double too?',gold):n>=2&&<>
        {range(count).map(i=><g key={i}>{rect(20+i*300/count,148,300/count-2,17,i<a?blue:mint,2)}</g>)}
        {label(60,186,'A   '+(100*a/count)+'%',blue)}{label(268,186,'B   '+(100-100*a/count)+'%',mint)}
      </>}
    </>}
  </>;
}

function Split({n}:Frame){
  return <>
    {[['Training',6,24,blue],['Validation',2,185,gold],['Test',2,267,mint]].map(([name,k,start,c])=>{
      const x=+start,color=String(c),width=+k*23;
      const open=x===24||(x===185?n>=1:n>=4);
      return <g key={x}>
        {label(x+width/2,24,String(name),color)}
        {range(+k).map(i=><g key={i}>{box(x+i*23+12,53,21,31,open?(x===185?[3,5]:x===267?[7,8]:[1,4,6,9,3,2])[i]:'?',color,open)}</g>)}
      </g>;
    })}
    {arrow(92,72,92,90,blue)}
    {[0,1].map(i=><g key={i} opacity={n>=3&&!i?.3:1}>
      {box(92,109+40*i,112,30,i?'Rule B':'Rule A',blue)}
      {n>=1&&<>{arrow(150,109+40*i,180,109+40*i,gold)}{box(208,109+40*i,52,30,i?'3, 5':'2, 4',gold)}</>}
    </g>)}
    {n>=4&&<>{arrow(236,149,260,149,mint)}{box(289,149,50,30,'6, 9',mint)}</>}
    {n===5&&<>{path('M289 167V181H92',rose,2,'none',true)}{arrow(92,181,92,166,rose)}{label(289,108,'Reuse?',rose)}</>}
    {n===2&&label(286,114,'Cost 2',gold)}{n===3&&label(282,154,'Cost 0',gold)}
  </>;
}

function Logistic({n}:Frame){
  const score=[0,0,0,1,2,2][n],odds=3**score;
  const x=(t:number)=>112+29*t,y=(p:number)=>155-118*p;
  return <>
    {segment(13,155,213,155,grid,2)}{segment(112,16,112,171,grid)}
    {segment(14,37,213,37,dim,1,true)}
    {label(11,28,'1')}{label(11,177,'0')}{label(170,181,'Score',blue)}
    {n===0?segment(20,185,204,7,rose,3):<>
      {curve(x,t=>y(3**t/(1+3**t)),-3.4,3.4,mint)}
      {range(score+1).map(i=><g key={i}>
        {segment(x(i),155,x(i),y(3**i/(1+3**i)),blue,1,true)}
        {dot(x(i),y(3**i/(1+3**i)),i===score?gold:blue,5)}
      </g>)}
    </>}
    {n===0?label(272,99,'Above 1?',rose):<>
      {label(279,32,'Odds '+odds+' to 1')}
      {range(odds+1).map(i=><g key={i}>
        {dot(240+19*(i%5),70+23*Math.floor(i/5),i?mint:rose,8)}
      </g>)}
      {label(279,127,'Positive',mint)}
      {label(279,152,n===1?'?':String(100*odds/(odds+1))+'%',gold,18)}
    </>}
  </>;
}

function FitNoise({n}:Frame){
  const y=(v:number)=>176-21*v;
  return <>
    {segment(19,176,246,176)}{segment(132,18,132,177,grid,1,true)}
    {label(132,193,'x = 2')}{segment(19,y(5),250,y(5),gold,2,true)}{label(287,y(5)+4,'True 5',gold)}
    {[2,6].map((a,i)=>n>i&&<g key={i}>
      {curve(t=>132+93*t,t=>y(a+(5-a)*t*t),-1,1,i?mint:blue)}
      {[-1,0,1].map(t=><g key={t}>{dot(132+93*t,y(t?5:a),i?mint:blue,5)}</g>)}
      {label(115,y(a)+(i?-9:19),a,i?mint:blue)}
    </g>)}
    {n>=3&&<>{segment(132,y(4),244,y(4),lilac,2,true)}{dot(132,y(4),lilac,5)}
      {label(290,y(4)+6,'Mean 4',lilac)}</>}
    {n===3&&arrow(219,y(5),219,y(4),lilac,3)}
    {n>=4&&[2,6].map((v,i)=><g key={v}>
      {arrow(179+i*20,y(n===4?4:5),179+i*20,y(v),i?mint:blue,2)}
    </g>)}
    {label(166,14,n<3?'Resample at the same input':n===3?'Average guess versus truth':n===4?'Distances from the mean':'Distances from the truth')}
  </>;
}

function Ridge({n}:Frame){
  if(n===3)return <>
    {label(170,22,'Change only feature one',gold)}
    {segment(45,132,313,132,dim,2)}
    {range(4).map(i=><g key={i}>
      {segment(45+i*84,55,45+i*84,140,grid,1,true)}
      {label(45+i*84,159,(1+i/10).toFixed(1))}
    </g>)}
    {arrow(45,68,297,68,rose,4)}{label(165,55,'[3, −2] moves 0.3',rose)}
    {arrow(45,106,87,106,mint,4)}{label(196,111,'[½, ½] moves 0.05',mint)}
    {label(170,185,'Prediction')}
  </>;
  const x=(t:number)=>132+t*24,y=(t:number)=>104-t*24;
  return <>
    {segment(31,104,260,104,dim)}{segment(132,12,132,186,dim)}
    {label(284,109,'w₁')}{label(111,22,'w₂')}
    {n>=1&&segment(x(-2.6),y(3.6),x(4.4),y(-3.4),blue,2)}
    {n===0&&[[-1,2],[0,1],[1,0],[2,-1]].map(([a,b])=><g key={a}>{dot(x(a),y(b),blue)}</g>)}
    {n>=4&&[Math.sqrt(.5),2,Math.sqrt(13)].map(r=><circle key={r} cx={132} cy={104} r={r*24} fill="none" stroke={r<1?mint:grid}/>)}
    {n>=2&&<>
      {dot(x(3),y(-2),rose,5)}{label(265,155,'[3, −2]',rose)}
      {dot(x(.5),y(.5),mint,5)}{label(203,84,'[½, ½]',mint)}
    </>}
    {n===5&&<>{dot(x(.2),y(.2),gold,4)}{label(253,44,'With penalty',gold)}
      {segment(221,51,x(.2),y(.2),gold,1,true)}</>}
  </>;
}

function Batch({n}:Frame){
  const take=[[0,1,2,3],[0,1,2,3],[2],[0,2],[1,3],[0,1,2,3]][n];
  const slopes=[2,4,-2,8],s=take.reduce((sum,i)=>sum+slopes[i],0)/take.length;
  return <>
    {label(170,15,'Slopes at the current weight')}
    {segment(140,22,140,128,dim)}
    {slopes.map((v,i)=><g key={i} opacity={take.includes(i)?1:.2}>
      {label(47,40+i*25,'Row '+(i+1),dim)}
      {arrow(140,35+i*25,140+18*v,35+i*25,v>0?blue:rose,3)}
      {label(140+18*v+Math.sign(v)*15,40+i*25,v,v>0?blue:rose)}
    </g>)}
    {n>0&&<>
      {label(170,149,'Mean slope '+s+'  →  downhill step',gold)}
      {segment(30,173,310,173)}{dot(170,173,white,5)}
      {s!==0?arrow(170,173,170-20*s,173,gold,4):label(218,178,'No step',gold)}
    </>}
  </>;
}

function Confusion({n}:Frame){
  const tp=!n?0:n===5?9:8,fp=!n?0:n===5?21:12;
  return <>
    {label(147,19,'Flagged',mint)}{label(265,19,'Quiet',blue)}
    {label(46,59,'Positive')}{label(46,121,'Negative')}
    {[tp,10-tp,fp,90-fp].map((val,j)=>{
      const col=j%2,row=Math.floor(j/2),x=147+118*col,y=54+62*row;
      const keep=n===2?!row:n===3?!col:n===4?row:true;
      const c=j===0?mint:j===3?blue:rose;
      return <g key={j} opacity={keep?1:.2}>
        {rect(x-57,y-28,114,57,'#142a3d',5,keep?c:grid)}
        {range(val).map(t=><g key={t}>{dot(x-47+(t%15)*5,y-15+6*Math.floor(t/15),c,2.5)}</g>)}
        {label(x+37,y+5,val,c)}
      </g>;
    })}
    {label(170,180,['Ten positives missed','Rows record actual class','Eight among ten','Eight among twenty','Twelve among ninety','One extra hit, nine extra false alarms'][n],gold)}
  </>;
}

function Projection({n}:Frame){
  const x=(v:number)=>170+44*v,y=(v:number)=>99-44*v;
  const u=n===2?0:n===3?-1:1;
  return <>
    {segment(49,99,292,99)}{segment(170,9,170,188)}
    {n===0?<>
      {[1,2,3].map(t=><g key={t}>
        {dot(47+t*65,180-t*48,blue,6)}
        {label(81+t*65,185-t*48,'('+t+', '+t+')',blue)}
      </g>)}
      {segment(47,180,47,13,dim,2)}{segment(47,180,281,180,dim,2)}
      {label(99,31,'Centre (2, 2)',gold)}
    </>:<>
      {n>=2&&segment(x(-1.7),y(-1.7*u),x(1.7),y(1.7*u),mint,3)}
      {[-1,0,1].map(t=><g key={t}>
        {dot(x(t),y(t),blue,6)}
        {n>=2&&<>
          {segment(x(t),y(t),x(u===-1?0:t),y(u===1?t:0),gold,2,true)}
          {dot(x(u===-1?0:t),y(u===1?t:0),mint,4)}
        </>}
      </g>)}
      {label(n===3?259:66,30,n===1?'Centred':n===3?'One shadow':'Unit ruler',mint)}
      {n>=4&&label(262,160,'Zero error',gold)}
    </>}
  </>;
}

function Neighbours({n}:Frame){
  const x=(v:number)=>20+v*25;
  const radius=[0,2.5,4.5][n];
  return <>
    {label(170,20,n<3?'Nearest labelled examples':'Nearest learned centre')}
    {n<3&&rect(x(6.5-radius),48,radius*50,78,'#20394a',3,blue)}
    {segment(14,99,326,99,dim,2)}
    {[1,3,9,11].map((v,i)=>{
      const active=n<3?Math.abs(v-6.5)<=radius:n>=4;
      const c=n>=3&&n<4?white:i<2?blue:mint;
      return <g key={v}>
        {dot(x(v),99,c,active?8:4)}
        {label(x(v),122,v)}
        {n<3&&label(x(v),82,i<2?'A':'B',c)}
        {n>3&&segment(x(v),90,x(i<2?2:10),62,c,2)}
      </g>;
    })}
    {n>=3&&[n===3?1:2,n===3?11:10].map((v,i)=><g key={i}>
      {box(x(v),48,54,27,'c = '+v,i?mint:blue)}
    </g>)}
    {n<3||n===5?<>{label(x(6.5),84,'?',gold,20)}{dot(x(6.5),99,gold,6)}
      {label(x(6.5),122,'6.5',gold)}</>:null}
    {n===5&&arrow(x(6.5)+6,73,x(10)-19,60,mint,2)}
    {label(170,166,['Closest vote?','One vote for B','B, A, B → B','No votes, just points','Move to the group means','Right cluster, unknown label'][n],gold)}
  </>;
}

function Bend({n}:Frame){
  const x=(v:number)=>30+28*v,y=(s:number)=>108-s*16;
  return <>
    {segment(21,108,325,108,dim)}{segment(30,12,30,181,dim)}
    {[0,5,10].map(v=><g key={v}>{label(x(v),127,v,dim,12)}</g>)}
    {label(321,127,'x')}
    {segment(x(0),y(-5),x(10),y(5),blue,2,n!==0)}
    {n>=1&&<>{segment(x(0),108,x(5),108,mint,4)}{segment(x(5),108,x(10),y(5),mint,4)}</>}
    {n>=4&&<>{segment(x(0),y(5),x(5),108,gold,4)}{n===4&&segment(x(5),108,x(10),108,gold,4)}</>}
    {n===2&&<>
      {segment(x(3),y(-2),x(3),108,rose,2,true)}
      {segment(x(4),y(-1),x(4),108,rose,2,true)}
      {arrow(x(3),98,x(4),98,gold)}
      {[3,4].map(v=><g key={v}>{dot(x(v),y(v-5),blue,5)}{dot(x(v),108,mint,5)}</g>)}
    </>}
    {n===3&&<>{segment(x(6),108,x(6),y(1),gold,2)}{dot(x(6),y(1),gold,5)}{label(x(6)+23,y(1)+9,1,gold)}</>}
    {label(170,17,['Raw score','Keep the higher value','Two inputs, one output','A unit of rise','Add a mirror neuron','Two active arms'][n])}
    {n>=4&&<>{label(96,82,'h₂',gold)}{label(244,82,'h₁',mint)}</>}
  </>;
}

function Category({n}:Frame){
  if(n<2)return <>
    {label(172,18,'Can one line hit all three?')}
    {segment(26,162,317,162)}{segment(26,33,26,162)}
    {n===1&&segment(55,90,285,138,mint,3)}
    {[3,5,1].map((v,i)=>{
      const x=55+115*i,y=162-24*v;
      return <g key={v}>{dot(x,y,blue,6)}{label(x+17,y+4,v,blue)}
        {label(x,184,['1 = A','2 = B','3 = C'][i])}</g>;
    })}
    {n===1&&<>
      {segment(170,48,170,114,rose,2,true)}
      {dot(170,114,rose,6)}{label(188,132,'2',rose)}
    </>}
  </>;
  return <>
    {label(51,19,'B switches')}{label(157,19,'Table E')}{label(272,19,n===5?'Slopes':'Score')}
    {['1, 0','2, −1','0, 3'].map((v,i)=><g key={i}>
      {box(52,51+i*47,44,34,i===1?1:0,blue,i===1)}
      {n>=3&&<>{arrow(76,51+i*47,108,51+i*47,i===1?blue:grid)}
        {box(157,51+i*47,88,34,'['+v+']',mint,i===1)}</>}
    </g>)}
    {n===4&&<>{arrow(206,98,260,98,mint,3)}{label(266,67,'· [3, 1]',mint)}{box(286,98,42,32,5,gold)}</>}
    {n===5&&[0,1,2].map(i=><g key={i}>
      {arrow(248,51+47*i,205,51+47*i,i===1?gold:grid,i===1?3:1)}
      {label(284,56+47*i,i===1?'[3, 1]':'[0, 0]',i===1?gold:dim)}
    </g>)}
    {label(170,188,['','','One active position','Only row B survives','Use the selected features','Only row B receives a slope'][n],gold)}
  </>;
}

function Layer({n}:Frame){
  const inputs=[1,2,3,4],weights=[2,0,1,3];
  const scores=n<4?[4,6,10,12]:[n===4?-1:0,7,5,13];
  return <>
    {[inputs,weights,scores].map((entries,k)=>{
      const left=10+115*k;
      return <g key={k}>
        {label(left+45,22,['Inputs X','Weights W',n<4?'Product':n===4?'With bias':'After ReLU'][k])}
        {entries.map((v,i)=>{
          const active=n===2?(k===0?i>1:k===1?i%2===0:i===2):k===2?n>=3:n>=k;
          const c=n===2?gold:k===0?blue:k===1?mint:i===0&&n>=4?rose:white;
          return <g key={i}>{box(left+23+i%2*45,59+Math.floor(i/2)*46,42,41,k===2&&!active?'?':k>n?'·':v,c,active,16)}</g>;
        })}
      </g>;
    })}
    {label(112,88,'×',dim,18)}{label(228,88,'→',dim,18)}
    {n<4?label(170,166,['Two rows, two measurements each','A column holds one neuron’s weights','Row 2 meets column 1','Two examples by two neurons'][n],gold):<>
      {label(102,157,n===4?'Two shared biases':'First score stayed below zero',n===4?mint:rose,13)}
      {n===4&&<>{label(263,157,'−5',mint)}{label(306,157,'+1',mint)}
        {arrow(263,143,263,128,mint)}{arrow(306,143,306,128,mint)}</>}
      {n===5&&label(104,179,'Only this entry is cut off',rose)}
    </>}
  </>;
}

function Gradients({n}:Frame){
  const [a,b]=[[1,1],[2,.5],[4,.25],[5,.078125],[1.4142,0],[0,0]][n];
  const x=(v:number)=>31+48*v,y=(v:number)=>149-48*v;
  if(n===5)return <>
    {label(166,28,'One blocked route')}
    {['0','6','3','1'].map((v,i)=><g key={i}>
      {box(41+86*i,100,49,40,v,i===0?rose:mint)}
      {i>0&&<>{arrow(100+(i-1)*86,100,68+(i-1)*86,100,blue)}
        {label(84+(i-1)*86,72,['× 0','× 2','× 3'][i-1],i===1?rose:blue)}</>}
    </g>)}
    {label(170,155,'Read backwards from the right',gold)}
  </>;
  return <>
    {segment(31,149,315,149,dim)}{segment(31,36,31,149,dim)}
    {n>=1&&segment(31,149,79,101,blue,2,true)}
    {n<3&&<>{segment(x(a),149,x(a),y(b),gold,3)}{segment(31,149,x(a),149,mint,3)}</>}
    {arrow(31,149,x(a),y(b),white,3)}
    {n===4&&<path d="M31 81 A68 68 0 0 1 99 149" fill="none" stroke={blue} strokeDasharray="5 5"/>}
    {label(173,19,['Equal sensitivity','One layer','Two layers','Three layers, same angle as [8, ⅛]','Ten layers, rescaled'][n],white,14)}
    {label(199,59,['Horizontal 1','Horizontal 2','Horizontal 4','Horizontal 8','Original direction'][n],n===4?blue:mint)}
    {label(199,82,['Vertical 1','Vertical ½','Vertical ¼','Vertical ⅛','Now almost flat'][n],gold)}
    {label(170,181,['Ratio 1','Ratio 4','Ratio 16','Ratio 64','Ratio 1,048,576'][n],white)}
  </>;
}

function Dropout({n}:Frame){
  if(n<2)return <>
    {[9,6,8].map((v,i)=><g key={i}>
      {label(55+118*i,180,'Pass '+(i+1))}
      {n===1&&i===1&&rect(149,44,48,109,'#284240',5,mint)}
    </g>)}
    {path('M55 44L173 80L291 56',gold,3)}{path('M55 85L173 115L291 145',blue,3)}
    {[9,6,8].map((v,i)=><g key={i}>
      {dot(55+118*i,152-v*12,gold,5)}{label(55+118*i,143-v*12,v,gold)}
    </g>)}
    {label(178,15,'Validation',gold)}{label(62,124,'Train',blue)}
    {n===1&&label(173,145,'Keep',mint)}
  </>;
  const a=n<4?4:8;
  return <>
    {label(49,22,'Unit')}{label(159,22,'Training mask')}{label(282,22,n===5?'Squared miss':'Sent')}
    {box(49,92,48,36,4,mint)}
    {[0,1].map(i=><g key={i}>
      {arrow(74,92,112,53+79*i,i?rose:mint)}
      {box(159,53+79*i,88,35,i?'Drop':'Keep',i?rose:mint)}
      {arrow(206,53+79*i,249,53+79*i,i?rose:mint)}
      {box(282,53+79*i,50,35,n===2?'?':n===5?16:i?0:a,i?rose:mint)}
    </g>)}
    {label(170,183,['','','Two equally likely paths','Average sent = 2','Average sent = 4','Dropout off gives zero loss'][n],gold)}
  </>;
}

function Jacobian({n}:Frame){
  if(n===5)return <>
    {label(170,20,'Slope in x = 2 − y')}
    {segment(24,49,317,49,dim)}{segment(90,8,90,167,dim)}
    {segment(91,9,311,97,blue,3)}
    {[3,4].map((v,i)=><g key={v}>
      {dot(90+50*v,49+20*v-40,blue,5)}
      {label(90+50*v,35,v)}{label(70,54+20*v-40,2-v)}
      {segment(90,49+20*v-40,90+50*v,49+20*v-40,grid,1,true)}
    </g>)}
    {label(169,176,'Raise y by 1, lower the slope by 1',gold)}
  </>;
  return <>
    {['x = 2','y = 3'].map((t,i)=><g key={i}>
      {box(118+77*i,26,68,34,t,blue,n!==1||i===0)}
    </g>)}
    {['Sum  5','Product  6'].map((t,i)=><g key={i}>
      {label(44,78+51*i,t,mint,13)}
      {[1,i?2:1].map((v,j)=><g key={j}>
        {box(118+77*j,73+51*i,65,41,n>j?i===1&&j===0?3:v:'?',j?lilac:blue,n>j)}
      </g>)}
      {n>=3&&<>{arrow(279,73+51*i,231,73+51*i,gold)}
        {box(307,73+51*i,47,36,i?'−1':'+2',gold)}</>}
    </g>)}
    {n===4?[0,1].map(i=><g key={i}>
      {arrow(118+77*i,147,118+77*i,161,gold)}
      {label(118+77*i,182,i?'0':'−1',gold,18)}
    </g>):label(170,179,['One row per output','Nudge x only','Nudge y to fill column two','Return these loss slopes'][n],gold)}
  </>;
}

function Svd({n}:Frame){
  const angle=n===0?-45:n>=3?30:0,major=n>=2?108:36,minor=n===4?0:36;
  return <>
    {label(170,18,['A circle of possible inputs','Read in the input basis','Stretch one direction','Turn into the output basis','Discard the short direction','Compare every possible stretch'][n],white)}
    {segment(22,100,318,100)}{segment(170,30,170,172)}
    <g transform={'translate(170 100) rotate('+angle+')'}>
      <ellipse rx={major} ry={minor} fill="#152d47" stroke={mint} strokeWidth={2}/>
      {range(16).map(i=><g key={i}>
        {segment(0,0,major*Math.cos(i*Math.PI/8),minor*Math.sin(i*Math.PI/8),grid)}
        {dot(major*Math.cos(i*Math.PI/8),minor*Math.sin(i*Math.PI/8),i===0?gold:mint,i===0?6:3)}
      </g>)}
      {arrow(0,0,major,0,gold,3)}
      {minor>0&&arrow(0,0,0,-minor,blue,3)}
    </g>
    {label(170,189,n<2?'Equal lengths':n===4?'Only one output direction':'Long stretch 3, short stretch 1',gold)}
  </>;
}

function Init({n}:Frame){
  if(n<=2)return <>
    {label(170,22,'Squared sum of four contributions')}
    {range(16).map(i=><g key={i}>
      {box(46+34*(i%4),54+34*Math.floor(i/4),32,32,n===0?'·':i%5===0?n===1?'s²':'¼':'0',mint,i%5===0)}
    </g>)}
    {label(251,80,['Four inputs','Four squares','4 × ¼ = 1'][n],mint)}
    {label(251,111,n===0?'16 products':'12 cross terms',dim)}
    {n>=1&&label(251,137,'average to 0',dim)}
  </>;
  const count=n===5?8:4;
  return <>
    {label(170,21,n===3?'Symmetric scores':n===4?'Double the starting variance':'Share across more connections')}
    {[0,1].map(i=><g key={i}>
      {label(63,68+i*63,i?'After ReLU':'Before')}
      {range(count).map(j=><g key={j}>
        {rect(127+184*j/count,51+63*i,184/count-3,n===3?16:30,i&&! (j%2)?grid:j%2?mint:rose,3)}
      </g>)}
    </g>)}
    {label(170,177,n===3?'Half the squared signal remains':'Restored mean square = 1',gold)}
  </>;
}

function Normalise({n}:Frame){
  if(n<2){
    const x=(t:number)=>111+28*t,y=(t:number)=>156-112/(1+Math.exp(-t));
    return <>
      {segment(19,156,321,156,grid)}{segment(111,23,111,171,dim)}
      {curve(x,y,-3.1,7.6,mint)}
      {(n===0?[5,7]:[-1,1]).map(v=><g key={v}>
        {segment(x(v),156,x(v),y(v),blue,1,true)}
        {dot(x(v),y(v),gold,5)}{label(x(v),179,v,gold)}
        {segment(x(v),y(v),322,y(v),gold,1,true)}
      </g>)}
      {label(170,16,n===0?'Nearly the same output':'A larger response')}
    </>;
  }
  return <>
    {label(170,22,n===2?'Two examples, two features':n===3?'One group per row':n===4?'One group per column':'Same inputs, different groups')}
    {n!==5?<>{[1,3,5,7].map((v,i)=>{
      const color=n===3?i<2?mint:blue:n===4?i%2?lilac:gold:dim;
      return <g key={i}>
        {box(55+75*(i%2),68+56*Math.floor(i/2),66,48,v,color)}
        {n>=3&&box(211+75*(i%2),68+56*Math.floor(i/2),66,48,n===3?i%2?1:-1:i<2?-1:1,color)}
      </g>;
    })}
    {n>=3&&arrow(163,96,178,96,dim)}
    </>:[0,1].map(i=><g key={i}>
      {label(65,68+65*i,i?'By column':'By row',i?gold:mint)}
      {box(157,63+65*i,62,35,3,white)}
      {arrow(191,63+65*i,233,63+65*i)}
      {box(273,63+65*i,62,35,i?'−1':'+1',i?gold:mint)}
    </g>)}
    {label(170,181,n===5?'Look at the top right entry':'Choose which entries share a mean',blue)}
  </>;
}

function Momentum({n}:Frame){
  if(n<3)return <>
    {label(166,22,n===2?'Equal weight average':'Add uphill signals',white)}
    {segment(24,145,315,145,dim)}{segment(90,31,90,164,dim)}
    {arrow(90,145,238,108,blue,3)}
    {label(210,143,'[4, 1]',blue)}
    {n>=1&&<>
      {arrow(238,108,90,71,mint,3)}
      {label(212,78,'[−4, 1]',mint)}
    </>}
    {n===2&&<>
      {arrow(90,145,90,71,gold,1,true)}{arrow(90,145,90,108,gold,4)}
      {label(53,115,'[0, 1]',gold)}
    </>}
    {label(169,184,['Right and up','Left and up','Right and left cancel'][n],gold)}
  </>;
  if(n<5)return <>
    {label(170,19,'Zoom in on momentum')}
    {segment(23,156,319,156,dim)}
    {segment(110,36,110,166,dim,1,true)}
    {arrow(110,156,254,120,blue,3)}
    {label(252,156,'[0.36, 0.09]',blue)}
    {arrow(254,120,94,80,mint,3)}
    {label(214,79,'[−0.4, 0.1]',mint)}
    {n===4&&<>{arrow(110,156,94,80,gold,4)}
      {label(95,53,'[−0.04, 0.19]',gold)}</>}
    {label(170,186,'Old contribution + new contribution')}
  </>;
  return <>
    {label(170,20,'Area keeps both signs')}
    {[4,-4].map((v,i)=><g key={i}>
      {range(16).map(j=><g key={j}>
        {rect(22+i*99+19*(j%4),58+19*Math.floor(j/4),17,17,i?mint:blue,1)}
      </g>)}
      {label(59+99*i,156,'('+v+')² = 16',i?mint:blue)}
    </g>)}
    {rect(246,86,17,17,gold,1)}{rect(265,86,17,17,gold,1)}
    {label(266,156,'1² + 1² = 2',gold)}
    {label(111,184,'Horizontal total 32')}{label(265,184,'Vertical 2')}
  </>;
}

function Adam({n}:Frame){
  if(n<=3){
    const tiny=n===3;
    return <>
      {label(170,20,tiny?'Mean of squares':'Mean of gradients')}
      {n===0?rect(20,49,300,42,grid,3):range(10).map(i=><g key={i}>
        {rect(20+30*i,49,28,42,!tiny&&i===9?mint:grid,2)}
        {label(34+30*i,76,!tiny&&i===9?'5':'0',!tiny&&i===9?'#102237':dim)}
      </g>)}
      {tiny&&<>{rect(317.7,49,.3,42,mint,0)}{dot(318,89,mint,3)}</>}
      {n<=1?<>
        {label(150,120,'Starting zero',dim)}
        {n>0&&label(286,120,'Data',mint)}
        {label(170,168,n?'Observed weight = 1/10':'How much weight comes from data?',gold)}
      </>:<>
        {segment(tiny?318:290,91,81,128,mint)}
        {segment(318,91,259,128,mint)}
        {box(170,145,178,34,tiny?'5² = 25':'5',mint)}
        {label(170,185,tiny?'Zoom ×1000 on the final slot':'Zoom ×10 on the final slot',gold)}
      </>}
    </>;
  }
  return <>
    {label(68,20,'Direction',mint)}{label(266,20,n===4?'Square root':'Separate shrinkage',gold)}
    {box(68,50,106,34,n===4?'5':'η × 1',mint)}
    {box(266,50,110,34,n===4?'√25 = 5':'η × λ × w',gold)}
    {arrow(68,70,137,119,mint)}{arrow(266,70,198,119,gold)}
    {box(167,139,172,35,n===4?'5 ÷ 5 = 1':'Total to subtract',white)}
    {label(170,186,n===4?'Unit step before learning rate':'Only the left path used Adam scaling')}
  </>;
}

function Clip({n}:Frame){
  const x=(v:number)=>98+28*v,y=(v:number)=>131-v*28;
  if(n===5)return <>
    {label(170,21,'Same clipped gradient, different steps')}
    {segment(23,156,318,156,dim)}
    {path('M29 142L104 52L299 132',blue,3)}
    {[0,1,2].map(i=><g key={i}>
      {dot([29,104,299][i],[142,52,132][i],gold,5)}
      {label([43,129,290][i],[77,41,100][i],['Small','Larger','Small'][i],gold)}
    </g>)}
    {label(94,183,'Warmup',blue)}{label(229,183,'Decay',blue)}
  </>;
  return <>
    {segment(20,y(0),251,y(0))}{segment(x(0),8,x(0),193)}
    {n>=1&&<circle cx={x(0)} cy={y(0)} r="56" fill="#162f43" fillOpacity=".58" stroke={mint} strokeWidth="1.8"/>}
    {n===3&&rect(x(-2),y(2),112,112,'none',0,rose)}
    {n<=3&&arrow(x(0),y(0),x(3),y(4),blue,2,n>=2)}
    {n>=2&&arrow(x(0),y(0),x(n===4?.6:1.2),y(n===4?.8:1.6),mint,3)}
    {n===3&&arrow(x(0),y(0),x(2),y(2),rose,3)}
    {label(258,32,n===4?'[0.6, 0.8]':'[3, 4]',blue)}
    {label(258,80,n===0?'Length 5':'Limit 2',mint)}
    {n>=2&&label(258,106,n===4?'Unchanged':'[1.2, 1.6]',mint)}
    {n===3&&label(258,156,'[2, 2]',rose)}
  </>;
}

function Prepare({n}:Frame){
  const centre=n===5?180:140;
  return <>
    {label(169,17,n<3?'Impute the missing value':n===5?'Incorrectly refitted':'Frozen training ruler')}
    {['40',n===0?'?':'50','60'].map((v,i)=><g key={i}>
      {box(55+89*i,50,69,32,v,i===1?gold:blue)}
      {n===2&&box(55+89*i,89,69,32,i===1?1:0,i===1?gold:blue)}
    </g>)}
    {n===2&&<>{box(308,50,51,32,50,mint)}{box(308,89,51,32,0,mint)}
      {label(170,148,'Same measurement, different flags')}
      {label(170,178,'1 = filled in    0 = observed',gold)}</>}
    {n<=1&&<>
      {n===1&&<>{arrow(55,69,123,115,blue)}{arrow(233,69,165,115,blue)}{box(144,135,82,34,'50',gold)}</>}
      {label(170,181,n?'What if a true fifty arrives?':'Is blank the same as zero?',gold)}
    </>}
    {n>=3&&<>
      {segment(32,129,308,129,dim)}
      {(n===3?[40,50,60]:[40,50,60,70]).map((t,i)=><g key={i}>
        {dot(80+60*i,129,i===3?mint:i===1?gold:blue,5)}{label(80+60*i,110,t)}
        {n!==5&&label(80+60*i,156,i-1,i===3?mint:dim)}
      </g>)}
      {segment(centre,113,centre,135,gold,2)}
      {n===5&&arrow(140,77,180,77,rose,3)}
      {label(170,185,n===5?'Centre moves to 56.67':'In training standard deviations',gold)}
      {n===4&&box(308,50,51,32,70,mint)}
    </>}
  </>;
}

function Assumption({n}:Frame){
  const x=(v:number)=>52+110*v,y=(v:number)=>160-v*31;
  return <>
    {segment(23,160,313,160,dim)}{segment(52,15,52,174,dim)}
    {range(3).map(i=><g key={i}>{label(x(i),184,i)}</g>)}
    {segment(x(2),25,x(2),160,grid,1,true)}
    {n>=1&&<>
      {segment(x(0),y(0),x(2),y(2),blue,2)}
      {label(299,y(2)+5,2,blue)}
    </>}
    {n>=2&&<>
      {curve(x,t=>y(t*t),0,2,mint,2.5)}
      {label(299,y(4)+5,4,mint)}
    </>}
    {n>=3&&<>
      {segment(x(1),y(1),x(2),y(1),lilac,2,true)}
      {label(299,y(1)+5,1,lilac)}
    </>}
    {range(n===5?3:2).map(i=><g key={i}>{dot(x(i),y(i*i),gold,5)}</g>)}
    {n===0&&label(x(2),87,'?',gold,24)}
    {label(143,26,['Known pairs','Constant rate','Square the input','Copy a neighbour','All fit the training data','One new observation'][n])}
    {n===4&&[2,4,1].map((v,i)=><g key={v}>{dot(x(2),y(v),[blue,mint,lilac][i],5)}</g>)}
  </>;
}

function Tree({n}:Frame){
  function tileGrid(cx:number,cy:number,total:number,positive:number,s:number){
    return range(total**2).map(i=>{
      const a=i%total<positive,b=Math.floor(i/total)<positive;
      const c=a===b?a?mint:blue:gold;
      return <g key={i} opacity={n===1&&a!==b||n===2&&a===b?.2:1}>
        {rect(cx+s*(i%total-total/2),cy+s*(Math.floor(i/total)-total/2),s-1,s-1,c,1)}
      </g>;
    });
  }
  return <>
    {range(8).map(i=><g key={i}>{dot(72+28*i,17,i<4?mint:blue,7)}</g>)}
    {n===0?<>
      {label(170,52,'Choose twice')}{label(170,71,'with replacement')}
      {arrow(72,27,72,75,mint)}{arrow(268,27,268,75,blue)}
      {box(72,96,62,32,'+',mint)}{box(268,96,62,32,'−',blue)}
      {label(170,152,'One possible disagreement',gold)}
    </>:n<3?<>
      {tileGrid(170,100,8,4,16)}
      {label(170,187,n===1?'Matching pairs':'32 disagreements among 64',gold)}
    </>:<>
      {segment(142,4,142,32,rose,2)}
      {arrow(120,30,84,60,mint)}{arrow(187,30,248,60,blue)}
      {tileGrid(83,104,3,3,16)}{tileGrid(249,104,5,1,16)}
      {label(83,164,n===3?'0 of 9':'3/8 of rows',mint)}
      {label(249,164,n===3?'8 of 25':'5/8 of rows',gold)}
      {n>=4&&label(170,188,n===4?'Weighted impurity 0.20':'Gain 0.30',white)}
    </>}
  </>;
}

function Boost({n}:Frame){
  const x=(i:number)=>60+i*110,y=(v:number)=>167-10*v;
  return <>
    {label(170,17,n===1?'Adding the target overshoots':n>=4?'Remaining correction':'Target and current guess')}
    {segment(17,167,320,167)}
    {[3,5,10].map((v,i)=>{
      const p=n>=3?4+(v-4)/4:4;
      return <g key={i}>
        {segment(x(i),y(4),x(i),y(v),grid,2,true)}
        {dot(x(i),y(4),blue,5)}
        {n===1&&i===2&&<>{arrow(x(i),y(4),x(i),y(14),rose,3)}{label(x(i)+25,y(14)+4,14,rose)}</>}
        {n===2&&arrow(x(i),y(4),x(i),y(v),gold,3)}
        {n===3&&arrow(x(i),y(4),x(i),y(p),lilac,4)}
        {n>=4&&arrow(x(i),y(p),x(i),y(v),gold,3)}
        {dot(x(i),y(v),mint,5)}
        {n>=3&&dot(x(i),y(p),lilac,4)}
        {label(x(i)+23,y(v)+4,v,mint)}
        {label(x(i)-26,y(p)+4,p,n>=3?lilac:blue,13)}
        {label(x(i),187,n<2?'Row '+(i+1):n===3?'Move ¼':'Gap '+(v-p),gold,13)}
      </g>;
    })}
  </>;
}

function Margin({n}:Frame){
  const x=(v:number)=>25+36*v,hi=n===5?4.5:5,b=[4,3.25,3.65,4,4,3.75][n];
  const m=Math.min(b-3,hi-b);
  return <>
    {label(170,20,n===0?'Any separating boundary?':n===4?'Remove distant examples':'Which side is tighter?')}
    {segment(20,133,319,133,dim)}
    {n>=1&&<>
      {rect(x(b-m),38,m*72,95,'#274358',0)}
      {segment(x(b),31,x(b),142,gold,2)}
      {segment(x(3),52,x(b),52,blue,4)}
      {segment(x(b),66,x(hi),66,mint,4)}
      {label(62,56,(b-3).toFixed(2),blue)}{label(263,70,(hi-b).toFixed(2),mint)}
      {label(170,188,'Margin '+Number(m.toFixed(2)),gold)}
    </>}
    {[1,3,hi,7].map((v,i)=>n<4||i===1||i===2?<g key={i}>
      {dot(x(v),104,i<2?blue:mint,7)}{label(x(v),157,v)}
      {n>=3&&(i===1||i===2)&&<circle cx={x(v)} cy={104} r={12} fill="none" stroke={gold}/>}
    </g>:null)}
  </>;
}

function Density({n}:Frame){
  const x=(v:number)=>31+30*v;
  return <>
    {label(170,20,'Minimum count 3, radius '+(n===5?'0.9':'1'))}
    {segment(15,117,325,117,dim)}
    {(n===0?[]:n===1?[1]:n===2?[1,2,3]:n===3?[0,4]:n===4?[9]:[0,1,2,3,4,9]).map((v,i)=>{
      const r=n===5?27:30,y=42+17*(i%3);
      return <g key={v}>
        {segment(x(v)-r,y,x(v)+r,y,gold,2)}{dot(x(v),y,gold,4)}
        {[-r,r].map(t=><g key={t}>{segment(x(v)+t,y-5,x(v)+t,y+5,gold,2)}</g>)}
      </g>;
    })}
    {n>=2&&n<5&&segment(x(1),117,x(3),117,mint,4)}
    {[0,1,2,3,4,9].map((v,i)=>{
      const core=v>0&&v<4;
      const color=n===5?rose:n===1&&v===1?mint:n>=2&&core?mint:n>=3&&v<=4?blue:n===4?rose:dim;
      return <g key={i}>
        {dot(x(v),117,color,7)}{label(x(v),147,v,color)}
      </g>;
    })}
    {label(170,183,['Count yourself too','One core identified','Linked cores','Blue borders, green cores','Isolated point at nine','No cores left'][n],gold)}
  </>;
}

function Validation({n}:Frame){
  if(n<=2)return <>
    {label(54,20,'Fold',dim)}{label(200,20,'Development rows')}
    {range(5).map(i=><g key={i} opacity={i>n&&n!==2?.12:1}>
      {label(54,46+27*i,i+1)}
      {range(10).map(j=><g key={j}>
        {rect(86+j*24,31+i*27,21,21,Math.floor(j/2)===i?gold:grid,3)}
      </g>)}
    </g>)}
    {label(170,184,'Gold rows were left out of fitting',gold)}
  </>;
  return <>
    {label(170,20,'Five forecasts in each group')}
    {[0.8,0.2].map((p,j)=><g key={p} opacity={n===3&&j===1?.25:1}>
      {label(31,63+j*74,p,gold)}
      {range(5).map(i=><g key={i}>
        {rect(64+35*i,42+j*74,30,31,j===0&&i<3?mint:grid,4)}
        {label(79+35*i,63+j*74,j===0&&i<3?1:0,j===0&&i<3?'#102437':white)}
        {n===5&&label(79+35*i,90+j*74,j===0&&i>=3?'.64':'.04',gold,12)}
      </g>)}
      {label(281,63+j*74,j===0?'3 of 5':'0 of 5',mint)}
      {n!==5&&segment(64,80+j*74,64+175*p,80+j*74,gold,4)}
    </g>)}
    {label(170,188,n===5?'Squared misses below each outcome':'Gold length = expected positives',gold)}
  </>;
}

const plots:Record<number,(p:Frame)=>React.JSX.Element>={
  40:Share,41:Split,43:Logistic,44:FitNoise,45:Ridge,47:Batch,48:Confusion,49:Projection,
  50:Neighbours,51:Bend,52:Category,53:Layer,55:Gradients,56:Dropout,57:Jacobian,58:Svd,
  59:Init,60:Normalise,61:Momentum,62:Adam,63:Clip,64:Prepare,65:Assumption,66:Tree,
  67:Boost,68:Margin,69:Density,70:Validation,
};

export function ModelLesson({id,n}:{id:number;n:number}){
  const Plot=plots[id];
  return <Plot n={n}/>;
}
