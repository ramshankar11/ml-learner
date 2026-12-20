import { useEffect, useRef } from 'react';
import type { Vec2 } from '../../math/phase2Math';

export interface VectorArrowDef {
  id: string;
  to: Vec2;
  from?: Vec2;
  color: string;
  label?: string;
  dashed?: boolean;
  draggable?: boolean;
  width?: number;
}

interface VectorCanvas2DProps {
  range?: number;
  arrows: VectorArrowDef[];
  onDrag?: (id: string, next: Vec2) => void;
  onDrawExtra?: (
    ctx: CanvasRenderingContext2D,
    helpers: {
      tx: (x: number) => number;
      ty: (y: number) => number;
      w: number;
      h: number;
      scale: number;
    }
  ) => void;
  testId?: string;
  heightClass?: string;
  hideDefaultGrid?: boolean;
}

export function VectorCanvas2D({
  range = 5,
  arrows,
  onDrag,
  onDrawExtra,
  testId,
  heightClass = 'h-[310px] sm:h-[340px]',
  hideDefaultGrid = false,
}: VectorCanvas2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draggingIdRef = useRef<string | null>(null);
  const arrowsRef = useRef(arrows);
  arrowsRef.current = arrows;

  function getMapping(canvas: HTMLCanvasElement) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(240, Math.floor(rect.height));
    const size = Math.min(w, h) - 34;
    const scale = size / (range * 2);
    const cx = w / 2;
    const cy = h / 2;
    return {
      w,
      h,
      scale,
      tx: (x: number) => cx + x * scale,
      ty: (y: number) => cy - y * scale,
      ix: (px: number) => (px - cx) / scale,
      iy: (py: number) => (cy - py) / scale,
    };
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { w, h, scale, tx, ty } = getMapping(canvas);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!hideDefaultGrid) {
      ctx.strokeStyle = '#182235';
      ctx.lineWidth = 1;
      for (let g = -range; g <= range; g++) {
        ctx.beginPath();
        ctx.moveTo(tx(g), 0);
        ctx.lineTo(tx(g), h);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, ty(g));
        ctx.lineTo(w, ty(g));
        ctx.stroke();
      }

      // Main Axes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(tx(0), 0);
      ctx.lineTo(tx(0), h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, ty(0));
      ctx.lineTo(w, ty(0));
      ctx.stroke();

      // Axis numbers
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      for (let g = -range + 1; g <= range - 1; g++) {
        if (g === 0) continue;
        if (Math.abs(g) % 2 === 0 || range <= 4) {
          ctx.textAlign = 'center';
          ctx.fillText(String(g), tx(g), ty(0) + 13);
          ctx.textAlign = 'right';
          ctx.fillText(String(g), tx(0) - 6, ty(g) + 3);
        }
      }
    }

    if (onDrawExtra) {
      onDrawExtra(ctx, { tx, ty, w, h, scale });
    }

    // Arrows
    for (const arr of arrows) {
      const from = arr.from ?? { x: 0, y: 0 };
      const sx = tx(from.x);
      const sy = ty(from.y);
      const ex = tx(arr.to.x);
      const ey = ty(arr.to.y);
      const dx = ex - sx;
      const dy = ey - sy;
      const len = Math.hypot(dx, dy);

      ctx.strokeStyle = arr.color;
      ctx.fillStyle = arr.color;
      ctx.lineWidth = arr.width ?? 2.8;
      ctx.setLineDash(arr.dashed ? [6, 4] : []);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.setLineDash([]);

      if (len > 8) {
        const ang = Math.atan2(dy, dx);
        const head = 10;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - head * Math.cos(ang - 0.36), ey - head * Math.sin(ang - 0.36));
        ctx.lineTo(ex - head * Math.cos(ang + 0.36), ey - head * Math.sin(ang + 0.36));
        ctx.closePath();
        ctx.fill();
      }

      if (arr.draggable) {
        ctx.fillStyle = '#0A0E16';
        ctx.strokeStyle = arr.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ex, ey, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (arr.label) {
        ctx.font = '600 11px "JetBrains Mono", monospace';
        const tw = ctx.measureText(arr.label).width;
        const lx = ex + (dx >= 0 ? 11 : -tw - 11);
        const ly = ey + (dy <= 0 ? -9 : 16);
        ctx.fillStyle = 'rgba(10, 14, 22, 0.88)';
        ctx.fillRect(lx - 3, ly - 9, tw + 6, 14);
        ctx.fillStyle = arr.color;
        ctx.textAlign = 'left';
        ctx.fillText(arr.label, lx, ly + 1);
      }
    }

    // Origin dot
    ctx.fillStyle = '#94A3B8';
    ctx.beginPath();
    ctx.arc(tx(0), ty(0), 3, 0, Math.PI * 2);
    ctx.fill();
  }, [arrows, range, onDrawExtra, hideDefaultGrid]);

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!onDrag || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const { tx, ty } = getMapping(canvasRef.current);

    let bestId: string | null = null;
    let bestDist = 26;
    for (const arr of arrowsRef.current) {
      if (!arr.draggable) continue;
      const d = Math.hypot(px - tx(arr.to.x), py - ty(arr.to.y));
      if (d < bestDist) {
        bestDist = d;
        bestId = arr.id;
      }
    }
    if (bestId) {
      draggingIdRef.current = bestId;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggingIdRef.current || !onDrag || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const { ix, iy } = getMapping(canvasRef.current);
    const snap = (v: number) => Math.max(-range + 0.5, Math.min(range - 0.5, Math.round(v * 2) / 2));
    onDrag(draggingIdRef.current, {
      x: snap(ix(e.clientX - rect.left)),
      y: snap(iy(e.clientY - rect.top)),
    });
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (draggingIdRef.current) {
      draggingIdRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
    }
  }

  return (
    <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
      <canvas
        ref={canvasRef}
        data-testid={testId}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`w-full ${heightClass} block touch-none ${onDrag ? 'cursor-crosshair' : ''}`}
      />
    </div>
  );
}
