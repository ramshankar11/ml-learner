import {mint,gold,rose,blue,white,lilac,dim,grid,label,segment,arrow,path,curve,dot,range,box,rect} from './Stage';

function Prefix({n}:{n:number}){
  const tokens=['A','B','A','end'];
  if(n>=3)return <>
    {label(94,17,'Clues available',dim,13)}
    {range(3).map(i=><g key={i}>
      {label(52+i*43,41,tokens[i],blue)}
      {range(3).map(j=><g key={j}>
        {rect(32+j*43,50+39*i,39,35,j<=i?i===0&&n>=4?'#236451':'#21405b':'#352837')}
        {label(52+43*j,73+39*i,j>i?'×':tokens[j],j>i?rose:blue)}
      </g>)}
      {arrow(163,67+i*39,193,67+i*39,gold)}
      {box(220,67+39*i,48,32,tokens[i+1],gold)}
    </g>)}
    {label(222,41,'Target',gold)}
    {n>=4&&<>{label(293,41,'P(B)',mint)}
      {rect(256,57,72,20,grid)}{rect(256,57,18,20,mint)}
      {label(292,96,'25%',mint)}
      {n===5&&arrow(274,67,312,67,gold,2)}
    </>}
    {label(168,189,n===3?'A cross hides a future token':n===4?'Score the target token':'Push the score for B up',white)}
  </>;
  return <>
    {label(170,24,'Tokens in order',blue)}
    {tokens.map((v,i)=><g key={i}>
      {box(54+i*77,66,64,38,v,blue,n===0||i<n)}
      {n>0&&i<3&&<>{arrow(54+(i+1)*77,88,54+i*77,119,gold,2,i>=n)}
        {box(54+i*77,142,64,38,tokens[i+1],gold,i<n)}</>}
    </g>)}
    {n>0&&label(162,186,'Next token to predict',gold)}
  </>;
}

function Perplexity({n}:{n:number}){
  const p=n===5?.25:Math.sqrt(1/8);
  return <>
    {label(85,24,'Two predictions',blue)}{label(252,24,'Equal difficulty',gold)}
    {rect(15,36,136,136,'#152e43',0,dim)}
    {range(4).map(i=><g key={i}>
      {rect(15+34*i,36,34,136,!i?'#2c5571':'none',0,grid)}
      {n>=1&&segment(15+34*i,104,49+34*i,104,dim)}
    </g>)}
    {n>=1&&rect(15,36,34,n===5?34:68,mint,0)}
    {label(86,190,n===5?'¼ then ¼':'¼ then ½',blue)}
    {n<2?label(251,117,'?',gold,26):<>
      {rect(186,36,136,136,'#152e43',0,dim)}
      {rect(186,36,136*p,136*p,gold,0)}
      {(n===2||n===3)&&rect(186,36,51,51,'none',0,rose)}
      {n>=4&&range(n===5?3:2).map(i=><g key={i}>
        {rect(186+136*p*(i+1),36,Math.min(136*p,136*(1-p*(i+1))),136*p,'none',0,gold)}
      </g>)}
      {label(254,127,n===2?'Same area?':n===3?'Side ≈ 0.354':n===4?'2.83 widths':'4 widths',gold)}
      {n<4&&label(252,190,'Pink side = ⅜',rose)}
    </>}
  </>;
}

