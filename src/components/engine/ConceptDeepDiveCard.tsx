import { Fragment, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { getConceptGuide } from '../../data/conceptGuides';
import { getDeepMastery } from '../../data/deepMastery';

interface ConceptDeepDiveCardProps {
  lessonId: number;
  guided?: boolean;
}

type DeepTab = 'anatomy' | 'worked' | 'explain';

/** Safely turns lightweight *emphasis* spans from conceptGuides into italic <em> elements (zero raw HTML). */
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

export function ConceptDeepDiveCard({ lessonId, guided }: ConceptDeepDiveCardProps) {
  const guide = getConceptGuide(lessonId);
  const mastery = getDeepMastery(lessonId);
  const [activeTab, setActiveTab] = useState<DeepTab>('anatomy');
  const [selectedPieceIdx, setSelectedPieceIdx] = useState(0);

  if (!guide && !mastery) return null;

  const pieces = mastery?.formulaPieces ?? [];
  const safePieceIdx = selectedPieceIdx < pieces.length ? selectedPieceIdx : 0;
  const activePiece = pieces[safePieceIdx];

  function openFoundationsMap() {
    window.dispatchEvent(new CustomEvent('open-foundations'));
  }

  return (
    <section
      aria-label="Concept breakdown and formula anatomy"
      className="py-4 border-y border-[#1E293B] space-y-4"
    >
      {guide && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#93C5FD]">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Plain-English breakdown · Name, meaning &amp; purpose</span>
            </div>
            {!guided && <button
              type="button"
              onClick={openFoundationsMap}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6EE7B7] hover:text-[#A7F3D0] transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>Foundations Map</span>
            </button>}
          </div>

          <dl className="space-y-2 text-[13.5px] leading-relaxed">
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

          <p className="text-[12.5px] leading-relaxed text-[#94A3B8]">
            <strong className="text-[#6EE7B7]">Explain it to a friend:</strong>{' '}
            {renderEmphasis(guide.friendSummary)}
          </p>
        </div>
      )}

      {mastery && (
        <div className="pt-3 border-t border-[#1A2334] space-y-3">
          {/* Clean underline tab switcher */}
          {!guided && <div
            role="tablist"
            aria-label="First-principles formula mastery tabs"
            className="flex flex-wrap items-center gap-5 border-b border-[#1A2334]"
          >
            {(
              [
                { id: 'anatomy', label: 'Why This Formula?' },
                { id: 'worked', label: 'Worked By Hand' },
                { id: 'explain', label: 'Explain & Modern AI' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#60A5FA]" />
                  )}
                </button>
              );
            })}
          </div>}

          {(guided || activeTab === 'anatomy') && (
            <div className="space-y-3">
              <p className="text-[13.5px] font-medium leading-snug text-[#F1F5F9]">
                {mastery.formulaQuestion}
              </p>

              <p className="text-[11.5px] text-[#94A3B8]">
                Click any piece of the formula below to see why it is there and what breaks without it.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pieces.map((piece, idx) => {
                  const selected = idx === safePieceIdx;
                  return (
                    <button
                      key={`${lessonId}-piece-${idx}`}
                      type="button"
                      onClick={() => setSelectedPieceIdx(idx)}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-colors ${
                        selected
                          ? 'bg-[#131C2B] border-[#60A5FA]/70 text-[#F8FAFC]'
                          : 'bg-[#0D131F] border-[#1E293B] text-[#CBD5E1] hover:border-[#334155]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[12.5px] font-semibold tabular-nums ${
                          selected ? 'text-[#93C5FD]' : 'text-[#E2E8F0]'
                        }`}
                      >
                        {piece.symbol}
                      </span>
                      <span className="mt-1 text-[11.5px] leading-snug text-[#94A3B8] line-clamp-1">
                        {piece.whyItIsHere}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activePiece && (
                <div className="rounded-lg bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-2.5 text-[13px] leading-relaxed">
                  <div className="font-mono text-[12.5px] font-semibold text-[#93C5FD]">
                    {activePiece.symbol}
                  </div>
                  <p className="text-[#E2E8F0]">
                    <span className="font-semibold text-[#F8FAFC]">Why it is here: </span>
                    {activePiece.whyItIsHere}
                  </p>
                  <p className="text-[#CBD5E1]">
                    <span className="font-semibold text-[#FCD34D]">If removed or swapped: </span>
                    {activePiece.ifRemoved}
                  </p>
                </div>
              )}
            </div>
          )}

          {(guided || activeTab === 'worked') && (
            <div className="space-y-3">
              <h3 className="text-[13.5px] font-medium text-[#F1F5F9]">
                {mastery.workedExampleTitle}
              </h3>
              <ol className="space-y-2">
                {mastery.workedSteps.map((step, idx) => (
                  <li
                    key={`${lessonId}-step-${idx}`}
                    className="flex items-start gap-3 rounded-lg bg-[#0D131F] border border-[#1E293B] px-3 py-2.5 text-[13px] leading-relaxed text-[#CBD5E1]"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#60A5FA] shrink-0 mt-0.5">
                      {idx + 1}.
                    </span>
                    <span className="tabular-nums">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {(guided || activeTab === 'explain') && (
            <div className="space-y-3 text-[13px] leading-relaxed">
              <div className="rounded-lg bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-[#6EE7B7]">
                  Say it out loud (30-second answer)
                </div>
                <p className="text-[#E2E8F0]">{mastery.sayOutLoud}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-[#1A1216] border border-[#4C222D] p-3 space-y-1">
                  <div className="text-xs font-semibold text-[#FDA4AF]">Common myth</div>
                  <p className="text-[#E2E8F0]/90 text-[12.5px]">{mastery.misconception.myth}</p>
                </div>
                <div className="rounded-lg bg-[#0E1A16] border border-[#1E4638] p-3 space-y-1">
                  <div className="text-xs font-semibold text-[#6EE7B7]">What is actually true</div>
                  <p className="text-[#E2E8F0]/90 text-[12.5px]">{mastery.misconception.truth}</p>
                </div>
              </div>

              <div className="rounded-lg bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-[#93C5FD]">
                  How this powers modern AI today
                </div>
                <p className="text-[#CBD5E1]">{mastery.modernAIBridge}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
