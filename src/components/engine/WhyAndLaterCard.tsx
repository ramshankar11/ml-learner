import { AlertTriangle, Compass } from 'lucide-react';

interface WhyAndLaterCardProps {
  naiveWay: string;
  whyItBreaks: string;
  laterTopics: string;
}

export function WhyAndLaterCard({
  naiveWay,
  whyItBreaks,
  laterTopics,
}: WhyAndLaterCardProps) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <div className="rounded-xl bg-[#111724] border border-[#1E293B] p-4.5">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-[#FB7185] shrink-0" />
          <h4 className="font-display text-base font-semibold text-[#F1F5F9]">
            Why not just do it the simple way?
          </h4>
        </div>
        <p className="text-sm leading-relaxed text-[#CBD5E1] mb-2">
          <span className="text-[#FDA4AF] font-medium">Simple shortcut:</span> {naiveWay}
        </p>
        <p className="text-sm leading-relaxed text-[#94A3B8]">{whyItBreaks}</p>
      </div>

      <div className="rounded-xl bg-[#111724] border border-[#1E293B] p-4.5">
        <div className="flex items-center gap-2 mb-2">
          <Compass className="w-4 h-4 text-[#34D399] shrink-0" />
          <h4 className="font-display text-base font-semibold text-[#F1F5F9]">
            Where you’ll see this later
          </h4>
        </div>
        <p className="text-sm leading-relaxed text-[#CBD5E1]">{laterTopics}</p>
      </div>
    </div>
  );
}
