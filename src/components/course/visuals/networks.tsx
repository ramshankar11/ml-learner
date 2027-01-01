import { decodePrefix, solver } from './details';
import { plan, bars, shares, tiles, flow, dense, vectors, plot, graph, gridOf, cue, study, type Plan } from './instruments';
import { rect, label, mint, blue, rose, gold, grid, segment, range, arrow, white } from '../Stage';
const cell=bars('Gate the old value and the new proposal',['Old',4],['Keep',3.6],['Write',.2],['New',3.6,.2]);
const pass=flow('Yesterday’s answer becomes today’s input',['Input','Start','a','b'],['Step',1,2,3],['Target','a','b','End']);
// Both filters reuse the same input positions. The last window must fit.
function windows(pool=false){
  const data=pool?[1,2,3,4,5]:[0,2,4,6,8,0];
  return study(pool?'Two windows share position 3':'Move by two, subtract the endpoints',3,n=><>
    {data.map((v,i)=><g key={i}>
      {rect(17+51*i,76,44,37,i===2?'#584627':'#19324a',5,i===2?gold:blue)}
      {label(39+51*i,100,v,white,17)}
    </g>)}
    {range(2).map(i=><g key={i} opacity={i<=n?1:.17}>
      {rect(12+102*i,70-6*i,156,48+12*i,'none',7,i?mint:blue)}
      {arrow(89+102*i,i?124:69,89+102*i,i?145:50,i?mint:blue)}
      {label(89+102*i,i?165:46,pool?i?'3, 4, 5':'1, 2, 3':i?'4 − 8':'0 − 4',i?mint:blue)}
    </g>)}
    {n===2&&segment(17,119,pool?266:317,119,gold,3)}
    {n===2&&label(170,191,pool?'3 + 3 − 1 = 5 distinct inputs':'Both outputs are −4',gold)}
  </>);
}
const twoHeads=flow('Keep each mixture separate',['Values','2, 10','2, 10'],['Weights','¾, ¼','¼, ¾'],['Heads',4,8],['Subtract','−4']);
const block=tiles('Update the second row',['Input',4,2],['Message',0,0],['Local',-1,2],['Result',3,4]);
const merge=tiles('One merge rule applies to every copy',['Start','l o w','l o w','l o g'],['Join lo','lo w','lo w','lo g'],['Join low','low','low','lo g']);
const roles=flow('One input has three jobs',['Input','x'],['Map','Wq','Wk','Wv'],['Use','Ask','Match','Send']);
// A full row, lower triangle, or rectangular source lookup.
const mask=study('Which pairs can exchange information?',3,n=><>
  {['Encoder','Decoder','Cross'].map((v,i)=><g key={i} opacity={n===i?1:.48}>
    {label(61+i*108,52,v,white)}
    {range([9,4,6][i]).map(j=>{
      const cols=i===1?2:3;
      return <g key={j}>{rect(23+i*108+26*(j%cols),69+26*Math.floor(j/cols),23,23,i===1&&j===1?grid:[blue,rose,mint][i],3)}</g>;
    })}
    {label(61+i*108,173,[9,3,6][i],gold,17)}
  </g>)}
</>);
const gateBlend=study('A gate chooses a point in the gap',3,n=><>
  {segment(44,105,296,105,grid,6)}
  {[44,107,170,233,296].map((x,i)=><g key={x}>
    {segment(x,96,x,114,i%4?grid:blue,2)}
    {label(x,139,(.4+i*.1).toFixed(1),white)}
  </g>)}
  {label(44,68,'Old',blue)}{label(287,68,'Proposal',gold)}
  <circle cx="44" cy="105" r="6" fill={blue}/><circle cx="296" cy="105" r="6" fill={gold}/>
  {n>=1&&<>{arrow(44,85,107,85,mint,2)}{label(107,67,'¼',mint)}</>}
  {n===2&&<circle cx="107" cy="105" r="7" fill={mint}/>}
  {label(170,179,['Distance between states = 0.4','Move one of four intervals','New state = 0.5'][n],mint)}
</>);
const heads=study('Where does each head land?',3,n=><>
  {[.1,.8].map((r,i)=>{
    const y=71+68*i,x=52+224*r;
    return <g key={i} opacity={n>=i?1:.16}>
      {label(52,y-15,'2',blue)}{label(276,y-15,'8',gold)}
      {segment(52,y,276,y,grid,4)}
      {segment(52,y,x,y,mint,4)}
      {n>=i&&<><circle cx={x} cy={y} r="6" fill={mint}/>
        {label(x,y+24,i?'6.8':'2.6',mint)}
        {label(165,y-14,i?'80% towards 8':'10% towards 8',white,13)}</>}
    </g>;
  })}
  {n===2&&<>{arrow(231,105,74,105,gold,2)}{label(170,188,'First minus second = −4.2',gold)}</>}
</>);
const bound=study('Why the estimate lies below log p(x)',5,n=>{
  // Both vertical gaps use the same scale. These distances are schematic.
  return <>
    {segment(23,57,317,57,blue,3)}
    {label(170,45,'Log probability of the observation',blue,13)}
    {n>0&&<>{arrow(43,58,43,133,gold,2)}
      {label(169,86,'Gap to the true posterior',gold)}
      {label(169,109,'KL divergence ≥ 0',gold)}</>}
    {n>1&&<>{segment(23,136,317,136,mint,3)}
      {label(170,158,n===2?'Lower bound':n===3?'Split the joint distribution':'Reconstruction − prior penalty',mint)}
      {n===3&&<>{segment(50,164,164,164,blue,2)}{segment(172,164,285,164,gold,2)}</>}
      {n===4&&arrow(298,129,298,63,mint,2)}
      {n===3&&label(170,181,'p(x, z) = p(x given z) × p(z)',white,13)}
      {n===4&&label(170,181,'The gap closes when q is exact',white,13)}</>}
  </>;
});

