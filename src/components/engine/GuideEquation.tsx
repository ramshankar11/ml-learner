import { useEffect, useRef, useState } from 'react';
import { Latex } from './Latex';

// A comma followed by a wide space separates independent statements in the guides.
// Keep each statement intact and let the browser wrap between them.
export function GuideEquation({math}: {math:string}) {
  const ref = useRef<HTMLDivElement>(null);
  const [wide,setWide] = useState(false);
  useEffect(()=>{
    const host = ref.current;
    if(!host) return;
    const measure = ()=>setWide(Array.from(host.querySelectorAll('.katex-display')).some(el=>el.scrollWidth>el.clientWidth+2));
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    void document.fonts?.ready.then(measure);
    return ()=>observer.disconnect();
  },[math]);
  const statements = math.split(/,\\qquad\s*|,\\quad\s*/);
  return <>
    <div ref={ref} className="flex flex-wrap items-center gap-x-4 justify-center">
      {statements.map((part,i)=><Latex key={i} math={part} display className="min-w-0 max-w-full text-[#F1F5F9]"/>)}
    </div>
    {wide && <p className="text-xs text-[#96c9ff]">Scroll the equation sideways to see every term.</p>}
  </>;
}
