import type { LessonNode } from '../curriculum';
import { lesson, type FirstPrinciples } from '../firstPrinciples/types';

export interface AdvancedLesson {
  node: LessonNode;
  guide: FirstPrinciples;
}

export function A(id: number, phase: number, title: string, shortTitle: string, prerequisites: number[],
  ...content: Parameters<typeof lesson>): AdvancedLesson {
  const guide = lesson(...content);
  return {
    node: { id, phase, title, shortTitle, prerequisites, status: 'active',
      origin: 'Added Foundation', sourceRef: 'Original first-principles study guide', summary: guide.problem },
    guide,
  };
}
