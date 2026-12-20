import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { evalSurface, type SurfaceType } from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson25Content(props: Phase1LessonProps) {
  const [surface, setSurface] = useState<SurfaceType>('bowl');
  const [px, setPx] = useState(1.6);
  const [py, setPy] = useState(-1.2);
  const mapRef = useRef<HTMLCanvasElement>(null);
  const sliceXRef = useRef<HTMLCanvasElement>(null);
  const sliceYRef = useRef<HTMLCanvasElement>(null);
  const draggingRef = useRef(false);

  const info = evalSurface(surface, px, py);
  const range = 3;
  const zBounds =
    surface === 'bowl' ? { min: 0, max: 6.75 } : surface === 'saddle' ? { min: -3.2, max: 3.2 } : { min: -2.3, max: 4 };

  // Draw 2D contour heatmap with x/y freeze crosshairs
  useEffect(() => {
    const canvas = mapRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(230, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Draw smooth pixel-level heatmap via ImageData
    const img = ctx.createImageData(w * dpr, h * dpr);
    const data = img.data;
    const iw = w * dpr;
    const ih = h * dpr;
    for (let pyIdx = 0; pyIdx < ih; pyIdx++) {
      const wy = range - (pyIdx / ih) * range * 2;
      const rowOff = pyIdx * iw * 4;
      for (let pxIdx = 0; pxIdx < iw; pxIdx++) {
        const wx = -range + (pxIdx / iw) * range * 2;
        const val = evalSurface(surface, wx, wy).z;
        const t = Math.max(0, Math.min(1, (val - zBounds.min) / (zBounds.max - zBounds.min)));
        const off = rowOff + pxIdx * 4;
        data[off] = Math.round(14 + t * 215);
        data[off + 1] = Math.round(78 + (1 - Math.abs(t - 0.45) * 1.9) * 58);
        data[off + 2] = Math.round(115 - t * 65);
        data[off + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    const tx = (wx: number) => ((wx + range) / (range * 2)) * w;
    const ty = (wy: number) => ((range - wy) / (range * 2)) * h;

    // Crosshairs showing the two frozen slices
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(0, ty(py));
    ctx.lineTo(w, ty(py));
    ctx.stroke();

    ctx.strokeStyle = '#FBBF24';
    ctx.beginPath();
    ctx.moveTo(tx(px), 0);
    ctx.lineTo(tx(px), h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Dot marker
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(tx(px), ty(py), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Small corner hint
    ctx.fillStyle = 'rgba(10,14,22,0.75)';
    ctx.fillRect(8, 8, 224, 24);
    ctx.fillStyle = '#E6EBF5';
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Click or drag dot on landscape', 16, 24);
  }, [surface, px, py, zBounds.min, zBounds.max]);

  // Draw the two 1D slice plots
  useEffect(() => {
    const drawSlice = (
      canvas: HTMLCanvasElement | null,
      accent: string,
      sample: (t: number) => number,
      pos: number,
      slope: number,
      axisLabel: string
    ) => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(140, Math.floor(rect.width));
      const h = Math.max(120, Math.floor(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const pad = { l: 16, r: 16, t: 24, b: 18 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;
      const tx = (v: number) => pad.l + ((v + range) / (range * 2)) * pw;
      const ty = (z: number) => pad.t + ph - ((z - zBounds.min) / (zBounds.max - zBounds.min)) * ph;

      // Curve
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const v = -range + (i / 80) * range * 2;
        const z = sample(v);
        if (i === 0) ctx.moveTo(tx(v), ty(z));
        else ctx.lineTo(tx(v), ty(z));
      }
      ctx.stroke();

      // Local tangent
      const z0 = sample(pos);
      ctx.strokeStyle = '#FB7185';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(tx(pos - 1.1), ty(z0 - slope * 1.1));
      ctx.lineTo(tx(pos + 1.1), ty(z0 + slope * 1.1));
      ctx.stroke();
      ctx.setLineDash([]);

      // Point
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(tx(pos), ty(z0), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(axisLabel, 10, 14);
    };

    drawSlice(
      sliceXRef.current,
      '#60A5FA',
      (x) => evalSurface(surface, x, py).z,
      px,
      info.dx,
      `Freeze y=${formatNum(py, 1)} → ∂z/∂x = ${formatNum(info.dx, 2)}`
    );
    drawSlice(
      sliceYRef.current,
      '#FBBF24',
      (y) => evalSurface(surface, px, y).z,
      py,
      info.dy,
      `Freeze x=${formatNum(px, 1)} → ∂z/∂y = ${formatNum(info.dy, 2)}`
    );
  }, [surface, px, py, info.dx, info.dy, zBounds.min, zBounds.max]);

  function updatePointFromPointer(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setPx(Number((-range + nx * range * 2).toFixed(1)));
    setPy(Number((range - ny * range * 2).toFixed(1)));
  }

  const unfoldSteps = [
    {
      label: 'Wiggle x alone while holding y completely frozen',
      latex: `\\textcolor{#60A5FA}{\\frac{\\partial z}{\\partial x}} = ${formatNum(info.dx, 2)} \\quad (\\text{at } x=${formatNum(px, 1)},\\, y=${formatNum(py, 1)})`,
      explanation: 'Treat y like a fixed constant number and take a regular 1D derivative along the blue horizontal slice.',
      symbols: ['partial'],
    },
    {
      label: 'Wiggle y alone while holding x completely frozen',
      latex: `\\textcolor{#FBBF24}{\\frac{\\partial z}{\\partial y}} = ${formatNum(info.dy, 2)} \\quad (\\text{height } z=${formatNum(info.z, 2)})`,
      explanation: 'Now freeze x and walk north/south along the amber vertical slice. Two knobs → two partial slopes!',
      symbols: ['partial'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine standing on a bumpy mountain trail. How steep is it? Well, it depends on <em>which way you step</em>! Walking straight east might climb sharply, while walking north stays flat along a ridge.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          A <MathSymbol symbolId="partial" label="partial derivative (∂z/∂x)" /> uses the curly <span className="font-mono text-[#FDA4AF]">∂</span> symbol to mean one friendly rule: <strong>freeze every other dial and measure the slope along just one direction</strong>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the white dot around the color-coded elevation map (emerald = low valley, coral = high hill). Watch the two side-by-side slice graphs directly underneath show the exact cross-sections cut along the <strong className="text-[#93C5FD]">blue (east–west)</strong> and <strong className="text-[#FCD34D]">amber (north–south)</strong> lines.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A model with 10 million knobs has a 10-million-dimensional error landscape. Partial derivatives ask for each individual weight: <em>“If every other weight stays frozen right now, what happens if I nudge just this one?”</em>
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
          naiveWay="Wiggling all weights at once and hoping to guess which knob helped or hurt."
          whyItBreaks="When two knobs change together, their effects tangle up—you can never isolate blame without measuring one axis at a time."
          laterTopics="Packs directly into the Gradient Vector (Lesson 26) and drives weight-by-weight updates in Backpropagation (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={25}
        prompt="To compute the partial derivative ∂f/∂x of a 2-input score f(x, y), what do you do to the variable y?"
        contextLine="Hint: Think of turning only the bass knob on a stereo."
        correctId="freeze"
        options={[
          { id: 'freeze', label: 'Freeze y as a constant number and wiggle only x', detail: 'Every other knob holds still while we measure x’s slope.' },
          { id: 'zero', label: 'Always replace y with 0', detail: 'Setting y = 0 moves you to a totally different slice!' },
          { id: 'double', label: 'Double both x and y together', detail: 'Changing both mixes two slopes into one.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'freeze';
          return {
            passed,
            headline: passed
              ? 'Spot on — keep y frozen at its current value!'
              : 'Remember: the slice must pass right through your current point (x, y).',
            explanation:
              'Setting y = 0 jumps to a different spot on the mountain. Freezing y right where you stand gives the true slope along the x-axis.',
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
          Frozen-Slice Landscape Lab
        </h3>
        <div className="flex items-center gap-1.5">
          {(['bowl', 'saddle', 'hill'] as SurfaceType[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSurface(s)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border capitalize transition-colors ${
                surface === s
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSurface('bowl');
              setPx(1.6);
              setPy(-1.2);
            }}
            aria-label="Reset partial slopes"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas
          ref={mapRef}
          data-testid="lesson25-canvas"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updatePointFromPointer(e);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updatePointFromPointer(e);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="w-full h-[240px] block cursor-crosshair touch-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
          <canvas ref={sliceXRef} className="w-full h-[126px] block" />
        </div>
        <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
          <canvas ref={sliceYRef} className="w-full h-[126px] block" />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: '(x, y)', dims: [2], role: 'input' }]}
        operator="∂z/∂"
        result={{ label: '[dx, dy]', dims: [2], role: 'error' }}
        caption={`Height z = ${formatNum(info.z, 2)} · x-slope = ${formatNum(info.dx, 2)} · y-slope = ${formatNum(info.dy, 2)}`}
      />
    </div>
  );

  return { narrative, sandbox };
}
