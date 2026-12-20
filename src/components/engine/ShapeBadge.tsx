import { ArrowRight } from 'lucide-react';

export interface ShapeToken {
  label?: string;
  dims: ReadonlyArray<number | string>;
  role: 'input' | 'param' | 'output' | 'error';
  highlightLeft?: boolean;
  highlightRight?: boolean;
}

interface ShapeBadgeProps {
  tokens: ShapeToken[];
  operator?: string;
  result?: ShapeToken;
  caption?: string;
  compatible?: boolean;
}

const ROLE_RING: Record<ShapeToken['role'], string> = {
  input: 'text-[#93C5FD] border-[#60A5FA]/40 bg-[#60A5FA]/10',
  param: 'text-[#FCD34D] border-[#FBBF24]/40 bg-[#FBBF24]/10',
  output: 'text-[#6EE7B7] border-[#34D399]/40 bg-[#34D399]/10',
  error: 'text-[#FDA4AF] border-[#FB7185]/45 bg-[#FB7185]/12',
};

function renderDims(token: ShapeToken, compatible: boolean) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-xs font-medium tabular-nums whitespace-nowrap">
      {token.label && (
        <span className="text-[#94A3B8] font-sans font-normal mr-0.5">{token.label}</span>
      )}
      <span
        className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md border ${
          compatible ? ROLE_RING[token.role] : ROLE_RING.error
        }`}
      >
        <span>(</span>
        {token.dims.map((d, idx) => {
          const isHighlighted =
            (token.highlightLeft && idx === 0) ||
            (token.highlightRight && idx === token.dims.length - 1);
          return (
            <span key={`${d}-${idx}`} className="inline-flex items-center">
              <span
                className={
                  isHighlighted
                    ? 'underline decoration-2 underline-offset-2 font-semibold text-white'
                    : ''
                }
              >
                {d}
              </span>
              {idx < token.dims.length - 1 && (
                <span className="mx-0.5 opacity-60">×</span>
              )}
            </span>
          );
        })}
        <span>)</span>
      </span>
    </span>
  );
}

export function ShapeBadge({
  tokens,
  operator = '→',
  result,
  caption,
  compatible = true,
}: ShapeBadgeProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">
          Data shape
        </span>
        {tokens.map((tok, i) => (
          <span key={`${tok.label ?? i}`} className="inline-flex items-center gap-2">
            {renderDims(tok, compatible)}
            {i < tokens.length - 1 && (
              <span className="font-mono text-xs text-[#64748B]">{operator}</span>
            )}
          </span>
        ))}
        {result && (
          <>
            <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            {renderDims(result, compatible)}
          </>
        )}
      </div>
      {caption && (
        <span
          className={`text-xs ${compatible ? 'text-[#94A3B8]' : 'text-[#FDA4AF] font-medium'}`}
        >
          {caption}
        </span>
      )}
    </div>
  );
}
