import { plan, bars, shares, tiles, flow, dense, vectors, graph, gridOf, cue, study, type Plan } from './instruments';
import {range, rect, segment, box, label, mint, gold, blue, rose, dim, dot, arrow, white} from '../Stage';
const sigmoid=(x:number)=>1/(1+Math.exp(-x));
const truth=tiles('Choose a reference before subtracting',['Fitted',8,14],['Truth',10,10],['From truth',-2,4],['From fit',-3,3]);
const split=flow('Which data influenced the choice?',['Split','Train','Validate','Test'],['Job','Fit','Select','Report'],['Result','Weights','Model','Estimate']);
// A lattice of weights for a dense layer. All batch members use these edges.
function layer(batch:number){
  return study('The same six links serve every row',4,n=><>
    {range(batch).map(i=><g key={i}>{box(34,48+30*i,45,23,'x'+(i+1),blue,i===0||n>=2,13)}</g>)}
    {arrow(63,106,95,106,blue)}
    {range(3).map(i=><g key={i}>
      {range(2).map(j=><g key={j}>{segment(113,56+i*49,228,81+j*49,n>0?gold:dim,n>0?2:1)}</g>)}
      {dot(113,56+i*49,blue,9)}
    </g>)}
    {range(2).map(j=><g key={j}>
      {dot(228,81+j*49,mint,9)}
      {n===3&&<>{dot(228,49+j*49,rose,6)}{arrow(228,55+j*49,228,70+j*49,rose)}</>}
    </g>)}
    {n>=2&&<>{arrow(245,106,267,106,mint)}
      {range(batch).map(i=><g key={i}>{box(301,48+i*30,48,23,'h'+(i+1),mint,true,13)}</g>)}
    </>}
    {label(169,189,['3 features per row','3 × 2 weights',batch+' rows of 2 outputs','2 shared biases'][n],white)}
  </>);
}
const cuts=bars('Gap on either side of the cut',['Cut 3.5',.5,1.5],['Cut 4',1,1],['Cut 4.5',1.5,.5]);
const clusters=(far:number)=>study('Can the points reach one another?',4,n=>{
  const x=(v:number)=>26+v*284/far;
  return <>
    {segment(11,111,328,111,dim)}
    {[0,1,2,far].map((v,i)=><g key={v}>
      {i<n&&i<2&&segment(x(v),111,x(v+1),111,mint,4)}
      {dot(x(v),111,i===3?gold:blue,6)}
      {label(x(v),i%2?145:92,v,white)}
    </g>)}
    {n>=1&&label(168,58,n===1?'Nearest gap = 1':n===2?'One connected group':'Last gap = '+(far-2),n===3?gold:mint)}
    {n===3&&<>{arrow(x(2),164,x(far),164,gold)}{label(169,188,'Separate at radius one',gold)}</>}
  </>;
});
// The red gaps on the two training rows determine the next line. Keep
// the axes fixed through both updates and the out-of-sample prediction.
const fitLine=study('Move the line and measure the gaps',8,n=>{
  const [w,b]=n<2?[0,0]:n<6?[1,2.5]:[1.5,3.75];
  const x=(z:number)=>107+78*z,y=(v:number)=>156-15.5*v;
  return <>
    {segment(12,y(0),284,y(0),dim)}
    {segment(x(0),32,x(0),166,dim)}
    {[-1,0,1,2].map(z=><g key={z}>{label(x(z),177,z,dim)}</g>)}
    {n>=2&&segment(x(-1),y(n>=6?1.5:0),x(2),y(n>=6?4.5:0),dim,2,true)}
    {segment(x(-1),y(b-w),x(2),y(b+2*w),blue,3)}
    {[-1,1].map(z=>{
      const t=2*z+5,p=w*z+b;
      return <g key={z}>
        {n===4&&<g opacity=".28">{rect(x(z)-Math.abs(y(t)-y(p)),y(t),Math.abs(y(t)-y(p)),Math.abs(y(t)-y(p)),rose,0)}</g>}
        {segment(x(z),y(t),x(z),y(p),rose,3,true)}
        {(n===0||n===1||n===5)&&arrow(x(z)-9,y(p),x(z)-9,y(t),n===1||z===1?gold:blue,2)}
        {dot(x(z),y(t),mint,5)}{dot(x(z),y(p),blue,5)}
        {label(x(z)+22,y(t)-7,t,mint)}
        {n>2&&box(x(z)+28,y(p)+8,44,19,p,blue,true,13)}
      </g>;
    })}
    {label(284,120,['w slope','b slope','New line','Outputs','Loss','Slopes','New line','Test'][n],gold,13)}
    {label(284,142,['−4','−10','w = 1','1.5, 3.5','7.25','−2, −5','w = 1.5','6.75'][n],white)}
    {n===7&&<>{segment(x(2),y(0),x(2),y(6.75),gold,2,true)}{dot(x(2),y(6.75),gold,6)}{label(299,y(6.75)+5,'6.75',gold)}</>}
  </>;
});
const reluReturn=study('Only active cells pass a slope back',6,n=>{
  const rows=[[-1,7,5,13],[0,7,5,13],[0,1,1,1],[3,4,4,6]];
  return <>
    {['Scores','ReLU','Slopes','Weights'].map((s,k)=><g key={s}>
      {label(45+82*k,52,s,k<2||n>=k?white:dim,13)}
      {rows[k].map((v,i)=>{
        const visible=k<2||n>=k&&(k!==3||n>3||i===0);
        const x=12+82*k+33*(i%2),y=65+35*Math.floor(i/2);
        const color=!visible?dim:k<3&&i===0?rose:k===3?gold:mint;
        return <g key={i}>
          {box(x+15,y+16,30,31,visible?v:'?',color)}
        </g>;
      })}
    </g>)}
    {n===1&&rect(91,61,71,74,'none',4,mint)}
    {n===5&&[0,1].map(i=><g key={i}>{arrow(191+i*33,132,191+i*33,147,mint,2)}</g>)}
    {label(170,167,['−1 blocked at zero','Sum of the three active cells = 25','Return one along each open path','First column reads 1 × 0 + 3 × 1','Each input meets each slope column','Biases add down the columns → 1, 2'][n],white,13)}
  </>;
});
// Compare relative weights first, then divide the six equal parts by six.
// The fourth example keeps its colour as its share of the strip grows.
const boost=study('How much will one mistake matter?',9,n=>{
  const equal=n<5;
  return <>
    {range(4).map(i=>{
      const x=14+i*79,c=i===3?rose:blue;
      return <g key={i}>
        {label(x+37,48,i===3?'Miss':'Hit',c,14)}
        {n>=1&&n<=4&&i===3&&<rect x={x+1} y={34} width={72} height={66} rx="5" stroke={rose} fill="none"/>}
        {n===3&&i<3&&segment(x+7,54,x+67,54,blue,2)}
        {box(x+37,78,64,32,n<2?'¼':n<4?1:n<6?i===3?'× √3':'÷ √3':n===6?i===3?3:1:i===3?'½':'⅙',c)}
        {segment(x+37,95,14+(i+.5)*(equal?78:52)+(i===3&&!equal?52:0),123,c,1.5)}
        {rect(14+i*(equal?78:52),123,(equal?78:i===3?156:52)-2,25,c,3)}
      </g>;
    })}
    {label(170,178,['Equal at first','Which example needs more weight?','One miss in four','Three hits for one miss','Up for a miss, down for a hit','Compare one miss to one hit','1 + 1 + 1 + 3 = 6','Three parts out of six','Half the next fit rests on this miss'][n],white,13)}
  </>;
});
const mixture=study('How much does each group explain?',6,n=>{
  const x=(u:number)=>25+290*u;
  return <>
    {[.39,.61].map((mu,j)=><g key={j}>
      <polyline points={range(101).map(i=>x(i/100)+','+(133-(j?32:96)*Math.exp(-((i/100-mu)**2)/.055))).join(' ')} stroke={j?gold:blue} strokeWidth="2.5" fill="none"/>
      {label(j?x(mu):x(mu)-57,j?92:48,j?'B':'A',j?gold:blue)}
    </g>)}
    {segment(21,133,319,133,dim)}
    {segment(170,46,170,133,mint,1.5,true)}
    {dot(170,56,blue,4)}{dot(170,107.3,gold,4)}
    {n>=2&&<>{label(207,54,'0.12',blue)}{label(134,103,'0.04',gold)}</>}
    {n>=3&&<>
      {rect(25,148,217.5,29,blue,3)}
      {label(133,167,'A  75%','#102337',14)}
      {n>=4&&<>{rect(242.5,148,72.5,29,gold,3)}{label(279,167,'B  25%','#102337',14)}</>}
    </>}
  </>;
});
const competing=study('One numerator, a growing total',4,n=>{
  const masses=n<2?[2,2]:[2,6],total=masses[0]+masses[1];
  return <>
    {label(83,48,'Class i',blue)}{label(257,48,'Rival j',gold)}
    {range(8).map(j=><g key={j}>
      {rect(34+j*34,61,31,26,j<2?blue:j<total?gold:'#263b53',3)}
    </g>)}
    {label(170,112,'Total mass = '+total,white)}
    {n>0&&rect(34,125,272,27,gold,3)}
    {n>0&&rect(34,125,272*2/total,27,blue,3)}
    {n===3&&arrow(170,156,102,156,rose,2)}
    {n>0&&label(34+272/total,144,200/total+'%','#10253b')}
    {label(170,182,['Two units each','Class i takes half','Rival grows, i stays at two','Class i now takes a quarter'][n],mint,14)}
  </>;
});
const splits=study('Move the cut. Which leaves still mix?',5,n=>{
  const cut=n<2?0:n===4?2:1;
  return <>
    {range(4).map(i=>{
      const x=68+i*68, c=i<2?blue:gold;
      return <g key={i}>
        {label(x,50,i+1,white)}{box(x,77,46,33,i<2?'A':'B',c)}
        {cut>0&&arrow(x,98,i<cut?65:245,131,c,1.7)}
      </g>;
    })}
    {n===3&&<>{rect(20,160,75,6,blue,1)}{rect(95,160,225,6,gold,1)}</>}
    {cut>0&&segment(34+68*cut,34,34+68*cut,108,rose,3,true)}
    {n===1&&<>{rect(53,120,117,18,blue,2)}{rect(170,120,117,18,gold,2)}</>}
    {cut>0&&<>{box(65,146,94,26,cut===2?'A, A':'A',blue)}
      {box(245,146,111,26,cut===2?'B, B':'A, B, B',cut===2?gold:white)}</>}
    {label(170,185,['Four labelled inputs','One group, equal shares','Right leaf still mixes two labels','Weighted impurity = ⅓','Both leaves pure'][n],mint)}
  </>;
});
const twoUpdates=study('When is the second slope measured?',4,n=><>
  {[0,1].map(i=><g key={i}>
    {label(61,55+i*76,i?'Separate':'Together',i?gold:blue)}
    {segment(27,83+i*76,311,83+i*76,dim,2)}
    {dot(27,83+i*76,white,4)}
    {n>=2+i&&<>
      {arrow(27,83+i*76,i?119:165,83+i*76,i?gold:blue,3)}
      {dot(i?119:165,83+i*76,i?gold:blue,5)}
      {label(i?119:165,105+i*76,i?'0.4':'0.6',white)}
    </>}
  </g>)}
  {n===1&&<>{arrow(27,83,119,83,blue,2)}{arrow(27,159,211,159,gold,2)}</>}
  {n===3&&<>{arrow(119,159,285,159,gold,3)}{dot(285,159,gold,5)}{label(285,181,'1.12',gold)}</>}
  {label(225,54,n===0?'Both start at 0':n===1?'Slopes −4 and −8':'Use the mean slope',blue,13)}
  {n===3&&label(228,130,'New slope −7.2',gold)}
</>);

