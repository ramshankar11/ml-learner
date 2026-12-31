import { arrow, box, curve, dim, dot, gold, grid, label, lilac, mint, path, range, rect, rose, blue, segment, white } from './Stage';

const ink='#101d30';
function pixels(n:number){
  const input=n===5?[7,7,2,2]:n===4?[2,7,7,7]:[2,2,7,7];
  const active=n===4?0:n===5?1:n-1;
  return <>
    {label(170,18,'Brightness',blue)}
    {input.map((v,i)=><g key={i}>{rect(33+69*i,31,66,40,v===7?'#c4dbf0':grid)}
      {label(66+i*69,57,v,v===7?ink:white,18)}</g>)}
    {n>0&&<>
      {rect(29+69*active,27,143,86,'none',7,gold)}
      {[-1,1].map((v,i)=><g key={v}>
        {label(66+(active+i)*69,99,v>0?'× 1':'× −1',gold)}
        {arrow(66+(active+i)*69,117,101+active*69+(i?4:-4),146,gold)}
      </g>)}
      {range(3).map(i=>{
        const d=input[i+1]-input[i];
        return <g key={i}>{box(101+69*i,165,51,32,i<n?d:'?',d<0?rose:d>0?mint:blue,i<n)}</g>;
      })}
    </>}
    {!n&&<>{segment(205,85,273,85,gold,2)}{label(239,110,'Both bright',gold)}{label(170,163,'Which pixel starts the change?')}</>}
  </>;
}

function windows(n:number){
  const data=[1,4,2,3,5,n===5?9:0],x=(i:number)=>42+i*51;
  return <>
    {range(2).map(j=>{
      const cx=x(1+2*j),c=j?gold:mint;
      return <g key={j} opacity={!j||n>=2?1:.1}>
        {range(3).map(i=>{
          const a=i===1,hot=a&&n>j;
          return <g key={i}>{arrow(x(i+2*j),44,cx+(i-1)*12,84,hot?c:dim,hot?3:1,!hot)}</g>;
        })}
        {box(cx,101,55,30,n>j?4-j:'?',c)}
        {n>=3&&arrow(cx,120,144+(j?11:-11),153,j?dim:mint,j?1:3,!!j)}
      </g>;
    })}
    {data.map((v,i)=><g key={i}>
      {box(x(i),26,42,33,v,i===5?rose:blue,true,17)}
      {i===5&&n>=2&&<>{path('M279 53l35 27m0 -27l-35 27',rose)}{label(294,103,'unused',rose,13)}</>}
    </g>)}
    {n>=3&&box(144,171,62,30,4,mint)}
    {n>=4&&<>{rect(16,5,257,42,'none',5,gold)}{label(258,175,'5 possible inputs',gold,13)}</>}
  </>;
}

function recurrent(n:number){
  const input=n===4?[0,0,4]:[4,0,0];
  const states=n===4?[0,0,4]:[4,2,1];
  return <>
    {input.map((v,i)=>{
      const x=76+100*i,on=n>i;
      return <g key={i}>
        {box(x,25,44,30,v,v?gold:blue)}
        {arrow(x,45,x,92,on?gold:grid)}
        {box(x,112,55,34,on?states[i]:'?',mint,on,18)}
        {arrow(x-68,112,x-30,112,on?mint:grid)}
        {label(x-48,95,'× ½',on?mint:dim,13)}
        {on&&rect(x-27,139,states[i]*13.5,9,gold)}
      </g>;
    })}
    {label(170,180,['Same sum if reversed','Keep half, add four','The first input has aged once','Two halvings','The four arrives last'][n],white,15)}
  </>;
}

function cell(n:number){
  const closed=n>=4;
  return <>
    {box(41,47,58,33,8,mint)}
    {arrow(71,47,105,47,mint,4)}
    {box(136,47,60,34,n?'× ¾':'?',gold)}
    {label(136,18,'Retention',gold)}
    {arrow(166,47,241,47,n?mint:grid,n?3:1)}
    {n>=1&&label(199,36,6,mint,17)}
    {dot(255,47,grid,15)}{label(255,53,'+',white,18)}
    {box(41,133,58,33,'−1',rose)}
    {arrow(71,133,105,133,rose,4)}
    {box(136,133,60,34,n<2?'?':closed?'× 0':'× ½',gold)}
    {label(136,168,'Write',gold)}
    {path('M167 133 H255 V90',closed?grid:rose,2)}
    {arrow(255,90,255,63,closed?grid:rose)}
    {n>=2&&label(204,121,closed?'0':'−0.5',rose)}
    {arrow(270,47,286,47,mint)}
    {label(310,53,n<3?'?':closed?6:5.5,mint,18)}
    {n===5&&<>{arrow(307,64,307,114,blue)}
      {box(304,130,61,29,'tanh',blue)}
      {arrow(305,145,305,163,blue)}{label(283,184,'× o → h',blue)}</>}
  </>;
}

