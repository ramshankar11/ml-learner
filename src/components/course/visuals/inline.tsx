import { bars, graph, plot, shares, study, tiles, vectors, type Study } from './instruments';
import type { ExampleID } from '../../../data/inlineLessons';
import { arrow, blue, gold, mint, grid, white, label, segment, rect, range } from '../Stage';

const imagePatch=study('Compare opposite corners',4,n=>{
  const pixels=[1,2,4,2,1,0,0,1,3];
  const values=[0,2,1,-2];
  return <>
    {pixels.map((value,i)=><g key={i}>
      {rect(21+41*(i%3),44+41*Math.floor(i/3),38,38,blue,3)}
      {label(40+41*(i%3),69+41*Math.floor(i/3),value,'#0e2030',17)}
    </g>)}
    {n<3&&rect(18+(n===1?41:0),41+(n===2?41:0),85,85,'none',3,gold)}
    {arrow(157,102,191,102,mint)}
    {values.map((v,i)=><g key={i}>
      {rect(207+48*(i%2),59+48*Math.floor(i/2),43,43,grid,5,n===3&&v===2?gold:undefined)}
      {label(228+48*(i%2),86+48*Math.floor(i/2),n===0||n===1&&i>1?'?':n===3?Math.max(0,v):v,n===3&&v===2?gold:white,17)}
    </g>)}
    {label(169,190,['Top left minus bottom right','Move one pixel right','Repeat on the lower row','Keep the largest response'][n],mint)}
  </>;
});

const limitArrows=study('What changes as the sample grows?',5,n=>{
  if(n===4)return <>
    {segment(25,160,310,160,grid)}
    {segment(25,48,310,48,gold,1,true)}
    {label(245,39,'Limit ≈ 0.607',gold)}
    {[1,2,4,8,64].map((k,j)=>{
      const value=(1-1/(2*k))**k;
      const h=value*112/Math.exp(-.5);
      return <g key={k}>
        {rect(32+56*j,160-h,45,h,blue,3)}
        {label(54+56*j,88,value.toFixed(3),'#142236',12)}
        {label(54+56*j,181,'n = '+k,white,12)}
      </g>;
    })}
  </>;
  const a=n===3?.24:.88;
  const x=104+70*Math.cos(a);
  return <>
    <circle cx="104" cy="108" r="70" fill="none" stroke={grid}/>
    {segment(26,108,183,108,grid)}
    {segment(104,35,104,181,grid)}
    {[-1,1].map(sign=><g key={sign}>
      {arrow(104,108,x,108+sign*70*Math.sin(a),blue,2.5)}
    </g>)}
    {n>0&&arrow(104,108,x,108,mint,3)}
    {n===2&&arrow(104,108,104+70*Math.cos(a*2),108-70*Math.sin(a*2),gold,3)}
    {label(257,78,'Opposite turns',blue)}
    {n>0&&label(257,107,'Mean arrow',mint)}
    {n===2&&label(257,136,'Two turns',gold)}
    {n===3&&label(257,136,'Smaller angle',gold)}
    {label(170,194,['Two possible draws, −1 and 1','Vertical parts cancel','The two upward turns add','The mean is now closer to one'][n],white,13)}
  </>;
});

