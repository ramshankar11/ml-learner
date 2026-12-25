import { Fragment } from 'react';
import type { CourseStep } from '../../data/course';
import { figureFor, readingText } from '../../data/courseConnections';
import { Latex } from '../engine/Latex';
import { Figure } from './Figure';

function Passage({text}:{text:string}) {
  const parts=text.split('$');
  if (parts.length === 3 && !parts[0] && !parts[2])
    return <Latex display math={parts[1]} className="atlas-equation text-[clamp(14px,4.4vw,1em)]"/>;
  return <p>{parts.map((part,j) => j%2
    ? <Latex key={j} math={part} className="inline-block align-middle max-w-full overflow-x-auto text-[#c8e6ff]"/>
    : part)}</p>;
}

export function Reading({step}: {step: CourseStep}) {
  const example = figureFor(step);
  const headings = new Map(example?.headings);
  return <article className="atlas-reading" key={step.key}>
    {readingText(step).map((text,i) => <Fragment key={i}>
      {headings.has(i+1) && <h2>{headings.get(i+1)}</h2>}
      <Passage text={text}/>
      {example?.after===i+1 && <Figure example={example}/>}
    </Fragment>)}
  </article>;
}