function gated(n:number){
  return <>
    {label(44,20,'Old state',mint)}{box(44,46,60,32,'0.8',mint)}
    {path('M76 46 H205',mint,2)}
    {arrow(205,46,249,46,mint,n===4?4:2)}
    {label(161,32,'Keep direct route',mint,13)}
    {arrow(44,63,44,83,blue)}
    {box(44,102,70,32,n?'r = ½':'r',blue)}
    {arrow(79,102,147,102,n?blue:grid)}
    {n>0&&label(113,93,'0.4',blue)}
    {label(182,69,'+ 0.2',gold)}{arrow(182,72,182,85,gold)}
    {box(182,102,68,31,'tanh',gold)}
    {arrow(216,102,263,102,n>=2?gold:grid)}{n>1&&label(240,122,'0.537',gold,13)}
    {arrow(264,102,264,65,n===4?grid:gold)}
    {box(282,46,66,32,n>=3?(n===4?'z = 0':'z = ¼'):'Mix',lilac)}
    {segment(50,162,292,162,dim,2)}
    {dot(50,162,gold,6)}{label(50,186,n>=2?'0.537':'?',gold)}
    {dot(292,162,mint,6)}{label(292,186,'0.8',mint)}
    {n>=3&&<>{dot(n===4?292:232,162,lilac,5)}{label(n===4?292:232,147,n===4?'0.8':'0.734',lilac)}</>}
  </>;
}

function skip(n:number){
  return <>
    {box(43,99,60,33,n>=2?'5.1':5,blue)}
    {path('M74 99 H89 V137 H128',gold)}
    {box(166,137,75,32,'× 0.02',gold)}
    {path('M204 137 H251 V116',gold)}
    {label(164,179,n>=2?'0.102   (change +0.002)':'0.1',gold)}
    {n>0&&<>
      {path('M89 99 V41 H251 V68',mint,3)}
      {arrow(251,68,251,83,mint)}
      {label(168,26,n>=3?'5.1   (change +0.1)':n===2?'Direct change?':'5 travels intact',mint)}
    </>}
    {dot(251,99,grid,15)}{label(251,105,n?'+':'→',white,18)}
    {arrow(266,99,288,99,blue)}
    {label(310,105,['0.1','5.1','?','5.202','5.202'][n],blue)}
    {n===4&&<>{arrow(200,73,104,73,rose)}{label(152,100,'Slope 1.02',rose)}</>}
  </>;
}

function decoder(n:number){
  return <>
    {[1,2,3].map((v,i)=><g key={i}>
      {box(34+54*i,20,42,27,'x'+v,blue)}
      {arrow(34+54*i,35,215,35,grid,1)}
    </g>)}
    {box(265,34,98,33,'Encoder',blue)}
    {arrow(265,51,265,68,blue)}
    {segment(8,69,265,69,blue,2)}
    {[100,80,40,10].map((v,i)=>{
      const x=12+84*i,active=i===0||n>=i+(i===3?1:0);
      return <g key={i} opacity={active?1:.06}>
        {i>0&&<>{arrow(x+29,69,x+29,84,blue)}{arrow(x-25,115,x-4,115,gold)}</>}
        {range(100).map(j=><g key={j}>{rect(x+j%10*5.7,91+Math.floor(j/10)*5.7,4.7,4.7,j<v&&active&&(i<2||n>=3)?i===3?gold:mint:grid,1)}</g>)}
        {label(x+28,169,['Start','A','A B','A B End'][i])}
        {label(x+28,191,n===2&&i===2||!active?'?':v,i===3?gold:mint)}
      </g>;
    })}
  </>;
}

function graph(n:number){
  const x=(i:number)=>43+i*84;
  return <>
    {[2,3,6,10].map((v,i)=><g key={i}>
      {label(x(i),18,['A','B','C','D'][i],i===3?gold:blue)}
      {i<3&&segment(x(i),43,x(i+1),43,grid,3)}
      {box(x(i),43,52,30,v,i===3?gold:blue)}
    </g>)}
    {n>0&&[0,1,2].map(i=><g key={i}>
      {arrow(x(i),60,x(1)+(i-1)*20,101,i===1?mint:blue,i===1?3:1.6)}
    </g>)}
    {n>0&&box(x(1),119,74,30,n===1?'Mean 4':3.5,mint)}
    {n>=3&&<>
      {[1,2,3].map(i=><g key={i}>{arrow(x(i),60,x(2)+(i-2)*20,101,i===3?gold:grid,i===3?3:1.5)}</g>)}
      {box(x(2),119,72,30,6.25,gold)}
      {label(290,101,'× ¼',gold)}
    </>}
    {n===4&&<>{arrow(x(2),135,x(1)+30,165,gold,3)}{label(226,163,'× ¼',gold)}
      {box(x(1),178,119,28,'D reaches B',gold)}</>}
    {n===0&&label(170,122,'B can read only A, B and C',blue)}
  </>;
}

function tokens(n:number){
  const fresh=n===4;
  return <>
    {(fresh?'baba':'ababc').split('').map((c,i)=><g key={i}>
      {box(43+i*63,33,49,35,c,c==='a'?blue:c==='b'?mint:gold,true,20)}
    </g>)}
    {n>=1&&(fresh?[1]:[0,2]).map(i=><g key={i}>
      {rect(12+i*63,10,125,46,'none',8,lilac)}
      {n>=2&&<>{arrow(43+i*63,61,66+i*63,91,lilac)}
        {arrow(106+i*63,61,83+i*63,91,lilac)}
        {box(75+i*63,112,101,33,'ab',lilac,true,18)}
        {n>=3&&label(75+i*63,157,'ID 4',lilac)}</>}
    </g>)}
    {n>=2&&(fresh?[0,3]:[4]).map(i=><g key={i}>
      {arrow(43+i*63,61,43+i*63,91,blue)}
      {box(43+i*63,112,46,33,fresh?i?'a':'b':'c',blue)}
      {n>=3&&label(43+i*63,157,'ID '+(fresh?i?1:2:3),blue)}
    </g>)}
    {n===1&&label(170,110,'The pair ab appears twice',lilac)}
    {n===0&&label(170,111,'Which neighbours repeat?')}
    {n>=2&&label(170,188,fresh?'Apply the same merges':'Five symbols, three positions')}
  </>;
}