function PromptMask({n}:{n:number}){
  return <>
    {label(76,22,'Prompt',blue)}{label(269,22,'Reply',gold)}
    {box(48,64,52,38,'A',blue)}{box(162,64,52,38,'B',blue)}
    {arrow(189,64,240,64,gold)}{box(270,64,52,38,'A',gold)}
    {arrow(74,64,135,64,n>=3?mint:dim,2)}
    {n>=3&&label(104,50,'× 0.4',mint)}
    {arrow(48,86,48,125,n>=1?grid:blue)}{arrow(162,86,162,125,gold)}
    {box(48,145,81,34,'B cost',blue,n===0)}{box(162,145,88,34,'A cost',gold)}
    {n>0&&segment(10,130,87,159,rose,3)}
    {n>=2&&<>{arrow(207,144,244,144,gold)}{label(285,149,'Loss',gold,16)}</>}
    {n>=4&&<>{arrow(162,124,162,87,mint,4)}
      {path('M140 86 Q100 132 59 86',mint,3)}{arrow(75,101,59,86,mint,3)}</>}
    {label(169,189,n===0?'Which cost trains the reply?':n<3?'One cost counted':n===3?'Clue from A':'Gradient reaches the first A',mint)}
  </>;
}
function LowRank({n}:{n:number}){
  const input=[1,0,-1],out=[2,0,-1,1];
  if(n===3)return <>
    {label(167,18,'Update from one narrow path',white)}
    {input.map((a,j)=><g key={j}>
      {label(125+70*j,45,'× '+a,blue)}
      {out.map((b,i)=><g key={i}>{box(125+j*70,67+i*35,60,30,a*b,a*b>0?mint:a*b<0?gold:dim,!!(a*b))}</g>)}
    </g>)}
    {out.map((b,i)=><g key={i}>{label(54,72+i*35,'× '+b,lilac)}</g>)}
  </>;
  const x=n===1||n===2?170:161;
  return <>
    {label(35,19,'Input',blue)}{label(298,19,'Output',gold)}
    {input.map((a,i)=><g key={i}>
      {(n===0||n>=4)&&out.map((_,j)=><g key={j}>{segment(56,54+i*51,279,40+j*41,grid,1)}</g>)}
      {n>0&&<>{arrow(56,54+i*51,x-24,101,a===0?grid:mint,2)}
        {n<=2&&label(87,59+i*51,a,blue)}</>}
      {n===5&&arrow(56,54+i*51,x-24,145,lilac,2)}
    </g>)}
    {out.map((b,i)=><g key={i}>
      {n>=2&&arrow(x+24,101,277,40+i*41,b===0?grid:mint,b===2?3:2)}
      {n===5&&arrow(x+24,145,277,40+i*41,lilac)}
      {n===2&&label(249,45+i*41,b,gold)}
      {box(303,40+41*i,48,30,'y'+(i+1),gold)}
    </g>)}
    {input.map((_,i)=><g key={i}>{box(32,54+i*51,46,32,'x'+(i+1),blue)}</g>)}
    {n>0&&box(x,101,48,32,'u',mint)}
    {n===5&&box(x,145,48,32,'v',lilac)}
    {label(166,189,n===0?'12 frozen weights':n===1?'Learn one measurement':n<4?'One shared direction':n===4?'Frozen + correction':'Two directions, 14 settings',white)}
  </>;
}
function Preference({n}:{n:number}){
  if(n<2){
    const x=28+20*(n?11:1);
    return <>
      {segment(16,109,324,109,grid,2)}
      {range(15).map(i=><g key={i}>{segment(28+20*i,104,28+20*i,115,dim)}</g>)}
      {[0,1].map(i=><g key={i}>{dot(x+i*40,109,i?mint:gold,6)}
        {label(x+i*40,137,(n?11:1)+2*i,i?mint:gold)}
        {label(x+i*40,73,i?'A':'B',i?mint:gold)}</g>)}
      {segment(x,90,x+40,90,white,2)}{label(166,38,'Which answer wins?',white)}
      {n===1&&arrow(77,91,230,91,blue,2,true)}
      {label(170,182,'Score gap = 2',mint)}
    </>;
  }
  const x=(v:number)=>170+35*v,y=(v:number)=>155-118/(1+Math.exp(-v)),gap=n===5?0:2;
  return <>
    {segment(24,155,318,155)}{segment(170,28,170,155)}
    {curve(x,y,-4,4,mint)}{label(92,23,'Chance of A',blue)}
    {label(78,100,n===5?'50%':'88.1%',gold,18)}
    {segment(x(gap),155,x(gap),y(gap),gold,2,true)}{dot(x(gap),y(gap),gold,6)}
    {[-2,0,2].map(v=><g key={v}>{label(x(v),174,v)}</g>)}
    {label(170,192,'A minus B',dim,12)}
    {n===4&&arrow(247,66,295,46,rose,3)}
  </>;
}

