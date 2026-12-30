import {diagram} from './Diagrams';
import type { ReactNode } from 'react';

const teal='#70e6c7', gold='#ffc479', blue='#88bcff', faint='#354c65';
const list=(n:number)=>Array.from({length:n},(_,i)=>i);
function Stage({children,label}:{children: ReactNode;label:string}) {
  return <svg viewBox="0 0 320 166" role="img" aria-label={label} className="film-art">{children}</svg>;
}
function axes(x:number,y:number) {
  return <path d={'M18 '+y+'H303 M'+x+' 6V157'} stroke={faint} strokeWidth={1.5}/>;
}
function Fit({n}:{n:number}){
  const x=(j:number)=>36+60*j, y=(j:number)=>144-j*14;
  return <Stage label="The doubled inputs fall one unit below each target. Raising the line predicts nine for four.">
    {axes(36,144)}
    {list(4).map(j=><text key={j} x={x(j+1)} y={160}>{j+1}</text>)}
    {n>=1&&<path className="ink" pathLength={1} d="M96 102H156V74H216V46" stroke={blue} fill="none" strokeDasharray="4 3"/>}
    {n>=2&&<line x1={x(0)} y1={y(n>2?1:0)} x2={x(n>3?4:3)} y2={y(n>3?9:n>2?7:6)} stroke={teal} strokeWidth={2.6}/>}
    {[1,2,3].map(j=><g key={j}>
      <circle cx={x(j)} cy={y(2*j+1)} fill={gold} r={5}/>
      <text x={x(j)-13} y={y(2*j+1)-7} fill={gold}>{2*j+1}</text>
      {n>=2&&<circle cx={x(j)} cy={y(2*j+(n>2?1:0))} fill={teal} r={n>2?3:4}/>}
    </g>)}
    {n===4&&<g className="enter"><circle cx="276" cy="18" r="6" fill="none" stroke={teal} strokeWidth="2"/><text x={294} y={22} fill={teal}>9</text></g>}
  </Stage>;
}
function GridMap({n,area}:{n:number;area:boolean}){
  const first=n>0, second=n>1;
  const u=first?2:1,v=first?1:0,w=area&&second?1:0,z=second?3:1;
  const scale=area?31:13;
  const X=(i:number,j:number)=> (area?107:100)+scale*(i*u+j*w);
  const Y=(i:number,j:number)=>146-scale*(i*v+j*z);
  const a=area?1:4,b=area?1:2;
  const edge=(i:number,j:number,h:number,k:number,color:string,width=1)=>
    <line x1={X(i,j)} y1={Y(i,j)} x2={X(h,k)} y2={Y(h,k)} stroke={color} strokeWidth={width}/>;
  return <Stage label="The basis directions move with the grid. The shaded region follows the same two step counts.">
    {list(12).map(t=><g key={t}>{edge(t-3,-5,t-3,12,faint)}{edge(-5,t-3,20,t-3,faint)}</g>)}
    <polygon points={'0,0 '+a+',0 '+a+','+b+' 0,'+b} transform={'matrix('+[u*scale,-v*scale,w*scale,-z*scale,X(0,0),146].join(' ')+')'} fill="#70e6c72f"/>
    {edge(0,0,a,0,gold,3)}{edge(a,0,a,b,teal,3)}{edge(0,0,0,b,teal,2)}{edge(0,b,a,b,gold,2)}
    <circle cx={X(a,b)} cy={Y(a,b)} r="5" fill="white"/>
    <text x={X(a,b)+33} y={Y(a,b)+4}>[{a*u+b*w}, {a*v+b*z}]</text>
    <text x={X(0,0)-14} y={155}>0</text>
  </Stage>;
}
function Cases({n}:{n:number}){
  const focus=(i:number)=>n===0?true:n===1?i<10:i<8||i>=10&&i<22;
  return <Stage label="One hundred cases with eight true flags, two misses and twelve false flags.">
    {list(100).map(i=><circle key={i} cx={25+14*(i%10)} cy={20+14*Math.floor(i/10)} r={focus(i)?5.3:3.5}
      fill={i<8?teal:i<10?gold:i<22?blue:'#5c7187'} opacity={focus(i)?1:.22}/>)}
    {['8 caught','2 missed','12 false flags','78 other'].map((word,i)=>
      <text key={word} x="178" y={43+i*27} textAnchor="start" fill={[teal,gold,blue,'#bbc9da'][i]}>{word}</text>)}
  </Stage>;
}
function Window({n}:{n:number}){
  const pos=Math.max(0,n-1);
  return <Stage label="One two-entry filter slides from a flat pair over the edge and back onto a flat pair.">
    {[2,2,7,7].map((v,i)=><g key={i}><rect x={39+i*62} y={25} width={55} height="46" rx="4" fill={v===7?'#b2d6f8':'#244364'}/><text x={66+i*62} y="54" fill={v===7?'#101b2a':'white'}>{v}</text></g>)}
    <rect x={34+pos*62} y="19" width="127" height="59" fill="none" rx="7" stroke={gold} strokeWidth="3"/>
    <text x={66+pos*62} y={100} fill={gold}>−1</text><text x={128+pos*62} y={100} fill={gold}>+1</text>
    {[0,5,0].map((v,i)=><g key={i}><rect x={72+i*62} y={116} width={50} height="33" rx="6" fill="#1b3744"/>
      <text x={97+i*62} y="138" fill={teal}>{i<n?v:'?'}</text></g>)}
  </Stage>;
}
function Slope({n}:{n:number}){
  const h=[1,1,.4,.025][n],x=(v:number)=>32+83*v,y=(v:number)=>149-14*v;
  const lo=1.1,hi=3.1;
  return <Stage label="A line through two points on a parabola approaches the tangent at two as the gap shrinks.">
    {axes(32,149)}
    <polyline className="ink" pathLength={1} fill="none" stroke={teal} strokeWidth="2.5" points={list(101).map(i=>x(.031*i)+','+y((.031*i)**2)).join(' ')}/>
    {n>0&&<><line x1={x(lo)} y1={y(4+(lo-2)*(4+h))} x2={x(hi)} y2={y(4+(hi-2)*(4+h))} stroke={gold} strokeWidth="2"/>
      <circle cx={x(2+h)} cy={y((2+h)**2)} r={5} fill={gold}/></>}
    <circle cx={x(2)} cy={y(4)} r={4} fill="white"/><text x={179} y="87">[2, 4]</text>
  </Stage>;
}
function Route({n,attention}:{n:number;attention:boolean}) {
  if(attention) return <Stage label="Two paths mix the values two and ten in proportion to their attention weights.">
    {[2,10].map((v,i)=><g key={v}>
      <path d={'M61 '+(i?127:37)+' C170 '+(i?127:37)+' 159 82 255 82'} fill="none" stroke={i?gold:teal}
        strokeWidth={n<2?6:i?4:16} opacity={.8}/>
      <text x={34} y={i?131:41}>{v}</text>
      <text x={148} y={i?148:27} fill={i?gold:teal}>{n<2?(i?'Score 0':'Score 2'):(i?'19.6%':'80.4%')}</text>
    </g>)}<text x={281} y={87}>{n>=3?'3.56':'?'}</text></Stage>;
  return <Stage label="Forward values travel right. Loss slopes return to the two weights in reverse order.">
    {['Input','Hidden','Guess','Loss'].map((word,i)=><g key={word}>
      {i<3&&<line x1={38+81*i} x2={119+81*i} y1={73} y2={73} stroke={n>=4-i?gold:faint} strokeWidth="3"/>}
      <text x={38+81*i} y="28">{word}</text>
      <circle cx={38+81*i} cy={73} r={23} fill="#162e40" stroke={teal}/>
      <text x={38+81*i} y="78">{[2,2,4,1][i]}</text>
      {i>0&&n>=5-i&&<text className="enter" x={-2+81*i} y={132} fill={gold}>{['','← 8','← 4','← 2'][i]}</text>}
    </g>)}
  </Stage>;
}
function Bars({values,labels}:{values:number[];labels:string[]}) {
  const width=254/values.length;
  return <Stage label={labels.map((l,i)=>l+' '+values[i]).join(', ')}>
    {values.map((v,i)=>{
      const h=87*Math.abs(v)/(Math.max(...values.map(Math.abs),1));
      return <g key={i}>
        <rect x={33+(i+.18)*width} y={126-h} width={width*.64} height={h} rx={4} fill={i%2?gold:teal}/>
        <text x={33+(i+.5)*width} y={116-h}>{v}</text>
        <text x={33+(i+.5)*width} y={149}>{labels[i]}</text>
      </g>;
    })}
  </Stage>;
}

