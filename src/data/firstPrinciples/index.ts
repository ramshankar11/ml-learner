import { ADVANCED_GUIDES } from '../advanced';
import { FIRST_P1_P2 } from './phase1to2';
import { FIRST_P3_P4 } from './phase3to4';
import { FIRST_P5_P6 } from './phase5to6';
import { FIRST_P7_P8 } from './phase7to8';
import type { FirstPrinciples } from './types';

export const FIRST_PRINCIPLES: Record<number, FirstPrinciples> = {
  ...FIRST_P1_P2, ...FIRST_P3_P4, ...FIRST_P5_P6, ...FIRST_P7_P8, ...ADVANCED_GUIDES,
};