function Penalty({n}:{n:number}){
  const x=(p:number)=>37+268*p,y=(z:number)=>106-z*38;
  const term=(v:number)=>v===0?0:v*Math.log(2*v);
  const kl=(p:number)=>term(p)+term(1-p),cost=n===5?.5:2;
  const value=(p:number)=>2*p-cost*kl(p);
  const peak=1/(1+Math.exp(-2/cost));
  return <>
    {segment(24,106,320,106,dim)}{segment(37,15,37,160,dim)}
    {[0,.5,1].map(p=><g key={p}>{label(x(p),172,p,dim,12)}</g>)}
    {label(177,191,'Probability of A')}
    {segment(171,34,171,106,grid,1,true)}
    {n===0&&<>{dot(x(.5),106,mint,7)}{label(170,83,'Start at ½',mint,18)}</>}
    {n>=1&&<>{curve(x,p=>y(2*p),0,1,blue)}{label(95,21,'Reward',blue)}</>}
    {n===2&&<>{curve(x,p=>y(kl(p)),0,1,rose)}{label(98,40,'KL penalty',rose)}{dot(x(.5),106,rose,5)}</>}
    {n>=3&&<>
      {curve(x,p=>y(value(p)),0,1,mint)}
      {[.15,.35,.65,.75,.875,1].map(p=><g key={p}>{segment(x(p),y(2*p),x(p),y(value(p)),rose,2)}</g>)}
      {label(94,40,'After penalty',mint)}
      {n===4?[.75,1].map(p=><g key={p}>{dot(x(p),y(value(p)),gold,5)}{label(x(p)-8,y(value(p))+18,value(p).toFixed(2),gold)}</g>):dot(x(peak),y(value(peak)),gold,5)}
    </>}
  </>;
}
function Ratio({n}:{n:number}){
  if(n===3||n===4)return <>
    {label(170,18,'A units per one B',white)}
    {[2,4].map((count,i)=><g key={i}>
      {label(53,51+42*i,i?'Current':'Reference',dim)}
      {box(121,46+42*i,31,31,'B',gold)}
      {range(count).map(j=><g key={j}>{box(163+j*40,46+42*i,31,31,'A',mint)}</g>)}
    </g>)}
    {n===3?<>{arrow(223,45,294,45,blue)}{label(170,151,'Twice as many A units per B',mint)}</>:<>
      {range(3).map(i=><g key={i}>{rect(68+i*69,124,66,28,i<2?mint:gold)}</g>)}
      {label(138,143,'Prefer A','#101e2f',13)}{label(238,143,'B','#101e2f',13)}
    </>}
    {label(170,183,n===3?'4 ÷ 2 = 2':'2 of 3 shares favour A',white)}
  </>;
  return <>
    {label(79,19,'Reference',dim)}{label(256,19,'Current',dim)}
    {[.4,.2,.4].map((p,i)=>{
      const c=[mint,gold,dim][i],v=[.4,.1,.5][i];
      return <g key={i} opacity={n>=2&&i===2?.35:1}>
        {[p,v].map((z,j)=><g key={j} opacity={j&&!n?0:1}>
          {rect(20+j*176,35+i*42,z*226,29,c,4)}
          {label(32+j*176,55+i*42,['A','B','Other'][i],'#101e2f',13,'start')}
          {label(163+j*171,55+i*42,z,c,13,'end')}
        </g>)}
      </g>;
    })}
    {n>=2&&<>{label(171,32,'× 1',mint,13)}{label(170,78,'× ½',gold,13)}</>}
    {label(170,181,['A twice as likely as B','A four times as likely as B','A stayed still, B halved','','','Same A, stronger preference'][n],n>2?mint:white)}
  </>;
}
function Sampler({n}:{n:number}){
  const parts=n>=3&&n!==5?[.625,.375,0]:[.5,.3,.2];
  const x=(p:number)=>20+p*300;
  return <>
    {label(170,21,n===5?'Cumulative cutoff':n>=3?'Survivors rescaled':'Token probabilities',white)}
    {parts.map((p,i)=>{
      const l=parts.slice(0,i).reduce((a,b)=>a+b,0),c=[mint,blue,gold][i];
      return <g key={i}>
        {rect(x(l),69,300*p,43,(n===2||n===5)&&i===2?grid:c,0)}
        {p>0&&label(x(l+p/2),96,n===2&&i===2?'?':['A','B','C'][i],'#071127',19)}
        {label(x(l),132,l)}
      </g>;
    })}
    {(n<3||n===5)&&label(320,132,1)}
    {n>0&&n!==5&&<>{arrow(x(.57),48,x(.57),68,rose,2)}{label(x(.57),44,'0.57',rose)}</>}
    {n===5&&<>{segment(x(.75),44,x(.75),117,rose,2,true)}{label(x(.75),44,'0.75',rose)}</>}
    {n===3&&<>{segment(20,158,260,158,blue,3)}{arrow(260,158,320,158,mint)}{label(170,185,'0.8 stretches to 1',mint)}</>}
    {n!==3&&label(172,170,['Distance represents chance','Draw lands in B','Unassigned interval','', 'Same draw lands in A','Original A + B reaches 0.8'][n],white)}
  </>;
}
function Cache({n}:{n:number}){
  const count=n<2?3:n===5?5:4;
  return <>
    {range(count).map(i=><g key={i}>
      {label(66+35*i,23,String.fromCharCode(i+65),i<3?blue:gold)}
      {label(35,53+29*i,'q'+String.fromCharCode(i+65),i===count-1?gold:dim)}
      {range(count).map(j=><g key={j}>
        {rect(51+j*35,35+29*i,31,25,j>i?'#342d3d':n&&i===count-1?'#25524f':'#1d354d',4)}
        {label(66+j*35,52+29*i,j>i?'×':n>=3&&i<count-1?'·':n===4?'a':'✓',j>i?rose:mint)}
      </g>)}
      {n>=3&&<>
        {box(260,47+i*29,40,24,'k'+String.fromCharCode(65+i),blue,true,13)}
        {box(305,47+i*29,40,24,'v'+String.fromCharCode(65+i),gold,n>=4,13)}
      </>}
    </g>)}
    {n>=3&&label(283,22,'Cache',gold)}
    {label(158,191,['Three known tokens','C reads A, B and C','Old rows cannot read D','New row uses saved keys','Mix the saved values','One new pair per step'][n],white,13)}
  </>;
}
function Quantisation({n}:{n:number}){
  const x=(w:number)=>174+76*w;
  const actual=n===5?2:.68,approx=n===5?1.75:.75;
  return <>
    {label(170,24,n?'Spacing 0.25':'16 codes',blue)}
    {segment(22,106,307,106,dim,2)}
    {range(16).map(i=><g key={i}>{segment(x((i-8)/4),99,x((i-8)/4),115,i===11?mint:blue,2)}
      {(i%4===0||i===15||n>1&&i===11)&&label(x((i-8)/4),135,i-8,i===11?mint:dim,13)}
    </g>)}
    {n>0&&<>{dot(x(actual),84,gold,5)}{label(Math.min(x(actual),311),60,actual,gold,16)}
      {n>=2&&<>{arrow(x(actual),84,x(approx),103,mint)}
        {dot(x(approx),106,mint,5)}</>}
      {n>=3&&<>{segment(x(approx),77,x(actual),77,rose,3)}{label(165,81,n===5?'Clipped':'Error 0.07',rose)}</>}
    </>}
    {label(168,173,['−8 through 7','Which tick is nearest?','Store code 3','Read back 0.75','Error × input = 0.28','Read back 1.75'][n],mint)}
  </>;
}
function Inference({n}:{n:number}){
  return <>
    {['Input','Scaled','Score','Alert'].map((s,j)=><g key={j}>{label(42+85*j,27,s,white)}</g>)}
    {range(2).map(i=><g key={i}>
      {['4',n>0?(n===2&&i?'4':'1'):'?',n>1?n===2&&i?'14':'5':'?',n>=4?i?'No':'Yes':'?'].map((v,j)=>
        <g key={j}>
          {j<3&&arrow(72+j*85,65+70*i,95+j*85,65+70*i,dim)}
          {box(42+85*j,65+70*i,60,38,v,n===2&&j===1||n>=4&&j===3?rose:i?gold:blue,v!=='?')}
        </g>)}
    </g>)}
    {n>=4&&<>{label(296,103,'≥ 4',blue,12)}{label(296,177,'≥ 6',gold,12)}</>}
    {label(133,181,n===2?'First split at scaling':n>3?'First split at threshold':'Identical weights',mint,14)}
  </>;
}

