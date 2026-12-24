import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Maximize2,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import {
  CURRICULUM,
  getLessonById,
  type LessonNode,
  PHASES,
  ORIGINAL_LESSON_COUNT,
} from '../../data/curriculum';

interface SkillTreeViewProps {
  completedLessons: number[];
  passedCalculations: number[];
  activeLessonId: number;
  onOpenLesson: (lessonId: number) => void;
}

const NODE_W = 196;
const NODE_H = 66;
const COL_GAP = 256;
const ROW_GAP = 86;
const PAD_X = 48;
const PAD_Y = 76;

export function SkillTreeView({
  completedLessons,
  passedCalculations,
  activeLessonId,
  onOpenLesson,
}: SkillTreeViewProps) {
  const [zoom, setZoom] = useState(0.86);
  const [pan, setPan] = useState({ x: 18, y: 12 });
  const [dragging, setDragging] = useState<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const [selectedNode, setSelectedNode] = useState<LessonNode | null>(null);
  const [phaseFilter, setPhaseFilter] = useState<number | 'all'>('all');
  const stageRef = useRef<HTMLDivElement>(null);

  const layout = useMemo(() => {
    const positions = new Map<number, { x: number; y: number }>();
    let maxRows = 0;

    for (const phase of PHASES) {
      const nodes = CURRICULUM.filter((l) => l.phase === phase.id);
      maxRows = Math.max(maxRows, nodes.length);
      nodes.forEach((node, rowIdx) => {
        positions.set(node.id, {
          x: PAD_X + (phase.id - 1) * COL_GAP,
          y: PAD_Y + rowIdx * ROW_GAP,
        });
      });
    }

    const totalW = PAD_X * 2 + PHASES.length * COL_GAP - (COL_GAP - NODE_W);
    const totalH = PAD_Y + maxRows * ROW_GAP + 48;
    return { positions, totalW, totalH };
  }, []);

  const edges = useMemo(() => {
    const list: Array<{ from: LessonNode; to: LessonNode; d: string; key: string }> = [];
    for (const node of CURRICULUM) {
      const toPos = layout.positions.get(node.id);
      if (!toPos) continue;
      for (const preId of node.prerequisites) {
        const fromNode = getLessonById(preId);
        const fromPos = layout.positions.get(preId);
        if (!fromNode || !fromPos) continue;

        const sameCol = fromNode.phase === node.phase;
        let d = '';
        if (sameCol) {
          const sx = fromPos.x + NODE_W / 2;
          const sy = fromPos.y + NODE_H;
          const ex = toPos.x + NODE_W / 2;
          const ey = toPos.y;
          d = `M ${sx} ${sy} L ${ex} ${ey}`;
        } else {
          const sx = fromPos.x + NODE_W;
          const sy = fromPos.y + NODE_H / 2;
          const ex = toPos.x;
          const ey = toPos.y + NODE_H / 2;
          const mx = (sx + ex) / 2;
          d = `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
        }
        list.push({
          from: fromNode,
          to: node,
          d,
          key: `${preId}-${node.id}`,
        });
      }
    }
    return list;
  }, [layout]);

  const activeDone = CURRICULUM.filter(
    (l) => l.status === 'active' && completedLessons.includes(l.id)
  ).length;
  const activeTotal = CURRICULUM.filter((l) => l.status === 'active').length;

  function resetView() {
    setZoom(0.86);
    setPan({ x: 18, y: 12 });
  }

  function focusPhase(phaseId: number | 'all') {
    setPhaseFilter(phaseId);
    if (phaseId === 'all') {
      resetView();
      return;
    }
    const targetX = -(phaseId - 1) * COL_GAP * 0.92 + 32;
    setZoom(0.92);
    setPan({ x: Math.min(24, targetX), y: 10 });
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs text-[#94A3B8] mb-1">
            {PHASES.length} phases · {activeTotal} lessons ({activeDone}/{activeTotal} done)
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F1F5F9]">
            Foundations Dependency Map
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1 max-w-2xl">
            Drag to pan and scroll to zoom. Select a lesson to see its prerequisites and practice status. A completed node records a quiz pass or worksheet review. Each lesson also has a separate calculation.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.42, +(z - 0.12).toFixed(2)))}
            aria-label="Zoom out"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#111724] border border-[#1E293B] text-[#CBD5E1] hover:text-white hover:border-[#3A4C6B] transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-[#94A3B8] w-12 text-center tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.12).toFixed(2)))}
            aria-label="Zoom in"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#111724] border border-[#1E293B] text-[#CBD5E1] hover:text-white hover:border-[#3A4C6B] transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#111724] border border-[#1E293B] text-xs font-medium text-[#CBD5E1] hover:text-white hover:border-[#3A4C6B] transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Reset view
          </button>
        </div>
      </div>

      {/* Phase jump filter strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
        <button
          type="button"
          onClick={() => focusPhase('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            phaseFilter === 'all'
              ? 'bg-[#60A5FA]/18 text-[#93C5FD] border border-[#60A5FA]/45'
              : 'bg-[#111724] text-[#94A3B8] border border-[#1E293B] hover:text-white'
          }`}
        >
          All {PHASES.length} phases
        </button>
        {PHASES.map((phase) => (
          <button
            key={phase.id}
            type="button"
            onClick={() => focusPhase(phase.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              phaseFilter === phase.id
                ? 'bg-[#60A5FA]/18 text-[#93C5FD] border border-[#60A5FA]/45'
                : 'bg-[#111724] text-[#94A3B8] border border-[#1E293B] hover:text-white'
            }`}
          >
            {phase.id}. {phase.shortTitle}
          </button>
        ))}
      </div>

      <div className="relative rounded-2xl bg-[#0D121D] border border-[#1E293B] overflow-hidden">
        <div
          ref={stageRef}
          className={`relative h-[68vh] min-h-[500px] w-full overflow-hidden select-none ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button')) return;
            setDragging({
              startX: e.clientX,
              startY: e.clientY,
              origX: pan.x,
              origY: pan.y,
            });
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setPan({
              x: dragging.origX + (e.clientX - dragging.startX),
              y: dragging.origY + (e.clientY - dragging.startY),
            });
          }}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
          onPointerLeave={() => setDragging(null)}
          onWheel={(e) => {
            if (e.ctrlKey || Math.abs(e.deltaY) > 0) {
              e.preventDefault();
              const delta = e.deltaY > 0 ? -0.06 : 0.06;
              setZoom((z) => Math.min(1.4, Math.max(0.42, +(z + delta).toFixed(2))));
            }
          }}
        >
          <div
            style={{
              width: layout.totalW,
              height: layout.totalH,
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: '0 0',
            }}
            className="relative"
          >
            {/* Phase Column Headers */}
            {PHASES.map((phase) => {
              const x = PAD_X + (phase.id - 1) * COL_GAP;
              const dimmed = phaseFilter !== 'all' && phaseFilter !== phase.id;
              const isInteractive = CURRICULUM.some(
                (l) => l.phase === phase.id && l.status === 'active'
              );
              return (
                <div
                  key={phase.id}
                  style={{ left: x, top: 16, width: NODE_W }}
                  className={`absolute transition-opacity ${dimmed ? 'opacity-30' : 'opacity-100'}`}
                >
                  <p className="text-[11px] font-medium text-[#60A5FA] tabular-nums">
                    Phase {phase.id} · {isInteractive ? (phase.id <= 8 ? 'Interactive' : 'Study & practice') : 'Upcoming'}
                  </p>
                  <p className="font-display text-sm font-semibold text-[#F1F5F9] truncate">
                    {phase.shortTitle}
                  </p>
                </div>
              );
            })}

            {/* Dependency Bezier Edges */}
            <svg
              width={layout.totalW}
              height={layout.totalH}
              className="absolute inset-0 pointer-events-none"
            >
              {edges.map((edge) => {
                const isSelectedLink =
                  selectedNode &&
                  (edge.from.id === selectedNode.id || edge.to.id === selectedNode.id);
                const involvesActive = edge.from.phase === 1 && edge.to.phase === 1;
                const dimmed =
                  selectedNode && !isSelectedLink
                    ? true
                    : phaseFilter !== 'all' &&
                      edge.from.phase !== phaseFilter &&
                      edge.to.phase !== phaseFilter;

                return (
                  <path
                    key={edge.key}
                    d={edge.d}
                    fill="none"
                    stroke={
                      isSelectedLink
                        ? '#60A5FA'
                        : involvesActive
                        ? '#3B82F6'
                        : '#253248'
                    }
                    strokeWidth={isSelectedLink ? 2.4 : involvesActive ? 1.8 : 1.15}
                    opacity={dimmed ? 0.16 : isSelectedLink ? 0.95 : involvesActive ? 0.72 : 0.45}
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {CURRICULUM.map((node) => {
              const pos = layout.positions.get(node.id);
              if (!pos) return null;
              const isDone = completedLessons.includes(node.id);
              const isActive = node.id === activeLessonId;
              const isSelected = selectedNode?.id === node.id;
              const isPhase1 = node.status === 'active';
              const isRelated =
                selectedNode &&
                (selectedNode.prerequisites.includes(node.id) ||
                  node.prerequisites.includes(selectedNode.id));
              const dimmed =
                selectedNode && !isSelected && !isRelated
                  ? true
                  : phaseFilter !== 'all' && phaseFilter !== node.phase;

              let borderClass = 'border-[#223047] bg-[#111724]';
              if (isSelected) {
                borderClass = 'border-[#60A5FA] bg-[#16233A]';
              } else if (isDone) {
                borderClass = 'border-[#34D399]/60 bg-[#0F2420]';
              } else if (isPhase1 && isActive) {
                borderClass = 'border-[#60A5FA]/80 bg-[#142138]';
              } else if (isPhase1) {
                borderClass = 'border-[#334C73] bg-[#131C2C]';
              }

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    if (isPhase1 && selectedNode?.id === node.id) {
                      onOpenLesson(node.id);
                    } else {
                      setSelectedNode(node);
                    }
                  }}
                  style={{ left: pos.x, top: pos.y, width: NODE_W, height: NODE_H }}
                  className={`absolute rounded-xl border px-3 py-2 text-left transition-all duration-150 hover:border-[#60A5FA] cursor-pointer ${borderClass} ${
                    dimmed ? 'opacity-30' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-[10px] font-mono text-[#94A3B8] tabular-nums">
                      #{node.id} ·{' '}
                      {node.origin === 'Added Foundation'
                        ? 'Added'
                        : node.origin === 'Combined'
                        ? 'Playlist + Added'
                        : 'Playlist'}
                    </span>
                    {isDone && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                    )}
                  </div>
                  <p className="text-[12px] font-medium leading-snug text-[#F1F5F9] line-clamp-2">
                    {node.shortTitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Inspector Overlay */}
        {selectedNode && (
          <aside className="absolute right-4 bottom-4 top-4 w-[330px] max-w-[calc(100%-2rem)] rounded-xl bg-[#111724]/96 backdrop-blur-md border border-[#2B3B55] p-5 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="text-xs text-[#60A5FA] tabular-nums">
                  Lesson {selectedNode.id} · Phase {selectedNode.phase} · {selectedNode.origin}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNode(null)}
                  aria-label="Close lesson preview"
                  className="text-[#94A3B8] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F1F5F9] mb-2">
                {selectedNode.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#CBD5E1] mb-4">
                {selectedNode.summary}
              </p>

              <div className="space-y-3 text-xs border-t border-[#1E293B] pt-3">
                <div>
                  <span className="text-[#a4e5d2]">{passedCalculations.includes(selectedNode.id) ? 'Independent calculation passed' : 'Independent calculation still to solve'}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block mb-0.5">Source reference</span>
                  <span className="text-[#E6EBF5]">{selectedNode.sourceRef}</span>
                </div>

                {selectedNode.inferredNote && (
                  <div>
                    <span className="text-[#FBBF24] block mb-0.5">
                      StatQuest topic assumption
                    </span>
                    <span className="text-[#94A3B8] leading-relaxed block">
                      {selectedNode.inferredNote}
                    </span>
                  </div>
                )}

                <div>
                  <span className="text-[#64748B] block mb-1">Builds directly on</span>
                  {selectedNode.prerequisites.length === 0 ? (
                    <span className="text-[#34D399]">Zero prerequisites — start here</span>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedNode.prerequisites.map((preId) => {
                        const pre = getLessonById(preId);
                        if (!pre) return null;
                        return (
                          <button
                            key={preId}
                            type="button"
                            onClick={() => setSelectedNode(pre)}
                            className="px-2 py-1 rounded-md bg-[#161E2E] border border-[#243249] text-[#CBD5E1] hover:border-[#60A5FA] hover:text-white transition-colors"
                          >
                            #{pre.id} {pre.shortTitle}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#1E293B]">
              {selectedNode.status === 'active' ? (
                <button
                  type="button"
                  onClick={() => onOpenLesson(selectedNode.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#60A5FA] text-[#08101C] text-sm font-semibold hover:bg-[#93C5FD] transition-colors"
                >
                  {selectedNode.id <= ORIGINAL_LESSON_COUNT ? 'Open interactive lesson' : 'Open study lesson'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    Planned for Phase {selectedNode.phase}. Master Phase 1 first to unlock its math foundations.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(1)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#161E2E] border border-[#2A3B56] text-xs font-medium text-[#E6EBF5] hover:border-[#60A5FA] transition-colors"
                  >
                    Go to Phase 1 lessons
                  </button>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
