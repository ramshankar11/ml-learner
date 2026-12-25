import { type CourseStep } from '../../data/course';
import { readingText } from '../../data/courseConnections';
import { Latex } from '../engine/Latex';

export function Reading({step}: {step: CourseStep}) {
  return <article className="space-y-5 text-[17px] sm:text-[18px] leading-[1.8] text-[#d9e3ef]">
    {readingText(step).map((text, i) => {
      const parts = text.split('$');
      if (parts.length === 3 && !parts[0] && !parts[2])
        return <Latex key={i} display math={parts[1]} className="text-[clamp(14px,4.4vw,1em)] text-[#b9e6f5]"/>;
      return <p key={i}>{parts.map((part,j) => j%2
        ? <Latex key={j} math={part} className="inline-block align-middle max-w-full overflow-x-auto text-[#c8e6ff]"/>
        : part)}</p>;
    })}
  </article>;
}
