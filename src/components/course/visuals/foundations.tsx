import { smallTurn, downhill, residual } from './details';
import { plan, bars, shares, tiles, flow, dense, vectors, plot, graph, gridOf, cue, study, type Plan } from './instruments';
import { range, segment, rect, label, arrow, mint, gold, blue, rose, grid, dim, white } from '../Stage';

const half=study('Count backwards from one whole',3,n=><>
  {range(n===0?1:3).map(i=><g key={i}>
    {range(2**(i+1)).map(j=><g key={j}>
      {rect(26+256*j/(2**(i+1)),44+i*41,256/2**(i+1)-2,28,j?grid:mint,2)}
    </g>)}
    {label(305,64+i*41,['½','¼','⅛'][i],mint,17)}
    {n===2&&label(41,64+i*41,-1-i,'#10232b',13)}
    {n===2&&segment(21,44+i*41,21,72+i*41,gold,2)}
  </g>)}
  {label(170,179,['Undo one doubling','Halve three times','⅛ is three steps below one'][n],white)}
</>);
const powers=graph('Double once per step',x=>2**x,-2,4,0,1,2,3,4);
const sums=tiles('One address at a time',['Index',1,2,3],['Value',2,5,3],['Sum',2,7,10],['Product',2,10,30]);
const norm=vectors('From a displacement to a direction',[3,0,'Across'],[3,4,'Up',3,0],[3,4,'Displacement'],[.6,.8,'Unit step']);
const multiply=flow('Match coordinates, then add',['Input',2,3],['Products',8,-3],['Total',5]);
const offset=study('Why a common lift disappears',4,n=><>
  {[0,1].map(i=><g key={i}>
    {segment(21,162-i*62,319,162-i*62,grid)}
    {rect(48,141-i*62,60,19,blue,2)}
    {rect(108,141-i*62,i?120:0,19,mint,2)}
    <g opacity={n>1?.23:1}>{rect(108+i*120,141-i*62,30,19,gold,2)}</g>
    {label(79,136-i*62,'2',blue)}{label(123+i*120,136-i*62,'1',gold)}
    {label(295,155-i*62,i?'7':'3',white)}
  </g>)}
  {n>0&&label(167,74,'4 more',mint)}
  {n>1&&<>{arrow(111,177,227,177,mint)}{label(169,192,'rise = 4',mint,12)}</>}
  {label(169,45,n===0?'Same bias on both rows':n===1?'Longer input adds four':n===2?'Remove both gold pieces':'Two steps, two per step',white)}
</>);
const square=study('Each side is 2x + 1',4,n=><>
  {[['4x²',0,0,106,106],['2x',106,0,38,106],['2x',0,106,106,38],['1',106,106,38,38]].map(([v,x,y,w,h],i)=>
    <g key={i}>{rect(40+Number(x),37+Number(y),Number(w)-2,Number(h)-2,n===0||n===1&&i>=2?grid:[blue,mint,mint,gold][i] as string,2)}
      {n>0&&(i<2||n>1)&&label(40+Number(x)+Number(w)/2,40+Number(y)+Number(h)/2,v,'#09192a',16)}
    </g>)}
  {label(249,73,'Top strip',blue)}{label(249,94,n>0?'4x² + 2x':'?',white)}
  {label(249,133,'Bottom strip',mint)}{label(249,154,n>1?'2x + 1':'?',white)}
  {n===3&&segment(34,142,188,142,gold,3)}
</>);
const staircase=study('Two staircases fill one rectangle',4,n=><>
  {range(5).map(i=><g key={i}>
    {range(6).map(j=><g key={j}>
      {rect(43+j*28,42+i*28,26,26,i>=j?(i===4&&n===0?grid:i===4?gold:mint):n>=2?blue:grid,2)}
    </g>)}
    {label(25,60+i*28,i+1,dim)}
  </g>)}
  {label(272,74,n===0?'1 + … + 4':n===1?'Add 5':'5 × 6',white)}
  {label(272,113,n<2?n?'15':'10':n===2?'30':'30 ÷ 2',gold,19)}
  {n===3&&label(272,148,'15 each',mint)}
</>);