export function drawing(key:string,n:number) {
  switch(key) {
    case 'intro-4':case 'lesson-68':return <NumberLine n={n} split={key==='lesson-68'}/>;
    case 'intro-5':return <Difference n={n}/>;
    case 'lesson-46':return <Parabola n={n}/>;
    case 'lesson-49':return <Projection n={n}/>;
    case 'lesson-8':case 'lesson-10':case 'lesson-11':case 'lesson-19':case 'lesson-26':case 'lesson-63':
      return <Arrows n={n} code={key}/>;
    case 'lesson-117':return <Patches n={n}/>;
    case 'lesson-87':return <Bars values={n===2?[10000,40000]:n===1?[10000,0]:[100,200]} labels={['Original','Double length']}/>;
    case 'lesson-74':return <Bars values={[6,n===0?6:3]} labels={['Old cell','Remaining']}/>;
    case 'lesson-112':return <Bars values={n? [2000000,n===1?0:500000]:[16,4]} labels={['Original','Quantised']}/>;
    case 'lesson-110':return <Bars values={[[.6,.3,.1],[.6,.3,0],[.667,.333,0]][n]} labels={['First','Second','Third']}/>;
    case 'lesson-84':return <Bars values={[[0,0,0],[.8,.1,.1],[.1,.2,.7]][n]} labels={['First','Second','Third']}/>;
    case 'lesson-131':return <Bars values={n<4?[.5,.5]:[.599,.401]} labels={['Correct class','Other']}/>;
    case 'intro-1':return <Fit n={n}/>;
    case 'lesson-12':case 'lesson-16':return <GridMap n={n} area={key==='lesson-16'}/>;
    case 'lesson-20':return <Slope n={n}/>;
    case 'lesson-32':case 'lesson-48':return <Cases n={n}/>;
    case 'lesson-54':case 'lesson-82':return <Route n={n} attention={key==='lesson-82'}/>;
    case 'lesson-71':return <Window n={n}/>;
    case 'lesson-3':return <Bars values={[[4,4],[6,8],[8,16]][n]} labels={['Add two','Double']}/>;
    case 'lesson-28':return <Bars values={n===0?[5,5,5]:[0,0,15]} labels={['First','Second','Third']}/>;
    case 'lesson-29':return <Bars values={n===0?[6,6]:n===1?[2,12]:[3,.5]} labels={['First','Second']}/>;
    case 'lesson-42':return <Bars values={n===0?[2,8]:n===1?[0,36]:[9,9]} labels={n===0?['Target A','Target B']:['Squared miss A','Squared miss B']}/>;
    case 'lesson-102':return <Bars values={n===0?[0,0,8]:n===1?[0,4,8]:[2,4,8]} labels={['First','Middle','Last']}/>;
    default:return diagram(key,n) ?? <Shape code={key} n={n}/>;
  }
}

