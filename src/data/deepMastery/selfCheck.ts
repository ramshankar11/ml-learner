export interface SelfCheckQuestion {
  id: string;
  pillar: 'Math & Linear Algebra' | 'Calculus & Optimization' | 'Probability & Info Theory' | 'ML, Deep Learning & AI';
  prompt: string;
  hint: string;
  modelAnswer: string;
  linkedLessonId: number;
  linkedAlgorithmId?: string;
}

/**
 * Balanced 12-question "Can I Explain It Out Loud?" mastery check covering every core foundation
 * across Lessons 1–56, Algorithms 1–11, and modern AI.
 */
export const SELF_CHECK_QUESTIONS: SelfCheckQuestion[] = [
  {
    id: 'vec-dot-cosine',
    pillar: 'Math & Linear Algebra',
    prompt: 'What is the difference between dot product and cosine similarity—and when does each shine?',
    hint: 'Think about a 10-word tweet and a 500-word article on the exact same topic.',
    modelAnswer:
      'Dot product measures both alignment AND vector length (great for neurons and attention scores where magnitude carries confidence). Cosine similarity divides by both lengths so only the angle remains (−1 to +1)—ideal when comparing short vs. long documents or embeddings on the same topic.',
    linkedLessonId: 11,
  },
  {
    id: 'det-rank-lora',
    pillar: 'Math & Linear Algebra',
    prompt: 'Why does det(A) = 0 mean you cannot invert a matrix, and how does "rank" connect to LoRA?',
    hint: 'Imagine flattening a 2D photo into a 1D line—can you recover the original points?',
    modelAnswer:
      'Determinant measures area/volume scaling; zero means at least one dimension got crushed flat, colliding distinct inputs onto the same output so no unique undo button exists. Rank counts surviving independent directions—LoRA exploits that fine-tuning updates live in a tiny low-rank subspace (like rank 8 instead of 4,096).',
    linkedLessonId: 106,
    linkedAlgorithmId: 'pca',
  },
  {
    id: 'eigen-pca',
    pillar: 'Math & Linear Algebra',
    prompt: 'Explain eigenvectors and PCA to someone who has never taken linear algebra.',
    hint: 'Which camera angle spreads a cloud of points out the widest?',
    modelAnswer:
      'When a matrix warps space, most arrows spin off their lines; eigenvectors are the special directions that only stretch or shrink (by their eigenvalue). PCA rotates your data onto the covariance matrix’s top eigenvectors so you keep the widest spread axes and drop redundant noise cleanly.',
    linkedLessonId: 49,
    linkedAlgorithmId: 'pca',
  },
  {
    id: 'chain-backprop',
    pillar: 'Calculus & Optimization',
    prompt: 'How does backpropagation find exact gradients for millions of weights in just one backward pass?',
    hint: 'Think of linked gears multiplying slopes right-to-left while reusing intermediate work.',
    modelAnswer:
      'During the forward pass each node caches its local numbers. Backprop walks backward from the loss using the Chain Rule: every node receives upstream blame from its right and multiplies by its own local slope—sharing downstream work across all earlier weights so a billion gradients cost roughly 2× one forward pass.',
    linkedLessonId: 54,
    linkedAlgorithmId: 'neural-net',
  },
  {
    id: 'vanish-residual',
    pillar: 'Calculus & Optimization',
    prompt: 'Why do deep networks suffer vanishing/exploding gradients—and how do Norm and Residual skips fix them?',
    hint: 'Compute 0.5²⁰ and 2.0²⁰ in your head, then differentiate x + F(x).',
    modelAnswer:
      'Backprop multiplies one slope per layer, so repeated values below 1 shrink exponentially to zero and above 1 explode to Infinity. Initialization + LayerNorm/RMSNorm keep layer signals steady near scale 1, and residual skip connections (x + F(x)) add a +1 derivative expressway right back to layer 1.',
    linkedLessonId: 76,
    linkedAlgorithmId: 'transformer',
  },
  {
    id: 'opt-adam',
    pillar: 'Calculus & Optimization',
    prompt: 'Why do we use mini-batch SGD with Momentum/AdamW instead of plain full-batch gradient descent?',
    hint: 'Think about canyon walls, GPU parallelism, and noisy steps escaping saddles.',
    modelAnswer:
      'Full-batch wastes time reading every row for one step and saturates less cleanly than shuffled mini-batches, which stay unbiased on average and feed GPUs in parallel. Momentum cancels opposing side-to-side zigzags, while AdamW rescales each weight’s step by its own recent gradient history and applies weight decay separately from the adaptive gradient step.',
    linkedLessonId: 62,
    linkedAlgorithmId: 'linear-reg',
  },
  {
    id: 'bayes-base',
    pillar: 'Probability & Info Theory',
    prompt: 'Of 100,000 parts, 100 are faulty. A detector flags 99% of faulty parts and falsely flags 1% of good parts. What fraction of alerts are real faults?',
    hint: 'Count true and false alerts separately, then divide true alerts by all alerts.',
    modelAnswer:
      'Of 100 faults, 99 trigger alerts. The other 99,900 parts produce 999 false alerts. Only 99/(99+999) ≈ 9.02% of alerts identify a fault. Overall accuracy alone would not specify these two rates.',
    linkedLessonId: 32,
    linkedAlgorithmId: 'naive-bayes',
  },
  {
    id: 'entropy-ce-kl',
    pillar: 'Probability & Info Theory',
    prompt: 'What is the exact difference between Entropy, Cross-Entropy, and KL Divergence?',
    hint: 'Split H(p, q) = H(p) + D_KL(p ‖ q) using reality p and model guess q.',
    modelAnswer:
      'Entropy H(p) = −∑ p·log₂(p) is nature’s unavoidable surprise in bits. Cross-Entropy H(p, q) = −∑ p·log(q) puts real frequency p outside and model penalty −log(q) inside to measure average surprise under model q. KL Divergence D_KL(p ‖ q) = H(p, q) − H(p) isolates pure preventable wasted bits (always ≥ 0, zero only when q = p, and asymmetric!).',
    linkedLessonId: 38,
    linkedAlgorithmId: 'logistic-reg',
  },
  {
    id: 'softmax-lse',
    pillar: 'Probability & Info Theory',
    prompt: 'What does Softmax do, what does Temperature T change, and why subtract max(z) first?',
    hint: 'Imagine feeding raw scores [1000, 1001, 1002] into e^z.',
    modelAnswer:
      'Softmax wraps raw logits in e^(zᵢ/T) and divides by their sum to produce clean positive percentages adding to 100% (a differentiable ArgMax). Low T sharpens toward winner-take-all; high T flattens creatively. Subtracting max(z) cancels identically top and bottom so the largest exponent is e⁰ = 1—preventing Infinity overflow.',
    linkedLessonId: 40,
    linkedAlgorithmId: 'transformer',
  },
  {
    id: 'bias-var-leak',
    pillar: 'ML, Deep Learning & AI',
    prompt: 'How do you spot underfitting, overfitting, and data leakage from your train, validation, and test scores?',
    hint: 'Compare both error levels AND whether any preprocessing touched validation/test rows.',
    modelAnswer:
      'Both train and val bad = high bias (underfitting: add capacity or features). Train great, val terrible = high variance (overfitting: more data, L1/L2, dropout, early stop). Suspiciously near-perfect scores on both = check for data leakage (like fitting a scaler before splitting or leaking future timestamps).',
    linkedLessonId: 44,
    linkedAlgorithmId: 'decision-tree',
  },
  {
    id: 'metrics-rare',
    pillar: 'ML, Deep Learning & AI',
    prompt: 'Why is 99% accuracy misleading for fraud or cancer detection, and what should you check instead?',
    hint: 'What score does a lazy model get if it always predicts "Healthy"?',
    modelAnswer:
      'If only 1% of cases are positive, always guessing negative scores 99% accuracy while missing 100% of real danger! Precision checks how trustworthy positive alarms are, Recall checks how many real positives you caught, F1 balances both, and PR-AUC / ROC-AUC evaluate ranking across thresholds.',
    linkedLessonId: 48,
    linkedAlgorithmId: 'logistic-reg',
  },
  {
    id: 'modern-transformer',
    pillar: 'ML, Deep Learning & AI',
    prompt: 'Trace one sentence through a modern LLM end-to-end: from text to next-word prediction and training.',
    hint: 'Tokens → Embeddings + Position → Attention + Norm + Residual + MLP → Logits → Softmax / Cross-Entropy.',
    modelAnswer:
      'Text becomes token IDs looked up as dense embeddings (with position via RoPE). Repeated Pre-RMSNorm residual blocks run causal multi-head scaled dot-product attention (mixing context from past tokens) and gated MLP layers (SwiGLU). The final linear head outputs vocabulary logits, Softmax turns them into next-token probabilities, and training minimizes Cross-Entropy (−log q of the true next token).',
    linkedLessonId: 103,
    linkedAlgorithmId: 'transformer',
  },
];
