import { ArrowRight } from 'lucide-react';
import type { AlgorithmSpec } from '../../data/algorithmsCatalog';

interface AlgorithmCompareTableProps {
  algorithms: AlgorithmSpec[];
  onPickAlgorithm: (id: AlgorithmSpec['id']) => void;
}

export function AlgorithmCompareTable({
  algorithms,
  onPickAlgorithm,
}: AlgorithmCompareTableProps) {
  return (
    <section className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden">
      <div className="px-5 py-4 border-b border-[#1E293B]">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          Side-by-Side Comparison: Which ML Algorithm Should You Pick?
        </h2>
        <p className="text-sm text-[#94A3B8] mt-1">
          Click any row to open its interactive lab, see its exact math, and watch it learn step by step.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#1E293B] bg-[#0D131F] text-xs font-medium text-[#94A3B8]">
              <th className="py-3 px-4 whitespace-nowrap">Algorithm</th>
              <th className="py-3 px-4 whitespace-nowrap">Best For</th>
              <th className="py-3 px-4 whitespace-nowrap">How It Thinks</th>
              <th className="py-3 px-4 whitespace-nowrap">Scaling?</th>
              <th className="py-3 px-4 whitespace-nowrap">Speed</th>
              <th className="py-3 px-4 whitespace-nowrap">Explainable</th>
              <th className="py-3 px-4 whitespace-nowrap">Watch Out For</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Lab</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A2334]">
            {algorithms.map((algo) => (
              <tr
                key={algo.id}
                className="hover:bg-[#161E2E]/70 transition-colors"
              >
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="font-display font-semibold text-[#F1F5F9]">
                    {algo.name}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {algo.family}
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#CBD5E1] min-w-[180px]">
                  {algo.compare.bestFor}
                </td>
                <td className="py-3.5 px-4 text-[#94A3B8] min-w-[200px]">
                  {algo.compare.howItThinks}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap text-xs font-medium">
                  <span
                    className={
                      algo.compare.needsScaling === 'Yes'
                        ? 'text-[#FCD34D]'
                        : algo.compare.needsScaling === 'No'
                        ? 'text-[#6EE7B7]'
                        : 'text-[#93C5FD]'
                    }
                  >
                    {algo.compare.needsScaling}
                  </span>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap text-xs text-[#CBD5E1]">
                  {algo.compare.speed}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap text-xs text-[#CBD5E1]">
                  {algo.compare.explainability}
                </td>
                <td className="py-3.5 px-4 text-xs text-[#FDA4AF]/90 min-w-[190px]">
                  {algo.compare.watchOutFor}
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onPickAlgorithm(algo.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#60A5FA]/15 border border-[#60A5FA]/40 text-xs font-medium text-[#93C5FD] hover:text-white hover:border-[#60A5FA] transition-colors whitespace-nowrap"
                  >
                    Open
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