function rotations(n:number){
  if(n>=5)return relativeAngle(n);
  const position=[0,1,4,4,8][n];
  return <>
    {[4,8].map((period,i)=>{
      const x=88+165*i,a=2*Math.PI*position/period;
      return <g key={period} opacity={i&&n<3?.16:1}>
        <circle cx={x} cy={88} r="60" stroke={grid} fill="none" strokeWidth="2"/>
        {range(period).map(j=><g key={j}>
          {dot(x+60*Math.cos(2*Math.PI*j/period),88-60*Math.sin(2*Math.PI*j/period),dim,3)}
        </g>)}
        {segment(x-60,88,x+60,88,grid)}{segment(x,28,x,148,grid)}
        {arrow(x,88,x+60,88,dim,1.5,true)}
        {arrow(x,88,x+60*Math.cos(a),88-60*Math.sin(a),i?gold:mint,4)}
        {label(x,171,period+' steps per turn',i?gold:mint)}
      </g>;
    })}
    {label(170,17,'Position '+position,white,15)}
    {label(170,192,n===0?'Start':n===1?'Quarter turn':n===3?'Only one arrow has returned':'Back at the start',blue,13)}
  </>;
}

function channels(n:number){
  return <>
    {label(170,18,'Query   [1, 0]',blue,16)}
    {['Key','Match','Value'].map((s,i)=><g key={i}>{label(57+i*112,52,s)}</g>)}
    {[2,0].map((score,i)=>{
      const y=85+67*i,c=i?gold:mint;
      return <g key={i}>
        {box(38,y,33,35,score,c,n>i,17)}{box(74,y,33,35,i?5:1,c,false,17)}
        {n>i&&<>{segment(62,y+10,86,y-10,rose,2)}{arrow(97,y,137,y,c)}
          {box(169,y,55,35,score,c,true,17)}</>}
        {segment(224,y-24,224,y+24,dim,1,true)}
        {box(281,y,69,36,n<3?'?':i?n===4?100:10:2,n===4&&i?rose:c,n>=3,18)}
      </g>;
    })}
  </>;
}

function mask(n:number){
  const blocked=n>=3;
  return <>
    {label(116,17,'Keys',dim)}{label(263,17,n<2?'Scores':'Mass',dim)}
    {['A','B','C'].map((s,i)=><g key={i}>
      {label(73+i*43,39,s,blue)}{label(23,72+i*46,s,i===1?gold:blue)}
      {range(3).map(j=>{
        const x=73+j*43,y=67+i*46,bad=j>i;
        const off=(blocked&&i===1||n===4)&&bad;
        const value=n===0?i===1&&j===2?'C':'?':n===4?off?'0':['1','½','⅓'][i]:
          i===1?off?'−∞':'0':'?';
        const paint=n===4&&!off||i===1&&!bad?mint:bad&&i===1?rose:dim;
        return <g key={j}>{box(x,y,39,39,value,paint,!off&&(i===1||n===4),16)}
          {off&&<>{segment(x-15,y-15,x+15,y+15,rose,1.5)}{segment(x-15,y+15,x+15,y-15,rose,1.5)}</>}
        </g>;
      })}
    </g>)}
    {n===0?<>{arrow(185,113,224,113,rose)}{label(265,95,'Target C',rose)}{label(265,134,'Visible!',rose)}</>:<>
      {range(3).map(i=>{
        const y=44+i*40,off=blocked&&i===2;
        return <g key={i}>{label(214,y+5,['A','B','C'][i],i===2?rose:mint)}
          {box(269,y,66,32,n===1?'0':off?'0':'1',i===2?rose:mint,!off,17)}</g>;
      })}
      {label(263,169,n<2?'Which vanish?':n===2?'Total 3':'Total 2',white)}
    </>}
    {label(114,197-6,n===4?'Shares per row':'Read the B row',gold,12)}
  </>;
}

function heads(n:number){
  const vals=n===4?[5,5]:[2,8];
  const x=(i:number)=>68+i*204;
  const positions=n===0?[170]:[84,256];
  return <>
    {vals.map((v,i)=><g key={i}>{box(x(i),24,65,33,v,i?gold:blue,true,18)}</g>)}
    {positions.map((cx,i)=>{
      const c=i?gold:blue;
      const shares=n===0?[.5,.5]:i?[.2,.8]:[.9,.1];
      return <g key={i} opacity={i&&n===1?.06:1}>
        {shares.map((a,j)=><g key={j}>
          {segment(x(j),42,cx+(j?12:-12),107,j?gold:blue,12*a)}
          {box((3*x(j)+cx+(j?12:-12))/4,58,36,21,a,j?gold:blue,true,12)}
        </g>)}
        {box(cx,122,100,32,n===0?'Blend 5':n===4?'Head '+(i+1)+' = 5':i?'Head 2 = 6.8':'Head 1 = 2.6',c,true,13)}
        {n>2&&<>{arrow(cx,140,170+(i?33:-33),162,c)}{label(i?266:68,170,i?'× −1':'× 1',c)}</>}
      </g>;
    })}
    {n>2?box(170,178,90,29,n===4?'0':'−4.2',lilac):label(170,179,n===0?'One view':'Independent match weights',dim)}
  </>;
}

