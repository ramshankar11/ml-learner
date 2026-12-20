import { Fragment } from 'react';
import { BookOpen } from 'lucide-react';
import { getConceptGuide } from '../../data/conceptGuides';

interface ConceptDeepDiveCardProps {
  lessonId: number;
}

/** Safely turns lightweight *emphasis* spans into italic <em> elements (zero raw HTML). */
function renderEmphasis(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) =>
    part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
      <em key={idx} className="italic text-[#E2E8F0]">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export function ConceptDeepDiveCard({ lessonId }: ConceptDeepDiveCardProps) {
  const guide = getConceptGuide(lessonId);
  if (!guide) return null;

  return (
    <section
      aria-label="Concept name origin and purpose"
      className="py-4 border-y border-[#1E293B] space-y-3"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-[#93C5FD]">
        <BookOpen className="w-3.5 h-3.5 shrink-0" />
        <span>Plain-English breakdown · Name, meaning & purpose</span>
      </div>

      <dl className="space-y-2.5 text-[13.5px] leading-relaxed">
        <div>
          <dt className="inline font-semibold text-[#F1F5F9]">Why it’s called that: </dt>
          <dd className="inline text-[#CBD5E1]">{renderEmphasis(guide.whyCalled)}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[#F1F5F9]">What it really means: </dt>
          <dd className="inline text-[#CBD5E1]">{renderEmphasis(guide.meaning)}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[#F1F5F9]">What it achieves: </dt>
          <dd className="inline text-[#CBD5E1]">{renderEmphasis(guide.whatItAchieves)}</dd>
        </div>
      </dl>

      <p className="text-[12.5px] leading-relaxed text-[#94A3B8] pt-1">
        <strong className="text-[#6EE7B7]">Explain it to a friend:</strong> {renderEmphasis(guide.friendSummary)}
      </p>
    </section>
  );
}