// The area, not the height, counts observations. Both bins use one
// horizontal scale (14.4 pixels per unit) and one density scale.
const histogram=study('What fraction lies in each interval?',4,n=><>
  {segment(24,155,312,155,dim)}
  {[0,5,20].map(x=><g key={x}>{label(24+14.4*x,177,x,dim)}</g>)}
  {[[24,72,4],[96,216,1]].map(([x,width,count],i)=>{
    const height=count*25*72/width;
    const c=i?gold:blue;
    return <g key={x}>
      {rect(x,155-height,width,height,c,0)}
      {label(x+width/2,158-height/2-(i?14:0),n===0?count:count+'/5',i?gold:'#0b1928',14)}
      {n>=2&&label(x+width/2,(i?131:146)-height,i?'0.0133…':'0.16',c,14)}
    </g>;
  })}
  {n===0&&label(206,78,'Count by interval',white)}
  {n===1&&label(206,78,'Widths differ',gold)}
  {n>=2&&label(206,61,'Height = share ÷ width',white,13)}
  {n===3&&label(206,88,'Area = share',mint)}
</>);
const alerts=study('Keep the eight hits in sight',4,n=><>
  {range(100).map(i=>{
    const hit=i<8,positive=i<10,flag=hit||i>=10&&i<19;
    const inside=n===2?positive:n===3?flag:true;
    return <g key={i} opacity={inside?1:.13}>
      {rect(14+i%10*15,35+Math.floor(i/10)*15,12,12,
        n>0&&flag?hit?mint:gold:positive?blue:grid,2)}
    </g>;
  })}
  {label(249,65,n===0?'10 positive':'8 true alerts',n===0?blue:mint)}
  {label(249,92,n===0?'90 negative':n===2?'2 missed':'9 false alerts',n===0?dim:n===2?blue:gold)}
  {n>0&&label(249,136,['','17 alerts','8 of 10','8 of 17'][n],white,17)}
  {n>1&&label(249,163,n===2?'Recall':'Precision',mint)}
</>);

// Keep both scales fixed. As h falls the chord becomes a tangent.
const localSlope=study('From two points to a local slope',4,n=>{
  const x=(v:number)=>45+235*(v-2.8),y=(v:number)=>158-22*(v-8);
  const h=[0,.7,.3,0][n],end=3+h;
  return <>
    {segment(22,158,316,158,dim)}
    <polyline points={range(101).map(i=>{const t=2.8+i/100;return x(t)+','+y(t*t);}).join(' ')}
      stroke={blue} fill="none" strokeWidth="3"/>
    {segment(x(3),158,x(3),y(9),dim,1,true)}
    {n>0&&segment(x(2.86),y(9-.14*(6+h)),x(3.8),y(9+.8*(6+h)),mint,2.5)}
    {n>0&&n<3&&<>
      {segment(x(3),y(9),x(end),y(9),gold,2,true)}
      {segment(x(end),y(9),x(end),y(end*end),gold,2,true)}
      <circle cx={x(end)} cy={y(end*end)} r="5" fill={gold}/>
    </>}
    <circle cx={x(3)} cy={y(9)} r="5" fill={mint}/>
    {label(70,48,n===0?'At x = 3':n===3?'As h → 0':'h = '+h,gold)}
    {label(70,72,n===0?'Height 9':'Slope '+(6+h),mint)}
    {label(170,182,n===0?'Start at (3, 9)':n===3?'Tangent at a single point':'Slope = rise ÷ horizontal step',white)}
  </>;
});
const saddle=study('Two cuts through the same flat point',3,n=><>
  {range(2).map(i=>{
    const x=84+172*i,c=i?gold:blue;
    return <g key={i}>
      {segment(x-72,105,x+72,105,dim)}
      {segment(x,44,x,166,dim)}
      <path d={'M'+(x-65)+' '+(i?161:49)+' Q '+x+' '+(i?49:161)+' '+(x+65)+' '+(i?161:49)}
        fill="none" stroke={n>i?c:grid} strokeWidth="3"/>
      <circle cx={x} cy="105" r="4" fill={white}/>
      {n>i&&<circle cx={x+65} cy={i?161:49} r="5" fill={c}/>}
      {label(x,185,i?'Along y':'Along x',c)}
    </g>;
  })}
</>);