function block(n:number){
  const a=n===4?8:6,mean=1+a/2;
  const x=(i:number)=>59+i*222;
  return <>
    {range(2).map(i=>{
      const v=i?a:2,c=i?gold:blue;
      return <g key={i}>
        {box(x(i),19,60,29,v,c)}
        {arrow(x(i),36,x(i),84,c,3)}
        {n>0&&<>
          {arrow(x(i)+(i?-31:31),19,170+(i?43:-43),43,c)}
          {arrow(170+(i?43:-43),64,x(i)+(i?-26:26),86,mint,2)}
        </>}
        {box(x(i),102,76,31,n<2?'?':v+mean,c)}
        {n>=3&&<>
          {arrow(x(i),119,x(i),153,c)}
          {path('M'+x(i)+' 119 h'+(i?-34:34)+' v22',lilac,1.7)}
          {label(i?216:124,139,'+ '+(v+mean)/2,lilac)}
          {arrow(x(i)+(i?-34:34),141,x(i)+(i?-12:12),154,lilac)}
          {box(x(i),172,76,30,1.5*(v+mean),c)}
        </>}
      </g>;
    })}
    {box(170,53,95,39,n?'Mean '+mean:'Mix?',mint)}
    {n>=3&&label(170,180,'Local only',dim,13)}
    {n<3&&label(170,153,n===0?'Can the six reach the left side?':n===1?'Two copies of the same mean':'Separate inputs still survive',mint)}
  </>;
}

function access(n:number){
  const rows=n===0?4:n===4?3:2,cols=n===1?2:4;
  const names=n<2?'ABCD':'xyz';
  const x=(i:number)=>141+i*48;
  return <>
    {label(211,19,n===0?'Source keys':n===1?'Prefix keys':'Source keys',blue)}
    {range(cols).map(i=><g key={i}>{label(x(i),42,'ABCD'[i],blue)}</g>)}
    {range(rows).map(i=><g key={i}>
      {label(62,71+i*35,(n<2?'Query ':'Reply ')+names[i],n<2?blue:gold)}
      {range(cols).map(j=>{
        const valid=n<1||n===1&&j<=i||n>=3;
        return <g key={j}>
          {rect(x(j)-20,53+i*35,40,27,valid?n===4&&i===2?gold:'#245053':grid)}
          {valid?dot(x(j),66+i*35,n===4&&i===2?ink:mint,4):label(x(j),71+i*35,n===2?'?':'×',dim)}
        </g>;
      })}
    </g>)}
    {n>0&&label(170,185,['','One direction only','Which source keys are legal?','Each reply can see every source','One extra query, four extra scores'][n],n===4?gold:white)}
  </>;
}

function attentionCost(n:number){
  const starts=[[0,0],[0,3],[3,0],[3,3]];
  return <>
    {starts.map(([x,y],i)=><g key={i} opacity={i===0||n>=i?1:.11}>
      {range(9).map(j=><g key={j}>{rect(35+24*(x+j%3),26+24*(y+Math.floor(j/3)),22,22,[mint,blue,gold,lilac][i],3)}</g>)}
    </g>)}
    {label(71,17,'Old',mint)}{label(143,17,'New',gold)}
    {label(16,64,'Old',mint,12)}{label(16,136,'New',blue,12)}
    {label(107,189,'Queries × keys',dim)}
    {n<4?<>{label(260,38,'Score blocks')}
      {['Old × old','New × old','Old × new','New × new'].map((s,i)=><g key={i} opacity={i<=n?1:.24}>
        {label(260,63+i*26,s,[mint,blue,gold,lilac][i])}</g>)}
      {label(260,181,9*(n+1)+' scores',white,16)}
    </>:<>
      {label(259,41,'One shared')}
      {label(259,60,'projection')}
      {range(16).map(i=><g key={i}>{rect(222+19*(i%4),76+19*Math.floor(i/4),16,16,blue,2)}</g>)}
      {label(259,178,'Same weights',blue)}
    </>}
  </>;
}

function tree(n:number){
  return <>
    {dot(35,97,dim,8)}
    {[60,40].map((v,i)=>{
      const y=52+i*92,c=i?gold:blue,open=n>=i+1;
      return <g key={i}>
        {segment(37,97,117,y,c,v/6)}
        {box(118,y,60,32,(i?'B ':'A ')+v,c)}
        {range(2).map(j=>{
          const yy=y+(j?21:-21),amount=i?j?4:36:30;
          const active=open&&!(i&&j&&n<3);
          return <g key={j} opacity={active?1:.17}>
            {segment(149,y,243,yy,c,amount/5)}
            {box(276,yy,77,30,(i?'B':'A')+(j?'B ':'A ')+(active?amount:'?'),n===4&&!j?mint:c,n!==4||!j)}
          </g>;
        })}
      </g>;
    })}
    <g opacity={n===4?1:0}>{path('M315 31 H326 V123 H315',mint,2)}{label(253,98,'Ends in A',mint,13)}</g>
    {label(68,189,'Per 100 pairs',dim)}
  </>;
}

function bottleneck(n:number){
  const x=(t:number)=>26+42*t,y=(t:number)=>166-22*t;
  return <>
    {segment(26,15,26,166,dim)}{segment(26,166,177,166,dim)}
    {segment(x(0),y(0),x(3.4),y(6.8),grid,2)}
    {[1,2,3].map(v=><g key={v}>
      {dot(x(v),y(2*v),blue,6)}
      {label(x(v)-15,y(2*v)-10,'('+v+', '+2*v+')',blue,12)}
    </g>)}
    {n>0&&<>
      {label(253,26,'Keep x',mint)}
      {arrow(129,84,224,89,mint)}
      {box(253,89,55,32,'2',mint)}
      {n>=2&&<>{dot(x(2),y(6),gold,6)}{label(83,33,'(2, 6)',gold,12)}
        {arrow(119,31,224,81,gold)}</>}
      {arrow(253,108,253,136,mint)}
      {box(253,157,109,33,n===2?'?':n===4?'(2, 5)':'(2, 4)',mint)}
    </>}
    {n>=3&&<>
      {segment(x(2),y(6),x(2),y(4),rose,3)}
      {dot(x(2),y(n===4?5:4),mint,6)}
      {label(99,187,n===4?'Split the error':'Gap of 2',rose)}
    </>}
    {n===0&&label(255,87,'One pattern',mint)}
  </>;
}