function Retrieval({n}:{n:number}){
  const points=[[1,0],[.8,.6],[.6,.8]],colors=[mint,gold,rose];
  return <>
    {segment(19,156,192,156,dim,1)}{segment(19,156,19,14)}
    {arrow(19,156,185,156,blue,4)}{label(107,185,'Question direction',blue,13)}
    {n>=1&&path('M159 156 A140 140 0 0 0 19 16',grid,1)}
    {points.map(([a,b],i)=>{
      const k=n===0?[115,155,146][i]:140,c=colors[i],x=19+k*a,y=156-k*b;
      return <g key={i} opacity={n===3&&i===2?.28:1}>
        {arrow(19,156,x,y,c,2.6)}{dot(x,y,c,4)}
        {n>=2&&<>{segment(x,y,x,156,c,1,true)}{label(x,171,a,c,12)}</>}
        {box(265,44+53*i,130,36,['Overview','Old list','Current list'][i],c,n<3||i<2||n===4,14)}
      </g>;
    })}
    {n===4&&label(266,185,'Check date',rose)}
  </>;
}

function Evidence({n}:{n:number}){
  if(n<3)return <>
    {label(170,25,'Passages cut from the same source',white)}
    {['A','B','C','D'].map((v,i)=><g key={i}>
      {box(53+i*78,77,69,52,v,i===1?blue:i===2?gold:dim)}
      {label(53+i*78,127,['Intro','Plan','Fee','Terms'][i])}
    </g>)}
    {n>0&&segment(170,36,170,143,rose,2,true)}
    {n>=1&&rect(11,43,n===1?154:238,100,'none',8,mint)}
    {label(169,175,['Subject in B, amount in C','Search retrieves A and B','Include C with A and B'][n],mint)}
  </>;
  return <>
    {label(170,22,'800 token window',white,16)}
    {range(4).map(i=>{
      const w=[150,50,400,200][i],x=14+[0,150,200,600][i]*.39;
      return <g key={i}>{rect(x,37,w*.39,33,[lilac,blue,mint,gold][i],0)}</g>;
    })}
    {label(52,90,'Prompt 200',blue,12)}{label(170,90,'Evidence 400',mint,12)}{label(289,90,'Reply 200',gold,12)}
    {segment(92,96,20,117,mint)}{segment(248,96,245,117,mint)}
    {n>=4&&range(4).map(i=>{
      const chosen=i===(n===4?3:0);
      return <g key={i}>{box(56+i*75,139,72,30,chosen?'Fee':'Text',chosen?gold:dim,true,13)}</g>;
    })}
    {segment(244,117,244,162,rose,2,true)}
    {label(170,185,n===4?'Cut before the fee':n===5?'Evidence inside the window':'How many passages fit?',white)}
  </>;
}
function ToolLoop({n}:{n:number}){
  const fail=n===2;
  return <>
    {box(59,46,102,39,'Model',blue)}
    {box(184,46,91,39,fail?'Blocked':'Check',fail?rose:mint,n>=2)}
    {box(291,46,81,39,'Tool',gold,n>=3)}
    {n>=1&&<>{arrow(111,46,137,46,blue)}{label(113,16,fail?'37, ?':'37, 24',blue)}</>}
    {n>=3&&<>{arrow(230,46,250,46,mint)}{segment(291,67,291,116,gold,2)}
      {arrow(291,116,113,116,gold,2)}{label(212,107,'Observed 888',gold)}
      {box(59,116,104,37,'Result',gold)}</>}
    {n>=4&&<>{arrow(59,136,59,158,blue)}{box(59,175,104,31,'888',mint)}</>}
    {label(220,175,['Can we verify it?','Proposed only','No operation ran','Result returned','Report checked','Both stages matter'][n],fail?rose:white)}
  </>;
}

