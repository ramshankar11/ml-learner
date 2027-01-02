import { openings } from './openings';
import { examples } from './inlineLessons';
import { explanations } from './explanations';
import { films } from './films';
import { introductions, visualLessons } from './visualLessons';
import { COURSE, type CourseStep } from './course';
import { CHAPTERS } from './chapters';
import { workings } from './workings';
import { INTRO } from './courseActivities';

// Short reading titles keep the full catalogue terminology searchable.
export const READING_TITLES: Record<number,string> = {
  1: 'Functions and composition',
  2: 'The slope and intercept of a line',
  3: 'Powers and exponential growth',
  4: 'Logarithms',
  5: 'Reading sums, products and indices',
  6: 'Precision and numerical limits',
  7: 'Vectors',
  8: 'Linear combinations, span and basis',
  9: 'Length and distance',
  10: 'The dot product',
  11: 'Cosine similarity',
  12: 'Matrices as linear transformations',
  13: 'Matrix multiplication',
  14: 'Transposes and broadcasting',
  15: 'Tensor shapes',
  16: 'The determinant',
  17: 'Rank and inverse matrices',
  18: 'Changing the basis',
  19: 'Eigenvectors and eigenvalues',
  20: 'Derivatives and limits',
  21: 'Derivatives of common functions',
  22: 'The chain rule and product rule',
  23: 'Integration',
  24: 'Curvature and the second derivative',
  25: 'Partial derivatives',
  26: 'The gradient',
  27: 'Minima, saddle points and convexity',
  28: 'Distributions and averages',
  29: 'Variance, standard deviation and z-scores',
  30: 'The normal distribution and sample means',
  31: 'Covariance and correlation',
  32: 'Conditional probability and Bayes’ rule',
  33: 'Expected value and sample averages',
  34: 'Odds, log-odds and likelihood',
  35: 'Maximum likelihood estimation',
  36: 'Hypothesis tests and uncertainty',
  37: 'Surprise and entropy',
  38: 'Cross-entropy and KL divergence',
  39: 'Mutual information',
  40: 'Softmax and temperature',
  41: 'Training, validation and testing',
  42: 'Linear regression and least squares',
  43: 'Logistic regression',
  44: 'Bias, variance and overfitting',
  45: 'Regularisation',
  46: 'Gradient descent',
  47: 'Stochastic and mini-batch updates',
  48: 'Evaluating a classifier',
  49: 'Principal component analysis',
  50: 'Comparing classical learning methods',
  51: 'A single neuron',
  52: 'Representing categories',
  53: 'Layers and matrix shapes',
  54: 'Backpropagation',
  55: 'Vanishing and exploding gradients',
  56: 'Early stopping and dropout',
  57: 'Jacobians and Hessians',
  58: 'Singular value decomposition',
  59: 'Initialising weights',
  60: 'Activations and normalisation',
  61: 'Momentum and adaptive step sizes',
  62: 'Adam and AdamW',
  63: 'Learning rate schedules and gradient clipping',
  64: 'Preparing data for a model',
  65: 'Types of learning and inductive bias',
  66: 'Decision trees and random forests',
  67: 'Gradient boosting',
  68: 'Support vector machines',
  69: 'Clustering and anomaly detection',
  70: 'Cross-validation and calibration',
  71: 'Convolution',
  72: 'Pooling, stride and receptive fields',
  73: 'Recurrent neural networks',
  74: 'Long short-term memory',
  75: 'Gated recurrent units',
  76: 'Residual connections',
  77: 'Sequence-to-sequence models',
  78: 'Graph neural networks',
  79: 'Tokenisation and vocabulary',
  80: 'Position encodings',
  81: 'Queries, keys and values',
  82: 'Scaled dot-product attention',
  83: 'Attention masks',
  84: 'Multi-head attention',
  85: 'Inside a Transformer block',
  86: 'Encoder and decoder architectures',
  87: 'Transformer memory and computation',
  88: 'Generative models',
  89: 'Autoencoders',
  90: 'Variational autoencoders',
  91: 'Generative adversarial networks',
  92: 'Adding noise in diffusion models',
  93: 'Reversing the diffusion process',
  94: 'Flow matching',
  95: 'Contrastive learning',
  96: 'Reinforcement learning',
  97: 'Value functions and the Bellman equation',
  98: 'Exploration and Q-learning',
  99: 'Policy gradients',
  100: 'Actor–critic methods and PPO',
  101: 'Imitation, offline learning and reward design',
  102: 'Learning from a sequence of actions',
  103: 'Next-token prediction',
  104: 'Pretraining and perplexity',
  105: 'Supervised fine-tuning',
  106: 'Low-rank adaptation',
  107: 'Learning from preferences',
  108: 'Reinforcement learning from human feedback',
  109: 'Direct preference optimisation',
  110: 'Decoding and sampling',
  111: 'Prefill, decoding and the KV cache',
  112: 'Quantisation and memory',
  113: 'From training to deployment',
  114: 'Embeddings and retrieval',
  115: 'Retrieval-augmented generation',
  116: 'Tools and agent loops',
  117: 'Multimodal models',
  118: 'Evaluating an AI system',
  119: 'Compute, batching and scaling',
  120: 'Monitoring and drift',
  121: 'Bayesian learning',
  122: 'Sources of uncertainty',
  123: 'Distillation and pruning',
  124: 'Mixture of experts',
  125: 'Efficient attention',
  126: 'State-space models',
  127: 'Group relative policy optimisation',
  128: 'Distributed training and gradient accumulation',
  129: 'Time series forecasting',
  130: 'Causal effects',
  131: 'A complete training step',
  132: 'Choosing a model and testing it',
};