function cloud(n:number){
  if(n>=5)return prior(n);
  const mean=n>=2?3:2,sd=n>=3?1:.5,x=(v:number)=>20+60*v;
  return <>
    {segment(20,143,320,143,dim)}
    {curve(x,t=>143-50/sd*Math.exp(-.5*((t-mean)/sd)**2),0,5,blue)}
    {range(6).map(t=><g key={t}>{label(x(t),165,t,dim)}</g>)}
    {segment(x(mean),143,x(mean),33,blue,2,true)}
    {label(x(mean),21,'Centre '+mean,blue)}
    {n===0&&<>
      {segment(x(mean),115,x(mean+sd),115,mint,3)}
      {label(232,112,'Spread 0.5',mint)}
    </>}
    {n>=1&&<>
      {arrow(x(mean),121,x(mean-sd),121,gold)}
      {dot(x(mean-sd),143,gold,6)}
      {label(x(mean-sd)-33,110,'z = '+(mean-sd),gold)}
    </>}
    {n===4&&<>
      {arrow(x(mean),121,x(mean+sd),121,mint)}
      {dot(x(mean+sd),143,mint,6)}
      {label(x(mean+sd)+20,110,'+1',mint)}
    </>}
    {label(170,190,n===0?'Possible codes':n===4?'Opposite draws, opposite effects':'Keep the random draw at −1',white)}
  </>;
}

function game(n:number){
  const left=[2,2,6,6,9][n];
  return <>
    {label(112,16,'10 real',mint)}{label(225,16,'10 generated',gold)}
    {[0,1].map(i=>{
      const real=i?4:6,fake=i?10-left:left,x=i?182:12;
      return <g key={i}>
        {rect(x,27,145,132,'none',10,grid)}
        {label(x+72,47,i?'Right':'Left',blue)}
        {range(10).map(j=><g key={j}>
          {dot(x+24+j%5*24,66+Math.floor(j/5)*18,j<real?mint:grid,7)}
          {dot(x+24+j%5*24,113+Math.floor(j/5)*18,j<fake?gold:grid,7)}
        </g>)}
        {label(x+72,183,n===0||i&&n<3?'?':real+' of '+(real+fake)+' real',mint)}
      </g>;
    })}
  </>;
}

function mixing(n:number){
  const a=n===4?.36:n===0?1:.64,signal=Math.sqrt(a),noise=Math.sqrt(1-a);
  const x=26+126*signal,y=159-126*noise;
  return <>
    {segment(26,159,161,159,dim)}{segment(26,159,26,19,dim)}
    {path('M26 33 A126 126 0 0 1 152 159',grid,1.5,'none',true)}
    {segment(26,159,x,159,mint,4)}
    {n>=2&&segment(x,159,x,y,n===2?dim:gold,3,n===2)}
    {n>=3&&arrow(26,159,x,y,white)}
    {dot(x,n>=3?y:159,mint,5)}
    {label(87,183,'Signal '+signal,mint)}
    {label(68,18,n>=3?'Noise '+noise:'Noise',gold)}
    {label(251,30,'Variance',white)}
    {rect(201,48,100,100,'none',0,grid)}
    {rect(201,48,100,100*a,mint,0)}
    {label(251,54+50*a,Math.round(100*a)+'%',ink,16)}
    {n>=2&&<>{rect(201,48+100*a,100,100*(1-a),n===2?grid:gold,0)}
      {label(251,54+50*(1+a),Math.round(100*(1-a))+'%',n===2?gold:ink,16)}</>}
    {label(251,182,n<2?'From signal':n===2?'Still to fill':'Total 100%',blue)}
  </>;
}

function undo(n:number){
  const x=(v:number)=>25+83*v;
  if(n===4)return <>
    {label(170,21,'Clean error per unit noise error',white)}
    {segment(39,158,311,158,dim)}{segment(39,158,39,30,dim)}
    {curve(t=>39+272*t,t=>158-24*Math.sqrt((1-t)/t),.04,1,gold)}
    {[.1,.64].map(a=><g key={a}>
      {dot(39+272*a,158-24*Math.sqrt((1-a)/a),mint,5)}
      {label(74+272*a,149-24*Math.sqrt((1-a)/a),a===.1?'3':'0.75',mint)}
      {label(39+272*a,177,a,dim)}
    </g>)}
    {label(172,194,'Signal fraction',blue,13)}
  </>;
  const failed=n===3;
  return <>
    {label(162,19,n===0?'How the data became noisy':'Retrace the two changes',white)}
    {[3,2.4,1.8].map((v,i)=>{
      const y=49+52*i,estimate=failed?[2.25,1.8,1.8][i]:v;
      return <g key={i}>
        {segment(16,y,304,y,grid)}
        {label(19,y-9,['Clean','Scaled','Observed'][i],dim,14,'start')}
        {dot(x(v),y,mint,5)}
        {label(x(v)+23,y+5,v,mint)}
        {failed&&i<2&&<>{dot(x(estimate),y,rose,5)}{label(x(estimate)-25,y+5,estimate,rose)}</>}
        {i<2&&n===0&&arrow(x(v)-5,y+7,x(v-.6)+5,y+45,i?gold:blue)}
        {i<2&&n>=2-i&&arrow(x(failed?1.8:v-.6),y+45,x(estimate),y+7,failed?rose:gold)}
      </g>;
    })}
    {label(170,187,['Shrink, then add noise','Undo noise','Undo scaling','Estimated path in pink'][n],failed?rose:gold)}
  </>;
}

