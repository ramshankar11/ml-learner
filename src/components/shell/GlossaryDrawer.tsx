import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  type GlossaryEntry,
  ROLE_COLORS,
  searchGlossary,
} from '../../data/glossary';

interface GlossaryDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenFoundations: () => void;
  guided?: boolean;
  onOpenLesson: (id:number)=>void;
}

type FilterCat = 'All' | GlossaryEntry['category'];

export function GlossaryDrawer({ guided, open, onClose, onOpenFoundations, onOpenLesson }: GlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FilterCat>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const matched = searchGlossary(query);
    if (category === 'All') return matched;
    return matched.filter((entry) => entry.category === category);
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Plain-English Glossary and Symbol Decoder"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[80vh] flex flex-col rounded-2xl bg-[#111724] border border-[#26354E] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1E293B]">
          <Search className="w-4 h-4 text-[#60A5FA] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any symbol or idea (e.g., ∑, ∇, Bayes, entropy, slope)..."
            className="w-full bg-transparent text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#1E293B] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-[#1A2334] bg-[#0D131F]">
          <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-lg bg-[#161E2E]">
            {(['All', 'Symbol', 'Concept', 'Bridge'] as FilterCat[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#26354E] text-white'
                    : 'text-[#94A3B8] hover:text-[#E6EBF5]'
                }`}
              >
                {cat === 'Bridge' ? 'Study terms' : cat}
              </button>
            ))}
          </div>
          <span className="text-xs text-[#64748B] tabular-nums">
            {results.length === 1 ? '1 entry' : `${results.length} entries`} · Ctrl/⌘+K · Esc
          </span>
        </div>

        <div className="overflow-y-auto divide-y divide-[#1A2334] px-4">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#94A3B8]">
              No matching symbols or concepts for “{query}”. Try searching “∇”, “∑”, “Bayes”, or “slope”.
            </div>
          ) : (
            results.map((item) => {
              const roleStyle = ROLE_COLORS[item.role];
              return (
                <article key={item.id} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <div className="flex items-baseline gap-2.5">
                      {item.symbol && (
                        <span
                          className={`font-mono text-sm font-semibold px-2 py-0.5 rounded border ${roleStyle.text} ${roleStyle.bg} ${roleStyle.border}`}
                        >
                          {item.symbol}
                        </span>
                      )}
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                        {item.term}
                      </h3>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      {item.category === 'Bridge' ? 'Study term' : item.category} ·{' '}
                      <span className={roleStyle.text}>{roleStyle.label}</span>
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#CBD5E1] mb-1.5">
                    {item.plainEnglish}
                  </p>
                  <p className="text-xs leading-relaxed text-[#94A3B8]">
                    {item.lessonId ? 'Example' : 'Everyday picture'}: {item.analogy}
                  </p>
                  {item.lessonId ? <button type="button" className="text-sm text-[#95c8ff] py-1.5" onClick={()=>onOpenLesson(item.lessonId!)}>Open lesson {item.lessonId} →</button> :
                    <p className="text-xs leading-relaxed text-[#6EE7B7]/85 mt-1">Later: {item.laterPreview}</p>}
                </article>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#1A2334] bg-[#0D131F] flex items-center justify-between gap-3">
          <span className="text-xs text-[#94A3B8]">
            Want the full big picture from math foundations to modern AI?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFoundations();
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#6EE7B7] hover:text-[#A7F3D0] transition-colors whitespace-nowrap shrink-0"
          >
            {guided?'Course outline':'Open Foundations Map'}
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
