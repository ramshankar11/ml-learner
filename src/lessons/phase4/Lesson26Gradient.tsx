import { useEffect, useRef, useState } from 'react';
import { Footprints, RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { evalSurface, type SurfaceType } from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  label: string,
  boundsW: number,
  boundsH: number
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;
  const angle = Math.atan2(dy, dx);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const head = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  const lx = Math.max(26, Math.min(boundsW - 26, x2 + Math.cos(angle) * 18));
  const ly = Math.max(14, Math.min(boundsH - 14, y2 + Math.sin(angle) * 18));
  ctx.font = '700 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(10,14,22,0.88)';
  ctx.fillRect(lx - 22, ly - 9, 44, 18);
  ctx.fillStyle = color;
  ctx.fillText(label, lx, ly);
}

export function useLesson26Content(props: Phase1LessonProps) {
  const [surface, setSurface] = useState<SurfaceType>('bowl');
  const [px, setPx] = useState(1.7);
  const [py, setPy] = useState(0.9);
  const [trail, setTrail] = useState<Array<{ x: number; y: number }>>([{ x: 1.7, y: 0.9 }]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draggingRef = useRef(false);

  const range = 3;
  const info = evalSurface(surface, px, py);
  const gradLen = Math.hypot(info.dx, info.dy);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(270, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const zBounds =
      surface === 'bowl' ? { min: 0, max: 6.75 } : surface === 'saddle' ? { min: -3.2, max: 3.2 } : { min: -2.3, max: 4 };

    // Silky-smooth pixel-level heatmap with thin anti-aliased contour rings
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
        data[off] = Math.min(255, Math.round(14 + t * 185 + lineBoost));
        data[off + 1] = Math.min(255, Math.round(62 + (1 - Math.abs(t - 0.45) * 1.9) * 52 + lineBoost));
        data[off + 2] = Math.min(255, Math.round(98 - t * 50 + lineBoost));
        data[off + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    const tx = (wx: number) => ((wx + range) / (range * 2)) * w;
    const ty = (wy: number) => ((range - wy) / (range * 2)) * h;

    // Footsteps trail
    if (trail.length > 1) {
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      trail.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(tx(pt.x), ty(pt.y));
        else ctx.lineTo(tx(pt.x), ty(pt.y));
      });
      ctx.stroke();

      trail.slice(0, -1).forEach((pt) => {
        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(tx(pt.x), ty(pt.y), 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Arrows scaled nicely in pixel space so gradient always reads clearly
    const scale = 34;
    const maxPx = 88;
    const clampedLen = Math.min(maxPx, gradLen * scale);
    const ux = gradLen > 1e-4 ? info.dx / gradLen : 0;
    const uy = gradLen > 1e-4 ? info.dy / gradLen : 0;

    // Uphill gradient +∇f (coral)
    drawArrow(
      ctx,
      tx(px),
      ty(py),
      tx(px) + ux * clampedLen,
      ty(py) - uy * clampedLen,
      '#FB7185',
      '+∇f',
      w,
      h
    );

    // Downhill negative gradient -∇f (emerald)
    drawArrow(
      ctx,
      tx(px),
      ty(py),
      tx(px) - ux * clampedLen,
      ty(py) + uy * clampedLen,
      '#34D399',
      '−∇f',
      w,
      h
    );

    // Position dot
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(tx(px), ty(py), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle legend
    ctx.fillStyle = 'rgba(10,14,22,0.8)';
    ctx.fillRect(10, 10, 260, 26);
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText('Coral: +∇f (uphill)', 18, 23);
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText('Emerald: −∇f (downhill)', 130, 23);
  }, [surface, px, py, info.dx, info.dy, gradLen, trail]);

  function setPointFromPointer(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const x = Number((-range + nx * range * 2).toFixed(2));
    const y = Number((range - ny * range * 2).toFixed(2));
    setPx(x);
    setPy(y);
    setTrail([{ x, y }]);
  }

  function stepDownhill() {
    const stepSize = 0.45;
    const nextX = Math.max(-range, Math.min(range, Number((px - stepSize * info.dx).toFixed(2))));
    const nextY = Math.max(-range, Math.min(range, Number((py - stepSize * info.dy).toFixed(2))));
    setPx(nextX);
    setPy(nextY);
    setTrail((t) => [...t.slice(-24), { x: nextX, y: nextY }]);
  }

  const unfoldSteps = [
    {
      label: 'Stack both partial slopes into one vector arrow',
      latex: `\\textcolor{#FB7185}{\\nabla f(${formatNum(px, 1)},\\, ${formatNum(py, 1)})} = \\begin{bmatrix} ${formatNum(info.dx, 2)} \\\\ ${formatNum(info.dy, 2)} \\end{bmatrix}`,
      explanation: 'That upside-down triangle (∇, “nabla”) simply packs every single-knob slope side-by-side into one compass arrow.',
      symbols: ['nabla', 'partial'],
    },
    {
      label: 'Flip its sign to point straight downhill',
      latex: `\\textcolor{#34D399}{-\\nabla f} = \\begin{bmatrix} ${formatNum(-info.dx, 2)} \\\\ ${formatNum(-info.dy, 2)} \\end{bmatrix}, \\quad \\|\\nabla f\\| = ${formatNum(gradLen, 2)}`,
      explanation: 'Notice the arrow ALWAYS cuts perpendicular across the pale elevation rings—the single steepest route down!',
      symbols: ['nabla', 'norm'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Lost in thick fog on a snowy hillside, how do you get down to the village fastest? You feel beneath your boots which way the ground tilts steepest—then turn around and walk the exact opposite way.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The <MathSymbol symbolId="nabla" label="gradient vector (∇f)" /> is that compass arrow. It bundles the east–west slope and north–south slope into one single vector pointing <strong>straight uphill</strong>. Flip it negative (<span className="font-mono text-[#6EE7B7]">−∇f</span>) to glide downhill fastest!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the dot anywhere on the contour map and watch both arrows cross the elevation rings at crisp 90° angles. Then hit <strong className="text-[#6EE7B7]">Take 1 downhill step</strong> a few times and watch the green trail roll straight into the bottom of the valley!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every single training step of Gradient Descent computes the negative gradient <span className="font-mono">−∇L</span> across all model weights and takes one small step in that direction—even when there are billions of weights.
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
          naiveWay="Testing 360 compass angles in a circle around your current weights to see which drops error."
          whyItBreaks="In 1,000,000 dimensions there are astronomically many directions to check. The gradient computes the exact steepest direction in ONE pass."
          laterTopics="Powers Gradient Descent, Momentum, and Adam (Phase 7) as well as all neural network training (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={26}
        prompt="On a contour map of error, the vector +∇f always points in which direction relative to the pale contour rings?"
        contextLine="Hint: Walking along a contour ring keeps height unchanged (slope = 0)."
        correctId="perp"
        options={[
          { id: 'along', label: 'Along the contour ring (flat sideways)', detail: 'Moving along a ring keeps error totally flat!' },
          { id: 'perp', label: 'Perpendicular (90°) straight across rings uphill', detail: 'Crossing rings directly climbs height fastest.' },
          { id: 'origin', label: 'Always straight toward coordinate (0, 0)', detail: 'True only for a perfect circle centered at zero, not general hills.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'perp';
          return {
            passed,
            headline: passed
              ? 'Yes — straight across contour rings at 90°!'
              : 'Remember: walking along a ring gives zero height change.',
            explanation:
              'Because the dot product between the ring direction and ∇f is zero, the steepest climb (and steepest drop −∇f) always cuts cleanly perpendicular across every ring.',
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
          Gradient Compass Lab
        </h3>
        <div className="flex items-center gap-1.5">
          {(['bowl', 'saddle'] as SurfaceType[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSurface(s);
                setPx(1.7);
                setPy(0.9);
                setTrail([{ x: 1.7, y: 0.9 }]);
              }}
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
              setPx(1.7);
              setPy(0.9);
              setTrail([{ x: 1.7, y: 0.9 }]);
            }}
            aria-label="Reset gradient dot"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas
          ref={canvasRef}
          data-testid="lesson26-canvas"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            setPointFromPointer(e);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) setPointFromPointer(e);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="w-full h-[290px] block cursor-crosshair touch-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={stepDownhill}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#34D399]/16 border border-[#34D399]/50 text-[#6EE7B7] text-xs font-semibold hover:bg-[#34D399]/24 transition-colors"
        >
          <Footprints className="w-4 h-4" />
          Take 1 downhill step (−∇f)
        </button>

        <div className="text-xs font-mono text-[#CBD5E1] tabular-nums">
          height z = <strong className="text-white">{formatNum(info.z, 2)}</strong> · steps = {trail.length - 1}
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'w', dims: [2], role: 'input' },
        ]}
        operator="∇L"
        result={{ label: 'step', dims: [2], role: 'output' }}
        caption={`Same exact shape as your weights! −∇f = [${formatNum(-info.dx, 2)}, ${formatNum(-info.dy, 2)}]`}
      />
    </div>
  );

  return { narrative, sandbox };
}
