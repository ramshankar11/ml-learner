import { plan, bars, shares, tiles, flow, dense, vectors, plot, graph, gridOf, cue, study, type Plan } from './instruments';
import { range, rect, label, blue, rose, mint, gold, grid, dim, white, dot, segment } from '../Stage';
const slopes=tiles('Compare each token with its target',['Probability',.25,.75],['Target',1,0],['Slope',-.75,.75]);
const four=study('Keep the joint probability fixed',4,n=><>
  {range(2).map(i=><g key={i}>
    {rect(19+165*i,45,136,136,'#162c41',0,dim)}
    {range(8).map(j=><g key={j}>{segment(19+165*i+17*j,45,19+165*i+17*j,181,grid)}</g>)}
  </g>)}
  {rect(19,45,68,n===0?136:17,blue,0)}
  {label(87,142,n===0?'½': '½ × ⅛',white)}
  {n>=2&&<>{rect(184,45,34,34,gold,0)}{label(252,142,'¼ × ¼',white)}</>}
  {n===3&&range(3).map(i=><g key={i}>{rect(218+i*34,45,34,34,'none',0,gold)}</g>)}
</>);
const prompt=tiles('Ignore losses, keep the context',['Role','Ask','Ask','Reply','Reply'],['Cost',8,7,1,3],['Mask',0,0,1,1],['Count',0,0,1,3]);
const lowRank=flow('Two coordinates share one direction',['Input',3,1],['Subtract',2],['Expand',4,2],['Add','Wx + Δ']);
const kl=shares('A gains the share B gives up',['Reference',.5,.5],['New',.75,.25]);
const quant=tiles('Finer spacing vs larger range',['Original',.34,.6,1.2],['Step 0.1',.3,.6,.7],['Step 0.2',.4,.6,1.2]);
const pipeline=flow('Find the first difference',['Prompt','text'],['Encode','IDs'],['Model','scores'],['Choose','token']);
const tool=flow('A proposed call is still a request',['Input','4, 7, 10'],['Check','3 values'],['Mean','21 / 3'],['Verify',7]);
const imageText=(text:number)=>study('Each query meets every key',4,n=>{
  const s=143/(16+text),w=s*16,t=s*text;
  return <>
    {rect(17,38,143,143,'#11283d',0,dim)}
    {rect(17,38,w,w,blue,0)}
    {n>=1&&rect(17+w,38,t,w,gold,0)}
    {n>=2&&rect(17,38+w,w,t,mint,0)}
    {n>=3&&rect(17+w,38+w,t,t,rose,0)}
    {['Image × image','Image × text','Text × image','Text × text'].map((v,i)=><g key={i} opacity={i<=n?1:.36}>
      {label(232,54+i*37,v,[blue,gold,mint,rose][i],13)}
      {label(310,54+i*37,i<=n?[256,16*text,16*text,text*text][i]:'?',white)}
    </g>)}
  </>;
});
const perplexity=study('Two token chances, one area',3,n=>{
  const side=136*Math.sqrt(1/8);
  return <>
    {rect(18,37,136,136,'#142b40',0,dim)}
    {rect(18,37,34,68,blue,0)}
    {label(86,137,'¼ × ½',white)}
    {label(86,158,'Area ⅛',blue)}
    {n>0&&<>
      {rect(184,37,136,136,'#142b40',0,dim)}
      {rect(184,37,side,side,gold,0)}
      {label(252,113,'Same area',white)}
      {label(252,136,'Side ≈ 0.354',gold)}
    </>}
    {n===2&&<>
      {rect(184+side,37,side,side,'none',0,gold)}
      {rect(184+2*side,37,136-2*side,side,'none',0,mint)}
      {label(252,158,'≈ 2.83 across',mint)}
    </>}
  </>;
});
const patches=gridOf('Count patches',4,4,4,16);
const joint=imageText(8);
const joinImage=study('From pixels to pairs of positions',4,n=>{
  if(n<2)return patches.render(n);
  if(n===2)return <>
    {range(24).map(i=><g key={i}>
      {rect(15+(i%8)*39,42+Math.floor(i/8)*37,35,31,i<16?blue:gold,3)}
    </g>)}
    {label(99,178,'16 image',blue)}{label(237,178,'8 text',gold)}
  </>;
  return joint.render(3);
});
const timeline=study('Where does the forecast first go wrong?',4,n=>{
  const y=(v:number)=>164-10*v;
  return <>
    {segment(16,164,318,164,dim)}
    <polyline points="32,124 106,94 180,74" fill="none" stroke={blue} strokeWidth="3"/>
    {[4,7,9].map((v,i)=><g key={i}>
      {dot(32+74*i,y(v),blue,5)}{label(32+74*i,y(v)-12,v,blue)}
    </g>)}
    {label(105,185,'Past',dim)}{label(254,185,'Next',gold)}
    {n>0&&<>
      {segment(180,74,254,74,gold,2,true)}{dot(254,74,gold,5)}
      {label(256,96,'Forecast 9',gold)}
    </>}
    {n>1&&<>{dot(254,44,mint,5)}{label(194,47,'Actual 12',mint)}</>}
    {n===3&&<>
      {segment(254,44,254,74,rose,3)}{label(290,63,'Gap 3',rose)}
    </>}
  </>;
});
const backToScores=study('One mixture, two routes for the slope',4,n=>{
  const left=n===3?.4:.5;
  const edge=22+296*left;
  return <>
    {label(95,49,'Value 1',blue)}{label(247,49,'Value 3',gold)}
    {rect(22,60,296*left,28,blue,2)}{rect(edge,60,296*(1-left),28,gold,2)}
    {label(76,79,n===3?'Less':'½','#132336')}
    {label(239,79,n===3?'More':'½','#132336')}
    {segment(22,115,318,115,dim,2)}
    {dot(318-left*296,115,mint,6)}
    {label(22,137,'1',dim)}{label(170,137,n===3?'h increases':'h = 2',mint)}
    {label(318,137,'3',dim)}
    {label(170,175,['Each receives −0.0802 × ½','Share slopes are +¼ and −¼','First score slope = +0.0401','Less of 1 moves h towards 3'][n],white,14)}
  </>;
});
const learnReply=study('Carry the signal from attention to loss',8,n=>{
  if(n===0)return shares('Mix',['Weights',.1192,.8808]).render(0);
  if(n===1)return bars('Mix',['Residual',1],['Mix',-.1192,.8808],['Hidden',1,-.1192,.8808]).render(2);
  if(n<6)return tiles('Two output paths',['Token','A','B'],['Score ∇',-.5,.5],['× 1.7616',-.8808,.8808],['New W',.08808,-.08808],['Scores',.155,-.155]).render(n-1);
  return <>
    {label(170,46,'Probability of A',mint)}
    {rect(20,58,300,28,gold,3)}
    {rect(20,58,300*.577,28,blue,3)}
    {label(105,78,'A  57.7%','#0c1f33')}{label(256,78,'B  42.3%','#0c1f33')}
    {segment(170,53,170,95,white,1.5,true)}
    {label(170,113,'Started at 50%',dim)}
    {n===7&&<>
      {label(49,143,'Before',dim)}{rect(87,130,180,16,dim,3)}{label(299,143,'0.693',white)}
      {label(49,174,'Loss',mint)}{rect(87,161,180*.55/.693,16,mint,3)}{label(299,174,'0.550',mint)}
    </>}
  </>;
});
const outcomes=study('How unusual are nine or more wins?',4,n=><>
  {range(12).map(i=><g key={i}>
    {rect(15+i*26,42,23,26,[1,5,8].includes(i)?rose:blue,3)}
    {label(26+i*26,60,[1,5,8].includes(i)?'L':'W','#102438',13)}
  </g>)}
  {label(170,92,n===0?'Example with three losses':n===1?'12 × 11 × 10 ordered picks':'220 distinct sets of three losses',white)}
  {n===1&&[1,5,8].map((i,k)=><g key={i}>{label(26+i*26,35,k+1,rose,12)}</g>)}
  {n===2&&<>
    {segment(65,100,275,100,gold,1)}
    {label(170,124,'These pick the same three positions',gold,13)}
    {label(170,152,'2, 6, 9     6, 9, 2     9, 2, 6',mint)}
    {label(170,177,'2, 9, 6     6, 2, 9     9, 6, 2',mint)}
  </>}
  {n===3&&<>
    {rect(24,113,292,21,'#294158',2)}
    {rect(24,113,292*220/4096,21,blue,1)}
    {rect(24+292*220/4096,113,292*79/4096,21,gold,1)}
    {label(170,157,'Exactly 9 wins  220   •   More  79',white)}
    {label(170,181,'299 of 4,096 sequences',mint)}
  </>}
</>);
const workers=study('Who gets an equal vote?',4,n=><>
  {range(8).map(i=>{
    const c=i<2?blue:gold,x=27+41*i;
    return <g key={i} opacity={n>0||i<2?1:.15}>
      {rect(x-13,i<2?91:39,26,i<2?13:65,c,2)}
      {label(x,123,i<2?1:5,c)}
    </g>;
  })}
  {n>=2&&<>
    {segment(8,n===2?52:65,329,n===2?52:65,white,2,true)}
    {range(8).map(i=><g key={i}>
      {rect(11+i*41,132,31,14,i<2?blue:gold,2)}
    </g>)}
    {n===3&&<>{rect(11,132,159,14,blue,2)}{rect(170,132,159,14,gold,2)}</>}
  </>}
  {label(170,176,['Blue total = 2','Gold total = 30','Each row counts once → 4','Each group counts once → 3'][n],mint)}
</>);
const ratios=study('How the two replies change',5,n=><>
  {[0,1].map(i=>{
    const x=28+i*159;
    return <g key={i} opacity={n>=i?1:.22}>
      {label(x+62,47,i?'Rejected':'Chosen',white)}
      {rect(x,59,i?120:60,23,blue,3)}
      {rect(x,86,i?60:120,23,gold,3)}
      {label(x+27,75,i?'0.4':'0.2','#122035',13)}
      {label(x+27,102,i?'0.2':'0.4','#122035',13)}
      {n>=i&&label(x+62,130,i?'× ½':'× 2',mint,16)}
    </g>;
  })}
  {n===2&&segment(85,135,254,135,mint,2,true)}
  {n>=3&&<>{rect(95,163,150,5,grid,1)}{rect(95,163,120,5,mint,1)}</>}
  {n===4&&rect(95,189,150*.223,5,gold,1)}
  {label(170,155,'Blue reference  •  Gold new model',white,13)}
  {n>1&&label(170,182,['','','Relative advantage × 4','Preference probability 0.8','Loss ≈ 0.223'][n],mint)}
</>);
const byte=study('Store two four-bit codes per byte',3,n=><>
  {range(8).map(i=><g key={i}>{rect(23+i*37,53,34,30,n===0||i<4?blue:gold,2)}</g>)}
  {n>0&&<>{label(95,104,'Code one',blue)}{label(243,104,'Code two',gold)}</>}
  {n===2&&range(50).map(i=><g key={i}>
    {rect(60+22*(i%10),113+10*Math.floor(i/10),10,8,blue,1)}
    {rect(70+22*(i%10),113+10*Math.floor(i/10),10,8,gold,1)}
  </g>)}
  {label(170,184,['Eight bits','Four bits per code','50 bytes hold 100 codes'][n],white)}
</>);
const shared=study('Share storage and keep all queries',3,n=><>
  {range(4).map(i=><g key={i}>
    {range(4).map(j=><g key={j}>
      {rect(24+i*75+j*17,41,14,23,blue,2)}
      {n>0&&segment(31+i*75+j*17,64,31+i*75,99,gold,1.5)}
      {rect(24+i*75+j*17,99,14,23,n===0||!j?mint:grid,2)}
    </g>)}
    {n===2&&rect(24+i*75,139,65,10,i?grid:mint,2)}
  </g>)}
  {label(170,180,['16 queries and 16 KV heads','One KV head per group','One quarter of the KV storage'][n],white)}
</>);
export const systems:Record<number,Plan>={
  103:plan(tiles('One step ahead in the same text',['Text','A','B','A'],['Input','A','B'],['Target','B','A'],['Chance',.25,.5],['Loss',1.386,.693]),{
    1:flow('A hidden state becomes a distribution',['Prefix','h'],['Project','0','ln 3'],['Shares',.25,.75]),2:slopes,
    5:tiles('Shift the sequence by one',['Text','A','B','C'],['Input','A','B'],['Target','B','C']),
    6:tiles('Scale each score slope by its input',['Score slope',-.75,.75],['Input ×2',-1.5,1.5],['Input ×1',-.75,.75]),
    8:flow('The slope goes back through two paths',['Loss','L'],['Scores','A','B'],['Update','W','h'])},slopes),
  104:plan(perplexity,{
    1:flow('Frequency controls the training mix',['Sources','A','B'],['Count','Tokens','Tokens'],['Combine','Mean loss']),
    2:[3,4,5],4:four,7:flow('Pool the costs before taking the mean',['Files','Short','Long'],['Collect','Costs','Tokens'],['Divide','Mean'],['Exp','PPL'])},four),
  105:plan(tiles('Only the second target contributes',['Target','B','A'],['Context','A','A, B'],['Mask',0,1],['Cost',0,.693]),{
    1:prompt,3:[1,2,3],4:prompt,6:bars('Which divisor matches the mask?',['Total',1,3],['All four',1],['Two active',2]),7:[3,4,5]},prompt),
  106:plan(bars('Count only the trainable entries',['Dense',48],['Factors',16,12],['Full shape',48]),{
    1:[0,1,2,3,4],3:bars('Rank two across a hundred features',['Dense',10000],['Trainable',200,200]),
    4:flow('Keep a frozen route in parallel',['Input','x'],['Route','W','A then B'],['Combine','Add']),5:lowRank,7:vectors('One shared direction for every update',[2,1,'Direction'],[4,2,'Scale by 2'],[-2,-1,'Reverse'])},lowRank),
  107:plan(tiles('The gap survives a common shift',['First',3,1],['Difference',2],['Add ten',13,11],['Difference',2]),{
    1:[0,1,2,3],4:graph('Chance of A vs the score gap',x=>1/(1+Math.exp(-x)),-5,5,-1,0,1,2),6:[0,1,4,5]},
    tiles('Only the difference matters',['A',1,101,100],['B',0,100,101],['Gap',1,1,-1],['Chance',.731,.731,.269])),
  108:plan(bars('Subtract twice the divergence',['First',1,-.2],['Second',1.3,-.8]),{1:[0,1,2,3,4],4:kl,
    5:bars('Weight both log ratios',['A',.75*Math.log(1.5)],['B',.25*Math.log(.5)],['Total',.75*Math.log(1.5),.25*Math.log(.5)])},kl),
  109:plan(ratios,{
    1:[0,1,2,3],4:[3,4],5:flow('Subtract the same prompt offset',['Reply','Chosen','Rejected'],['Remove','log Z','log Z'],['Left','Gap'])},
    tiles('Same policy, different starting point',['Current',4,4,4],['Reference',2,4,8],['Relative',2,1,.5])),
  110:plan(shares('Keep two, then fill the whole interval',['Before',.5,.3,.2],['Top two',.5,.3],['Rescale',.625,.375]),
    {1:[0,1,2,3,4],3:[5],4:shares('At half temperature square the shares',['Start',.5,.3,.2],['Square',.25,.09,.04],['Rescale',25/38,9/38,4/38])},[0,2,3]),
  111:plan(cue(flow('Count both keys and values',['Pairs','4 K','4 V'],['Entries',8],['× 3 × 2',48],['Bytes',96]),1,2,3),{1:[0,1,2,3,4,5],
    4:flow('Stored vectors grow with the prefix',['Store','K','V'],['Width','H × d'],['Layers','× L'],['Tokens','× n']),
    6:bars('With 12 layers and 8 heads, in MiB',['512 tokens',12],['1,024',12,12],['2,048',24,24])},[0,1,2,3,4]),
  112:plan(byte,{1:[0,1,2,3],3:flow('Weights and scales both need storage',['Data','Codes','Scales'],['Size','Bits','Bytes'],['Count','Total']),4:quant},quant),
  113:plan(graph('One rule, two different inputs',x=>3*x+2,0,5,0,1,4),{1:[0,1,2,3,4,5],4:pipeline,
    7:shares('Sampling and choosing the largest',['Sample',.25,.75],['Largest',0,1])},pipeline),
  114:plan(tiles('Compare IDs before counting matches',['Relevant',1,3,8,9],['Returned',1,2,3],['In both',1,'×',3],['Found',1,3,'·','·']),{
    1:[0,1,2],2:vectors('Unit vectors against a horizontal query',[1,0,'Along query'],[Math.SQRT1_2,Math.SQRT1_2,'Diagonal'],[0,1,'Perpendicular']),4:flow('Two different denominators',['Match','Hits'],['Divide by','Returned','Relevant'],['Measure','Precision','Recall']),6:flow('Can reranking bring back a missing fact?',['Passages','1, 2, 3'],['Shortlist','1, 2'],['Rerank','2, 1'],['Passage 3','Absent']),
    7:tiles('Compare the two searches by ID',['Exact','A','B','C'],['Fast','A','B','D'],['Missing','·','·','C'])}),
  115:plan(bars('Spend a fixed window of 800 tokens',['Window',800],['Reserved',150,50,200],['Evidence',120,120,120,40]),{
    1:[0,1,2],2:bars('The question and reply also need space',['Window',4000],['Available',500,3000,500]),
    3:flow('Two independent checks',['Question','Ask'],['Search','Found?'],['Use','Cited?']),
    4:bars('What do five passages actually cover?',['Read',600,600,600,600,600],['Distinct',600,500,500,500,500],['Overlap',100,100,100,100])}),
  116:plan(shares('Both steps have to succeed',['Tool right',.9],['Given tool',.8],['Both',.72]),{1:[0,1,2,3,4],4:tool},tool),
  117:plan(joinImage,{1:[0,1,2,3],3:flow('Ground a word in its image patch',['Image','Patch'],['Encode','Vector'],['Question','Match?']),
    4:flow('One vector for each colour patch',['Pixels','8 × 8'],['RGB','× 3'],['Flatten',192],['Project',64]),5:imageText(10)},
    flow('Join positions at matching widths',['Position','16 image','10 text'],['Width',64,64],['Join','26 × 64'])),
  118:plan(outcomes,{
    1:flow('Compare like with like',['Cases','Same set'],['Judge','Old','New'],['Compare','Paired']),
    4:paired(),5:bars('Ways to win at least 9 of 12',['9 wins',220],['10 wins',66],['11 wins',12],['12 wins',1])},paired()),
  119:plan(bars('One forward and two returning products',['Pairs',8000],['Forward',16000],['Full pass',16000,16000,16000]),{
    1:[4,5],2:flow('A batch shares the weights',['Tokens','A','B','C'],['Compute','W'],['Count','Pairs']),
    4:[0,1,2,3,4,5],7:shares('Only part of the work speeds up',['Before',.5,.5],['2× faster',.5,.25]),
    8:plot('Possible test error vs model size',[1,.6],[2,.35],[3,.55],[4,.85],[5,.4],[6,.25])},[4,5]),
  120:plan(bars('Failures per hundred cases',['Before',2],['After',2,1],['Increase',1]),{
    1:flow('Monitor both inputs and outcomes',['Traffic','Cases'],['Track','Feature','Label'],['Check','Drift','Error']),
    4:mix(),6:flow('Compare the same cohort over time',['Now','Prediction'],['Later','Label'],['Join','Error'])},mix()),
  121:plan(flow('A likelihood ratio updates odds',['Prior','1 to 4'],['Evidence','× 4'],['After','1 to 1']),{
    1:[0,1,2,3,4,5],6:flow('Each success changes the next chance',['Updated','3 of 11'],['Success','4 of 12'],['Both','1 of 11'])},[1,3,4,5]),
  122:plan(bars('Separate model differences from noise',['Centre',6],['Between',4],['Within',2],['Combined',4,2]),{
    1:flow('Two sources of uncertainty',['Predict','Y'],['Source','Noise','Model'],['Spread','Within','Between']),
    4:bars('The two centres lie one unit from four',['Within',4],['Between',1],['Before',4,1],['Known',4])}),
  123:plan(shares('Same winner, very different confidence',['First',.6,.4],['Second',.99,.01],['Hard label',1]),{
    1:[0,1],3:[4,5],4:[0,1,2,3],6:[4,5]},[0,1]),
  124:plan(tiles('Divide by the surviving mass',['Mass',.5,.25],['Shares',.667,.333],['Contribute',2,4]),{1:[0,1,2,3,4],3:[5],4:[2,3,4],
    5:gridOf('Two active experts out of eight',2,4,8,2,8),
    6:bars('200 assignments across eight experts',['Balanced',25],['All to two',100])},[2,3,4]),
  125:plan(shared,{
    1:flow('Two kinds of attention memory',['Attention','Memory'],['Training','Scores','K and V'],['Lifetime','Temporary','Cached']),
    2:dense('Several queries share the same KV pair',['Queries','q₁','q₂','q₃','q₄'],['Same pair','K, V']),
    3:[0,1],4:[1,2,3,4,5]},[1,3,4,5]),
  126:plan(bars('Two steps of decay after the pulse',['At t = 1',6],['At t = 2',4.8],['At t = 3',3.84]),{
    1:[0,1,2],3:[4,5],4:[1,2,3,4],7:[4,5]}),
  127:plan(tiles('Rescale around the mean of three',['Rewards',1,3,5],['Centred',-2,0,2],['Squares',4,0,4],['Relative',-1.225,0,1.225]),{
    1:tiles('Compare only answers to one prompt',['Rewards',0,0,1,1],['Centred',-.5,-.5,.5,.5],['Relative',-1,-1,1,1]),
    3:[5],4:tiles('One shared scale for this group',['Gaps',-.5,-.5,.5,.5],['Squared',.25,.25,.25,.25],['Scaled',-1,-1,1,1]),
    6:flow('Pass the answer score to each token',['Reply','Winner'],['Tokens','t₁','t₂','t₃'],['Signal','+1','+1','+1'])}),
  128:plan(workers,{
    1:[0,1,2,3,4],4:cue(flow('One update after both pieces',['Start','w = 1'],['Weighted','0.8','1.8'],['Sum',2.6],['New w',.74]),3,1,0),5:flow('Do both parts see the same weights?',['Weights','w'],['Compute','Part A','Part B'],['Add','Gradient'],['Update','New w'])},[0,1,2,3]),
  129:plan(timeline,{
    1:[0,1,2,3,4,5],4:tiles('Forecast before each reveal',['Forecast',7,10],['Actual',9,9],['Abs. error',2,1]),
    5:tiles('Now include the nine in the history',['Forecast',8.67,9],['Actual',6,6],['Abs. error',2.67,3],['Mean miss',2.33,2])}),
  130:plan(bars('Each mean gives both cases half weight',['Treated',3,5],['Control',2,3],['Gap',3]),{
    1:[5],2:shares('A gap before adjusting for selection',['Treated',.8,.2],['Control',.6,.4]),
    3:composition(),4:bars('Weight each success rate by group size',['Treated',.675,.125],['Control',.225,.375],['Equal mix',.45,.25]),
    8:[5]},composition()),
  131:plan(learnReply,{
    1:flow('How confident is a model with zero weights?',['Input','h = 2'],['Scores',0,0],['Shares',.5,.5],['Loss',.693]),2:[2,3],3:[4,5,6],4:flow('Which examples improved?',['One step','Update'],['Check','Train','New data'],['Loss','0.513','?']),5:flow('At first, zero weights block the return',['Slopes','−0.5','+0.5'],['Weights','× 0','× 0'],['Return',0]),
    6:bars('Both paths now send a slope back',['Correct',-.0401],['Other',-.0401],['Total',-.0401,-.0401]),
    8:backToScores,
    10:graph('Loss vs first output weight at h = 2',w=>Math.log(1+Math.exp(-2*w)),-.01,.01,-.001,0,.001)},[1,2,3,4,5]),
  132:plan(cue(tiles('Compare each prediction to its target',['Model loss',.8,.6],['B predicts',3,7],['True',4,9],['Abs. miss',1,2],['5 misses by',1,4]),0,2,3,4),{
    1:flow('Choose a metric for the decision',['Target','Number','Class'],['Measure','Distance','Mistakes'],['Compare','Baseline']),
    3:flow('Keep a final test outside selection',['Develop','Fit','Check'],['Decide','Freeze'],['Evaluate','Test']),
    5:[0,1,2,3],6:graph('Cost of a miss minus a false alarm',p=>4*p-(1-p),0,1,0,.2,.5,1),7:[0,1,2,3,4,5]}),
};
function composition(){return shares('Blue marks higher initial prospects',['Treated',.75,.25],['Control',.25,.75],['Balanced',.5,.5]);}
function mix(){return bars('Error percentage from short and long inputs',['¼ long',3.75,6.25],['½ long',2.5,12.5]);}
function paired(){
  return study('Same hundred cases, two predictions',4,n=><>
    {range(100).map(i=>{
      const group=i<80?0:i<89?1:i<92?2:3;
      return <g key={i}>{rect(20+i%10*15,34+Math.floor(i/10)*15,13,13,group<=n?[blue,mint,rose,dim][group]:grid,2)}</g>;
    })}
    {['80 both pass','9 fixed','3 lost','8 both fail'].map((s,i)=><g key={i}>
      {label(247,58+36*i,i<=n?s:'?',i<=n?[blue,mint,rose,dim][i]:grid)}
    </g>)}
  </>);
}
