import { ACTIVE_LESSONS, PHASES } from './curriculum';
import { INTRO, PROJECTS } from './courseActivities';
import { ALGORITHMS_CATALOG } from './algorithmsCatalog';
import { MODERN_AI_BRIDGES, SELF_CHECK_QUESTIONS, UNIVERSAL_AI_TRICKS } from './deepMastery';
import { CHECK_ROUTES, MODERN_ROUTES } from './studyRoutes';
import { WORKSHOPS } from './depth/workshops';
import { ARGUMENTS } from './depth/proofs';

export const LABELS = {
  intro: 'Getting started', lesson: 'Lesson', math: 'Math workshop', lab: 'Algorithm lab',
  block: 'Core idea', bridge: 'Modern AI', oral: 'Explain aloud', project: 'Paper project',
  trace: 'Predict the Python output', training: 'Training loop', compare: 'Compare algorithms',
  proof: 'Return to the proof', finish: 'Course review',
};

export interface CourseStep {
  key: string;
  kind: keyof typeof LABELS;
  title: string;
  phase: number;
  // The last lesson encountered, including the current step if it is a lesson.
  after: number;
  index: number;
}

const coreAfter: Record<string, number> = {
  dot:11, linear:53, square:45, logexp:40, grad:54, nonlin:60, residual:76,
  eigen:58, norm:60, bayes:50, info:39, opt:62,
};
const oralTitles: Record<string,string> = {
  'vec-dot-cosine':'Vectors and similarity', 'det-rank-lora':'Rank and low-rank updates',
  'eigen-pca':'Finding the best direction', 'chain-backprop':'Gradients through layers',
  'vanish-residual':'Why skip connections help', 'opt-adam':'Adaptive updates',
  'bayes-base':'Why base rates matter', 'entropy-ce-kl':'Surprise and prediction loss',
  'softmax-lse':'Stable probabilities', 'bias-var-leak':'Generalization and leakage',
  'metrics-rare':'Detecting rare events', 'modern-transformer':'Follow a token through a Transformer',
};

function buildCourse() {
  const steps: CourseStep[] = [];
  let phase = 0;
  let after = 0;
  function add(kind: CourseStep['kind'], id: string|number, title: string, index = 0) {
    steps.push({key:kind+'-'+id, kind, title, phase, after, index});
  }
  INTRO.forEach(([title],i)=>add('intro',i+1,title,i));
  for (const [position,lesson] of ACTIVE_LESSONS.entries()) {
    after = lesson.id;
    phase = lesson.phase;
    add('lesson',after,lesson.title);
    WORKSHOPS.forEach((workshop,i)=>{
      if (workshop.afterLesson===after) add('math',i+1,workshop.title,i);
    });
    for (const [id,proof] of Object.entries(ARGUMENTS)) {
      if (proof.revisit===after) add('proof',id,proof.title,Number(id));
    }
    ALGORITHMS_CATALOG.forEach((algo,i)=>{
      if (algo.linkedLessonId===after) add('lab',algo.id,algo.name,i);
    });
    UNIVERSAL_AI_TRICKS.forEach((block,i)=>{
      if (coreAfter[block.id]===after) add('block',block.id,block.title,i);
    });
    MODERN_AI_BRIDGES.forEach((topic,i)=>{
      if (Math.max(...MODERN_ROUTES[topic.id], ...topic.prerequisiteLessons)===after)
        add('bridge',topic.id,topic.name,i);
    });
    SELF_CHECK_QUESTIONS.forEach((check,i)=>{
      if (Math.max(check.linkedLessonId,...CHECK_ROUTES[check.id])===after)
        add('oral',check.id,oralTitles[check.id],i);
    });
    if (after===46) add('training',1,'From paper to Python');
    PROJECTS.forEach(([title,ids],i)=>{
      if (Math.max(...ids)===after) add('project',i+1,title,i);
    });
    if (after===132) add('compare',1,'Which algorithm fits the problem?');
    if (ACTIVE_LESSONS[position+1]?.phase!==phase)
      add('trace',phase,PHASES.find(p=>p.id===phase)!.shortTitle+' · Python practice');
  }
  add('finish',1,'Your course review');
  return steps;
}

export const COURSE = buildCourse();
const phaseNames = [
  'How models learn',
  'Functions and notation',
  'Vectors and matrices',
  'Matrix geometry',
  'Calculus',
  'Statistics and probability',
  'Information theory',
  'Learning from data',
  'Neural networks',
  'Training neural networks',
  'Model selection',
  'Network architectures',
  'Transformers',
  'Generative AI',
  'Reinforcement learning',
  'Language models',
  'AI systems',
  'Advanced methods',
  'Putting it together',
];
export const PHASE_GROUPS = phaseNames.map((title,id)=>({
  id, title, steps:COURSE.filter(s=>s.phase===id && s.kind!=='finish'),
}));
export const COURSE_TOTAL = COURSE.length-1;
export function stepAt(key?: string | null) {
  return COURSE.find(s=>s.key===key);
}

export interface CourseProgress {
  current: string;
  studied: string[];
  python: string[];
}
export const COURSE_STORAGE = 'intuition_atlas_course_v1';
export function parseCourse(raw: string | null): CourseProgress {
  const empty = {current:COURSE[0].key, studied:[], python:[]};
  if (!raw) return empty;
  try {
    const saved = JSON.parse(raw);
    const studied = COURSE.filter(s=>s.kind!=='finish' && Array.isArray(saved.studied) && saved.studied.includes(s.key)).map(s=>s.key);
    const python = COURSE.filter(s=>s.kind==='trace' && Array.isArray(saved.python) && saved.python.includes(s.key)).map(s=>s.key);
    return {current:stepAt(saved.current)?.key ?? COURSE[0].key, studied, python};
  } catch { return empty; }
}

export function moveCourse(progress: CourseProgress, next: CourseStep, studied?: CourseStep) {
  const record = studied && studied.kind!=='finish' && !progress.studied.includes(studied.key);
  return {...progress, current:next.key, studied:record?[...progress.studied,studied.key]:progress.studied};
}