function Parabola({n}:{n:number}) {
  const x=(w:number)=>34+41*w,y=(w:number)=>144-12*(w-3)**2;
  const value=[1,1,2,6][n];
  return <Stage label="The loss is lowest at weight three. Starting at one, a short step helps but a larger step overshoots to six.">
    {axes(34,144)}
    <polyline className="ink" pathLength={1} points={list(121).map(i=>x(i/20)+','+y(i/20)).join(' ')} stroke={teal} fill="none" strokeWidth={2.5}/>
    {list(7).map(i=><text key={i} x={x(i)} y={161}>{i}</text>)}
    {n===1&&<line x1={x(0)} y1={48} x2={x(2)} y2={144} stroke={gold} strokeWidth="2"/>}
    {n>1&&<><circle cx={x(1)} cy={y(1)} r="5" stroke={gold} fill="none"/>
      <line x1={x(1)} x2={x(value)} y1={135} y2={135} stroke={gold} strokeWidth="3"/>
      <path d={'M'+x(value)+' 135l-6 -5v10Z'} fill={gold}/></>}
    <circle cx={x(value)} cy={y(value)} r={5} fill={gold}/>
    <text x={x(value)-2} y={y(value)-13}>Loss {(value-3)**2}</text>
  </Stage>;
}
function Projection({n}:{n:number}){
  const d=n===1?-1:1;
  return <Stage label="The same three points cast overlapping shadows on the perpendicular axis and different shadows along the diagonal.">
    {axes(160,83)}
    <line x1={85} y1={83+d*75} x2={235} y2={83-d*75} stroke={teal} strokeWidth={n?3:0}/>
    {[-1,0,1].map(j=><g key={j}>
      <circle cx={160+j*51} cy={83-j*51} r={8} fill="none" stroke={gold} strokeWidth={2}/>
      <line x1={160+j*51} y1={83-j*51} x2={160+j*(n===1?0:51)} y2={83-j*(n===1?0:51)} stroke={gold} strokeDasharray="4 3"/>
      <circle cx={160+j*(n===1?0:51)} cy={83-j*(n===1?0:51)} r={5} fill={teal}/>
    </g>)}
  </Stage>;
}
function Difference({n}:{n:number}){
  return <Stage label="Predictions either side of their targets have opposite signed errors but equal squared errors.">
    {axes(32,83)}
    {[-1,1].map((v,j)=>{
      const sy=n<2?83+v*45:38;
      return <g key={j}>
        <rect x={85+108*j} y={Math.min(sy,83)} width={n<2?14:45} height={45} rx={2} fill={j?gold:teal}/>
        <text x={96+108*j} y={sy+(sy<83?-10:18)}>{n<2?(j?'−2':'+2'):'4'}</text>
      </g>;
    })}
    {n%2===1&&<line x1={50} x2={282} y1={n===1?83:38} y2={n===1?83:38} stroke="white" strokeDasharray="5 4"/>}
  </Stage>;
}
function NumberLine({n,split}:{n:number;split:boolean}){
  const point=split?[4,3.2,4][n]:[0,0,1,1][n];
  return <Stage label={split?'Compare the clearance on either side of the moving boundary.':'The bias lifts the whole line while preserving its slope.'}>
    {split?<>{axes(18,85)}
      <circle cx={65} cy={85} r={9} fill={gold}/><circle cx={255} cy={85} r={9} fill={teal}/>
      <text x={65} y={117}>3</text><text x={255} y={117}>5</text>
      {n>0&&<><line x1={65+95*(point-3)} y1={43} x2={65+95*(point-3)} y2={132} stroke={blue} strokeWidth={3}/>
        <text x={65+95*(point-3)} y={31}>{point}</text></>}
    </>:<>
      {axes(43,148)}
      {[0,1,2,3].map(i=><g key={i}>
        <circle cx={43+i*72} cy={102-i*27} r={5} fill={gold}/>
        <line x1={43+i*72} y1={102-i*27} x2={43+i*72} y2={142-i*27} stroke={gold} strokeDasharray="4 3"/>
      </g>)}
      <line x1={43} y1={142-40*point} x2={259} y2={61-40*point} stroke={teal} strokeWidth="3"/>
      {n>0&&<circle cx={43} cy={142-40*point} r="6" fill={teal}/>}
    </>}
  </Stage>;
}
function Arrows({n,code}:{n:number;code:string}){
  const pairs:Record<string,number[][]> = {
    'lesson-8':[[1,2,2,4],[1,2,2,4],[-1,-2,2,4],[0,1,2,4]],
    'lesson-10':[[1,2,2,-1],[1,2,2,-1],[1,2,2,-1]],
    'lesson-11':[[1,1,2,0],[3,3,2,0],[.707,.707,1,0]],
    'lesson-19':[[1,.5,1,.5],[1,.5,-1,-.5],[1,.5,-2,-1]],
    'lesson-26':[[3,-4,3,-4],[3,-4,-3,4],[3,-4,-.6,.8]],
    'lesson-63':[[6,8,6,8],[6,8,3,4],[3,4,5,5]],
  };
  const [x,y,u,v]=pairs[code][n],unit=code==='lesson-63'?9:code==='lesson-19'?58:code==='lesson-10'?33:18;
  return <Stage label="Compare the directions and lengths of the two arrows.">
    {axes(160,83)}
    {code==='lesson-8'&&<line x1="120" y1="163" x2="200" y2="3" stroke={faint} strokeWidth="2"/>}
    {[ [x,y],[u,v] ].map(([a,b],j)=>{
      const color=j?gold:teal,dx=unit*a,dy=-unit*b;
      return <g key={j} style={{transform:'translate(160px,83px) rotate('+Math.atan2(dy,dx)+'rad)'}}>
        <line x1="0" y1="0" x2={Math.hypot(dx,dy)} y2="0" stroke={color} strokeWidth={j?2.5:4}/>
        <polygon points="0,0 -9,-4 -9,4" transform={'translate('+Math.hypot(dx,dy)+',0)'} fill={color}/>
      </g>;
    })}
    {code==='lesson-10' && n===2 && <path className="ink" pathLength="1" d="M166 71l12 6 -6 12" stroke="white" fill="none"/>}
  </Stage>;
}
function Patches({n}:{n:number}){
  const d=n===2?8:4;
  return <Stage label="Halving patch width and height quadruples the number of patches.">
    {list(d*d).map(i=><rect key={i} width={144/d-2} height={144/d-2} rx={2} x={88+(i%d)*144/d} y={11+Math.floor(i/d)*144/d}
      fill={[teal,blue,gold][(i+Math.floor(i/d))%3]} opacity={n===0?.32:.86}/>)}
  </Stage>;
}