export const exampleArt:Record<ExampleID,Study> = {
  "math-1":tiles('Follow each input down its column',['Input',1,2,3],['First rule',3,5,7],['Below 6?','yes','yes','no'],['Square',9,25,'blocked']),
  "math-2":bars('Each new piece halves the gap',['First',1],['Second',1,.5],['Third',1,.5,.25],['Limit',2]),
  "math-4":tiles('Compare the two sides',['x',1,2,3],['Square',1,4,9],['Double',2,4,6]),
  "math-3":vectors('The arrow turns around the origin',[2,3,'Start'],[-3,2,'Quarter turn'],[-3/Math.sqrt(13),2/Math.sqrt(13),'Unit direction']),
  "math-12":tiles('Nearly identical equations',['x + y',2,2],['x + 1.01y',2.01,2.02],['Difference',.01,.02],['Solved y',1,2]),
  "math-5":graph('The curve y = x²',x=>x*x,0,3,2,2.1,3),
  "proof-3":tiles('Choose the factors that supply a fraction',['Factors',2,4,10],['Pairs',1,6,45],['Pair term',.25,.375,.45],['Limit',.5,.5,.5]),
  "math-13":plot('Recompute the slope at each point',[0,2],[.5,3],[1,4.5]),
  "math-6":tiles('Change x or y, then read their product',['Start','2','3',6],['Move x','2.1','3',6.3],['Move y','2','3.1',6.2]),
  "math-10":graph('Loss across the possible settings',w=>(w-3)**2,0,4,3,1,2),
  "math-9":tiles('Counts out of ten observations',['Group','Yes','No'],['A',3,1],['B',2,4],['All',5,5]),
  "math-8":tiles('Recorded errors in two groups',['Group A',1,3],['Group B',5,7],['Means',2,6]),
  "math-17":shares('A uniform draw between zero and one',['Whole',1],['Left half',.5,.5],['First quarter',.25,.25,.5]),
  "proof-30":bars('Four fair tosses, sixteen possible orders',['0 heads',1],['1 head',4],['2 heads',6],['3 heads',4],['4 heads',1]),
  "proof-30-continued":limitArrows,
  "math-16":graph('A bound on the chance of a large miss',n=>Math.min(1,2*Math.exp(-.02*n)),50,400,50,100,200),
  "proof-36":graph('Largest variance for a given mean',m=>m*(1-m),0,1,.1,.5,.9),
  "proof-36-weights":tiles('Outcomes 0 and 1, viewed side by side',['Start',.5,.5],['Multiplier',1,3],['New share',.25,.75],['Variance','0.75 × 0.25',0.1875]),
  "proof-36-continued":graph('Choose a weight for a gap of 0.1',t=>100*(t*t/8-.1*t),0,.8,0,.1,.2,.4),
  "math-11":graph('Keep x + y equal to five',x=>x*x+(5-x)**2,0,5,1,2,2.5),
  "proof-19":vectors('Perpendicular directions stay separate',[1,1,'First axis'],[-1,1,'Second axis'],[3,3,'First stretched'],[-1,1,'Second stays']),
  "math-7":tiles('Follow one connection through a batch',['Input',1,3],['Slope back',0,1],['Products',0,3],['Totals','w = 3','b = 1']),
  "math-15":tiles('Compare four positions',['Signal',2,1,-2,-1],['Cosine',1,0,-1,0],['Sine',0,1,0,-1],['Rebuilt',2,1,-2,-1]),
  "math-14":tiles('Two independent steps',['First',1,1,-1,-1],['Second',1,-1,1,-1],['End',2,0,0,-2]),
  "math-18":bars('Variance adds over independent steps',['One step',1],['Four quarters',.25,.25,.25,.25],['Too small',.0625,.0625,.0625,.0625]),
  "project-1":tiles('The same house before and after learning',['Size','120','120'],['Weight',2,2.4],['Bias',4,4.4],['Prediction',6,6.8],['Loss',4,1.44]),
  "project-2":bars('Compare one probability with two cutoffs',['Before',.5],['After',.6225],['Cutoff A',.5],['Cutoff B',.8]),
  "project-3":tiles('Weekly orders per customer',['Orders',1,3,8,12],['Closest',1,1,8,8],['New centre',2,2,10,10],['New cost',1,1,4,4]),
  "project-4":tiles('Both slopes use the old settings',['Weights',1,2],['Slopes',8,4],['Updated',.6,1.8],['Loss',1,.7056]),
  "project-5":imagePatch,
  "project-10":bars('Undo the same mixture',['Clean',3],['Noisy',2.4,-.6],['Corrected',1.8,.3],['Recovered',2.625]),
  "project-7":bars('Compare both choices in today’s units',['Stop',3],['Wait',1,3],['Old estimate',2],['New estimate',2,1]),
  "project-9":tiles('Rows of the weight update',['Left',1,2],['Row one',1,-1],['Row two',2,-2],['Output',6,-3]),
  "project-8":vectors('Which passages are closest?',[1,0,'Question and A'],[1,1,'Passage B'],[0,1,'Passage C']),
  "project-6":tiles('The last token reads both positions',['Tokens','we','run'],['Scores',0,1],['Shares',.269,.731],['Next token',.675,.325]),
  "proof-82":tiles('Two routes from scores to a loss',['Values',2,4],['Shares',.5,.5],['Value slopes',.5,.5],['Score slopes',-.5,.5]),
  "compare-1":tiles('Start with the answer you need',['Output','Amount','Label','Group'],['Known?','Prices','Classes','Neither'],['First model','Line','Tree','k-means']),
  "bridge-diffusion":vectors('One position, two prediction targets',[1,1,'Noisy point'],[1,0,'Noise part',1,1],[2,1,'Flow step',1,1]),
  "bridge-rag-search":tiles('Which passage should reach the model?',['Passage','A','B'],['Meaning',.95,.8],['Exact ID',0,1],['Combined',.475,.9]),
  "bridge-rope-multimodal":vectors('Rotate a pair of coordinates',[1,0,'Patch A'],[0,1,'Patch B'],[-1,0,'Patch C']),
  "bridge-scaling-reasoning":bars('Independent attempts at the same problem',['One try',.5],['Two tries',.5,.25],['Three tries',.5,.25,.125]),
  "bridge-lora-quant":bars('Storage in bytes, ignoring scale metadata',['Full weights',20000],['Four-bit',5000],['With update',5000,800]),
  "bridge-moe":tiles('Eight assignments to four experts',['Balanced',2,2,2,2],['Uneven',4,2,1,1],['Idle slots',0,2,3,3]),
  "bridge-attention-flash":tiles('One query looks back',['Keys',1,2,3],['Values',4,5,6],['Scores',1,2,3]),
  "bridge-rlhf-dpo":tiles('Two answers to one prompt',['Reply','A','B'],['Preferred','yes','no'],['Rewards',3,1],['From mean',1,-1]),
};
