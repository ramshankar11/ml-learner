import katex from 'katex';
import type { Beat } from '../../data/lessonTrack';

// Short expressions embedded in spoken sentences use KaTeX's structured
// MathML. Full displayed equations have their own authored explanations.
const names:Record<string,string>={
  '⋅':' times ','↦':' maps to ','Φ':' phi ','Σ':' sigma ','⌊':' floor of ','⌋':', ','⁵':' to the fifth power ',
  '×':' times ','·':' times ','−':' minus ','+':' plus ','=':' equals ','±':' plus or minus ','≠':' is different from ',
  '→':' becomes ','←':' becomes ','≈':' approximately ','≥':' at least ','≤':' at most ','>':' greater than ','<':' less than ',
  'Δ':' delta ','∇':' gradient ','∂':' partial ','π':' pi ','θ':' theta ','λ':' lambda ','σ':' sigma ','μ':' mu ',
  'α':' alpha ','β':' beta ','γ':' gamma ','φ':' phi ','δ':' delta ','η':' eta ','ε':' epsilon ','ϵ':' epsilon ',
  '∞':' infinity ','∑':' sum ','∏':' product ','√':' square root ','∫':' integral ','∣':' given ','∈':' belongs to ',
  '∩':' intersection ','∪':' union ','∝':' proportional to ','ℓ':' loss ','…':' and so on ','⋯':' and so on ',
  '/':' divided by ','%':' percent ','′':' prime ','‖':' norm ','ln':' natural log ','exp':' exponential ','^':' to the power ',
  '(':', ',')':', ','[':', ',']':', ', ',':', ','⁡':'','⁢':' times ',
};
function powerName(power:string,voice:string){
  switch(power){
    case '2':return ' squared';
    case '3':return ' cubed';
    case 'T':case '⊤':return ' transpose';
    case '′':return ' prime';
    default:return ' to the power '+voice;
  }
}
function read(node:Element):string{
  const kids=[...node.children];
  const parts=kids.map(read);
  const text=node.textContent?.trim()??'';
  switch(node.localName){
    case 'annotation':case 'mspace':return '';
    case 'mfrac':return ' '+parts[0]+' over '+parts[1]+' ';
    case 'msqrt':return 'the square root of '+parts.join(' ');
    case 'msub':{
      if(kids[0].textContent==='∥')return ' L '+parts[1]+' norm ';
      if(kids[0].textContent==='∑')return ' sum over '+parts[1]+' of ';
      return parts[0]+' '+(kids[1]?.textContent?.match(/^[a-z]{3,}$/i)?kids[1].textContent:parts[1]);
    }
    case 'msup':return parts[0]+powerName(kids[1].textContent,parts[1]);
    case 'msubsup':
      if(!['∑','∏','∫'].includes(kids[0].textContent))
        return parts[0]+' '+parts[1]+powerName(kids[2].textContent,parts[2]);
      return parts[0]+' from '+parts[1]+' to '+parts[2]+' of ';
    case 'mover':return (kids[1]?.textContent==='^'?'predicted ':'average ')+parts[0];
    case 'munder':return parts.join(' over ');
    case 'munderover':return parts[0]+' from '+parts[1]+' to '+parts[2];
    case 'mtable':return 'matrix, '+parts.join(', next row, ');
    case 'mtr':return parts.join(', ');
  }
  if(!kids.length)return names[text]??text;
  let absolute=false, norm=false;
  return parts.map((s,i)=>{
    const prev=kids[i-1];
    const value=kids[i].textContent;
    if(value==='∣'&&kids[i].hasAttribute('stretchy')){
      absolute=!absolute;
      return absolute?' absolute value of ':', ';
    }
    if(value==='∥'){
      norm=!norm;
      return norm?' norm of ':', ';
    }
    if((prev?.localName==='mn'||prev?.textContent===')')&&
       ((kids[i].localName==='mi'&&/^\p{L}+$/u.test(value))||value==='('||kids[i].localName==='msqrt')){
      return value==='('?' times ':' times '+s;
    }
    return s;
  }).join(' ');
}
function formula(tex:string){
  if(typeof DOMParser==='undefined')return '';
  const markup=katex.renderToString(tex,{output:'mathml',strict:false,throwOnError:false});
  const xml=new DOMParser().parseFromString(markup,'text/html').querySelector('math');
  return xml?read(xml):'';
}
export function spoken(beat:Beat){
  const terms=beat.text.split('$').map((s,i)=>i%2?formula(s):s).join(' ');
  const numeric=beat.work!==undefined&&beat.equation&&!beat.lead?', '+formula(beat.equation):'';
  return (terms+numeric)
    .replace(/∥/g,' ')
    .replace(/[Α-ωϵ−∂≈′↦∝⋅⁵]/gu,c=>names[c]??c)
    .replace(/\b(ln|exp)\b/g,op=>names[op])
    .replace(/,\s*(equals|plus|minus|divided by|times)\b/g,' $1')
    .replace(/\s+/g,' ').replace(/times minus /g,'times negative ').replace(/([.?!])\s*,/g,'$1').replace(/(?:,\s*){2,}/g,', ').replace(/\s+([,.?!])/g,'$1').trim();
}