function Patches({n}:{n:number}){
  return <>
    {range(16).map(i=>{
      const sel=i===6&&n>=2,x=12+33*(i%4),y=32+33*Math.floor(i/4);
      return <g key={i}>{rect(x,y,n?31:33,n?31:33,i%4<Math.floor(i/4)?'#346865':i%4===Math.floor(i/4)?'#d28759':'#387eb2',0,sel?gold:'none')}
        {n===1&&label(x+15,y+20,i+1,white,12)}</g>;
    })}
    {n<2&&<>{label(234,80,n?'4 × 4 patches':'32 × 32 pixels',blue,17)}{label(234,110,n?'8 pixels per side':'Three colours')}</>}
    {n>=2&&<>{arrow(110,77,175,67,gold,2)}
      {range(8).map(i=><g key={i}>
        {range(3).map(j=><g key={j}>{rect(178+18*i,46+j*14,16,12,[rose,mint,blue][j],1)}</g>)}
      </g>)}
      {label(249,32,'Patch 7',gold)}
      {n===2?label(248,126,'64 × 3 values'):<>
        {arrow(246,91,246,118,mint)}
        {range(8).map(i=><g key={i}>{rect(178+i*18,119,15,19,[lilac,mint,blue,gold][i%4],2)}</g>)}
        {label(247,156,'Width d',mint)}
      </>}
    </>}
    {n>=4&&range(24).map(i=><g key={i}>{rect(16+i*13,174,11,16,i===6?gold:i<16?blue:lilac,2)}</g>)}
    {n===5&&<>{path('M295 173 Q228 128 101 173',gold,2)}{arrow(116,168,101,173,gold)}</>}
  </>;
}

function Paired({n}:{n:number}){
  const text=['A gets 8 correct','B gets 14 correct','5 kept, 3 lost, 9 repaired','12 disagreements','9 wins out of 12','Inspect the three regressions'][n];
  return <>
    {label(169,22,text,white,15)}
    {range(20).map(i=>{
      const old=i<8,next=i<5||i>=8&&i<17;
      const x=14+(i%10)*32,y=39+Math.floor(i/10)*62;
      return <g key={i} opacity={n>=3&&n<=4&&old===next||n===5&&!(old&&!next)?.25:1}>
        {rect(x,y,25,21,old?blue:grid)}
        {n>0&&rect(x,y+24,25,21,next?(old?blue:mint):old?rose:grid)}
        {n>=2&&old!==next&&label(x+12,y+39,old?'−':'+','#112031',16)}
      </g>;
    })}
    {label(166,179,n?'Each pair shows A above B':'Each tile is a test case',dim)}
  </>;
}
function Compute({n}:{n:number}){
  if(n>=4)return <>
    {range(n===4?1:4).map(j=><g key={j}>
      {range(8).map(k=><g key={k}>
        {range(5).map(i=><g key={i}>{rect(29+149*(j%2)+k*17,21+Math.floor(j/2)*75+i*13,15,11,j?blue:mint,2)}</g>)}
      </g>)}
    </g>)}
    {label(170,182,n===4?'Tokens × weights':'Twice as tall and twice as wide')}
  </>;
  return <>
    {box(46,55,70,36,'Input x',blue)}{box(169,55,78,36,'× w',gold)}{box(291,55,77,36,'Sum',mint)}
    {arrow(82,55,129,55,mint)}{arrow(209,55,251,55,mint)}
    {n>=1&&<>{arrow(291,97,46,97,blue,2)}{label(165,90,'Input slope × w',blue,13)}</>}
    {n>=2&&<>{arrow(291,140,168,140,gold,2)}{label(225,133,'Slope × x',gold,13)}{box(108,140,108,30,'Weight slope',gold,true,13)}</>}
    {label(169,186,n===3?'3 routes × 2 operations':'Multiply and accumulate',white)}
  </>;
}
function Drift({n}:{n:number}){
  const a=n<2||n===4?8:2;
  return <>
    {label(168,17,n===0?'One row of each group':n===4?'Original mix restored':a===8?'80 A and 20 B':'20 A and 80 B',white)}
    {range(100).map(i=>{
      const j=Math.floor(i/10),k=i%10,isA=n===0?j===0:j<a;
      const miss=k<(isA?1:5);
      return <g key={i} opacity={n===0&&j>1?0:1}>
        {rect(14+17*k,26+16*j,15,14,miss?rose:isA?'#335881':'#5b4e84',2)}
      </g>;
    })}
    {label(259,52,'A misses 10%',blue)}
    {label(259,85,'B misses 50%',lilac)}
    {label(259,120,'Errors',rose)}
    {label(259,150,n===0?'?':a===8?'18 / 100':'42 / 100',rose,17)}
    {label(259,183,n===3?'Rate × share':'Group rates fixed',dim,12)}
  </>;
}