function Shape({code,n}:{code:string;n:number}){
  switch(code){
    case 'lesson-2':return <Stage label="The line starts at five and climbs three per input step.">
      {axes(38,143)}
      <line x1="38" y1="100" x2={n===2?272:194} y2={n===2?19:46} stroke={teal} strokeWidth="2"/>
      {[0,1,2,3].map(i=><g key={i}>
        <text x={38+i*78} y={160}>{i}</text>
        {i>0&&n>0&&<path className="ink" pathLength="1" d={'M'+(38+78*(i-1))+' '+(100-27*(i-1))+'h78v-27'} fill="none" stroke={blue} strokeWidth="2"/>}
        {(n>0||i%2===0)&&<><circle cx={38+78*i} cy={100-27*i} r={4} fill={gold}/><text x={24+78*i} y={96-27*i}>{5+3*i}</text></>}
      </g>)}
    </Stage>;
    case 'lesson-7':return <Stage label="A wide rectangle becomes tall when height and width switch.">
      <rect x={n===2?145:92.5} y={n===2?15.5:68} width={n===2?30:135} height={n===2?135:30} stroke={gold} fill="#ffc47933"/>
      <text x={n===2?129:72} y={86}>{n===2?9:2}</text>
      <text x="160" y={n===2?164:118}>{n===2?2:9}</text>
    </Stage>;
    case 'lesson-9':return <Stage label="A horizontal distance of three and a vertical distance of four form a right triangle.">
      {axes(76,144)}
      <circle cx="122" cy="121" r={4} fill={gold}/><circle cx="191" cy="29" r={4} fill={gold}/>
      {n>0&&<><path d="M122 121H191V29" className="ink" pathLength="1" fill="none" stroke={gold} strokeWidth="2"/><text x="156" y="138">3</text><text x="203" y="80">4</text></>}
      {n>1&&<><path className="ink" pathLength="1" d="M122 121L191 29" stroke={teal} strokeWidth="3"/><text x="140" y="73">5</text></>}
    </Stage>;
    case 'lesson-23':return <Stage label="The increasing rate fills a triangle exactly half the area of the rectangle.">
      {axes(52,138)}
      <rect x={52} y={18} width="215" height="120" fill={n===1?'#ffb97866':'none'} stroke={faint}/>
      <path d="M52 138 L267 18 V138Z" fill={n===2?'#70e6c766':'none'}/>
      <path pathLength="1" className="ink" d="M52 138L267 18" stroke={teal} strokeWidth="3"/>
      <text x={32} y={21}>4</text><text x={270} y={156}>3 s</text>
    </Stage>;
    case 'lesson-33':return <Bars values={n<2?[0,0,0,0,10]:[2,2,2,2,2]} labels={['1','2','3','4','5']}/>;
    case 'lesson-66':case 'lesson-70':return <Stage label={code==='lesson-66'?'One example compared with ninety-nine others.':'Eighty expected positives compared to fifty observed.'}>
      {list(100).map(i=><rect key={i} x={93+i%10*14} y={14+Math.floor(i/10)*14} width="11" height="11" rx="2"
        fill={code==='lesson-66'?(i===0?gold:teal):i<(n===2?50:80)?teal:faint}/>)}
    </Stage>;
    case 'lesson-79':return <Stage label="Repeated pairs merge while the letters stay in the same order.">
      {['low','low','log'].map((word,j)=><g key={j}>
        {list(3).map(i=><g key={i}>
          <rect x={84+i*52} y={9+51*j} width={i===0&&n?(n===2&&j<2?150:98):46} height="44" rx="6"
            fill={i===0&&n?'#245e59':'#254263'} opacity={(i===1&&n)||(i===2&&n===2&&j<2)?0:1}/>
          <text x={107+i*52} y={36+51*j}>{word[i]}</text>
        </g>)}
      </g>)}
    </Stage>;
    case 'lesson-92':return <Bars values={n===0?[.8,.6]:[.64,.36]} labels={n===0?['Signal scale','Noise scale']:['Signal variance','Noise variance']}/>;
    case 'lesson-105':return <Bars values={n===0?[8,7,1,3]:[0,0,1,3]} labels={['Prompt 1','Prompt 2','Reply 1','Reply 2']}/>;
    case 'lesson-123':return <Bars values={n===0?[.8,.19,.01]:[.8,.01,.19]} labels={['First','Second','Third']}/>;
    case 'lesson-130':return <Stage label="A third variable influences the decision and outcome. Random assignment breaks the incoming link to the decision.">
      <text x={160} y="25">Third factor</text>
      <path d="M70 125H238l-7 -5m7 5l-7 5" stroke={gold} strokeDasharray="5 3" fill="none" strokeWidth={2}/>
      <text x="158" y="112">Effect?</text>
      <path d="M145 37L57 109l3 -10m-3 10l12 -1" fill="none" stroke={blue} strokeWidth={2} opacity={n===1?1:0}/>
      <path d="M175 37L252 109l-2 -10m2 10l-12 -1" fill="none" stroke={blue} strokeWidth={2} opacity={n===0?0:1}/>
      <text x="50" y="151">Choice</text><text x="263" y="151">Outcome</text>
    </Stage>;
  }
}