export function headingFor(s:CourseStep) {
  return s.kind === 'lesson' ? READING_TITLES[s.after] : s.title;
}

// Keep all old destinations and saved progress, with a shorter default reading order.
export function isReading(s: CourseStep) {
  return s.kind === 'intro' || s.kind === 'lesson';
}
export const READINGS = COURSE.filter(isReading);
export const READING_PATH = [...READINGS, COURSE[COURSE.length - 1]];
export const OPTIONAL = COURSE.filter(s => !isReading(s) && s.kind !== 'finish');

export function adjacentReadings(s: CourseStep) {
  // A bookmark to an exercise falls between its parent lesson and the next reading.
  const index = READING_PATH.indexOf(s);
  const before = index < 0 ? READINGS.findIndex(r => r.kind === 'lesson' && r.after === s.after) : index - 1;
  return {previous: READING_PATH[before], next: READING_PATH[index < 0 ? before + 1 : index + 1]};
}

export function readingText(s: CourseStep) {
  if (s.kind === 'intro') return INTRO[s.index].slice(1);
  if (s.kind === 'lesson') return CHAPTERS[s.after];
  return [];
}

export function figureFor(s:CourseStep) {
  if (s.kind==='intro') return introductions[s.index];
  if (s.kind==='lesson') return visualLessons[s.after];
}

// Preserve search terms from the earlier reading and diagram catalogue,
// including earlier titles that no longer appear verbatim in the player.
function readingTerms(s: CourseStep) {
  const figure=figureFor(s);
  const work=workings[s.key];
  const guide=explanations[s.key];
  const inside=examples.filter(item=>item.lesson===s.after).flatMap(e=>[e.title,...e.frames.flat()]);
  const opening=openings[s.key];
  return [opening?.title,opening?.question.text,opening?.answer.text,...inside,guide?.question,guide?.application,...(guide?.steps??[]),...(films[s.key]?.frames.flat() ?? []), work?.title, work?.conclusion, ...(work?.rows.flat() ?? []), figure?.question, figure?.insight, ...(figure?.headings.map(([,title])=>title) ?? []), headingFor(s), s.title, s.key, ...readingText(s)].join(' ').replaceAll('\\%', '%').replaceAll('$', '').toLowerCase();
}

const terms=new Map<string,string>();
export function matchesReading(s: CourseStep, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (/^\d+$/.test(q)) return s.kind === 'lesson' && s.after === Number(q);
  if(!terms.has(s.key))terms.set(s.key,readingTerms(s));
  return terms.get(s.key)!.includes(q);
}

// Old workshop and lab links belong to the lesson that introduced them.
// Keep their saved records intact even though the player has no side routes.
export function playerDestination(key?:string|null) {
  const step=COURSE.find(s=>s.key===key);
  return step && (isReading(step)||step.kind==='finish' ? step : adjacentReadings(step).previous);
}

export function linkedLesson(params:URLSearchParams) {
  return playerDestination(params.get('step'))
    ?? playerDestination('lab-'+params.get('algo'))
    ?? playerDestination('lesson-'+params.get('lesson'));
}
