import { useEffect, useId, useRef, useState } from 'react';
import { getGlossaryById, ROLE_COLORS, type SymbolRole } from '../../data/glossary';

interface MathSymbolProps {
  symbolId: string;
  label?: string;
  roleOverride?: SymbolRole;
}

export function MathSymbol({ symbolId, label, roleOverride }: MathSymbolProps) {
  const entry = getGlossaryById(symbolId);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const popoverId = useId();

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!entry) {
    return <span className="font-mono text-[#E6EBF5]">{label ?? symbolId}</span>;
  }

  const role = roleOverride ?? entry.role;
  const style = ROLE_COLORS[role];

  return (
    <span
      ref={wrapRef}
      className="relative inline-block align-baseline"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? popoverId : undefined}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-baseline font-mono font-medium px-1 py-0 rounded border border-dashed transition-colors duration-150 cursor-help whitespace-nowrap ${style.text} ${style.bg} ${style.border} hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2`}
      >
        {label ?? entry.symbol ?? entry.term}
      </button>

      {open && (
        <span
          id={popoverId}
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-72 max-w-[82vw] rounded-xl bg-[#161E2E] border border-[#2C3B55] p-3.5 text-left shadow-2xl pointer-events-auto"
        >
          <span className="flex items-baseline justify-between gap-2 mb-1.5">
            <span className="font-display font-semibold text-sm text-[#F1F5F9]">
              {entry.term}
            </span>
            <span className={`text-[11px] font-medium ${style.text}`}>
              {style.label}
            </span>
          </span>
          <span className="block text-[13px] leading-relaxed text-[#CBD5E1] mb-2">
            {entry.plainEnglish}
          </span>
          <span className="block text-xs leading-relaxed text-[#94A3B8] pt-2 border-t border-[#243248]">
            Everyday picture: {entry.analogy}
          </span>
        </span>
      )}
    </span>
  );
}
