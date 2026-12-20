import { useEffect, useMemo, useRef, useState } from 'react';
import { deterministicRand, normalCdf, normalPdf } from '../../math/phase5Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson30Content(props: Phase1LessonProps) {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1.0);
  const [kBand, setKBand] = useState(1);
  const [dicePerAvg, setDicePerAvg] = useState(1);
  const bellRef = useRef<HTMLCanvasElement>(null);

  const areaPct = (normalCdf(mu + kBand * sigma, mu, sigma) - normalCdf(mu - kBand * sigma, mu, sigma)) * 100;

  // Deterministic Central Limit Theorem dice-average simulation (800 trials)
  const cltBins = useMemo(() => {
    const rand = deterministicRand(2025 + dicePerAvg * 17);
    const numBins = dicePerAvg === 1 ? 6 : 11;
    const counts = Array<number>(numBins).fill(0);
    for (let t = 0; t < 800; t++) {
      let sum = 0;
      for (let d = 0; d < dicePerAvg; d++) sum += 1 + Math.floor(rand() * 6);
      const avg = sum / dicePerAvg;
      const idx =
        dicePerAvg === 1
          ? Math.min(5, Math.max(0, Math.round(avg) - 1))
          : Math.min(numBins - 1, Math.max(0, Math.floor(((avg - 1) / 5.001) * numBins)));
      counts[idx]++;
    }
    const maxC = Math.max(1, ...counts);
    return counts.map((c) => c / maxC);
  }, [dicePerAvg]);

  useEffect(() => {
    const canvas = bellRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(180, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 24, r: 24, t: 24, b: 26 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const xMin = -4.5;
    const xMax = 4.5;
    const yMax = 0.72;

    const tx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const ty = (y: number) => pad.t + ph - (y / yMax) * ph;

    // Shaded ±kσ area
    const lo = Math.max(xMin, mu - kBand * sigma);
    const hi = Math.min(xMax, mu + kBand * sigma);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.24)';
    ctx.beginPath();
    ctx.moveTo(tx(lo), ty(0));
    for (let i = 0; i <= 80; i++) {
      const vx = lo + (i / 80) * (hi - lo);
      ctx.lineTo(tx(vx), ty(normalPdf(vx, mu, sigma)));
    }
    ctx.lineTo(tx(hi), ty(0));
    ctx.closePath();
    ctx.fill();

    // Bell curve
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const vx = xMin + (i / 160) * (xMax - xMin);
      const vy = normalPdf(vx, mu, sigma);
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // Baseline & tick labels
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad.l, ty(0));
    ctx.lineTo(pad.l + pw, ty(0));
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let g = -4; g <= 4; g += 2) {
      ctx.fillText(String(g), tx(g), ty(0) + 16);
    }

    ctx.fillStyle = 'rgba(10,14,22,0.82)';
    ctx.fillRect(pad.l + 4, pad.t - 10, 215, 22);
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Shaded area ±${kBand}σ = ${formatNum(areaPct, 1)}% chance`, pad.l + 10, pad.t + 5);
  }, [mu, sigma, kBand, areaPct]);

  const unfoldSteps = [
    {
      label: 'Probability comes from area (integral) under the bell',
      latex: `P(\\mu - ${kBand}\\sigma \\le X \\le \\mu + ${kBand}\\sigma) = \\int_{\\mu-${kBand}\\sigma}^{\\mu+${kBand}\\sigma} \\mathcal{N}(x)dx \\approx \\textcolor{#34D399}{${formatNum(areaPct, 1)}\\%}`,
      explanation: 'Remember Integrals (Lesson 23)? Total area under the whole bell equals 100%!',
      symbols: ['normalDist', 'integral'],
    },
    {
      label: 'Central Limit Theorem (CLT)',
      latex: `\\text{avg of } \\textcolor{#FBBF24}{${dicePerAvg}} \\text{ flat dice} \\longrightarrow \\text{Bell curve!}`,
      explanation: 'Even flat, ugly, or skewed sources turn smoothly bell-shaped the moment you average several independent trials together.',
      symbols: ['normalDist'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Roll one die 800 times and every face (1 through 6) lands equally flat. Now roll <strong>6 dice and take their average</strong> 800 times—suddenly the flat bar chart melts into a classic <MathSymbol symbolId="normalDist" label="bell curve" />!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That miracle is the <strong>Central Limit Theorem</strong>: whenever tons of small random effects add or average together, extreme results cancel out while middle results pile up—forming the exact same predictable hill (68% within ±1σ, 95% within ±2σ).
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#93C5FD]">center μ</strong> and <strong className="text-[#FCD34D]">width σ</strong>, then click <strong>±1σ / ±2σ / ±3σ</strong> to watch the emerald shaded probability area match the famous 68–95–99.7 rule. Underneath, crank <strong>dice per average</strong> from 1 up to 10 and watch pure flat luck turn into a crisp bell!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Neural networks start by filling millions of blank weights with random numbers drawn from a tight bell curve centered at 0—ensuring signals neither blow up to infinity nor vanish to zero before training begins.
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
          naiveWay="Memorizing a unique shape formula for every noisy real-world measurement on Earth."
          whyItBreaks="Whenever you measure averages, sensor noise, or combined errors across batches, the bell curve handles uncertainty with just two numbers: μ (center) and σ (width)."
          laterTopics="Drives Gaussian Likelihood & MLE (Lesson 35), p-value tests (Lesson 36), and weight initialization in deep networks (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={30}
        prompt="On any Normal (Bell) curve, roughly what percent of values land inside ±2 standard deviations (between μ − 2σ and μ + 2σ)?"
        contextLine="Hint: Remember the 68 – 95 – 99.7 rule."
        correctId="95"
        options={[
          { id: '50', label: 'About 50% — half the curve', detail: 'Actually even ±1σ already holds 68%!' },
          { id: '68', label: 'About 68% — that is ±1σ', detail: '±1σ holds 68%; going out to ±2σ grabs much more.' },
          { id: '95', label: 'About 95% — leaving only 5% in the outer tails', detail: 'Exact match with the classic confidence band!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '95';
          return {
            passed,
            headline: passed
              ? 'Yes — 95% lives inside ±2σ!'
              : 'Try clicking ±2σ in the sandbox above to watch the emerald area jump.',
            explanation:
              'That is why "95% confidence intervals" and "p < 0.05" (the remaining 5% outside ±2σ) appear everywhere across science and machine learning!',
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
    <div className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Bell Curve & CLT Dice Lab
        </h3>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKBand(k)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                kBand === k
                  ? 'bg-[#34D399]/18 border-[#34D399]/50 text-[#6EE7B7]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
              }`}
            >
              ±{k}σ
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={bellRef} data-testid="lesson30-canvas" className="w-full h-[185px] block" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l30-mu" className="text-[#93C5FD] font-medium">Center (μ)</label>
            <span className="font-mono text-white tabular-nums">{formatNum(mu, 1)}</span>
          </div>
          <input
            id="l30-mu"
            type="range"
            min={-2}
            max={2}
            step={0.2}
            value={mu}
            onChange={(e) => setMu(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l30-sigma" className="text-[#FCD34D] font-medium">Width (σ)</label>
            <span className="font-mono text-white tabular-nums">{formatNum(sigma, 1)}</span>
          </div>
          <input
            id="l30-sigma"
            type="range"
            min={0.6}
            max={1.8}
            step={0.1}
            value={sigma}
            onChange={(e) => setSigma(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      {/* CLT Dice Simulator */}
      <div className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-2.5 text-xs">
        <div className="flex justify-between items-center">
          <label htmlFor="l30-dice" className="text-[#FCD34D] font-medium">
            Central Limit Demo: average of {dicePerAvg} flat {dicePerAvg === 1 ? 'die' : 'dice'} (800 trials)
          </label>
          <span className="font-mono text-[#94A3B8]">
            {dicePerAvg === 1 ? 'Flat!' : dicePerAvg < 4 ? 'Rounding...' : 'Bell curve!'}
          </span>
        </div>
        <input
          id="l30-dice"
          type="range"
          min={1}
          max={10}
          step={1}
          value={dicePerAvg}
          onChange={(e) => setDicePerAvg(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
        <div className="h-[68px] flex items-end gap-1 pt-1">
          {cltBins.map((h, i) => (
            <div
              key={i}
              style={{ height: `${Math.max(4, h * 100)}%` }}
              className="flex-1 rounded-t bg-[#FBBF24]/65 border border-[#FBBF24]/90 transition-all duration-200"
            />
          ))}
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'avg', dims: [800], role: 'input' }]}
        operator="∫"
        result={{ label: `${formatNum(areaPct, 1)}%`, dims: [1], role: 'output' }}
        caption="Area under a density curve = exact probability"
      />
    </div>
  );

  return { narrative, sandbox };
}
