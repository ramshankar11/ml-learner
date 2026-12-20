import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum, verifyLogProductRule } from '../../math/phase1Math';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';
import type { Phase1LessonProps } from './Lesson1Functions';

const LOG_MARKERS = [0.0625, 0.25, 1, 4, 16, 64, 256, 1024];

export function useLesson4Content(props: Phase1LessonProps) {
  const [base, setBase] = useState<2 | 10 | 'e'>(2);
  const [a, setA] = useState(8);
  const [b, setB] = useState(16);
  const [graphMode, setGraphMode] = useState<'mirror' | 'ai-penalty'>('mirror');
  const [aiConf, setAiConf] = useState(0.2);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const numericBase = base === 'e' ? Math.E : base;
  const baseLabel = base === 'e' ? 'e' : String(base);
  const logLabel = base === 'e' ? '\\ln' : `\\log_{${base}}`;

  const result = useMemo(
    () => verifyLogProductRule(a, b, numericBase),
    [a, b, numericBase]
  );

  const penalty = -Math.log(Math.max(0.01, aiConf));

  // Real-time interactive Canvas visualization for logarithms
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 46, r: 22, t: 22, b: 34 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    if (graphMode === 'ai-penalty') {
      // Real-world AI log-loss penalty curve: -ln(p)
      const pMin = 0.01;
      const pMax = 1.0;
      const yMin = 0;
      const yMax = 5;
      const tx = (p: number) => pad.l + ((p - pMin) / (pMax - pMin)) * pw;
      const ty = (val: number) => pad.t + ph - Math.min(1, Math.max(0, (val - yMin) / (yMax - yMin))) * ph;

      // Grid
      ctx.strokeStyle = '#182235';
      ctx.lineWidth = 1;
      for (const tick of [0.1, 0.25, 0.5, 0.75, 1.0]) {
        ctx.beginPath();
        ctx.moveTo(tx(tick), pad.t);
        ctx.lineTo(tx(tick), pad.t + ph);
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(tick * 100)}%`, tx(tick), pad.t + ph + 16);
      }
      for (let gy = 0; gy <= 5; gy++) {
        ctx.beginPath();
        ctx.moveTo(pad.l, ty(gy));
        ctx.lineTo(pad.l + pw, ty(gy));
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.textAlign = 'right';
        ctx.fillText(String(gy), pad.l - 8, ty(gy) + 4);
      }

      // Shaded area under curve right of aiConf? Fill left danger zone lightly
      ctx.fillStyle = 'rgba(251, 113, 133, 0.12)';
      ctx.beginPath();
      ctx.moveTo(tx(0.01), ty(0));
      for (let i = 0; i <= 40; i++) {
        const pv = 0.01 + (i / 40) * 0.24;
        ctx.lineTo(tx(pv), ty(-Math.log(pv)));
      }
      ctx.lineTo(tx(0.25), ty(0));
      ctx.closePath();
      ctx.fill();

      // Main curve -ln(p)
      ctx.strokeStyle = '#FB7185';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const pv = pMin + (i / 140) * (pMax - pMin);
        const lv = -Math.log(pv);
        if (i === 0) ctx.moveTo(tx(pv), ty(lv));
        else ctx.lineTo(tx(pv), ty(lv));
      }
      ctx.stroke();

      // Guide crosshair for aiConf
      const curY = Math.min(yMax, penalty);
      ctx.strokeStyle = '#60A5FA88';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(tx(aiConf), pad.t + ph);
      ctx.lineTo(tx(aiConf), ty(curY));
      ctx.lineTo(pad.l, ty(curY));
      ctx.stroke();
      ctx.setLineDash([]);

      // Active dot
      ctx.fillStyle = '#0A0E16';
      ctx.strokeStyle = aiConf < 0.35 ? '#FB7185' : '#34D399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tx(aiConf), ty(curY), 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FDA4AF';
      ctx.fillText(
        `AI penalty −ln(${formatNum(aiConf, 2)}) = ${formatNum(penalty, 2)}`,
        pad.l + 10,
        pad.t + 16
      );
      ctx.font = '11px "DM Sans", sans-serif';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(
        'Confident & right → near 0 penalty · Confident & wrong → huge spike!',
        pad.l + 10,
        pad.t + 33
      );
      return;
    }

    // Mirror Curve: b^x (amber) vs log_b(x) (emerald) reflected across y = x
    const minV = -2;
    const maxV = 10;
    const tx = (v: number) => pad.l + ((v - minV) / (maxV - minV)) * pw;
    const ty = (v: number) => pad.t + ph - ((v - minV) / (maxV - minV)) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    for (let g = -2; g <= 10; g += 2) {
      ctx.beginPath();
      ctx.moveTo(tx(g), pad.t);
      ctx.lineTo(tx(g), pad.t + ph);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(g));
      ctx.lineTo(pad.l + pw, ty(g));
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(g), tx(g), pad.t + ph + 16);
      ctx.textAlign = 'right';
      ctx.fillText(String(g), pad.l - 8, ty(g) + 4);
    }

    // Zero axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(tx(0), pad.t);
    ctx.lineTo(tx(0), pad.t + ph);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pad.l, ty(0));
    ctx.lineTo(pad.l + pw, ty(0));
    ctx.stroke();

    // Mirror diagonal y = x
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(tx(minV), ty(minV));
    ctx.lineTo(tx(maxV), ty(maxV));
    ctx.stroke();
    ctx.setLineDash([]);

    // b^x curve (Amber)
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let startedExp = false;
    for (let i = 0; i <= 140; i++) {
      const vx = minV + (i / 140) * (maxV - minV);
      const vy = Math.pow(numericBase, vx);
      if (vy > maxV + 0.5) continue;
      if (!startedExp) {
        ctx.moveTo(tx(vx), ty(vy));
        startedExp = true;
      } else {
        ctx.lineTo(tx(vx), ty(vy));
      }
    }
    ctx.stroke();

    // log_b(x) curve (Emerald)
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const vx = 0.08 + (i / 160) * (maxV - 0.08);
      const vy = Math.log(vx) / Math.log(numericBase);
      if (vy < minV - 0.5) continue;
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // Mirror link line for current input 'a' (clamped cleanly into visible range)
    const sampleVal = Math.min(9.5, Math.max(1.2, a / 6));
    const logVal = Math.log(sampleVal) / Math.log(numericBase);

    ctx.strokeStyle = '#60A5FA99';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(tx(sampleVal), ty(logVal));
    ctx.lineTo(tx(logVal), ty(sampleVal));
    ctx.stroke();
    ctx.setLineDash([]);

    // Point on log curve
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(tx(sampleVal), ty(logVal), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Reflected point on b^x curve
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(tx(logVal), ty(sampleVal), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Labels inside canvas
    ctx.textAlign = 'left';
    ctx.font = '11px "DM Sans", sans-serif';
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`Amber: ${baseLabel}ˣ (shoots straight up)`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(`Green: log_${baseLabel}(x) (flattens gently)`, pad.l + 8, pad.t + 30);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('Dashed diagonal: mirror line y = x', pad.l + 8, pad.t + 46);
  }, [graphMode, numericBase, baseLabel, a, aiConf, penalty]);

  const maxLinear = 1024;
  const maxLog = Math.log2(1024); // 10
  const minLog = Math.log2(0.0625); // -4 (exact 4x step spacing)

  const unfoldSteps = [
    {
      label: 'Ask the backward question for each number',
      latex: `${logLabel}(\\textcolor{#60A5FA}{${a}}) = ${formatNum(result.logA, 2)} \\quad \\text{and} \\quad ${logLabel}(\\textcolor{#60A5FA}{${b}}) = ${formatNum(result.logB, 2)}`,
      explanation: `Read that as: multiply ${baseLabel} by itself ${formatNum(result.logA, 2)} times to get ${a}, and ${formatNum(result.logB, 2)} times to get ${b}.`,
      symbols: ['log', 'ln'],
    },
    {
      label: 'Multiply the two raw numbers together',
      latex: `\\textcolor{#60A5FA}{${a}} \\times \\textcolor{#60A5FA}{${b}} = ${formatNum(a * b, 0)}`,
      explanation: 'Multiplying big numbers blows up quickly—but in log space we only stack the two growth counts end to end!',
    },
    {
      label: 'Confirm multiplication turns into simple addition',
      latex: `${logLabel}(${formatNum(a * b, 0)}) = \\textcolor{#34D399}{${formatNum(result.logProduct, 2)}} = ${formatNum(result.logA, 2)} + ${formatNum(result.logB, 2)}`,
      explanation: 'Exact match every single time. That single trick keeps AI probability math clean and safe.',
      symbols: ['log'],
    },
  ];

  // Bar proportions for the visual slide rule
  const maxBar = Math.max(4, Math.abs(result.logProduct), Math.abs(result.logA) + Math.abs(result.logB), 1);

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Suppose you tried plotting both a mouse (0.1 lbs) and a pickup truck (1,000 lbs) on the same flat ruler. The mouse and a cat would squash into the exact same pixel next to zero.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          A <MathSymbol symbolId="log" label="logarithm (log)" /> solves that by counting <strong>growth jumps</strong> instead of raw units. On a doubling ruler, jumping from 1 to 2 looks the exact same width as jumping from 512 to 1,024! When the base is Euler’s <MathSymbol symbolId="euler" label="e" />, we nickname it the{' '}
          <MathSymbol symbolId="ln" label="natural log ln(x)" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Start on <strong className="text-[#E6EBF5]">Graph: {baseLabel}ˣ vs log(x)</strong> to watch the curve flatten across the diagonal mirror. Then switch to <strong className="text-[#FDA4AF]">AI Penalty: −ln(p)</strong> and slide the AI’s confidence on a true cat photo from 99% down to 5%—see why a single confident mistake triggers a massive penalty spike! Below the graph, drag <span className="font-mono text-[#93C5FD]">a</span> and <span className="font-mono text-[#93C5FD]">b</span> to watch the slide-rule bars stack identically.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every modern classifier trains using log-loss (<span className="font-mono">−ln(p)</span>): being right with 99% confidence costs almost 0, while being confidently wrong (giving the right answer only 1% chance) hits the model with a sharp penalty of 4.6 so it learns fast from overconfident mistakes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          3. Under the hood
        </h2>
        <EquationUnfolder steps={unfoldSteps} />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          4. Why it matters
        </h2>
        <WhyAndLaterCard
          naiveWay="Comparing tiny probabilities (like 0.0002 vs 0.00002) and huge scores (like 100 vs 1,000) directly on a regular linear number line."
          whyItBreaks="A 10× shrink at small sizes barely looks different linearly, and multiplying 50 small probabilities collapses toward zero. Logs turn wild ratios into symmetrical, human-readable spacing."
          laterTopics="In Phases 5 & 6 you’ll see log-odds, maximum likelihood, entropy bits (base 2), and cross-entropy loss—every single one relies on logs turning multiplication into addition."
        />
      </section>

      <PredictChallenge
        lessonId={4}
        prompt="In base 2, log₂(8) = 3 (three doublings) and log₂(32) = 5 (five doublings). Without computing 8 × 32 first, predict log₂(8 × 32)."
        contextLine="Hint: If one recipe doubled 3 times and another doubled 5 times, how many total doublings happened?"
        correctId="8"
        options={[
          { id: '15', label: 'log₂(8 × 32) = 15', detail: 'Multiplying the two logs: 3 × 5 = 15.' },
          { id: '8', label: 'log₂(8 × 32) = 8', detail: 'Adding the two doubling counts: 3 + 5 = 8.' },
          { id: '256', label: 'log₂(8 × 32) = 256', detail: 'That is 8 × 32 itself, not the number of doublings.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '8';
          return {
            passed,
            headline: passed
              ? 'Exactly right — 3 + 5 = 8 doublings!'
              : 'Remember: logs turn multiplication into addition.',
            explanation:
              '8 is 2³ and 32 is 2⁵, so 8 × 32 = 256 = 2^(3+5) = 2⁸. Counting doublings turned 8 × 32 into 3 + 5!',
          };
        }}
        isAlreadyPassed={props.isPassed}
        onPass={props.onPass}
        onNextLesson={props.onNextLesson}
        nextLessonTitle={props.nextLessonTitle}
      />
    </>
  );

  const sandbox = (
    <div className="p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Scale Comparison & Log Slide Rule
        </h3>
        <div className="flex items-center gap-1.5">
          {([2, 'e', 10] as const).map((opt) => (
            <button
              key={String(opt)}
              type="button"
              onClick={() => setBase(opt)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                base === opt
                  ? 'bg-[#FBBF24]/15 border-[#FBBF24]/45 text-[#FCD34D]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
              }`}
            >
              base {opt}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setBase(2);
              setA(8);
              setB(16);
            }}
            aria-label="Reset log sandbox"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Logarithm Graph (Mirror Curve or AI Penalty −ln p) */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[#1A2334] bg-[#0D131F]">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setGraphMode('mirror')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                graphMode === 'mirror'
                  ? 'bg-[#34D399]/16 text-[#6EE7B7] border border-[#34D399]/40'
                  : 'text-[#94A3B8] hover:text-white border border-transparent'
              }`}
            >
              Graph: {baseLabel}ˣ vs log(x)
            </button>
            <button
              type="button"
              onClick={() => setGraphMode('ai-penalty')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                graphMode === 'ai-penalty'
                  ? 'bg-[#FB7185]/16 text-[#FDA4AF] border border-[#FB7185]/40'
                  : 'text-[#94A3B8] hover:text-white border border-transparent'
              }`}
            >
              AI Penalty: −ln(p)
            </button>
          </div>
          {graphMode === 'ai-penalty' && (
            <span className="font-mono text-xs text-[#FDA4AF] tabular-nums">
              Penalty: {formatNum(penalty, 2)}
            </span>
          )}
        </div>
        <canvas
          ref={canvasRef}
          data-testid="lesson4-canvas"
          className="w-full h-[230px] block"
        />
        {graphMode === 'ai-penalty' && (
          <div className="px-4 py-3 border-t border-[#1A2334] bg-[#0D131F] space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="l4-ai-conf" className="text-[#93C5FD] font-medium">
                AI confidence on true photo (“I’m {Math.round(aiConf * 100)}% sure it’s a cat”)
              </label>
              <span className="font-mono text-[#E6EBF5] tabular-nums">
                p = {formatNum(aiConf, 2)}
              </span>
            </div>
            <input
              id="l4-ai-conf"
              type="range"
              min={0.01}
              max={1.0}
              step={0.01}
              value={aiConf}
              onChange={(e) => setAiConf(Number(e.target.value))}
              style={{ '--slider-accent': aiConf < 0.35 ? '#FB7185' : '#34D399' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        )}
      </div>

      {/* Dual Number Line Visualization (SVG) */}
      <div className="p-4 rounded-xl bg-[#0A0E16] border border-[#1E293B] space-y-5">
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span className="text-[#94A3B8] font-medium">Raw linear ruler (0 → 1,024)</span>
            <span className="text-[#FDA4AF]">Small values cram together</span>
          </div>
          <div className="relative h-10 flex items-center">
            <div className="w-full h-[2px] bg-[#243248]" />
            {LOG_MARKERS.map((m) => {
              const pct = (m / maxLinear) * 100;
              return (
                <div
                  key={`lin-${m}`}
                  style={{ left: `${pct}%` }}
                  className="absolute -translate-x-1/2 flex flex-col items-center"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA] border border-[#0A0E16]" />
                  {m >= 256 || m === 1 ? (
                    <span className="text-[10px] font-mono text-[#94A3B8] mt-1">
                      {m}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-[#162032]">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-[#E6EBF5] font-medium">Log₂ ruler (every 4× jump = equal gap)</span>
            <span className="text-[#6EE7B7]">Every ratio breathes evenly</span>
          </div>
          <div className="relative h-11 flex items-center">
            <div className="w-full h-[2px] bg-[#334155]" />
            {LOG_MARKERS.map((m) => {
              const pct = ((Math.log2(m) - minLog) / (maxLog - minLog)) * 100;
              return (
                <div
                  key={`log-${m}`}
                  style={{ left: `${pct}%` }}
                  className="absolute -translate-x-1/2 flex flex-col items-center"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] border border-[#0A0E16]" />
                  <span className="text-[10px] font-mono text-[#CBD5E1] mt-1 tabular-nums">
                    {m === 0.0625 ? '1/16' : m}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Visual Slide-Rule Addition Bars */}
      <div className="p-4 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-3">
        <div className="flex justify-between items-baseline text-xs">
          <span className="text-[#E6EBF5] font-medium">
            Slide rule: stacking two logs matches the product’s log
          </span>
          <span className="font-mono text-[#6EE7B7] tabular-nums">
            a × b = {formatNum(a * b, 0)}
          </span>
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="flex justify-between text-[11px] font-mono text-[#94A3B8] mb-1 tabular-nums">
              <span>log{baseLabel}({a}) + log{baseLabel}({b})</span>
              <span>
                {formatNum(result.logA, 2)} + {formatNum(result.logB, 2)} ={' '}
                {formatNum(result.sumLogs, 2)}
              </span>
            </div>
            <div className="w-full h-7 rounded-md bg-[#161E2E] overflow-hidden flex">
              <div
                style={{ width: `${Math.max(4, (result.logA / maxBar) * 100)}%` }}
                className="h-full bg-[#60A5FA]/80 border-r border-[#0A0E16] flex items-center justify-center text-[10px] font-mono font-semibold text-[#08101C] transition-all duration-150"
              >
                {formatNum(result.logA, 1)}
              </div>
              <div
                style={{ width: `${Math.max(4, (result.logB / maxBar) * 100)}%` }}
                className="h-full bg-[#FBBF24]/85 flex items-center justify-center text-[10px] font-mono font-semibold text-[#1C1404] transition-all duration-150"
              >
                {formatNum(result.logB, 1)}
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono text-[#6EE7B7] mb-1 tabular-nums">
              <span>log{baseLabel}({a} × {b})</span>
              <span>{formatNum(result.logProduct, 2)}</span>
            </div>
            <div className="w-full h-7 rounded-md bg-[#161E2E] overflow-hidden">
              <div
                style={{ width: `${Math.max(6, (result.logProduct / maxBar) * 100)}%` }}
                className="h-full bg-[#34D399]/85 flex items-center justify-center text-[10px] font-mono font-semibold text-[#042316] transition-all duration-150"
              >
                {formatNum(result.logProduct, 2)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l4-a" className="text-[#93C5FD] font-medium">
              First number (a)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{a}</span>
          </div>
          <input
            id="l4-a"
            type="range"
            min={2}
            max={64}
            step={1}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l4-b" className="text-[#FCD34D] font-medium">
              Second number (b)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{b}</span>
          </div>
          <input
            id="l4-b"
            type="range"
            min={2}
            max={64}
            step={1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'a', dims: [1], role: 'input' },
          { label: 'b', dims: [1], role: 'param' },
        ]}
        result={{ label: 'log(a·b)', dims: [1], role: 'output' }}
        caption="Compresses gigantic ranges safely"
      />
    </div>
  );

  return { narrative, sandbox };
}
