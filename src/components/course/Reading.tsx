import { useState, type ReactNode } from 'react';
import { type CourseStep } from '../../data/course';
import { readingText } from '../../data/courseConnections';
import { Latex } from '../engine/Latex';

export function Reading({step}: {step: CourseStep}) {
  return <article className="space-y-5 text-[17px] sm:text-[18px] leading-[1.8] text-[#d9e3ef]">
    {readingText(step).map((text, i) => {
      const parts = text.split('$');
      if (parts.length === 3 && !parts[0] && !parts[2])
        return <Latex key={i} display math={parts[1]} className="text-[#b9e6f5]"/>;
      return <p key={i}>{parts.map((part,j) => j%2
        ? <Latex key={j} math={part} className="inline-block align-middle max-w-full overflow-x-auto text-[#c8e6ff]"/>
        : part)}</p>;
    })}
  </article>;
}

// Avoid starting a simulator or mounting a quiz just to read a page.
// Keep any work in progress if the learner collapses and reopens it.
export function Supplement({title, children}: {title: string; children: ReactNode}) {
  const [visited, setVisited] = useState(false);
  return <details className="border-t border-[#26354a] py-3 space-y-4"
    onToggle={event => {if (event.currentTarget.open) setVisited(true);}}>
    <summary className="cursor-pointer text-[15px] text-[#a9c9e9]">{title}</summary>
    {visited && children}
  </details>;
}
