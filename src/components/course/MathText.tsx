import { Latex } from '../engine/Latex';

// Short assignments stay with their sentence. Give multi-step substitutions
// their own line. The delimiters are authored with the reading.
export function MathText({text}:{text:string}) {
  const parts=text.split('$');
  return <>{parts.map((part,j) => {
    if (!(j%2)) return part;
    const separate = (part.length > 24 || (part.length>9 && part.split('=').length>2))
      && parts[j+1].startsWith('.');
    if (separate) {
      // Keep sentence punctuation with its equation, even on a narrow screen.
      parts[j+1]=parts[j+1].slice(1);
      return <span key={j} className="atlas-token long"><Latex math={part}/>.</span>;
    }
    return <Latex key={j} math={part} className="atlas-token"/>;
  })}</>;
}

// Older practice cards use Unicode expressions rather than TeX. Preserve the
// original notation and keep complete calculations together inside the card.
export function PracticeText({text}:{text:string}) {
  return <>{text.split(/(\[[^\]\n]{1,65}\]|(?<![\p{L}\d])(?:[−-]?\d*\.?\d+|[A-Za-zλβγθσμŷεπ](?!\p{L})|\([^()]{1,22}\))(?:\s*[=+×÷−≈<>/]\s*(?:\([^()]{1,24}\)|[−-]?\d*\.?\d+[²³%]?|[a-zA-Zλβγθσμŷεπ](?!\p{L})))+)/gu)
    .map((part,i)=>i%2?<span className="atlas-token" key={i}>{part}</span>:part)}</>;
}
