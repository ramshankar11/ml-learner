import type { PhaseMeta } from '../curriculum';
import { phase9 } from './phase9';
import { phase10 } from './phase10';
import { phase11 } from './phase11';
import { phase12 } from './phase12';
import { phase13 } from './phase13';
import { phase14 } from './phase14';
import { phase15 } from './phase15';
import { phase16 } from './phase16';
import { phase17 } from './phase17';
import { phase18 } from './phase18';

const phases: Array<[number, string, string, string]> = [
  [9, 'Advanced Math & Optimization', 'Optimization', 'Jacobians, SVD, initialization, activation/normalization, AdamW, scheduling, gradient clipping and data preparation.'],
  [10, 'Classical ML & Learning Paradigms', 'Model Families', 'Learning types, decision trees, forests, boosting, support vector machines, clustering and honest evaluation.'],
  [11, 'Neural Network Architectures', 'Architectures', 'Convolution, pooling, recurrent networks, LSTM, GRU, residuals, sequence-to-sequence and graph neural networks.'],
  [12, 'Transformers from First Principles', 'Transformers', 'Tokenization, positions, Q/K/V, attention, masks, multi-head projections, complete blocks and scale.'],
  [13, 'Generative & Multimodal Learning', 'Generative AI', 'Autoregression, autoencoders, VAE, GAN, diffusion, flow matching, contrastive learning and guidance.'],
  [14, 'Reinforcement Learning & Decision Making', 'RL', 'States, rewards, Bellman equations, Q-learning, policy gradients, actor–critic, PPO and reward design.'],
  [15, 'Large Language Models: Training to Inference', 'LLMs', 'Output head, pretraining, SFT, LoRA, reward models, RLHF, DPO, decoding, KV cache and quantization.'],
  [16, 'AI Systems & Production Foundations', 'AI Systems', 'Retrieval, RAG, agents, multimodal representations, evaluation, compute and deployment.'],
  [17, 'Modern Model Variants & Deeper Foundations', 'Advanced AI', 'Bayesian learning, uncertainty, distillation, MoE, efficient attention, state-space models, GRPO, distributed learning, forecasting and causality.'],
  [18, 'End-to-End Mastery', 'Capstones', 'Derive a complete neural output-head update and design AI systems from objective to validation.'],
];

export const ADVANCED_PHASES: PhaseMeta[] = phases.map(([id, title, shortTitle, subtitle]) => ({
  id, title, shortTitle, subtitle, source: 'Original first-principles study guides',
}));

export const ADVANCED_LESSONS = [...phase9, ...phase10, ...phase11, ...phase12, ...phase13, ...phase14, ...phase15, ...phase16, ...phase17, ...phase18];
export const ADVANCED_GUIDES = Object.fromEntries(ADVANCED_LESSONS.map(({node, guide}) => [node.id, guide]));