function Posterior({n}:{n:number}){
  const x=(v:number)=>27+285*v,y=(v:number)=>166-27*v;
  const prior=(p:number)=>72*p*(1-p)**7;
  const f=(p:number)=>n<3?prior(p):prior(p)*p*(n===3?1:5);
  return <>
    {segment(27,166,312,166,dim)}{segment(27,30,27,166,dim)}
    {[0,.2,.5,1].map(v=><g key={v}>{label(x(v),185,v)}</g>)}
    {n>=3&&curve(x,p=>y(prior(p)),0,1,grid,2)}
    {range(50).map(i=>{
      const p=(i+.5)/50;
      return <g key={i} opacity={n===0&&p>.3?.14:.45}>
        {rect(x(i/50),y(f(p)),5.7,166-y(f(p)),n<3?blue:mint,0)}
      </g>;
    })}
    {curve(x,p=>y(f(p)),0,1,n<3?blue:mint)}
    {n===2&&[.1,.5].map(p=><g key={p}>
      {segment(x(p),y(f(p)),x(p),166,gold,2,true)}{dot(x(p),y(f(p)),gold)}
      {label(x(p)+1,y(f(p))-12,p,gold)}
    </g>)}
    {n===5&&<>{segment(x(3/11),48,x(3/11),166,gold,2)}{label(151,45,'0.273',gold)}</>}
    {label(181,23,['Belief about p','Prior density','Likelihood at two points','Prior × likelihood','Posterior density','Next success probability'][n])}
    {n>=3&&label(240,95,n===3?'Area = 0.2':'Area = 1',mint)}
  </>;
}
function Variance({n}:{n:number}){
  const x=(v:number)=>16+30*v;
  return <>
    {range(9).map(i=><g key={i}>
      {segment(x(1+i),136,x(1+i),145,dim)}{label(x(1+i),163,1+i)}
    </g>)}
    {segment(28,139,311,139,dim)}
    {segment(x(5),29,x(5),139,white,1,true)}
    {[4,6].map((m,i)=>{
      const y=49+i*58,c=i?gold:mint;
      return <g key={i}>
        {dot(x(m),y,c,6)}{label(x(m),y-15,m,c)}
        {n>0&&[-2,2].map(d=><g key={d}>
          {arrow(x(n===2?5:m),y,x(m+d),y,n===2?lilac:c,2)}
          {dot(x(m+d),y,c,5)}{label(x(m+d),y-10,m+d,c)}
        </g>)}
        {n>=3&&arrow(x(5),y+14,x(m),y+14,lilac,3)}
        {n===4&&label(298,y+3,'± cancel',c,13)}
      </g>;
    })}
    {label(168,188,['Two possible centres','Each has two outcomes','Measure from five','Purple moves to the centre','Opposite cross terms','Within 4 + between 1'][n])}
  </>;
}
function Compression({n}:{n:number}){
  if(n>=4)return <>
    {['Input','Weight','Effect'].map((s,j)=><g key={j}>{label(49+j*122,24,s,dim)}</g>)}
    {[500,1].map((v,i)=>{
      const y=64+65*i,c=i?blue:gold;
      return <g key={i}>
        {segment(75,y,260,y,c,n===4?2:i?1:8)}
        {box(48,y,65,37,v,c)}
        {box(171,y,75,36,'× '+(i?.02:.01),c)}
        {box(290,y,66,38,n===4?'?':i?.02:5,c)}
      </g>;
    })}
    {label(170,183,'Which route can be removed?',white)}
  </>;
  return <>
    {label(163,22,n<2?'Teacher probabilities':'Student starts at 60% for A',white)}
    {[.51,.99].map((p,i)=>{
      const y=57+65*i,v=n===1||n===2?1:p;
      return <g key={i}>
        {rect(28,y,284*v,30,mint,0)}{rect(28+284*v,y,284*(1-v),30,gold,0)}
        {label(91,y+20,v===1?'A only':'A  '+Math.round(v*100)+'%','#092030',14)}
        {n>=2&&<>{segment(198.4,y-6,198.4,y+34,rose,3)}
          {arrow(198.4,y-9,28+284*v,y-9,rose,3)}</>}
      </g>;
    })}
    {label(167,185,n===3?'Opposite update directions':'Which answer is uncertain?',white)}
  </>;
}
function Experts({n}:{n:number}){
  return <>
    {box(41,99,68,39,'Token',blue)}{box(289,99,84,40,n<4?'Mix':'3.5',mint)}
    {[.6,.2,.15,.05].map((s,i)=>{
      const y=27+i*47,c=i===0?blue:i===1?gold:dim,active=n===0||i<2;
      return <g key={i} opacity={active?1:.29}>
        {segment(75,98,140,y,c,n===0?1:n>1&&i<2?12*s/.8:12*s)}
        {box(166,y,57,29,n>=3&&i<2?i?8:2:'E'+(i+1),c,active)}
        {n>0&&active&&label(99,y-8,n>1?i?.25:.75:s,c,13)}
        {n>=3&&i<2&&<>{arrow(195,y,249,96+i*9,c,n===3?2:i?6:4)}
          {n>=4&&label(231,y-5,i?2:1.5,c,15)}</>}
      </g>;
    })}
    {n===5&&<>
      {range(4).map(i=><g key={i}>
        {dot(24+i*13,149,blue,5)}{segment(24+i*13,144,39,121,blue)}
        {dot(217+i*16,139,blue,5)}{dot(217+i*16,156,gold,5)}
      </g>)}
      {label(246,182,'4 calls each',white,13)}
    </>}
  </>;
}
function Online({n}:{n:number}){
  const seen=n>=2,scaled=n>=3,added=n>=4;
  return <>
    {label(78,19,'First key',blue)}{label(259,19,'Next key',gold)}
    {box(78,47,115,35,'Value 10',blue)}{box(259,47,115,35,seen?'Value 2':'?',gold,seen)}
    {n>=1&&<>
      {arrow(78,66,78,91,blue)}
      {seen&&arrow(259,66,259,91,gold)}
      {['Mass','Weighted'].map((s,i)=><g key={s}>
        {label(170,109+34*i,s,white,13)}
        {box(78,104+34*i,85,29,scaled?i?'10 / 3':'1 / 3':i?10:1,blue)}
        {box(259,104+34*i,85,29,added?i?2:1:'?',gold,added)}
      </g>)}
    </>}
    {label(166,181,['Keep a ratio','Largest score = 0','New maximum = ln 3','Shrink both old totals','Sum each row','Divide the two sums'][n],mint)}
  </>;
}
function StateMemory({n}:{n:number}){
  const retention=n===5?0:.5;
  const amounts=[[2,0,0],[1,4,0],[retention,4*retention,6]];
  return <>
    {label(170,20,n===5?'Gate closed at step 3':n===4?'Contributions to the final state':'How much survives?',white)}
    {amounts.map((a,i)=>{
      let start=55;
      if(n<=i)return <g key={i}>
        {label(28,55+54*i,'t'+(i+1),dim)}
        {rect(55,34+54*i,255,32,'none',4,grid)}
        {label(182,55+54*i,'?',dim)}
      </g>;
      return <g key={i}>
        {label(28,55+54*i,'t'+(i+1),dim)}
        {a.map((v,j)=>{
          const x=start;start+=v*30;
          return <g key={j}>
            {rect(x,34+54*i,v*30,32,[blue,gold,mint][j],2)}
            {v>0&&label(x+15*v,55+54*i,v===.5?'½':v,'#071127',13)}
          </g>;
        })}
        {n>i&&label(315,55+54*i,a.reduce((sum,v)=>sum+v,0),white,14)}
        {i<2&&n>i&&label(127,81+54*i,i===1&&n===5?'Keep 0, add 6':'Keep half, add '+(i===0?4:6),dim,12)}
      </g>;
    })}
  </>;
}