const limit=study('Limit length without turning',3,n=><>
  {segment(20,179,190,179,dim)}{segment(44,193,44,32,dim)}
  {n>=1&&<path d="M44 99 A80 80 0 0 1 124 179" fill="none" stroke={gold} strokeDasharray="4 3" strokeWidth="2"/>}
  {arrow(44,179,140,51,n===2?dim:blue,3)}
  {n===2&&arrow(44,179,92,115,mint,4)}
  {label(242,69,'[6, 8] length 10',blue)}
  {n>=1&&label(245,108,'Radius 5',gold)}
  {n===2&&label(245,147,'[3, 4] length 5',mint)}
</>);
export const models:Record<number,Plan>={
  40:plan(competing,{
    1:[0,1,2,3,4],4:tiles('Subtract a common maximum',['Scores',1000,1001],['Shift',-1,0],['Mass',.368,1],['Shares',.269,.731]),
    6:shares('One whole to divide',['Equal',.5,.5],['Boost B',.25,.75])}),
  41:plan(bars('Which values set the mean?',['Train mean',12],['Held out',16],['Leaked',40/3]),{
    1:[0,1,2,3,4,5],3:split,5:bars('Watch what enters the average',['Train',2,4],['Train mean',3],['All values',2,4,12],['New mean',6]),
    7:flow('More attempts on one validation set',['Candidates','A','B','C'],['Reused','Same set'],['Keep','Best score']),
    9:graph('Error bound vs candidate count, n = 1,000',m=>Math.sqrt(Math.log(2*m/.05)/2000),1,100,1,5,10,10)},split),
  42:plan(cue(tiles('Inputs are centred, targets are unchanged',['Scaled',-1,1],['Targets',3,7],['Predict',0,0],['Error',-3,-7],['Squared',9,49]),1,2,3,4),{
    22:bars('Total squared error',['Mean',26/3],['Line',2/3],['Removed',8]),
    24:dense('What if a direction changes no prediction?',['Change','d₁','d₂'],['Rows of X','x₁','x₂','x₃'],['Xd','0','0','0'])}),
  43:plan(flow('Differentiate back through the sigmoid',['Score','s'],['Sigmoid','p'],['Slope','p(1−p)'],['Log loss','p − 1']),{
    1:[0,1,2,3,4,5],5:graph('Positive-label loss falls as p grows',p=>-Math.log(p),.05,1,.1,.25,.5,.75,1),
    8:flow('Only one cost survives',['Target','1','0'],['Keep','−ln p','−ln(1−p)']),
    9:graph('A positive update increases probability',sigmoid,-4,4,0,.5)}),
  44:plan(bars('Error against a target of five',['Predictions',2,6],['Bias²',1],['Variance',4],['Total',1,4]),{
    1:[0,1,2,3,4,5],5:truth,6:bars('Three sources of squared error',['Noise',4],['Bias²',1],['Variance',9],['Combined',4,1,9])},truth),
  45:plan(bars('Factor of two in the penalty slope',['Weight',-2],['Full',-2],['With ½',-1]),{
    1:[0,1,2,3,4,5],5:graph('A ridge penalty shrinks the optimum',x=>x/2,-3,3,-3,-1,0,1,3),
    6:graph('Lasso with λ = 1 flattens near zero',x=>Math.sign(x)*Math.max(0,Math.abs(x)-1),-3,3,-2,-1,0,1,2)},
    bars('After a small input change',['Before A',1],['Before B',1],['Large pair',11.1],['Small pair',1.05])),
  46:plan(fitLine),
  47:plan(twoUpdates,{1:[0,1,2,3,4,5],
    4:graph('Independent batch noise falls with size',b=>1/b,1,8,1,2,4,8),
    6:tiles('Agreement changes the averaging benefit',['Identical',1,1,1,1],['Opposed',1,-1,1,-1])}),
  48:plan(flow('No row is predicted positive',['Actual','10 yes','90 no'],['Predict','All no'],['Counts','0 found','0 flags']),{
    1:[0,1,2,3,4],3:flow('Move the threshold down',['Cutoff','Lower'],['More flags','True','False'],['Rates','Recall ↑','FPR ↑']),
    5:bars('Harmonic mean favours the smaller rate',['Precision',.4],['Recall',.8],['F1',.533]),
    8:tiles('Each positive meets both negatives',['Negatives',.6,.2],['0.9 beats','yes','yes'],['0.4 beats','no','yes'])},[0,1,2,3]),
  49:plan(shares('Retain the two largest directions',['All',.6,.3,.1],['Kept',.6,.3]),{
    1:[0,1,2,3,4,5],6:vectors('Direction fixed, scale changes',[.707,.707,'Unit length'],[1.414,1.414,'Double length']),
    7:vectors('A matching direction survives the map',[1,1,'Direction'],[2,2,'After C'],[1,-1,'Perpendicular']),10:[3,4,5]},[1,3,4]),
  50:plan(tiles('Stop after three votes, then five',['Near → far','A','B','B','A','A'],['First 3','A','B','B','·','·'],['All 5','A','B','B','A','A']),{
    1:[0,1,2],2:[3,4,5],3:flow('One class, two pieces of evidence',['Prior','A','B'],['Likelihood','× P(x|A)','× P(x|B)'],['Compare','Scores']),
    4:flow('A feature test splits the rows',['All','Rows'],['Question','Yes','No'],['Leaf','A','B']),
    5:[0,1,2],7:[3,4,5],9:bars('Compare the two joint scores',['Class A',.2],['Class B',.04],['Total',.2,.04])},[0,1,2]),
  51:plan(cue(bars('A negative score is clipped to zero',['Positive',2],['Negative',-3],['Score',-1],['ReLU',0]),0,2,3),{
    1:[0,1,2,3],4:flow('Two affine layers still give a line',['Input','x'],['First','ax + b'],['Next','cx′ + d']),
    5:graph('Two opposite bends make a V',x=>Math.abs(x-5),0,10,1,4,5,6,9)}),
  52:plan(cue(tiles('Only the middle row passes',['First',2,1],['Middle',4,0],['Last',1,3],['Output',4,0]),2,3),{1:[0,1,2,3],4:[2,3,4,5]},[2,3]),
  53:plan(layer(4),{1:layer(5),5:[0,1,2,3,4,5]},layer(5)),
  54:plan(reluReturn),
  55:plan(graph('Returning slope after each layer',n=>.5**n,0,10,1,3,10),{
    1:graph('Repeated halving',n=>.5**n,0,10,0,1,3,10),2:[0,1,2],4:[1,2,3,4,5]},
    tiles('Two routes through the same depth',['Depth',1,4,10],['Half',.5,.0625,.00098],['Double',2,16,1024])),
  56:plan(flow('Keep half, double the survivors',['Source',4],['Draw','Keep','Drop'],['Value',8,0],['Mean',4]),{
    1:[0,1],2:flow('Four of five copies survive',['Input',4],['Draw','80%','20%'],['Value',5,0],['Mean',4]),4:flow('Same mean, different squared costs',['Outcome',5,0],['Miss',1,-4],['Square',1,16],['Mean',4])}),
  57:plan(flow('Follow the term shared by x and y',['Loss','x²','3xy'],['By x','2x','3y'],['By y',0,3]),{
    1:[0,1,2],4:[2,3,4,5]},[0,1,2]),
  58:plan(bars('Energy retained by one direction',['Stretches',4,3],['Squared',16,9],['Discard',9]),{
    1:[0,1,2,3],4:[4,5],5:flow('Stretch, then apply the transpose',['Direction','v'],['Forward','Av'],['Back','AᵀAv'],['Scale','λv'])},
    flow('Axes stretch separately',['Change basis',2,3],['Stretch','× 10','× 0.1'],['Output',20,.3])),
  59:plan(bars('ReLU keeps half the second moment',['Before',1,1],['After',1]),{1:[0,1,2],4:[3,4,5]},
    tiles('More inputs need smaller weights',['Inputs',1,100,10000],['Spread',1,.1,.01],['Variance',1,1,1])),
  60:plan(tiles('A constant pair has no spread',['Input',4,4],['Centred',0,0],['Scale',0,0],['Shift',2,2]),{
    1:[0,1],2:graph('A smooth gate weights each input',sigmoid,-5,5,-4,-1,0,1,4),5:[2,3,4],7:[3,4,5]}),
  61:plan(bars('Fading influence of one gradient',['Incoming',5],['Added',1],['After one',.8],['After two',.64]),{1:[0,1,2],3:[5],4:vectors('Weigh the old and incoming directions',[.36,.09,'Old × 0.9'],[-.04,.19,'Add 0.1g',.36,.09],[-.04,.19,'New average']),7:[5]},[0,1,2,5]),
  62:plan(bars('Undo the missing history',['Gradient',5],['First mean',.5],['Corrected',5]),{1:[0,1,2,3],4:[4,5],6:[0,1,2,3,4,5]},[1,2,3]),
  63:plan(limit,{1:[5],2:[0,1,2,3],4:[0,1,2,4]},[0,2,3]),
  64:plan(cue(graph('Map 4 to zero and 12 to one',x=>(x-4)/8,0,14,4,12,8,2),1,2,3),{1:[0,1,2],3:[3,4,5],6:[0,1,2]},[3,4]),
  65:plan(tiles('One input exposes the disagreement',['Input',0,1,2],['Linear',0,1,2],['Square',0,1,4]),{
    1:[0,1,2,3,4,5],5:tiles('Extra terms vanish at the observations',['Input',1,2,3],['2x',2,4,6],['Extra',0,0,2],['Together',2,4,8])},
    tiles('The first two rows cannot decide',['Input',1,2,3],['First rule',2,4,6],['Second',2,4,8])),
  66:plan(splits,{
    1:[0,1,2,3],4:flow('Combine different trees',['Samples','A','B','C'],['Vote','Yes','No','Yes'],['Forest','Yes']),5:[1,2,3,4,5]},[2,3,4]),
  67:plan(tiles('The first two residuals cancel',['Predict',3,3,3],['Errors',-1,1,6],['Leaf mean',0,0,6],['New',3,3,4.5]),{
    1:[0,1,2,3,4,5],4:flow('One correction per leaf',['Residuals','−1, +1','+6'],['Mean',0,6],['Add × ¼','4, 4','5.5']),
    7:cue(boost,0,1,2,2,3,4,5,6,7,8,8),
    13:graph('Penalty shrinks the leaf correction',l=>4/(2+l),0,6,0,1,2,4,6),
    17:flow('Where can a tree split?',['Inputs','Numeric','Category'],['Prepare','Bins','Past labels'],['Learn','Threshold'])}),
  68:plan(graph('Signed score on either side of two',x=>2*x-4,0,4,0,2,1.5,2.5),{
    1:[0,1,2,3,4],4:graph('Hinge loss vs signed margin',s=>Math.max(0,1-s),-2,3,-1,0,.5,1,2),
    8:graph('Similarity falls with distance',d=>Math.exp(-d*d),0,3,0,1,2,3)},cuts),
  69:plan(cue(clusters(9),0,2,3),{1:[0,1,2,3,4],4:clusters(20),6:clusters(20),8:clusters(20),
    11:mixture,
    15:bars('Weight each observation by its share',['Near',1.5],['Far',2.5],['New mean',1.5,2.5])},clusters(20)),
  70:plan(bars('Choose the smaller expected cost',['Risk',.15],['Act',.85],['Wait',1.35]),{
    1:[0,1,2],2:[3,4],3:flow('A decision has two ways to be wrong',['Action','Predict +','Predict −'],['Error','False +','False −'],['Weight','1 − p','p']),
    5:graph('Example with true chance 0.7',p=>.7*(1-p)**2+.3*p*p,0,1,0,.3,.5,.7,1)},
    tiles('Each fold gets a turn outside training',['Round 1','Test','Fit','Fit'],['Round 2','Fit','Test','Fit'],['Round 3','Fit','Fit','Test'])),
};
