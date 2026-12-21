import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getGlossaryById, ROLE_COLORS, type SymbolRole } from '../../data/glossary';

interface MathSymbolProps {
  symbolId: string;
  label?: string;
  roleOverride?: SymbolRole;
  placement?: 'top' | 'bottom';
}

interface PopoverPos {
  top: number;
  left: number;
  arrowLeft: number;
  side: 'top' | 'bottom';
  maxHeight: number;
}

const VIEWPORT_PAD = 12;
const GAP = 10;
const HEADER_SAFE_TOP = 68;

export function MathSymbol({
  symbolId,
  label,
  roleOverride,
  placement = 'top',
}: MathSymbolProps) {
  const entry = getGlossaryById(symbolId);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState<PopoverPos | null>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverId = useId();

  const open = hoverOpen || pinned;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoverOpen(false);
    }, 90);
  }, [clearCloseTimer]);

  const updatePosition = useCallback(() => {
    const btn = buttonRef.current;
    const pop = popoverRef.current;
    if (!btn || !pop) return;

    const btnRect = btn.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Close automatically if trigger scrolled completely out of view
    if (btnRect.bottom < 0 || btnRect.top > vh || btnRect.right < 0 || btnRect.left > vw) {
      setHoverOpen(false);
      setPinned(false);
      return;
    }

    const popWidth = Math.min(288, vw - VIEWPORT_PAD * 2);
    // Measure natural height from the inner scrollable content + 2px outer border
    const scroller = pop.querySelector('[data-pop-scroll]') as HTMLElement | null;
    const naturalHeight = (scroller ? scroller.scrollHeight : pop.scrollHeight) + 2;

    const triggerCenterX = btnRect.left + btnRect.width / 2;
    const idealLeft = triggerCenterX - popWidth / 2;
    const left = Math.min(
      Math.max(idealLeft, VIEWPORT_PAD),
      Math.max(VIEWPORT_PAD, vw - popWidth - VIEWPORT_PAD),
    );
    const arrowLeft = Math.min(Math.max(triggerCenterX - left, 16), popWidth - 16);

    const spaceAbove = btnRect.top - HEADER_SAFE_TOP - GAP;
    const spaceBelow = vh - btnRect.bottom - VIEWPORT_PAD - GAP;

    let side: 'top' | 'bottom' = placement;
    if (placement === 'bottom') {
      if (spaceBelow < naturalHeight && spaceAbove > spaceBelow) {
        side = 'top';
      }
    } else if (spaceAbove < naturalHeight && spaceBelow > spaceAbove) {
      side = 'bottom';
    }

    const available = side === 'bottom' ? spaceBelow : spaceAbove;
    const maxHeight = Math.max(120, Math.min(naturalHeight + 2, available));
    const renderedHeight = Math.min(naturalHeight, maxHeight);

    const top =
      side === 'bottom'
        ? Math.min(btnRect.bottom + GAP, vh - renderedHeight - VIEWPORT_PAD)
        : Math.max(btnRect.top - GAP - renderedHeight, VIEWPORT_PAD);

    setPos({ top, left, arrowLeft, side, maxHeight });
  }, [placement]);

  useLayoutEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!open) return;

    function onDocMouseDown(e: MouseEvent) {
      const target = e.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setHoverOpen(false);
      setPinned(false);
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setHoverOpen(false);
        setPinned(false);
      }
    }

    function onViewportChange() {
      updatePosition();
    }

    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onViewportChange, true);
    window.addEventListener('resize', onViewportChange);

    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onViewportChange, true);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [open, updatePosition]);

  if (!entry) {
    return <span className="font-mono text-[#E6EBF5]">{label ?? symbolId}</span>;
  }

  const role = roleOverride ?? entry.role;
  const style = ROLE_COLORS[role];

  const popover =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role="tooltip"
            onMouseEnter={() => {
              clearCloseTimer();
              setHoverOpen(true);
            }}
            onMouseLeave={scheduleClose}
            style={{
              position: 'fixed',
              top: pos ? `${pos.top}px` : 0,
              left: pos ? `${pos.left}px` : 0,
              width: 'min(18rem, calc(100vw - 24px))',
              visibility: pos ? 'visible' : 'hidden',
              zIndex: 9999,
            }}
            className="rounded-xl bg-[#161E2E] border border-[#2C3B55] text-left shadow-[0_18px_48px_rgba(0,0,0,0.62)] pointer-events-auto"
          >
            {pos && (
              <span
                aria-hidden="true"
                style={{ left: `${pos.arrowLeft}px` }}
                className={`absolute w-2.5 h-2.5 -ml-[5px] rotate-45 bg-[#161E2E] border-[#2C3B55] pointer-events-none ${
                  pos.side === 'bottom'
                    ? '-top-[6px] border-t border-l'
                    : '-bottom-[6px] border-b border-r'
                }`}
              />
            )}
            <div
              data-pop-scroll="true"
              style={{
                maxHeight: pos ? `${pos.maxHeight}px` : undefined,
              }}
              className="p-3.5 overflow-y-auto rounded-xl"
            >
              <span className="flex items-baseline justify-between gap-2 mb-1.5">
                <span className="font-display font-semibold text-sm text-[#F1F5F9]">
                  {entry.term}
                </span>
                <span className={`text-[11px] font-medium shrink-0 ${style.text}`}>
                  {style.label}
                </span>
              </span>
              <span className="block text-[13px] leading-relaxed text-[#CBD5E1] mb-2">
                {entry.plainEnglish}
              </span>
              <span className="block text-xs leading-relaxed text-[#94A3B8] pt-2 border-t border-[#243248]">
                Everyday picture: {entry.analogy}
              </span>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <span className="inline-block align-baseline">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-describedby={open ? popoverId : undefined}
        onMouseEnter={() => {
          clearCloseTimer();
          setHoverOpen(true);
        }}
        onMouseLeave={scheduleClose}
        onClick={() => {
          clearCloseTimer();
          if (pinned) {
            setPinned(false);
            setHoverOpen(false);
          } else {
            setPinned(true);
            setHoverOpen(true);
          }
        }}
        className={`inline-flex items-baseline font-mono font-medium px-1 py-0 rounded border border-dashed transition-colors duration-150 cursor-help whitespace-nowrap ${style.text} ${style.bg} ${style.border} hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2`}
      >
        {label ?? entry.symbol ?? entry.term}
      </button>
      {popover}
    </span>
  );
}