function Relative({n}:{n:number}){
  const y=(v:number)=>n<2?158-54*v:100-49*v;
  const avg=n<2?1.5:0;
  return <>
    {label(170,19,n<2?'Rewards for one prompt':n===2?'Distance from the group mean':'Relative advantage')}
    {n>=1&&segment(23,y(avg),315,y(avg),dim,1.5,true)}
    {[1,1,2,2].map((r,i)=>{
      const v=n===5?0:n<=1?r:(r-1.5)*(n===2?1:2),x=55+77*i,c=i<2?gold:mint;
      return <g key={i}>
        {n>=1&&n<5&&arrow(x,y(avg),x,y(v),c,n===4?6:3)}
        {dot(x,y(v),n===5?dim:c,5)}{label(x,y(v)+(v<avg?20:-11),v,n===5?dim:c)}
        {label(x,188,'Reply '+(i+1),dim,13)}
      </g>;
    })}
  </>;
}
function Workers({n}:{n:number}){
  return <>
    {label(65,19,'One token',blue)}{label(237,19,'Nine tokens',gold)}
    {n===1?<>{box(65,75,88,47,'Mean 8',blue)}{box(237,75,88,47,'Mean 2',gold)}</>:
    <>{box(65,75,36,36,'8',blue)}
      {range(9).map(i=><g key={i}>{box(197+i%3*41,40+35*Math.floor(i/3),35,31,'2',gold)}</g>)}</>}
    {n>=2&&<>
      {rect(20,142,n===2?150:30,16,blue,0)}
      {range(9).map(i=><g key={i}>{rect((n===2?170:50)+i*(n===2?150/9:30),142,n===2?15.6:29,16,gold,0)}</g>)}
    </>}
    {label(170,185,['One slope per scored token','Where did the counts go?','Each worker gets half','Each token gets a tenth','One update at shared weights'][n])}
  </>;
}
function Forecast({n}:{n:number}){
  const vals=[4,7,9,12],cut=n===2||n===3?4:3;
  const x=(i:number)=>35+65*i,y=(v:number)=>160-10*v;
  return <>
    {rect(x(cut-1)+22,24,315-x(cut-1)-22,137,'#24354c',2)}
    {segment(x(cut-1)+22,23,x(cut-1)+22,161,gold,2,true)}
    {label(x(cut-1)+46,16,'Cutoff',gold,13)}
    {segment(21,161,324,161,dim)}
    {range(5).map(i=><g key={i}>
      {label(x(i),179,i+1,dim)}
      {i<cut&&<>{i>0&&segment(x(i-1),y(vals[i-1]),x(i),y(vals[i]),mint,2)}
        {dot(x(i),y(vals[i]),mint,5)}{label(x(i),y(vals[i])-12,vals[i],mint)}</>}
    </g>)}
    {n>=1&&<>{segment(x(2),y(9),x(n>=4?4:3),y(9),blue,2,true)}
      {(n>=4?[3,4]:[3]).map(i=><g key={i}>
        <circle cx={x(i)} cy={y(9)} r={6} fill="none" stroke={blue} strokeWidth={2}/>{label(x(i),94,'9',blue)}
      </g>)}
    </>}
    {n===2&&<>{segment(x(3),y(12),x(3),y(9),rose,2)}{label(268,60,'3',rose)}</>}
    {n===3&&<>{segment(x(3),y(12),x(4),y(12),blue,2,true)}
      <circle cx={x(4)} cy={y(12)} r="6" fill="none" stroke={blue} strokeWidth={2}/>{label(x(4),65,'12',blue)}</>}
    {n===5&&<>{arrow(166,133,295,133,gold)}{label(229,123,'2 steps',gold)}</>}
  </>;
}
function Selection({n}:{n:number}){
  if(n===5)return <>
    {box(170,24,150,32,'One case',white)}
    {arrow(150,42,80,77,blue)}
    {arrow(190,42,260,77,gold,2,true)}
    {box(80,96,140,33,'Treated',blue)}
    {box(260,96,140,33,'Untreated',gold)}
    {label(80,141,'Success',mint,17)}{label(260,141,'?',gold,20)}
    {label(170,180,'Only one outcome is observed',white)}
  </>;
  return <>
    {[15,5].map((hi,j)=>{
      const h=n>=4?10:hi,x=88+j*137;
      return <g key={j}>
        {label(x,19,j?'Comparison':'Treated',white)}
        {range(20).map(i=>{
          const high=i<h,success=i%5<(high?4:1),c=high?blue:gold;
          const xx=x-51+(i%5)*25,yy=39+28*Math.floor(i/5);
          return <g key={i} opacity={n===3&&!high?.3:1}>
            <circle cx={xx} cy={yy} r="9" stroke={c} strokeWidth="1.5" fill={n>=1&&success?c:'none'}/>
          </g>;
        })}
        {label(x,152,n<2?h+' high':n===3?'High 80%':.8*h+.2*(20-h)+' / 20',n===3?blue:mint)}
      </g>;
    })}
    {label(165,185,n===0?'Blue high prospects, gold low':n===3?'Low prospects also tie at 20%':n===4?'Same mix, same success rate':'Filled circles are successes',dim,13)}
  </>;
}
function Train({n}:{n:number}){
  const heading=['Frozen settings','Forward pass','Which score should rise?','Weight slopes','Updated settings','Next forward pass','Loss fell on this token'][n];
  return <>
    {label(172,19,heading)}
    {box(38,100,58,39,'h = 2',blue)}
    {[0,1].map(i=>{
      const y=65+77*i,correct=!i,c=correct?mint:gold;
      return <g key={i}>
        {segment(64,100,119,y,c,2)}
        {box(139,y,71,36,n>=4?i?'−0.1':'+0.1':'0',c)}
        {label(139,y-25,'Weight',dim,12)}
        {arrow(176,y,198,y,c)}
        {box(221,y,45,36,n>0?n>=5?i?'−0.2':'0.2':'0':'?',c)}
        {box(294,y,66,36,n>0?n>=5?i?'40.1%':'59.9%':'50%':'?',c)}
        {label(294,y-25,correct?'Target':'Other',c,12)}
        {n>=2&&n<=3&&<>
          {arrow(295,y+25,n===2?211:117,y+25,rose,2)}
          {label(239,y+41,(i?'+':'−')+(n===2?'0.5':'1'),rose,13)}
        </>}
      </g>;
    })}
    {n===6&&label(61,181,'0.693 → 0.513',mint,14)}
  </>;
}
function Decision({n}:{n:number}){
  if(n===5)return <>
    {label(170,34,'Decide first. Test once.',white,16)}
    {range(30).map(i=><g key={i}>
      {rect(23+i%10*30,64+Math.floor(i/10)*23,25,18,i%10<7?blue:gold)}
    </g>)}
    {segment(229,50,229,143,white,1.5,true)}
    {label(111,166,'Choose settings',blue)}{label(278,166,'Fresh data',gold)}
  </>;
  const price=n===4?1.5:4;
  return <>
    {range(100).map(i=>{
      const x=11+(i%10)*16,y=22+Math.floor(i/10)*16;
      const c=i<10?n===0?blue:n===1||i<2?rose:mint:n>=2&&i<22?gold:grid;
      return <g key={i}>{rect(x,y,13,13,c,2)}</g>;
    })}
    {label(246,27,n<2?'No alerts':'Raise alerts',white)}
    {n===0?label(246,76,'10 positives',blue):<>
      {label(246,52,n===1?'10 misses':'2 misses',rose)}
      {n>=2&&label(246,75,'12 false alarms',gold)}
    </>}
    {n>=3&&<>
      {label(249,102,'A cost '+10*price)}
      {rect(182,110,34*price,12,rose,1)}
      {label(249,147,'B cost '+(2*price+12))}
      {rect(182,155,6.8*price,12,rose,1)}{rect(182+6.8*price,155,40.8,12,gold,1)}
    </>}
  </>;
}

const lessons:Record<number,({n}:{n:number})=>React.JSX.Element>={
  103:Prefix,104:Perplexity,105:PromptMask,106:LowRank,107:Preference,
  108:Penalty,109:Ratio,110:Sampler,111:Cache,112:Quantisation,113:Inference,
  114:Retrieval,115:Evidence,116:ToolLoop,117:Patches,118:Paired,119:Compute,
  120:Drift,121:Posterior,122:Variance,123:Compression,124:Experts,125:Online,
  126:StateMemory,127:Relative,128:Workers,129:Forecast,130:Selection,131:Train,132:Decision,
};
export function ModernLesson({id,n}:{id:number;n:number}){
  const Lesson=lessons[id];
  return <Lesson n={n}/>;
}