const bits=study('The same share on two scales',3,n=><>
  {range(5).map(i=><g key={i}>
    {rect(30+56*i,52,53,43,n>0&&i>1?mint:grid,4)}
    {label(57+56*i,80,i>1?1:0,n>0&&i>1?'#0e1b29':white)}
    {n===2&&range(20).map(j=><g key={j}>
      {rect(31+56*i+10*(j%5),115+10*Math.floor(j/5),9,9,i>1?mint:grid,1)}
    </g>)}
  </g>)}
  {label(170,181,['Five observations','Three of five','Sixty of one hundred'][n],white)}
</>);
export const foundations:Record<number,Plan>={
  [-1]:plan(bars('One extra unit on each prediction',['Double 3',6],['Target',6,1],['At four',8,1])),
  [-2]:plan(bars('One input, two heights',['Input',2],['Measured',5],['Prediction',4])),
  [-3]:plan(bars('Undo the last operation first',['Whole',3,3,1],['Remove 1',3,3],['One half',3])),
  [-4]:plan(tiles('Same at two, different at three',['Input',2,3],['2x + 1',5,7],['x + 3',5,6])),
  [-5]:plan(bars('Opposite misses still have area',['Low',-2],['High',2],['Squared',4,4],['Average',4])),
  [-6]:plan(bars('A fresh test at input four',['Double',8],['Lift by 1',8,1],['Observed',8])),
  [-7]:plan(flow('Which operation comes first?',['Start',3],['Line / x²',7,9],['Answers',49,19])),
  1:plan(square),
  2:plan(cue(graph('A new line through (2,7) and (5,13)',x=>2*x+3,0,5,2,5,0,5),1,2,3),
    {1:[0,1,2,3],4:offset,8:graph('Read the same line in either direction',x=>2*x+1,0,4,3,1),9:residual}),
  3:plan(bars('Growth acts on the new total',['Fifth of 10',2],['First gain',10,2],['Next gain',12,2.4]),{
    1:[0,1,2,3],2:powers,5:plot('Multiply by 1.2 every period',[0,10],[1,12],[2,14.4]),
    6:plot('Growth, then the same rate of decay',[0,10],[1,12],[2,9.6]),
    7:plot('More divisions of one unit of time',[1,2],[2,2.25],[4,1.25**4],[8,1.125**8],[16,1.0625**16]),
    9:bars('Fill half of what remains',['First',1],['Second',1,.5],['Third',1,.5,.25],['Limit',2])}),
  4:plan(half,{1:[0,1,2],3:plot('Steps add when factors multiply',[0,1],[1,2],[2,4],[3,8],[4,16],[5,32]),
    5:graph('Number to its base-two logarithm',Math.log2,.125,8,1,2,4,8,1,.5,.125)}),
  5:plan(tiles('Redistribute twelve units equally',['Original',6,2,4],['Move two',-2,2,0],['Equal',4,4,4]),{
    1:sums,4:[1,2,3,4],5:cue(sums,2,3),6:shares('One of four equals 25 of a hundred',['Quarters',.25,.25,.25,.25],['Percent',.25,.75]),7:bars('The tallest pile is at address 2',['Index 1',2],['Index 2',5],['Index 3',3]),8:staircase},sums),
  6:plan(tiles('What survives two decimal places?',['Inputs',1.004,1.001],['Stored',1,1],['Difference',.003,0]),{
    1:[0,1,2,3],3:graph('Repeated halves approach zero',x=>.5**x,0,12,0,1,3,6,12),
    5:tiles('Subtract the largest score first',['Scores',1000,1001],['Shift by',-1001,-1001],['Safe scores',-1,0],['Exp',.368,1]),
    8:flow('Keep the common scale outside',['Scores','a','b'],['Shift','a − c','b − c'],['Exp','≤ 1','≤ 1'],['Sum','≤ 2'])},[2,3,4]),
  7:plan(vectors('A correction, then a stretch',[2,5,'Start'],[1,8,'Correction',2,5],[2,16,'Double']),{
    1:[0,1],2:vectors('Add corresponding components',[2,3,'First'],[3,2,'Change',2,3],[3,2,'Result']),4:[2,3,4],
    6:tiles('Each coordinate has its own change',['Weight','w₁','w₂','w₃'],['Change','Δ₁','Δ₂','Δ₃'],['Updated','w₁ + Δ₁','w₂ + Δ₂','w₃ + Δ₃'])}),
  8:plan(vectors('There is still only one direction',[2,3,'One copy'],[6,9,'Three copies'],[8,12,'One of each']),{
    1:[0,1],4:[2,3,0,1],6:vectors('Build the same destination another way',[1,1,'First basis'],[1,-1,'Second basis'],[2,2,'Two copies'],[3,1,'One copy',2,2],[3,1,'Sum'])}),
  9:plan(cue(norm,1,2,3),{1:[0,1,4],4:[2,3,4],6:norm,8:norm}),
  10:plan(vectors('Opposite contributions cancel',[2,3,'First vector'],[3,-2,'Quarter turn']),{
    1:[0,1,2,3],4:vectors('Only the parallel part contributes',[1,0,'Unit axis'],[2,3,'Vector'],[2,0,'Projection'],[2,3,'Remainder',2,0]),
    7:vectors('A quarter turn leaves zero overlap',[4,-1,'Weights'],[1,4,'Perpendicular'])},multiply),
  11:plan(cue(flow('Row times column',['Row','3   4'],['Column',3,4],['Squares',9,16],['Sum',25]),0,1,3),{
    1:[0,1],2:[2,3,4],5:vectors('Two unit vectors, changing alignment',[1,0,'Fixed'],[.707,.707,'Acute'],[0,1,'Right angle'],[-1,0,'Opposite']),
    7:graph('Cosine of the angle in degrees',x=>Math.cos(x*Math.PI/180),0,180,0,45,90,135,180,90,0)}),
  12:plan(cue(flow('Read the same pair twice',['Inputs','4, 5'],['Multiply','8 + 5','0 + 15'],['Sum',13,15]),0,1,2),{
    1:flow('Two separate dot products',['Input','4, 2'],['Products','8 + 0','4 + 6'],['Output',8,10]),4:[1,2,3,4],
    6:vectors('Columns are the new coordinate steps',[2,1,'First column'],[2,4,'Add second',2,1],[2,4,'Combined'])},tiles('One dot product per row',['Input',4,2],['Row 1','2 × 4','0 × 2'],['Row 2','1 × 4','3 × 2'],['Totals',8,10])),
  13:plan(cue(tiles('Inner addresses must match',['Row',1,4],['Column',2,5],['Products',2,20],['Sum',22]),0,1,3),{
    1:[0,1,2,3,4],3:dense('Each output reads three products',['Input',1,2,3,4],['B',1,2,3],['A',1,2]),
    5:flow('Compare the order of the two maps',['Input','1, 1'],['First','B → 2, 3','A → 3, 1'],['Then','A → 8, 3','B → 6, 3']),
    8:flow('Pair along the shared index',['Row','aᵢ₁','aᵢ₂'],['Column','b₁ⱼ','b₂ⱼ'],['Add','(AB)ᵢⱼ'])},[2,3,4]),
  14:plan(dense('Every row receives the same offset',['Input','1, 2','3, 4'],['Bias','+2, −1'],['Result','3, 1','5, 3']),{
    1:[0,1,2],3:tiles('An offset belongs to each feature',['Row 1','x₁','x₂'],['Add',1,3],['Row 2','y₁','y₂'],['Add',1,3]),
    5:tiles('Dot each row with both rows',['First',1,2],['Second',3,4],['First vs.',5,11],['Second vs.',11,25]),
    8:flow('Undo the order of the links',['Output','y'],['Aᵀ','Aᵀy'],['Bᵀ','BᵀAᵀy'])},[0,1,2]),
  15:plan(gridOf('Two examples of three rows by four',6,4,4,12,24),{1:[3,2,1,0],2:[0,1,2,3],3:gridOf('One channel, one image, a batch',6,10,3,12,60),
    4:[0,1,2,3,4]},[0,1,2,3]),
  16:plan(study('Same area, opposite orientation',2,n=><>
    {range(6).map(i=><g key={i}>{rect(84+56*(i%3),52+56*Math.floor(i/3),53,53,n?rose:mint,3)}</g>)}
    {arrow(81,165,n?81:249,n?52:165,gold,4)}{arrow(81,165,n?249:81,n?165:52,blue,4)}
    {label(170,188,n?'First up, then right':'First right, then up',white)}
  </>),{1:[0,1,2,3,4],5:vectors('Parallel columns enclose no area',[2,0,'First'],[0,3,'Independent'],[3,0,'Parallel'])}),
  17:plan(flow('A sum loses the order',['Inputs','1, 4','2, 3'],['Same sum',5,5],['Difference',-3,-1]),{
    1:[0,1,2],2:[3,4],4:flow('An inverse needs independent rows',['Input','x₁','x₂'],['Apply A','y₁','y₂'],['Undo A','x₁','x₂']),
    7:graph('Divide a small discrepancy by 0.001',x=>x*1000,0,.01,0,.001,.01)},[3,4]),
  18:plan(vectors('Convert, shear, then convert back',[4,3,'Old coordinates'],[7,3,'After shear'],[3.5,3,'New coordinates']),{
    1:[0,1,2,3,4],5:flow('A change of coordinates surrounds A',['New','v'],['B','Bv'],['A','ABv'],['B⁻¹','v′'])}),
  19:plan(vectors('The vertical direction is preserved',[0,3,'Original'],[0,15,'Five copies']),{
    1:[0,1,2,3,4],5:graph('Zero determinant at 1 and 3',x=>(2-x)**2-1,0,4,0,1,2,3),
    8:vectors('A quarter turn has no fixed real axis',[1,0,'Start'],[0,1,'Quarter turn'],[-1,0,'Half turn'])},[0,1,2,4]),
  20:plan(localSlope,{
    5:graph('On the square curve, close in on two',x=>x*x,1,3,3,2.5,2.1,2),
    8:graph('A corner has two different slopes',Math.abs,-1,1,-1,-.2,0,.2,1)}),
  21:plan(bars('Each term contributes its own slope',['Square',8],['Linear',3],['Total',8,3]),{
    1:[0,1,2,3,4],6:graph('Cubic slope at different inputs',x=>3*x*x,0,3,1,2),
    7:graph('The exponential is its own slope',Math.exp,-1,2,-1,0,1,2),
    8:graph('The log grows more slowly',Math.log,.2,4,.5,1,2,4),
    9:vectors('Position and perpendicular velocity',[1,0,'Radius'],[0,1,'Velocity'],[.707,.707,'Radius at 45°'],[-.707,.707,'New velocity']),10:smallTurn},[0,1,3]),
  22:plan(flow('Carry a rate through a reciprocal',['Input','x'],['Inner','u','u′'],['Outer','1 / u','−u′ / u²']),{
    3:dense('Both factors respond to x',['Input','x'],['Change','Δa','Δb'],['Pieces','b Δa','a Δb'],['Sum','Δ(ab)']),
    6:flow('Along a chain the rates multiply',['x',2],['3x − 2',4],['Square',16])}),
  23:plan(study('Area swept out by speed',3,n=><>
    {segment(39,163,309,163,dim)}{segment(39,163,39,30,dim)}
    {n>=1&&<polygon points="39,163 169,163 169,99" fill={blue}/>}
    {n>=2&&<polygon points="169,163 169,99 299,35 299,163" fill={gold}/>}
    {segment(39,163,299,35,mint,3)}
    {[0,1,2].map(i=><g key={i}>{label(39+130*i,183,i,white)}</g>)}
    {n>=1&&label(137,148,1,'#101e30')}{n>=2&&label(235,125,3,'#101e30',19)}
  </>),{1:[0,1,2,3,4],5:graph('Accumulated area grows as t²',x=>x*x,0,2,0,1,1.1,2),
    8:flow('Carry the current rate to the next step',['Start','x'],['Change','rate × h'],['Next','x + Δx'])}),
  24:plan(graph('A flat tangent can still curve up',x=>x*x,-.15,.15,0,-.1,.1),{
    1:[0,1,2,3,4],6:graph('At the minimum the slope vanishes',x=>x*x,-1,1,-1,0,1),
    7:bars('Approximating e at input one',['Constant',1],['Linear',1,1],['Quadratic',1,1,.5],['Cubic',1,1,.5,1/6],['Limit',Math.E])}),
  25:plan(flow('One error, two routes back',['Loss','e²'],['Slope','2e'],['Weight / bias','2ex','2e']),{
    1:[0,1,2,3,4],4:graph('Changing w shifts the error by 3h',h=>(-3+3*h)**2,0,.2,.2,.1,.01,0),
    7:dense('One contribution per input',['Error','2e'],['Feature','x₁','x₂','x₃'],['Slope','2ex₁','2ex₂','2ex₃'])},[0,2,1,4]),
  26:plan(graph('A negative slope moves w right',w=>(w-4)**2,0,5,1,1,1.6),{1:[0,1,2,3,4],4:bars('Add the two predicted changes',['Weight',-.18],['Bias',-.12],['Together',-.18,-.12]),6:bars('Perpendicular steps cancel',['Weight',-.18],['Bias',.18],['Net',-.18,.18])}),
  27:plan(saddle,{1:[0,1,2,3,4],
    3:study('The chord stays above the bowl',5,n=>{
      const x=50+60*n,y=158-(n-2)**2*28;
      return <><path d="M50 46 Q170 270 290 46" stroke={mint} strokeWidth="3" fill="none"/>
        {segment(50,46,290,46,blue,3)}{segment(x,46,x,y,gold,3)}
        <circle cx={x} cy={y} r={6} fill={gold}/>{label(170,187,'Gold gap ≥ 0',gold)}</>;
    }),5:downhill,8:bars('Errors 1 and 3, each with weight ½',['Mean error',.5,1.5],['Mean of 1, 9',.5,4.5],['Square of 2',4])}),
  28:plan(bits,{
    1:[0,1,2,3],4:bars('Deviations from five sum to zero',['Below',-4,-3,-3,-2],['Above',12],['Total',-12,12]),
    6:[0,4],7:histogram,9:shares('Shares sum to one',['At 1',.2],['At 2',.2,.4],['At 3',.2,.4,.2],['At 17',.2,.4,.2,.2])}),
  29:plan(bars('Same squared gaps, different divisors',['Centre',4],['Squares',4,4],['Population',4],['Sample',8]),{
    16:tiles('Centre the three observations',['Data',10,12,14],['Gaps',-2,0,2],['Squares',4,0,4]),
    17:bars('The sum of squares stays fixed',['Squared',4,4],['Divide by 3',8/3],['Divide by 2',4]),
    20:tiles('The last gap is fixed by the others',['First two',-2,0,'?'],['Sum = 0',-2,0,2]),
    21:flow('Reuse the ruler fitted on training data',['Examples','Training','Test'],['Scale','μ, σ'],['Apply','z train','z test']),
    22:flow('Compare shifts in units of spread',['Change',100,.1],['Divide by','100','0.1'],['Scaled',1,1])}),
  30:plan(rings(),{1:[0,1,2],4:[2,3,4],8:graph('Density at a standardised distance',x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),-3,3,-3,-1,0,1,3),
    11:rings(),15:shares('Area assigns probability to intervals',['Left half',.5],['Both halves',.5,.5]),17:[0,1,2]}),
  31:plan(bars('Scale both parts of the ratio',['Y factor',10],['Cov. factor',10],['SD factor',10],['Ratio',1]),{
    1:[0,1,2,3],4:[3,4],7:vectors('Centred patterns point opposite ways',[1,-1,'First pattern'],[-2,2,'Second pattern']),
    8:graph('Zero linear trend can hide a curve',x=>x*x,-2,2,-2,-1,0,1,2)},[1,2,3]),
  32:plan(alerts,{
    9:shares('Independence leaves the share unchanged',['All',.5,.5],['Given B',.5,.5])}),
  33:plan(cue(bars('Probability scales each payoff',['One gain',1.5],['Other loss',-1.5],['Mean',1.5,-1.5]),0,2),{
    1:[0,1,2,3,4],4:flow('Two ways to measure spread',['Outcome','X'],['Centre','X − μ'],['Square','(X − μ)²'],['Mean','Var X']),
    7:graph('Variance of a mean in units of σ²',x=>1/x,1,10,1,2,4,10),
    8:bars('Estimating a mean uses one degree',['Before',4],['Fit mean',3,1],['Remaining',3]),
    11:flow('Each observation gets one vote',['Values','10, 20','60'],['Mean',15,60],['Weighted',10,20],['Sum',30])},[0,1,2]),
  34:plan(flow('Three successes per failure',['Four trials','3 yes','1 no'],['Odds','3 to 1'],['Log',1.099]),{
    1:[0,1,2,3,4],3:graph('Likelihood of one success in two trials',p=>2*p*(1-p),0,1,0,.25,.5,.75,1),
    4:graph('Log odds as the probability changes',p=>Math.log(p/(1-p)),.02,.98,.2,.5,.8),
    5:flow('Evidence scales the odds',['Before','Odds'],['Evidence','× ratio'],['After','New odds'])},
    tiles('Reverse the outcomes, reverse the sign',['Success',8,5,2],['Failure',2,5,8],['Odds',4,1,.25],['Log odds',1.386,0,-1.386])),
  35:plan(flow('Three disjoint ways to win twice',['Order','HHT','HTH','THH'],['Each','p²(1−p)','p²(1−p)','p²(1−p)'],['Combine','× 3']),{
    1:[0,1,2,3],2:[2,3,4],4:graph('Peak at eight successes out of ten',p=>p**8*(1-p)**2,0,1,.5,.7,.8,.9,.8),
    7:tiles('Move the one tail',['Order 1','H','H','T'],['Order 2','H','T','H'],['Order 3','T','H','H'])}),
  36:plan(shares('Normal curve split into regions',['Up to 1.96',.975,.025],['Middle',.025,.95,.025],['At ±2',.02275,.9545,.02275]),{
    1:[0,1,2,3,4],4:flow('Sample again with replacement',['Data','a','b','c'],['One draw','b','a','b'],['Summary','Mean']),
    5:graph('Standard normal density',x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),-3,3,-1.96,0,1.96,2),
    8:flow('Each resample has the original size',['Original','List'],['Replace','Draw 1','Draw 2','Draw 3'],['Compare','Means'])},[1,2,3]),
  37:plan(gridOf('Each answer removes half the choices',2,4,4,2,1),{1:[0,1,2,3,4],4:graph('Surprise measured in bits',p=>-Math.log2(p),.0625,1,1,.5,.25,.125),
    5:shares('Common messages cost fewer bits',['Common',.9,.1],['Certain',1])}),
  38:plan(bars('Bits per observation',['Matched',1],['Wrong split',.161,1.161],['Average',1.322],['Excess',.322]),{
    1:[0,1,2,3,4],6:graph('The gap t − 1 − ln(t) bottoms at zero',x=>x-1-Math.log(x),.1,3,.1,.5,1,2,1),
    10:graph('Cost climbs near probability zero',p=>-Math.log(p),.001,1,1,.5,.1,.01,.001)}),
  39:plan(bars('Compare the same event',['Observed',.5],['Independent',.25],['Twice as big',.25,.25]),{
    1:[0,1,2,3,4],4:tiles('All the mass sits on the diagonal',['X = 0',.5,0],['X = 1',0,.5],['If separate',.25,.25])},[1,3,4]),
};
function rings(){
  return study('Same distance, same height',3,n=><>
    {range(12).map(i=><circle key={i} cx={104} cy={109} r={74-6*i} fill={blue} opacity=".09"/>)}
    {segment(104,109,152,109,dim,2)}{segment(152,109,152,73,dim,2)}
    {arrow(104,109,152,73,gold,3)}
    {n>0&&<circle cx={104} cy={109} r={60} stroke={mint} fill="none" strokeWidth={2}/>}
    {n>1&&<circle cx={104} cy={109} r={65} stroke={gold} opacity=".55" fill="none" strokeWidth={9}/>}
    {label(252,76,'Radius r',gold)}{label(252,106,'r² = x² + y²',white)}
    {n>1&&label(252,138,'Thin ring',gold)}
  </>);
}