function motion(n:number){
  if(n===5)return smallerSteps();
  const x=(t:number)=>35+270*t;
  return <>
    {segment(x(0),103,x(1),103,grid,3)}
    {range(5).map(i=><g key={i}>
      {dot(x(i/4),103,i===4?mint:i===0?gold:dim,i%4===0?7:3)}
      {label(x(i/4),134,2+i*1.5,i%4?white:gold)}
      {label(x(i/4),162,'t='+i/4,dim,12)}
    </g>)}
    {n>0&&<>
      {dot(x(n/4),103,blue,6)}
      {arrow(x((n-1)/4),76,x(n/4),76,blue,3)}
      {label(x((n-.5)/4),62,'+1.5',blue)}
    </>}
    {n>=2&&<>{arrow(x(0),22,x(1),22,mint,2)}{label(170,45,'6 per time unit',mint)}</>}
    {label(170,190,n===0?'Noise to data':n<3?'Known training path':'Follow the predicted velocity')}
  </>;
}

function contrast(n:number){
  const separated=n>=3;
  return <>
    {segment(28,147,171,147,grid)}{segment(45,22,45,165,grid)}
    {path('M45 42 A105 105 0 0 1 150 147',grid,2,'none',true)}
    {arrow(45,147,150,147,blue,9)}
    {arrow(45,147,150,147,mint,6)}
    {arrow(45,147,separated?45:150,separated?42:147,gold,3)}
    {label(109,173,'Image + match',mint)}
    {label(separated?57:106,separated?29:124,'Rival',gold)}
    {n===0?label(248,92,'All overlap'):<>
      {label(251,39,n===1?'Dot products':'Shares')}
      {label(251,75,'True   '+(n===1?'1':separated?'0.731':'0.5'),mint)}
      {label(251,106,'Rival   '+(n===1?'1':separated?'0.269':'0.5'),gold)}
      {n>=2&&<>
        {rect(191,128,120,16,gold,1)}
        {rect(191,128,separated?87.72:60,16,mint,1)}
      </>}
      {n===4&&label(251,176,'Loss 0.313',white)}
    </>}
  </>;
}

function delay(n:number){
  const gamma=n===2?.5:n===3?.25:1/3;
  if(n>=2){
    const unit=32,left=48,later=6*gamma;
    return <>
      {label(170,20,'How much counts today?',white)}
      {label(24,58,'A',mint,16)}
      {rect(left,39,4*unit,28,mint)}
      {label(left+2*unit,58,'4 now',ink)}
      {segment(left+4*unit,67,left+4*unit,139,mint,2,true)}
      {label(24,115,'B',gold,16)}
      {rect(left,96,2*unit,28,gold)}
      {label(left+unit,115,'2 now',ink)}
      {rect(left+2*unit,96,6*unit,28,'none',4,blue)}
      {rect(left+2*unit,96,later*unit,28,blue)}
      {label(left+(2+later/2)*unit,115,later,ink)}
      {arrow(left+8*unit,139,left+(2+later)*unit,139,blue)}
      {label(208,158,'6 later × '+(n===4?'⅓':gamma),blue,13)}
      {label(170,185,'B counts for '+(2+later)+(n===4?'  ·  tie':n===2?'  ·  B wins':'  ·  A wins'),gold)}
    </>;
  }
  return <>
    {box(37,94,62,33,'State',blue)}
    {arrow(54,76,113,42,mint)}
    {arrow(54,112,113,144,gold)}
    {label(72,48,'A',mint)}{label(72,144,'B',gold)}
    {box(145,36,59,33,'+4',mint)}
    {box(145,151,59,33,'+2',gold)}
    {label(229,42,'End',mint,16)}
    {arrow(177,151,252,151,gold)}
    {box(285,151,60,33,n?'+6':'?',gold)}
    {label(214,121,n?'One step later':'Next?',gold)}
  </>;
}

function bellman(n:number){
  return <>
    {box(48,90,76,35,n>=3?'V = 5':'V = ?',mint)}
    {[4,12].map((v,i)=>{
      const y=31+118*i,c=i?gold:blue;
      return <g key={i}>
        {arrow(87,90,243,y,c,n?i?2:6:2)}
        {box(284,y,76,36,'V = '+v,c)}
        {n>0&&label(172,y+4,i?'25%':'75%',c)}
        {n>=2&&range(i?1:3).map(j=><g key={j}>
          {box(215+(i?3:j)*34,90,30,27,v,c,true,13)}
        </g>)}
      </g>;
    })}
    {n>=2&&label(168,95,'Mean 6',white,13)}
    {n>=3&&<>{label(44,48,'+2 now',mint)}{arrow(138,90,92,90,mint,2)}{label(110,116,'× ½',mint)}</>}
    {n===4&&label(168,187,'One step plus the expected future',white)}
  </>;
}