const matches=study('Queries choose from source positions',3,n=><>
  {range(4).map(i=><g key={i}>
    {rect(78+62*i,42,52,28,blue,3)}
    {label(104+62*i,61,'K'+(i+1),'#122535',13)}
  </g>)}
  {n>=1&&range(2).map(i=><g key={i}>
    {rect(16,80+42*i,51,32,gold,3)}
    {label(42,101+42*i,'Q'+(i+1),'#122535')}
    {range(4).map(j=><g key={j}>
      {rect(78+62*j,80+42*i,52,32,n===2?mint:grid,3)}
    </g>)}
  </g>)}
  {label(170,183,['Four keys','Two query rows','Eight possible matches'][n],white)}
</>);
export const networks:Record<number,Plan>={
  71:plan(windows(),{1:[0,1,2,3],3:tiles('Two rows detect the same edge',['Top',2,7],['Bottom',3,6],['Top × filter',-2,7],['Bottom ×',-3,6],['Row sums',5,3])},[0,1,2,3]),
  72:plan(windows(true),{1:[0,1,2,3,4,5],4:windows(true),7:[1,2,3]},[0,1,2]),
  73:plan(bars('A pulse leaves a fading trace',['First',4],['Second',2],['Third',1]),{
    1:flow('Carry a state across time',['Step 1','x₁','h₀'],['Step 2','h₁'],['Step 3','h₂'],['End','h₃']),
    4:tiles('The earliest input crosses two links',['Input',2,4,1],['Steps',2,1,0],['Factor','a²','a','1'],['At a = ½',.5,2,1])},
    flow('Reversing the order changes the answer',['Order','2, 4','4, 2'],['Carry','½ × 2','½ × 4'],['Final',5,4])),
  74:plan(bars('A negative proposal removes memory',['Keep',6],['Write',-.5],['New',5.5]),{
    1:flow('Two paths into the cell',['Source','Old','Candidate'],['Gate','Forget','Input'],['Merge','Add']),
    4:cell,5:flow('Decide how much to expose',['Memory','c'],['Bound','tanh c'],['Gate','× o'],['Visible','h']),
    6:graph('Turn a score into a fraction',x=>1/(1+Math.exp(-x)),-5,5,-2,0,Math.log(9)),8:cell},cell),
  75:plan(gateBlend,{
    1:flow('Two ways to influence the next state',['Old','h'],['Gates','Reset','Update'],['Paths','Proposal','Carry'],['Blend','Next h']),
    4:[0,1,2,3],6:graph('Proposal vs reset gate',r=>Math.tanh(.2+.8*r),0,1,.5,0,1)}),
  76:plan(bars('The shortcut carries a whole unit',['Shortcut',1],['Branch',.02],['Combined',1,.02]),{1:[0,1,2,3,4],5:bars('Opposite slopes can cancel',['Shortcut',1],['Branch',-1],['Net',1,-1])},
    tiles('Keep or omit the shortcut',['Start',1,1],['One layer',-.1,.9],['Two',.01,.81])),
  77:plan(shares('Each condition narrows the event',['A',.8],['A and B',.4],['End share',.25],['A, B, end',.1]),{1:[0,1,2],3:pass,4:[1,2,3,4],5:pass},pass),
  78:plan(flow('Each extra copy comes with a divisor',['Neighbours','1, 5','1, 5, 1, 5'],['Sum',6,12],['Mean',3,3]),{
    1:[0,1,2],4:tiles('Read one row for each receiver',['Left',0,1,0],['Middle',.5,0,.5],['Right',0,1,0])},[0,1,2]),
  79:plan(tiles('Disjoint matches become single tokens',['Before','a','b','a','b','c'],['Pair','ab','ab','c'],['Units',3]),{
    1:[0,1,2,3,4],4:merge,7:flow('Learn from a nearby token',['Centre','word'],['Pairs','Real','Sampled'],['Target',1,0]),
    10:bars('A dot product scores each context',['Real',2],['Sampled',-2]),
    12:graph('Probability assigned to a real pair',x=>1/(1+Math.exp(-x)),-4,4,-2,2)},merge),
  80:plan(vectors('Rotate both arrows by the same angle',[1,0,'First'],[0,1,'Second'],[-1,0,'Next turn'],[0,1,'Aligned']),{
    1:tiles('A bag loses the order',['First','A','follows','B'],['Second','B','follows','A']),
    2:[0,1,2,3,4],6:[5,6,7]}),
  81:plan(vectors('Project the query onto two keys',[1,2,'Query'],[2,0,'First key'],[0,2,'Second key']),{1:roles,
    6:tiles('An input selects a row of each matrix',['Input','[1, 0]','[0, 1]'],['Key','[2, 1]','[0, 5]'],['Value',2,10]),
    9:[2,3]},[0,3,3]),
  82:plan(tiles('Share times value gives a contribution',['Score',0,'ln 3'],['Mass',1,3],['Share',.25,.75],['Sent',1,6])),
  83:plan(tiles('Compare the two treatments of key 2',['Scores',0,0],['Masked',1,0],['Both legal',.5,.5],['Output',4,6]),{1:[0,1,2,3,4],
    4:shares('Remove a future key before softmax',['Unmasked',.8044,.1956],['Masked',1],['Late mask',.8044]),7:[3,4]}),
  84:plan(heads,{
    1:dense('Keep all head outputs before projecting',['Input','x'],['Heads','A','B','C','D'],['Join','A B C D'],['Project','Output']),4:twoHeads},twoHeads),
  85:plan(tiles('Keep a copy through each addition',['Input',2,6],['Mean',4,4],['Residual',6,10],['Final',9,15]),{
    1:flow('Two updates with a shortcut each',['Input','X'],['First','Attend','X'],['Sum','H'],['Next','FFN','H'],['Sum','Y']),
    6:tiles('Normalise each row separately',['Row 1',1,3],['Row 2',4,2],['Value 1',-1,1],['Value 2',1,-1]),
    7:block},block),
  86:plan(matches,{1:[0,1,2,3],4:cue(mask,0,0,1,2),6:decodePrefix},mask),
  87:plan(bars('Double the length, count the entries',['100²',10000],['200²',10000,10000,10000,10000],['100 × 8',800],['200 × 8',800,800]),
    {1:[0,1,2,3,4],4:dense('Weights are shared over positions',['Tokens','t₁','t₂','t₃'],['Same W','Layer'],['Outputs','h₁','h₂','h₃']),
    5:bars('Memory for one full head in MiB',['1,024',2],['2,048',2,2,2,2])}),
  88:plan(shares('Retain half of the sequences starting A',['Start A',.6,.4],['AA or AB',.3,.3,.4],['Just AB',.3]),{1:[0,1,2,3],5:[0,1,2,3,4]}),
  89:plan(flow('What the decoder cannot distinguish',['Input',2,8],['Mean',5],['Decode',5,5],['Miss',3,-3]),{
    1:flow('Two inputs can share one code',['Pair','2, 8','4, 6'],['Mean',5],['Decode','5, 5']),
    4:graph('Average cost of one shared answer',c=>((4-c)**2+(6-c)**2)/2,3,7,4,6,5)},
    plot('Mean squared reconstruction error',[4,2],[5,1],[6,2])),
  90:plan(bound,{
    1:[0,1],3:graph('One fixed scale, different noise',e=>2+.5*e,-2,2,-1,0,1),
    4:[5,6,7],8:flow('Two terms determine the lower bound',['Code','z'],['Evaluate','Fit','KL cost'],['Combine','Fit − KL'])},
    plot('A positive shift in noise lifts the code',[-1,1.5],[0,2],[1,2.5])),
  91:plan(graph('Generator loss when D rates a sample',p=>-Math.log(p),.05,1,.2,.8),{
    1:flow('Only one source is trainable',['Source','Real','Noise'],['Path','Data','Generate'],['Judge','D']),
    2:graph('Cost on a real example',p=>-Math.log(p),.05,1,.2,.5,.8),
    4:[0,1,2,3,4],5:graph('Cost for 30 real and 10 generated',d=>-30*Math.log(d)-10*Math.log(1-d),.1,.95,.3,.5,.65,.75,.9)},
    shares('Blue is real, gold is generated',['30 vs 10',.75,.25],['20 vs 20',.5,.5],['10 vs 30',.25,.75])),
  92:plan(shares('What survives two noise steps?',['Noise added',.2],['Retained',.8,.2],['Two steps',.64,.36],['Multiplier',.8]),{
    1:[0,1,2,3,4],5:flow('Each new state uses the previous one',['Clean','x₀'],['Add noise','x₁'],['Add noise','x₂']),
    7:tiles('Shares of final variance',['Source','Clean','First ε','Next ε'],['Share','sr','s(1−r)','1−s'])},[1,2,3]),
  93:plan(bars('Undo noise, then undo scaling',['Noisy',1.8],['Add back',1.8,.6],['Rescale',3]),{
    1:[0,1,2],3:bars('An imperfect noise estimate',['Noisy',1.8],['Remove',1.8,.3],['Recover',2.625],['True',3]),
    5:flow('Recombine at a lower noise level',['Estimate',2.625,-.5],['Weight','× 0.9','× √0.19'],['Sum','Next x']),
    8:graph('Random step size vs elapsed time',Math.sqrt,0,1,1,.5,.25,.0625)},
    bars('An error grows when we divide by 0.8',['Before',.3],['After',.375],['Recovered',2.625,.375])),
  94:plan(graph('Position along a straight path',t=>2+6*t,0,1,0,1,.25),{1:[0,1,2,3],4:solver},[0,1,2,3]),
  95:plan(flow('From similarity scores to a cost',['Mass',4,1],['Shares',.8,.2],['Target','−ln 0.8'],['Loss',.223]),{
    1:[0,1,2,3,4],4:shares('Halving temperature squares the odds',['Equal',.5,.5],['Odds 3',.75,.25],['Odds 9',.9,.1]),
    7:dense('Each candidate competes for mass',['Query','q'],['Scores','A','B','C'],['Sum','Total'])},
    shares('Same target mass, stronger competition',['3 vs 1',.75,.25],['3 vs 3',.5,.5],['3 vs 9',.25,.75])),
  96:plan(bars('The delayed eight is discounted twice',['Now',3],['Later',8],['Half twice',2],['0.9 twice',6.48]),{
    1:[0,1,2],3:flow('Actions change what happens next',['State','s'],['Choose','A','B'],['Observe','r, s′','r′, s″']),
    4:tiles('One more discount per step',['Receive','r₁','r₂','r₃'],['Weight','1','γ','γ²']),
    6:study('At what discount does waiting pay?',3,n=>{
      const g=[0,1/3,.5][n],x=32+270*g;
      return <>
        {arrow(32,153,320,153,grid)}{arrow(32,153,32,32,grid)}
        {segment(32,97,302,97,gold,2)}
        {segment(32,125,302,41,blue,3)}
        {segment(x,153,x,125-84*g,white,1.5,true)}
        <circle cx={x} cy={125-84*g} r="5" fill={mint}/>
        {label(86,70,'2 + 6γ',blue)}{label(278,116,'4 now',gold)}
        {label(170,181,'γ = '+['0','⅓','½'][n]+'     Return = '+[2,4,5][n],mint,15)}
      </>;
    }),
    7:bars('At half discount with uncertain rewards',['Certain',2,3],['50% chance',2,1.5],['4 now',4])},
    graph('Value of B as patience increases',g=>2+6*g,0,1,0,1/3,.5,1)),
  97:plan(flow('Average the branches before discounting',['Values',4,12],['Weighted',3,3],['Mean',6],['2 + ½V',5]),{
    1:[0,1,2,3],4:bars('One cost before the next state',['Next',8],['Discount',7.2],['After cost',6.2]),
    6:flow('Today plus the remaining return',['Return','G'],['Split','Reward','γG′'],['Average','V']),
    9:graph('Value of a repeated unit reward',g=>1/(1-g),0,.9,0,.5,.8,.9)},
    bars('Pay once before the future',['Future',8],['Discount',7.2],['Net',6.2])),
  98:plan(bars('Move halfway towards a terminal target',['Previous',8],['Target',4],['Updated',4,2]),{
    1:[0,1,2,3],4:[1,2,3,4],5:flow('Combine a target with the old value',['Source','Old','Target'],['Weight','1 − α','α'],['Add','New Q']),
    8:flow('Random play can also pick the best',['Choice','Policy'],['Mode','Greedy','Random'],['Action','Best','Other'])},[1,2,3]),
  99:plan(bars('Advantage and the slope of loss',['Advantage',3],['Probability',.6],['Slope',-1.2]),{
    1:[0,1,2,3,4],4:flow('Each action contributes a weighted slope',['Action','A','B'],['Weight','pA × RA','pB × RB'],['Scale','∇ log pA','∇ log pB'],['Add','Slope']),
    7:graph('Slope of log sigmoid vs probability',p=>1-p,0,1,.1,.6,.9)}),
  100:plan(graph('Clipping limits further improvement',r=>3*Math.min(r,1.2),.5,1.6,1,1.5,1.2),{
    1:[0,1,2,3,4],3:[5,6],4:graph('Positive advantage, upper plateau',r=>3*Math.min(r,1.2),.5,1.6,.8,1,1.2,1.5),
    7:graph('Negative advantage, lower plateau',r=>-3*Math.max(r,.8),.5,1.6,1.2,1,.8,.6)},
    graph('At advantage five, stop at six',r=>5*Math.min(r,1.2),.5,1.6,1,1.2,1.5)),
  101:plan(bars('Compare the proxy with the net result',['Reported',10],['After cost',7],['One event',2]),{
    1:[0,1,2,3],2:[4],3:flow('What did the reward leave out?',['Action','a'],['Effect','Score','Cost'],['Judge','Net result']),
    4:graph('Chance of matching at every step',n=>.98**n,0,50,1,10,25,50),
    7:flow('A maximum can select the largest error',['Data','Log'],['Estimate','Seen','Unseen'],['Max','Chosen Q'])}),
  102:plan(tiles('Pass the return backwards',['Rewards',1,0,8],['Last','·','·',8],['Middle','·',4,8],['First',3,4,8]),{
    1:[0,1,2,3,4],4:flow('Compare what happened with the estimate',['Observed','Return'],['Subtract','Value'],['Signal','Advantage']),
    7:flow('Two estimates of the future',['Now','Reward'],['Later','γV','γG'],['Target','One step','Full run'])},[1,2,3]),
};
