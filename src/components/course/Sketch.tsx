import type { SketchName } from '../../data/visualLessons';

const blue='#88c5ff', mint='#7de7ca', amber='#ffcb82', muted='#9daec7';
const matrix = (rows:number,cols:number,size:number,fill:(i:number,j:number)=>string) =>
  Array.from({length:rows*cols},(_,i)=>{
    const row=Math.floor(i/cols),col=i%cols;
    return <rect key={i} x={col*size} y={row*size} width={size-2} height={size-2} rx={2} fill={fill(row,col)}/>;
  });

function Counts({split}:{split:boolean}){
  if(split) return <svg viewBox="0 0 320 130" role="img" aria-label="The parent splits into three positives on the left and one positive with four negatives on the right.">
    <path d="M160 35L70 80 M160 35L250 80" stroke={muted} strokeWidth="1.8"/>
    {[[160,23,4,4],[70,89,3,0],[250,89,1,4]].map(([x,y,pos,neg])=>
      <g transform={`translate(${x} ${y})`} key={x}>
        <rect x={-(pos+neg)*10-4} y={-16} width={(pos+neg)*20+8} height="32" fill="#1c3042" rx="9"/>
        {Array.from({length:pos+neg},(_,i)=><text key={i} x={20*i-10*(pos+neg-1)} y={5} fill={i<pos?mint:amber} fontWeight={700}>{i<pos?'+':'−'}</text>)}
      </g>)}
    <text x={70} y={124}>Pure group</text><text x={250} y={124}>Mixed group</text>
  </svg>;
  return <svg viewBox="0 0 320 150" role="img" aria-label="Of 100 cases, eight positives and twelve negatives are flagged. Two positives and 78 negatives are unflagged.">
    <g transform="translate(8 8)">
      {matrix(10,10,13,(r,c)=>r===0?(c<8?mint:blue):r*10+c<22?amber:'#364e66')}
      <rect x="-3" y="-3" width="134" height="17" rx="3" stroke="#fff" fill="none"/>
    </g>
    {['8 found','2 missed','12 false alarms','78 correct negatives'].map((name,i)=><g key={i}>
      <rect x="153" y={18+i*30} rx="3" width="11" height="11" fill={[mint,blue,amber,'#364e66'][i]}/>
      <text x="170" y={28+i*30} textAnchor="start">{name}</text>
    </g>)}
  </svg>;
}

function Windows({stride}:{stride:number}){
  const values=stride===1?[2,2,7,7]:[1,2,3,4,5,6];
  const width=240/values.length, size=stride===1?2:3;
  return <svg viewBox="0 0 320 150" role="img" aria-label={stride===1?'Three adjacent pairs produce zero, five and zero.':'Two complete windows start at positions one and three. A third window would need a seventh position.'}>
    {[0,1,2].map(r=><g key={r} transform={'translate(4 '+(r*48+6)+')'}>
      {values.map((value,c)=>{
        const active=c>=r*stride && c<r*stride+size;
        return <g transform={'translate('+(c*width)+' 0)'} key={c}>
          <rect width={width-4} height={36} rx={5} fill={active?'#214f49':'#213347'} stroke={active?mint:'none'}/>
          <text x={(width-4)/2} y={23} fill={active?mint:muted}>{value}</text>
        </g>;
      })}
      <text x="277" y={23} fill={amber}>{stride===1?'→ '+(values[r+1]-values[r]):r===2?'Short':'Fits'}</text>
    </g>)}
  </svg>;
}

function Layer({graph}:{graph:boolean}){
  if(graph) return <svg viewBox="0 0 320 102" role="img" aria-label="Neighbour values two and six each send half their value to the centre node with value three.">
    <path d="M55 56H131l-7 -5m7 5l-7 5 M265 56H189l7 -5m-7 5l7 5" stroke={mint} strokeWidth={2} fill="none"/>
    {[2,3,6].map((v,i)=><g key={i}><circle cx={34+i*126} cy={56} r={21} stroke={i===1?mint:blue} fill="#193047"/><text x={34+i*126} y={61}>{v}</text></g>)}
    <text x={94} y={39}>2 ÷ 2</text><text x={226} y={39}>6 ÷ 2</text>
  </svg>;
  return <svg viewBox="0 0 320 172" role="img" aria-label="All three input features connect to each of two neurons. Six connections supply six separate weights.">
    <text x="62" y="15">One input row</text><text x="260" y="15">Two neurons</text>
    {[0,1,2].map(i=><g key={i}>
      {[0,1].map(j=><path key={j} d={`M62 ${45+50*i} L260 ${70+50*j}`} stroke={j?amber:mint} strokeWidth={2}/>)}
      <circle cx={62} cy={45+50*i} r="18" stroke={blue} fill="#152a40"/><text x={62} y={50+i*50}>x{i+1}</text>
    </g>)}
    {[0,1].map(j=><g key={j}><circle cx={260} cy={70+50*j} r={20} stroke={j?amber:mint} fill="#18283c"/><text x={260} y={75+50*j}>{j?'B':'A'}</text></g>)}
  </svg>;
}

function Patches(){
  return <svg viewBox="0 0 320 140" role="img" aria-label="Sixteen patches become a sequence ordered from left to right, then from top to bottom.">
    <g transform="translate(4 6)">{matrix(4,4,32,(r,c)=>[blue,mint,amber,'#caacfe'][(r+c)%4]+'40')}
      {Array.from({length:16},(_,i)=><text key={i} x={15+(i%4)*32} y={20+Math.floor(i/4)*32}>{i+1}</text>)}
    </g>
    <path d="M138 68h28l-8 -6m8 6l-8 6" stroke={mint} strokeWidth={2} fill="none"/>
    <text x="241" y="35">Sequence order</text>
    <text x="241" y="60" fill={blue}>1, 2, 3, 4,</text>
    <text x="241" y="83" fill={mint}>5, 6, 7, 8, …</text>
    <text x="241" y="107">16 positions</text>
  </svg>;
}

export function Sketch({name}:{name:SketchName}){
  switch(name){
    case 'cases': return <Counts split={false}/>;
    case 'tree': return <Counts split/>;
    case 'graph': return <Layer graph/>;
    case 'layer': return <Layer graph={false}/>;
    case 'convolution': return <Windows stride={1}/>;
    case 'stride': return <Windows stride={2}/>;
    case 'patches': return <Patches/>;
  }
}