function explore(n:number){
  const next=n>=3?(n===3?2:2.75):1;
  const x=(v:number)=>27+56*v;
  return <>
    {box(64,32,90,33,'A     2',blue)}
    {box(64,94,90,33,'B     '+next,gold)}
    {n>0&&<>
      {arrow(111,94,173,64,gold)}
      {label(142,57,'+2',gold)}
      {dot(184,59,gold,6)}
      {[4,6].map((v,i)=><g key={i}>
        {arrow(191,59,257,30+i*63,i?mint:dim,i?3:1.5)}
        {box(289,30+i*63,57,35,v,i?mint:dim)}
      </g>)}
    </>}
    {n>=2?<>
      {segment(x(0),152,x(5),152,dim,2)}
      {range(6).map(i=><g key={i}>{label(x(i),181,i,dim)}</g>)}
      {dot(x(5),152,mint,6)}
      {label(x(5)-8,136,'Target',mint)}
      {n>=3&&arrow(x(n===3?1:2),152,x(next),152,gold,3)}
      {dot(x(next),152,gold,6)}
      {label(x(next),137,'Q for B',gold)}
    </>:label(170,164,n?'Explore the lower choice':'Which action would we choose?',white)}
  </>;
}

function reinforce(n:number){
  if(n>=5)return baseline(n);
  // Illustrate one gradient step of size 0.4 on the binary logit.
  const slope=n===3?-.8:n===4?.8:0;
  const p=1/(1+Math.exp(-(Math.log(.6/.4)-.4*slope)));
  return <>
    {label(170,17,n<3?'Action probabilities':'Effect of a score update',dim)}
    {rect(20,30,300,31,blue,4)}
    {rect(20,30,p*300,31,gold,4)}
    {label(88,51,n>=3?n===4?'A shrinks':'A grows':'A   60%',ink)}
    {label(269,51,n>=3?'B':'B   40%',ink)}
    {n>0?<>
      {arrow(96,64,96,88,gold)}
      {box(96,106,135,33,n===4?'A earned 3':'A earned 7',gold)}
      {box(248,106,125,33,'Expected 5',dim)}
      {segment(56,160,284,160,dim,2)}
      {segment(170,147,170,168,dim,2)}
      {label(170,189,'Baseline',dim,13)}
      {n>=2&&<>
        {arrow(170,160,n===4?78:262,160,n===4?rose:mint,4)}
        {label(n===4?72:262,149,n===4?'−2':'+2',n===4?rose:mint,16)}
      </>}
    </>:label(170,115,'A continuous score, a discrete draw',white)}
  </>;
}

function ppo(n:number){
  if(n>=5)return negativeClip(n);
  const x=(r:number)=>40+166*r,y=(r:number)=>157-72*r,r=n<2?1:n===2?1.2:1.5;
  if(!n)return <>
    {segment(23,100,313,100,dim,2)}
    {range(11).map(i=><g key={i}>{label(23+i*29,125,i,dim,12)}</g>)}
    {dot(168,100,blue,7)}{dot(255,100,gold,7)}
    {arrow(168,83,255,83,mint,3)}
    {label(157,61,'Expected 5',blue)}{label(263,61,'Actual 8',gold)}
    {label(170,163,'Advantage +3',mint,17)}
  </>;
  return <>
    {segment(40,157,322,157,dim)}
    {segment(40,157,40,20,dim)}
    {segment(40,157,x(1.7),y(1.7),gold,2.5,n>=2)}
    {n>=2&&<>
      {path('M40 157 L'+x(1.2)+' '+y(1.2)+' H322',mint,3)}
      {segment(x(1.2),y(1.2),x(1.2),157,mint,1.5,true)}
      {label(20,y(1.2)+5,'3.6',mint,13)}
    </>}
    {label(121,20,'Objective for A = 3',white)}
    {segment(x(r),157,x(r),y(r),dim,1.5,true)}
    {dot(x(r),y(r),gold,5)}
    {n>=3&&<>{label(278,29,'4.5',gold)}{dot(x(r),y(1.2),mint,5)}</>}
    {n===4&&label(279,96,'Flat here',mint)}
    {[0,1,1.2,1.5].map(i=><g key={i}>{label(x(i),176,i,dim,13)}</g>)}
    {label(113,193,'Probability ratio',dim,12)}
  </>;
}

function imitation(n:number){
  return <>
    {label(170,17,'Demonstrated route',blue)}
    {[100,90,81,72.9].map((count,i)=>{
      const x=39+87*i,known=i<=n;
      return <g key={i}>
        {i>0&&arrow(x-57,58,x-32,58,known?mint:grid,known?count*.044:2)}
        {box(x,58,60,36,known?i===3?'≈ 73':count:'s'+(i+1),mint)}
        {i<3&&n>i&&<>
          {arrow(x,78,x+26,120,rose,2,true)}
          {box(x+26,137,64,27,['10','9','≈ 8'][i]+' out',rose,true,13)}
        </>}
      </g>;
    })}
    {n===4&&<>{path('M68 121 Q115 69 210 112 L277 112',gold,1.8,'none',true)}
      {label(303,117,'?',gold,19)}</>}
    {label(170,181,n===4?'Unrecorded outcome':n===0?'One hundred runs':'New states off the route',n===4?gold:dim)}
  </>;
}

function returns(n:number){
  return <>
    {[0,0,8].map((v,i)=>{
      const x=54+116*i,seen=i+n>=3;
      return <g key={i}>
        {label(x,18,'Step '+(i+1),dim)}
        {box(x,47,73,32,'Earn '+v,blue)}
        {i<2&&arrow(x+38,47,x+77,47,blue)}
        {seen&&<>{arrow(x,65,x,106,mint)}
          {box(x,124,68,34,[2,4,8][i],mint,true,18)}
          {i!==2&&<>{arrow(x+81,124,x+36,124,gold,2.5)}
            {label(x+58,111,'× ½',gold,13)}</>}
          {n===4&&label(x,174,['¼ of 8','½ of 8','All 8'][i],mint)}
        </>}
      </g>;
    })}
    {n===0&&label(170,134,'Which action earned the ending?',white)}
    {n>=1&&n<4&&label(170,176,'Returns travel back',mint)}
  </>;
}

