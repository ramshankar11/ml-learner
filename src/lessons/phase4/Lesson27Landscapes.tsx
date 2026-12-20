import { useEffect, useRef, useState } from 'react';
import { formatNum } from '../../math/phase1Math';
import {
  classifyCriticalPoint,
  evalSurface,
  type SurfaceType,
} from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const SURFACE_META: Record<
  SurfaceType,
  { title: string; eq: string; xBend: string; yBend: string; role: 'output' | 'error' | 'param' }
> = {
  bowl: {
    title: 'Convex Bowl',
    eq: '0.25x² + 0.50y²',
    xBend: '+0.50 (up)',
    yBend: '+1.00 (up)',
    role: 'output',
  },
  saddle: {
    title: 'Saddle Point',
    eq: '0.35(x² − y²)',
    xBend: '+0.70 (up)',
    yBend: '−0.70 (down)',
    role: 'error',
  },
  hill: {
    title: 'Hilltop Peak',
    eq: '4 − 0.35(x² + y²)',
    xBend: '−0.70 (down)',
    yBend: '−0.70 (down)',
    role: 'param',
  },
};

export function useLesson27Content(props: Phase1LessonProps) {
  const [surface, setSurface] = useState<SurfaceType>('saddle');
  const mapRef = useRef<HTMLCanvasElement>(null);
  const slicesRef = useRef<HTMLCanvasElement>(null);

  const meta = SURFACE_META[surface];
  const verdict = classifyCriticalPoint(surface);
  const center = evalSurface(surface, 0, 0);

  // Contour heatmap centered on (0,0) critical point
  useEffect(() => {
    const canvas = mapRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const range = 3;
    const zBounds =
      surface === 'bowl' ? { min: 0, max: 6.75 } : surface === 'saddle' ? { min: -3.2, max: 3.2 } : { min: -2.3, max: 4 };

    // Silky-smooth pixel-level heatmap with thin contour bands
    const iw = w * dpr;
    const ih = h * dpr;
    const img = ctx.createImageData(iw, ih);
    const data = img.data;
    const numBands = 9;
    for (let pyIdx = 0; pyIdx < ih; pyIdx++) {
      const wy = range - (pyIdx / ih) * range * 2;
      const rowOff = pyIdx * iw * 4;
      for (let pxIdx = 0; pxIdx < iw; pxIdx++) {
        const wx = -range + (pxIdx / iw) * range * 2;
        const val = evalSurface(surface, wx, wy).z;
        const t = Math.max(0, Math.min(1, (val - zBounds.min) / (zBounds.max - zBounds.min)));
        const phase = (t * numBands) % 1;
        const dist = Math.min(phase, 1 - phase);
        const lineBoost = dist < 0.032 ? (1 - dist / 0.032) * 32 : 0;
        const off = rowOff + pxIdx * 4;
        data[off] = Math.min(255, Math.round(14 + t * 195 + lineBoost));
        data[off + 1] = Math.min(255, Math.round(64 + (1 - Math.abs(t - 0.45) * 1.9) * 52 + lineBoost));
        data[off + 2] = Math.min(255, Math.round(102 - t * 54 + lineBoost));
        data[off + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    // Center crosshairs
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    ctx.strokeStyle = '#FBBF24';
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Center dot (0,0) where gradient = [0, 0]
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(10,14,22,0.84)';
    ctx.fillRect(w / 2 - 66, h / 2 - 36, 132, 22);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('∇f(0, 0) = [0, 0]', w / 2, h / 2 - 25);
  }, [surface]);

  // Dual overlapping slice plot comparing curve along X vs curve along Y
  useEffect(() => {
    const canvas = slicesRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(145, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 28, r: 22, t: 28, b: 22 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const range = 2.6;
    const zMin = surface === 'bowl' ? -0.3 : surface === 'saddle' ? -2.6 : 1.2;
    const zMax = surface === 'bowl' ? 3.8 : surface === 'saddle' ? 2.6 : 4.4;

    const tx = (v: number) => pad.l + ((v + range) / (range * 2)) * pw;
    const ty = (z: number) => pad.t + ph - ((z - zMin) / (zMax - zMin)) * ph;

    // Baseline through center height
    ctx.strokeStyle = '#243249';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, ty(center.z));
    ctx.lineTo(pad.l + pw, ty(center.z));
    ctx.stroke();
    ctx.setLineDash([]);

    // Slice along X (blue)
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const v = -range + (i / 100) * range * 2;
      const z = evalSurface(surface, v, 0).z;
      if (i === 0) ctx.moveTo(tx(v), ty(z));
      else ctx.lineTo(tx(v), ty(z));
    }
    ctx.stroke();

    // Slice along Y (amber)
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const v = -range + (i / 100) * range * 2;
      const z = evalSurface(surface, 0, v).z;
      if (i === 0) ctx.moveTo(tx(v), ty(z));
      else ctx.lineTo(tx(v), ty(z));
    }
    ctx.stroke();

    // Center dot
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(tx(0), ty(center.z), 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Legend
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#93C5FD';
    ctx.fillText(`Blue slice (x-axis): ${meta.xBend}`, pad.l, 15);
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`Amber slice (y-axis): ${meta.yBend}`, pad.l + 185, 15);
  }, [surface, center.z, meta.xBend, meta.yBend]);

  const unfoldSteps = [
    {
      label: 'Check slope at the center (0, 0)',
      latex: `\\nabla f(0, 0) = \\begin{bmatrix} ${formatNum(center.dx, 0)} \\\\ ${formatNum(center.dy, 0)} \\end{bmatrix} \\quad \\text{(flat in BOTH directions!)}`,
      explanation: 'Every flat spot—good valley, bad peak, or tricky saddle—has a zero gradient right at the center.',
      symbols: ['nabla', 'saddle'],
    },
    {
      label: 'Check curvature along x and y to tell them apart',
      latex: `f_{xx} = \\textcolor{#60A5FA}{${meta.xBend.split(' ')[0]}}, \\qquad f_{yy} = \\textcolor{#FBBF24}{${meta.yBend.split(' ')[0]}}`,
      explanation: verdict.description,
      symbols: ['curvature', 'saddle'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine balancing a marble on a perfectly flat spot in the dark. Are you resting safely at the bottom of a soup bowl, teetering on top of a dome, or sitting right in the middle of a Pringles chip?
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That Pringles chip center is a <MathSymbol symbolId="saddle" label="saddle point" />: slope equals zero, yet walking left/right climbs <strong>upward</strong> while walking forward/backward drops straight <strong>downward</strong>!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Click between <strong className="text-[#6EE7B7]">Convex Bowl</strong>, <strong className="text-[#FDA4AF]">Saddle Point</strong>, and <strong className="text-[#FCD34D]">Hilltop Peak</strong>. Every single one shows <span className="font-mono">∇f(0,0) = [0,0]</span> in the middle—yet look at the two slice curves underneath! Only the convex bowl curves upward in both colors.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Simple linear models have one safe convex bowl. Deep neural networks have millions of flat saddle ridges where naive Gradient Descent stalls—which is why modern training adds <em>momentum</em> to roll right off the ridge!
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
          naiveWay="Stopping training the instant the gradient hits zero."
          whyItBreaks="A zero gradient only says the ground is flat right here—you might be trapped on a terrible saddle point with much deeper valleys just steps away."
          laterTopics="Completes Phase 4! Sets you up directly for probability curves (Phase 5) and optimization tricks like Momentum & Adam (Phase 7)."
        />
      </section>

      <PredictChallenge
        lessonId={27}
        prompt="Why can basic Gradient Descent stall right near the center of a Saddle Point?"
        contextLine="Hint: Look at the blue and amber slices together."
        correctId="flat"
        options={[
          { id: 'flat', label: 'Because the slope shrinks near zero right on the ridge', detail: 'Tiny gradient → tiny steps, even though downhill paths exist nearby!' },
          { id: 'infinite', label: 'Because the error jumps to infinity', detail: 'Height stays completely finite at a saddle.' },
          { id: 'best', label: 'Because a saddle point is always the lowest global error', detail: 'No—moving along the downward slice drops error immediately!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'flat';
          return {
            passed,
            headline: passed
              ? 'Exactly — tiny slopes slow steps to a crawl on saddle ridges!'
              : 'Look at the amber slice dropping straight below the center dot.',
            explanation:
              'At a saddle, slopes shrink close to zero so step size collapses—even though lower error sits right beside you. Momentum carries speed across the flat ridge into the downward chute.',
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
          Critical Point Explorer
        </h3>
        <div className="flex items-center gap-1.5">
          {(['bowl', 'saddle', 'hill'] as SurfaceType[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSurface(s)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                surface === s
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
              }`}
            >
              {SURFACE_META[s].title}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={mapRef} data-testid="lesson27-canvas" className="w-full h-[220px] block" />
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={slicesRef} className="w-full h-[145px] block" />
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] text-xs space-y-1">
        <p className="font-semibold text-[#F1F5F9]">{verdict.label}</p>
        <p className="text-[#94A3B8] leading-relaxed">{verdict.description}</p>
      </div>

      <ShapeBadge
        tokens={[{ label: '(x, y)', dims: [2], role: 'input' }]}
        operator="f(0,0)"
        result={{ label: meta.title, dims: [1], role: meta.role }}
        caption={`Equation: ${meta.eq}`}
      />
    </div>
  );

  return { narrative, sandbox };
}
