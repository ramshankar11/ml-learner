import { Search } from 'lucide-react';

export type ActiveView = 'course' | 'lesson' | 'algorithms' | 'foundations' | 'tree';

interface TopBarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  onOpenGlossary: () => void;
}

export function TopBar({ activeView, onChangeView, onOpenGlossary }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 sm:h-15 bg-[#0A0E16]/90 backdrop-blur-md border-b border-[#1A2334]">
      <div className="sm:h-full max-w-[1600px] mx-auto px-3 sm:px-6 py-2 sm:py-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onChangeView('course')}
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#F1F5F9] whitespace-nowrap shrink-0 hover:text-white transition-colors"
        >
          ← Resume course
        </button>

        {/* Zone 2: Clean text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="order-last sm:order-none flex w-full sm:w-auto h-9 sm:h-full items-center overflow-x-auto gap-4 sm:gap-6 lg:gap-7 text-xs sm:text-sm font-medium min-w-0"
        >
          <button
            type="button"
            onClick={() => onChangeView('lesson')}
            className={`relative h-full inline-flex items-center whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'lesson'
                ? 'text-white'
                : 'text-[#94A3B8] hover:text-[#E6EBF5]'
            }`}
          >
            Lessons
            {activeView === 'lesson' && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#60A5FA]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('algorithms')}
            className={`relative h-full inline-flex items-center whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'algorithms'
                ? 'text-white'
                : 'text-[#94A3B8] hover:text-[#E6EBF5]'
            }`}
          >
            Algorithms
            {activeView === 'algorithms' && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#60A5FA]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('foundations')}
            className={`relative h-full inline-flex items-center whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'foundations'
                ? 'text-white'
                : 'text-[#94A3B8] hover:text-[#E6EBF5]'
            }`}
          >
            Foundations
            {activeView === 'foundations' && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#60A5FA]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('tree')}
            className={`relative h-full inline-flex items-center whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'tree'
                ? 'text-white'
                : 'text-[#94A3B8] hover:text-[#E6EBF5]'
            }`}
          >
            Skill Tree
            {activeView === 'tree' && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#60A5FA]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenGlossary}
            className="hidden sm:inline-flex h-full items-center text-[#94A3B8] hover:text-[#E6EBF5] whitespace-nowrap shrink-0 transition-colors"
          >
            Glossary
          </button>
        </nav>

        {/* Zone 3: One primary action */}
        <button
          type="button"
          onClick={onOpenGlossary}
          aria-label="Open glossary and symbol decoder"
          className="inline-flex items-center justify-center gap-2 p-2 sm:px-3.5 sm:py-1.5 rounded-lg bg-[#141C2B] border border-[#243249] text-xs font-medium text-[#E6EBF5] hover:border-[#60A5FA]/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Search className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="hidden sm:inline">Search symbols</span>
        </button>
      </div>
    </header>
  );
}
