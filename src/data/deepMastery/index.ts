import { DEEP_MASTERY_P1_P2 } from './phase1to2';
import { DEEP_MASTERY_P3_P4 } from './phase3to4';
import { DEEP_MASTERY_P5_P6 } from './phase5to6';
import { DEEP_MASTERY_P7_P8 } from './phase7to8';
import type { DeepMasterySpec } from './types';

export type { DeepMasterySpec, FormulaPiece } from './types';
export {
  MODERN_AI_BRIDGES,
  type ModernAIBridgeSpec,
} from './modernAIBridges';
export {
  SELF_CHECK_QUESTIONS,
  type SelfCheckQuestion,
} from './selfCheck';
export {
  UNIVERSAL_AI_TRICKS,
  type FoundationPillar,
  type UniversalMathTrick,
  type UniversalTrickExample,
} from './universalTricks';

export const DEEP_MASTERY: Record<number, DeepMasterySpec> = {
  ...DEEP_MASTERY_P1_P2,
  ...DEEP_MASTERY_P3_P4,
  ...DEEP_MASTERY_P5_P6,
  ...DEEP_MASTERY_P7_P8,
};

export function getDeepMastery(lessonId: number): DeepMasterySpec | undefined {
  return DEEP_MASTERY[lessonId];
}
