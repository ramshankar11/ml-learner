import { workings } from '../../data/workings';
import { Calculation } from './Working';
import { MathText } from './MathText';
import { Fragment } from 'react';
import type { CourseStep } from '../../data/course';
import { figureFor, readingText } from '../../data/courseConnections';
import { Latex } from '../engine/Latex';
import { Figure } from './Figure';

function Passage({text}:{text:string}) {
  const parts=text.split('$');
  if (parts.length === 3 && !parts[0] && !parts[2])
    return <Latex display math={parts[1]} className="atlas-equation text-[clamp(14px,4.4vw,1em)]"/>;
  return <p><MathText text={text}/></p>;
}

export function Reading({step}: {step: CourseStep}) {
  const paragraphs=readingText(step);
  const at=workings[step.key].after ?? paragraphs.length;
  const example = figureFor(step);
  const headings = new Map(example?.headings);
  return <article className="atlas-reading" key={step.key}>
    {paragraphs.map((text,i) => <Fragment key={i}>
      {headings.has(i+1) && <h2>{headings.get(i+1)}</h2>}
      <Passage text={text}/>
      {example?.after===i+1 && <Figure example={example}/>}
      {at===i+1 && <Calculation code={step.key}/>}
    </Fragment>)}
  </article>;
}
