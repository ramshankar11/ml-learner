import { workings } from '../../data/workings';
import { Calculation } from './Working';
import { MathText } from './MathText';
import { Fragment } from 'react';
import { breaths,lessonTrack } from '../../data/lessonTrack';
import { explanations } from '../../data/explanations';
import type { CourseStep } from '../../data/course';
import { figureFor, readingText } from '../../data/courseConnections';
import { Latex } from '../engine/Latex';
import { Figure } from './Figure';

function Passage({text,note}:{text:string;note?:string}) {
  const parts=text.split('$');
  if (parts.length === 3 && !parts[0] && !parts[2])
    return <div className="formula-reading">
      <Latex display math={parts[1]} className="atlas-equation text-[clamp(14px,4.4vw,1em)]"/>
      {note&&<div className="formula-note">{note}</div>}
    </div>;
  const lines=text.length>260?breaths(text):[text];
  return <p>{lines.map((line,i)=><span className="reading-thought" key={i}><MathText text={line}/>{' '}</span>)}</p>;
}

export function Reading({step}: {step: CourseStep}) {
  const paragraphs=readingText(step);
  const notes=new Map(lessonTrack(step.key).filter(b=>b.paragraph&&b.equation).map(b=>[b.paragraph,b.text]));
  const end=explanations[step.key];
  const at=workings[step.key].after ?? paragraphs.length;
  const example = figureFor(step);
  const headings = new Map(example?.headings);
  return <article className="atlas-reading" key={step.key}>
    {paragraphs.map((text,i) => <Fragment key={i}>
      {headings.has(i+1) && <h2>{headings.get(i+1)}</h2>}
      <Passage text={text} note={notes.get(i+1)}/>
      {example?.after===i+1 && <Figure example={example}/>}
      {at===i+1 && <Calculation code={step.key}/>}
    </Fragment>)}
    <aside className="lesson-application">
      <h2>{end.question}</h2>
      <div>{end.application}</div>
    </aside>
  </article>;
}