const neural:Record<number,(n:number)=>React.JSX.Element>={
  71:pixels,72:windows,73:recurrent,74:cell,75:gated,76:skip,
  77:decoder,78:graph,79:tokens,80:rotations,81:channels,
  83:mask,84:heads,85:block,86:access,87:attentionCost,
  88:tree,89:bottleneck,90:cloud,91:game,92:mixing,93:undo,
  94:motion,95:contrast,96:delay,97:bellman,98:explore,
  99:reinforce,100:ppo,101:imitation,102:returns,
};
export function NeuralLesson({id,n}:{id:number;n:number}) {
  return neural[id](n);
}

function relativeAngle(n:number){

  const a=n===5?[1,0]:[0,1],b=n===5?[0,1]:n===6?[-1,0]:[0,-1];
  return <>
    <circle cx="99" cy="99" r="76" fill="none" stroke={grid} strokeWidth="2"/>
    {segment(15,99,184,99,grid)}
    {segment(99,16,99,184,grid)}
    {arrow(99,99,99+76*a[0],99-76*a[1],blue,4)}
    {arrow(99,99,99+76*b[0],99-76*b[1],gold,4)}
    {path(n===5?'M125 99 A26 26 0 0 0 99 73':n===6?'M99 73 A26 26 0 0 0 73 99':'M99 73 A26 26 0 0 0 99 125',mint,2)}
    {label(255,40,'Query   ['+a.join(', ')+']',blue)}
    {label(255,74,'Key   ['+b.join(', ')+']',gold)}
    {label(255,120,n===7?'180° apart':'90° apart',mint,17)}
    {label(255,156,n===7?'Match −1':'Match 0',white)}
  </>;
}

function prior(n:number){
  const x=(t:number)=>142+30*t;
  const mean=n===5?3:n===6?1:0;
  const density=(m:number)=>(t:number)=>143-89*Math.exp(-.5*((t-m)**2));
  return <>
    {label(80,21,'Prior',gold)}
    {label(240,21,'Encoder',mint)}
    {segment(22,143,322,143,dim)}
    {[-3,-2,-1,0,1,2,3,4,5].map(i=><g key={i}>{label(x(i),161,i,dim,13)}</g>)}
    {curve(x,density(0),-4,6,gold,5)}
    {curve(x,density(mean),-4,6,mint,2.4)}
    {mean>0&&arrow(x(0),37,x(mean),37,blue)}
    {label(170,187,n===5?'Most codes land in different regions':n===6?'More shared ground':'No information about the input',white,14)}
  </>;
}

function smallerSteps(){
  const x=(v:number)=>34+(v-2)*87;
  return <>
    {label(170,23,'One half step at speed 6',blue)}
    {arrow(x(2),40,x(5),40,blue,4)}
    {segment(x(2),92,x(5),92,dim)}
    {[2,3.5,4.5,5].map(v=><g key={v}>
      {label(x(v),80,v)}
      {segment(x(v),88,x(v),96,dim)}
    </g>)}
    {arrow(x(2),119,x(3.5),119,mint,4)}
    {arrow(x(3.5),119,x(4.5),119,gold,4)}
    {label(98,145,'Speed 6',mint)}
    {label(211,145,'Speed 4',gold)}
    {label(170,182,'Two quarter steps')}
  </>;
}

function baseline(n:number){
  const mult=n===6?5:1;
  return <>
    {label(170,22,n===5?'Transfer a tenth from B to A':'Scale each change by baseline 5')}
    {rect(21,41,298,30,blue,3)}{rect(21,41,178,30,gold,3)}
    {rect(199,41,30,30,lilac,0)}
    {label(98,61,'A',ink)}{label(272,61,'B',ink)}
    {arrow(199,79,229,79,lilac)}
    {segment(170,95,170,166,dim)}
    {arrow(170,113,170+23*mult,113,gold,4)}
    {arrow(170,148,170-23*mult,148,blue,4)}
    {label(112,118,'A  +'+(.1*mult),gold)}
    {label(232,153,'B  −'+(.1*mult),blue)}
    {label(170,188,'Sum of changes = 0')}
  </>;
}

function negativeClip(n:number){
  const x=(r:number)=>40+166*r,y=(r:number)=>32+72*r,r=n===5?1.5:.6;
  return <>
    {label(170,18,'Objective for A = −3',white)}
    {segment(40,32,322,32,dim)}
    {segment(40,32,40,158,dim)}
    {segment(40,32,x(1.7),y(1.7),gold,2.5,true)}
    {path('M40 '+y(.8)+' H'+x(.8)+' L'+x(1.7)+' '+y(1.7),mint,3)}
    {segment(x(.8),32,x(.8),y(.8),mint,1,true)}
    {segment(x(r),32,x(r),y(Math.max(.8,r)),dim,1,true)}
    {dot(x(r),y(r),gold,5)}
    {dot(x(r),y(Math.max(.8,r)),mint,5)}
    {label(20,y(.8)+4,'−2.4',mint,12)}
    {label(73,111,'Flat here',mint,13)}
    {label(253,70,n===5?'Penalty −4.5':'Lower edge 0.8',white,13)}
    {[0,.6,.8,1.5].map(i=><g key={i}>{label(x(i),176,i,dim,13)}</g>)}
    {label(113,193,'Probability ratio',dim,12)}
  </>;
}
