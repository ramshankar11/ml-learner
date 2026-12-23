export type FoundationPillar =
  | 'Math & Algebra'
  | 'Geometry & Calculus'
  | 'Probability & Learning';

export interface UniversalTrickExample {
  where: string;
  formula: string;
  plainReason: string;
  lessonId?: number;
}

export interface UniversalMathTrick {
  id: string;
  pillar: FoundationPillar;
  symbol: string;
  title: string;
  oneLiner: string;
  coreProblemSolved: string;
  mentalModel: string;
  whatBreaksWithoutIt: string;
  examples: UniversalTrickExample[];
  modernAIUsage: string;
}

/**
 * 12 balanced foundational building blocks spanning algebra, geometry, calculus,
 * probability, optimization, and stability across all 56 lessons and 11 ML algorithms.
 */
export const UNIVERSAL_AI_TRICKS: UniversalMathTrick[] = [
  // Pillar 1: Math & Algebra
  {
    id: 'dot',
    pillar: 'Math & Algebra',
    symbol: 'a · b',
    title: 'Dot Product & Alignment',
    oneLiner: 'Scores how strongly two vectors point in the same direction using multiply-and-add.',
    coreProblemSolved:
      'Turns questions like “how relevant is this word to that query?” or “does this patch match a vertical edge?” into a single fast number.',
    mentalModel:
      'Multiply matching slots and add them up: big positive when both agree, zero at right angles (unrelated), negative when opposite. Divide by lengths for pure angle (Cosine Similarity).',
    whatBreaksWithoutIt:
      'Without dot products, there is no similarity search, projection, single-neuron scoring, matrix multiply, or Transformer attention.',
    examples: [
      {
        where: 'Cosine Similarity & Correlation',
        formula: '(a · b) / (‖a‖ ‖b‖)',
        plainReason: 'Pure angle match (−1 to +1) immune to short-vs-long vector size differences.',
        lessonId: 11,
      },
      {
        where: 'Single Neuron Activation',
        formula: 'z = w · x + b',
        plainReason: 'Measures how well input x aligns with the neuron’s learned template w.',
        lessonId: 51,
      },
      {
        where: 'Matrix Multiplication',
        formula: 'Cᵢⱼ = rowᵢ · colⱼ',
        plainReason: 'Executes millions of dot products in parallel on GPU Tensor Cores.',
        lessonId: 13,
      },
      {
        where: 'Scaled Attention Scores',
        formula: '(Q · Kᵀ) / √d_k',
        plainReason: 'Scores how strongly each token’s Question matches every earlier token’s Key.',
      },
    ],
    modernAIUsage:
      'Drives Query-Key attention matching, vector-database RAG retrieval, CLIP image-text similarity, linear classification heads, and LoRA low-rank updates.',
  },
  {
    id: 'linear',
    pillar: 'Math & Algebra',
    symbol: 'W · x + b',
    title: 'Linear Projections & Tensor Shapes',
    oneLiner: 'Rotates, mixes, expands, or compresses feature coordinates across entire batches at once.',
    coreProblemSolved:
      'Converts raw observations (pixels, word IDs, tabular columns) into richer internal coordinate spaces while keeping GPU utilization near 100%.',
    mentalModel:
      'Think of W as a translator dictionary of starter arrow destinations, and b as a baseline shift. Tracking inner matching shapes (B, d_in) @ (d_in, d_out) → (B, d_out) guarantees everything snaps together.',
    whatBreaksWithoutIt:
      'Looping neuron-by-neuron wastes GPU hardware, mismatched shapes crash runs, and dropping bias b pins every decision line forcibly through zero.',
    examples: [
      {
        where: 'Linear Regression',
        formula: 'ŷ = X · w + b',
        plainReason: 'Combines input features linearly to predict continuous outcomes.',
        lessonId: 42,
      },
      {
        where: 'Embedding Lookup',
        formula: 'h₀ = E[token_id]',
        plainReason: 'Maps discrete IDs into dense continuous vectors with meaningful distances.',
        lessonId: 52,
      },
      {
        where: 'Dense Neural Layer',
        formula: 'Y = X · W + b',
        plainReason: 'Runs every neuron on every item in the batch inside one matrix multiply.',
        lessonId: 53,
      },
      {
        where: 'Q / K / V / O Projections',
        formula: 'Q = X·W_Q, K = X·W_K',
        plainReason: 'Creates specialized Question, Key, and Value views of the exact same token vector.',
      },
    ],
    modernAIUsage:
      'Accounts for the majority of compute inside Transformers (attention projections and MLP up/down blocks), vision patch embedders, and LoRA adapters.',
  },
  {
    id: 'square',
    pillar: 'Math & Algebra',
    symbol: '(…)²',
    title: 'Squaring for Smooth Bowls & Distance',
    oneLiner: 'Stops positive and negative misses from canceling while keeping slopes smooth at zero.',
    coreProblemSolved:
      'Summing raw errors (+5 and −5) cancels out to zero and pretends a terrible model is spotless.',
    mentalModel:
      'Squaring bends any error into a smooth parabola bowl: giant mistakes get penalized steeply, tiny wobbles softly, and the derivative stays cleanly proportional to the error.',
    whatBreaksWithoutIt:
      'Unsquared sums cancel to zero; absolute value |x| adds a sharp kink at zero where the slope abruptly flips from −1 to +1.',
    examples: [
      {
        where: 'Euclidean Norm / L2 Distance',
        formula: '√(∑ xᵢ²)',
        plainReason: 'Straight-line ruler distance in any number of dimensions.',
        lessonId: 9,
      },
      {
        where: 'Variance & Spread',
        formula: '∑ (xᵢ − x̄)² / (N − 1)',
        plainReason: 'Measures wobble around the average without signs canceling out.',
        lessonId: 29,
      },
      {
        where: 'Least Squares / MSE',
        formula: '∑ (yᵢ − ŷᵢ)²',
        plainReason: 'Creates one convex bowl matching Gaussian MLE noise assumptions.',
        lessonId: 42,
      },
      {
        where: 'L2 / Weight Decay',
        formula: '+ λ ∑ wⱼ²',
        plainReason: 'Gently pulls oversized weights back toward zero.',
        lessonId: 45,
      },
    ],
    modernAIUsage:
      'Used in Diffusion and Flow Matching denoising loss (MSE), AdamW second-moment variance tracking, RMSNorm, and L2 weight decay.',
  },
  {
    id: 'logexp',
    pillar: 'Math & Algebra',
    symbol: 'log / eˣ / −',
    title: 'Logarithms, Exponentials & Sign Flips',
    oneLiner: 'Inverse pair turning multiplication into addition, raw scores into positive probabilities, and peaks into valleys.',
    coreProblemSolved:
      'Raw scores can be negative (−4.2), multiplying thousands of probabilities underflows straight to 0.0, and optimizers walk downhill to minimize rather than climb up.',
    mentalModel:
      'eˣ lifts any real score onto the strictly positive scale (where slope equals height); ln(x) reverses it to count multiplicative steps safely as sums; a leading minus sign simply turns negative log(p) values positive or flips uphill into downhill.',
    whatBreaksWithoutIt:
      'Probabilities underflow to zero, naive normalization produces negative percentages, and gradient descent climbs the wrong way without the minus sign.',
    examples: [
      {
        where: 'Log-Sum-Exp Stability',
        formula: 'e^(zᵢ − max z)',
        plainReason: 'Prevents e¹⁰⁰⁰ Overflow → NaN crashes without changing Softmax output.',
        lessonId: 6,
      },
      {
        where: 'Sigmoid & Log-Odds',
        formula: '1 / (1 + e⁻ᶻ)',
        plainReason: 'Smoothly maps unbounded logit scores (−∞, +∞) into clean (0, 1) probabilities.',
        lessonId: 34,
      },
      {
        where: 'MLE / Cross-Entropy',
        formula: '−∑ pᵢ log(qᵢ)',
        plainReason: 'Turns products into safe sums and penalizes confident wrong guesses heavily.',
        lessonId: 38,
      },
      {
        where: 'Softmax & Temperature',
        formula: 'e^(zᵢ/T) / ∑ e^(zⱼ/T)',
        plainReason: 'Converts raw logits into positive percentages summing to 100%.',
        lessonId: 40,
      },
    ],
    modernAIUsage:
      'Connects Softmax attention weights, FlashAttention online rescaling, LLM next-token cross-entropy, Perplexity, PPO/GRPO importance ratios, and DPO log-ratio alignment.',
  },

  // Pillar 2: Geometry & Calculus
  {
    id: 'grad',
    pillar: 'Geometry & Calculus',
    symbol: '∇ / Chain Rule',
    title: 'Gradients & Reverse-Mode Backprop',
    oneLiner: 'Tracks how a tiny nudge to any weight ripples into the final loss—all in one backward pass.',
    coreProblemSolved:
      'A modern network has billions of knobs; testing each knob one by one would take millennia.',
    mentalModel:
      'Like linked gears or exchange rates, local slopes multiply along a path. Walking backward from the final loss lets every node reuse downstream blame once, computing every weight’s exact sensitivity together.',
    whatBreaksWithoutIt:
      'Without the Chain Rule run in reverse, training deep models with millions or billions of parameters would be computationally impossible.',
    examples: [
      {
        where: 'Derivative as Sensitivity',
        formula: 'lim [f(x+h)−f(x)] / h',
        plainReason: 'Local wiggle ratio answering how fast output moves per tiny input step.',
        lessonId: 20,
      },
      {
        where: 'Chain Rule',
        formula: 'dL/dx = (dL/dg)·(dg/dx)',
        plainReason: 'Multiplies local gear ratios backward through composed operations.',
        lessonId: 22,
      },
      {
        where: 'Gradient Vector',
        formula: '∇L = [∂L/∂w₁, ..., ∂L/∂wₙ]',
        plainReason: 'Points straight uphill; moving along −∇L gives fastest local loss drop.',
        lessonId: 26,
      },
      {
        where: 'Computational Graph Forks',
        formula: 'grad = branch₁ + branch₂',
        plainReason: 'Splits add blame cleanly on residual paths and shared weights.',
        lessonId: 54,
      },
    ],
    modernAIUsage:
      'Autograd engines in PyTorch and JAX run reverse-mode differentiation dynamically, paired with gradient checkpointing to train trillion-token models inside GPU memory limits.',
  },
  {
    id: 'nonlin',
    pillar: 'Geometry & Calculus',
    symbol: 'ReLU / SwiGLU',
    title: 'Nonlinear Activations (Bending Space)',
    oneLiner: 'Adds hinges and smooth gates so stacked layers can actually carve curves instead of collapsing to one line.',
    coreProblemSolved:
      'Multiplying linear matrices back to back always simplifies to ONE single matrix: W₂(W₁x) = (W₂W₁)x.',
    mentalModel:
      'Think of folding paper: a flat sheet only draws straight boundaries (failing XOR). Adding nonlinear hinges lets layers crease, bend, and combine features conditionally.',
    whatBreaksWithoutIt:
      'A 1,000-layer pure linear network has literally the exact same representational power as a 1-layer straight line.',
    examples: [
      {
        where: 'Logistic Sigmoid Gate',
        formula: 'σ(z) = 1 / (1 + e⁻ᶻ)',
        plainReason: 'Soft 0-to-1 switch for probabilities and multiplicative gating.',
        lessonId: 43,
      },
      {
        where: 'ReLU Hinge',
        formula: 'max(0, z)',
        plainReason: 'Simple bend that lets two hidden neurons cleanly solve XOR.',
        lessonId: 51,
      },
      {
        where: 'GELU / SiLU',
        formula: 'z · Φ(z) / z · σ(z)',
        plainReason: 'Smooth ReLU cousins allowing tiny negative gradients without dying abruptly.',
        lessonId: 51,
      },
      {
        where: 'SwiGLU (Modern FFN)',
        formula: 'SiLU(xW₁) ⊙ (xW₂)',
        plainReason: 'Gated multiplication dynamically filters which features flow forward.',
      },
    ],
    modernAIUsage:
      'Every frontier Transformer MLP uses SwiGLU or GELU, allowing networks to learn rich conditional logic and store factual associations inside feed-forward weights.',
  },
  {
    id: 'residual',
    pillar: 'Geometry & Calculus',
    symbol: 'x + F(x)',
    title: 'Residual Highways & Deep Stability',
    oneLiner: 'Gives both forward signals and backward gradients an unobstructed express lane straight through 100+ layers.',
    coreProblemSolved:
      'Multiplying 50 local slopes of 0.5 vanishes gradients to 10⁻¹⁵ (early layers freeze), while 50 slopes of 1.5 explode to Infinity.',
    mentalModel:
      'Instead of asking each layer to rebuild the entire representation from scratch, ask it to learn only a small delta update F(x) added onto the ongoing highway x. During backprop, the derivative of x is +1!',
    whatBreaksWithoutIt:
      'Very deep networks stop improving or degrade sharply because gradients cannot survive the long multiplicative chain back to layer 1.',
    examples: [
      {
        where: 'Vanishing Gradient Chain',
        formula: '0.25¹⁰ ≈ 0.000001',
        plainReason: 'Shows why old deep sigmoid stacks froze early layers completely.',
        lessonId: 55,
      },
      {
        where: 'Residual Skip Addition',
        formula: 'y = x + F(x)',
        plainReason: 'Derivative (1 + F′) preserves a clean +1 gradient expressway.',
        lessonId: 55,
      },
      {
        where: 'Pre-Norm Transformer Block',
        formula: 'x ← x + Block(RMSNorm(x))',
        plainReason: 'Standardizes inputs before each sub-layer while leaving the main stream untouched.',
      },
      {
        where: 'Gradient Clipping',
        formula: 'g ← g · min(1, c / ‖g‖)',
        plainReason: 'Prevents rare wild batches from throwing parameters off a cliff.',
        lessonId: 46,
      },
    ],
    modernAIUsage:
      'Core backbone of ResNets, GPT, Claude, Gemini, Llama, and Diffusion U-Nets/DiTs—creating the shared “residual stream” studied in mechanistic interpretability.',
  },
  {
    id: 'eigen',
    pillar: 'Geometry & Calculus',
    symbol: 'Eigen / SVD / Rank',
    title: 'Special Directions & Low-Rank Structure',
    oneLiner: 'Separates the few dominant directions holding real pattern from redundant or flattened noise axes.',
    coreProblemSolved:
      'High-dimensional matrices often contain massive redundancy—hiding simple 5D or 10D structure inside 4,096D tables.',
    mentalModel:
      'Eigenvectors are the axes that only stretch (by eigenvalue λ) when a matrix warps space. Rank counts how many independent directions survive; SVD generalizes this to ANY rectangular matrix.',
    whatBreaksWithoutIt:
      'When determinant or rank collapses, matrices cannot be inverted, repeated multiplies explode along the top eigenvalue, and models waste billions of parameters storing redundant copies.',
    examples: [
      {
        where: 'Determinant & Invertibility',
        formula: 'det(A) ≠ 0, rank = n',
        plainReason: 'Checks whether a transformation kept every dimension alive.',
        lessonId: 17,
      },
      {
        where: 'Change of Basis',
        formula: 'P⁻¹ · A · P',
        plainReason: 'Reads the exact same geometric action in a cleaner tilted coordinate ruler.',
        lessonId: 18,
      },
      {
        where: 'Eigenvectors & PCA',
        formula: 'Cov · v = λ · v',
        plainReason: 'Rotates data onto the top uncorrelated spread directions to compress cleanly.',
        lessonId: 49,
      },
      {
        where: 'LoRA Low-Rank Update',
        formula: 'W + B · A  (rank r ≪ d)',
        plainReason: 'Adapts huge frozen LLM weights using two tiny thin matrices.',
      },
    ],
    modernAIUsage:
      'Powers PCA, spectral stability diagnostics, LoRA/QLoRA fine-tuning, matrix compression, KV-cache low-rank compression (MLA in DeepSeek), and Hessian curvature analysis.',
  },

  // Pillar 3: Probability & Learning
  {
    id: 'norm',
    pillar: 'Probability & Learning',
    symbol: '÷ σ / ÷ ∑',
    title: 'Normalization & Fair Scales',
    oneLiner: 'Puts mismatched features and deep activations onto one steady ruler so nothing dominates or drifts out of range.',
    coreProblemSolved:
      'Features mix tiny and huge units (age 30 vs income 90,000), and stacked neural layers drift activations wildly in magnitude.',
    mentalModel:
      'Subtract average and divide by spread (z-score) to center values cleanly around 0 with width 1; divide by the total to turn counts into percentages summing to 100%.',
    whatBreaksWithoutIt:
      'PCA and KNN ignore small-unit columns entirely, gradient descent zigzags inside skinny canyons, and attention dot products saturate Softmax to dead slopes.',
    examples: [
      {
        where: 'z-Score Feature Scaling',
        formula: 'z = (x − μ) / σ',
        plainReason: 'Turns wildly different column units into equal-footed standard deviations.',
        lessonId: 29,
      },
      {
        where: 'Unit Vector',
        formula: 'v / ‖v‖',
        plainReason: 'Strips arrow length so only pattern direction matters.',
        lessonId: 9,
      },
      {
        where: 'Scaled Dot-Product Attention',
        formula: 'Q · Kᵀ / √d_k',
        plainReason: 'Cancels the √d_k spread growth when summing d_k random products.',
      },
      {
        where: 'LayerNorm / RMSNorm',
        formula: 'x / √(mean(x²) + ε)',
        plainReason: 'Re-stabilizes hidden activation scale at every layer (ε guards against ÷0).',
        lessonId: 55,
      },
    ],
    modernAIUsage:
      'Standard across every modern architecture: Pre-RMSNorm, QK-Norm for long-context stability, AdamW adaptive per-weight scaling, and z-score preprocessing on train-only splits.',
  },
  {
    id: 'bayes',
    pillar: 'Probability & Learning',
    symbol: 'P(A | E)',
    title: 'Bayes, Conditioning & Base Rates',
    oneLiner: 'Updates starting beliefs honestly when new evidence arrives by shrinking the universe to matching cases.',
    coreProblemSolved:
      'People constantly confuse P(clue | cause) with P(cause | clue) and ignore rare base rates—producing massive false alarms.',
    mentalModel:
      'Conditioning draws a fence around only the rows matching your clue, then checks what slice fits your hypothesis. Multiply prior belief by evidence likelihood, and divide by all ways the clue could happen.',
    whatBreaksWithoutIt:
      'Without Bayes, rare-event detectors flood users with false positives, and ignoring causal conditioning leaks future tokens into past predictions.',
    examples: [
      {
        where: 'Bayes’ Theorem',
        formula: 'P(A|E) = P(E|A)·P(A) / P(E)',
        plainReason: 'Flips cause-and-effect odds cleanly while respecting base rates.',
        lessonId: 32,
      },
      {
        where: 'Naive Bayes Classifier',
        formula: 'argmax P(y) ∏ P(xᵢ | y)',
        plainReason: 'Combines independent word/feature clues quickly in log space.',
        lessonId: 50,
      },
      {
        where: 'Causal Next-Token Prob',
        formula: '∏ P(w_t | w₁, ..., w_{t−1})',
        plainReason: 'Every LLM predicts one token conditioned strictly on past tokens.',
      },
      {
        where: 'Expected Value (RL)',
        formula: 'E[R] = ∑ rᵢ · p(rᵢ)',
        plainReason: 'Weights rewards by probability for long-run optimal policies.',
        lessonId: 33,
      },
    ],
    modernAIUsage:
      'Forms the mathematical definition of autoregressive language modeling, causal attention masking, Bayesian hyperparameter optimization, and RLHF/DPO post-training updates from a base prior.',
  },
  {
    id: 'info',
    pillar: 'Probability & Learning',
    symbol: 'H / CE / KL',
    title: 'Entropy, Cross-Entropy & Divergence',
    oneLiner: 'Measures true uncertainty, grades model predictions honestly, and quantifies wasted gap between two distributions.',
    coreProblemSolved:
      'We need one principled scoreboard telling a probabilistic model how well its entire predicted distribution matches real-world outcomes.',
    mentalModel:
      'Entropy H(p) is nature’s unavoidable surprise (in yes/no bits). Cross-Entropy H(p, q) grades model guess q against real frequency p. KL Divergence D_KL(p ‖ q) = H(p, q) − H(p) isolates pure preventable mistake.',
    whatBreaksWithoutIt:
      'Decision trees cannot pick the cleanest split, LLMs cannot measure calibration or perplexity, and RL post-training drifts wildly off the base model into gibberish.',
    examples: [
      {
        where: 'Shannon Entropy',
        formula: 'H(p) = −∑ pᵢ log₂(pᵢ)',
        plainReason: 'Minimum average yes/no bits needed to encode outcomes from p.',
        lessonId: 37,
      },
      {
        where: 'Cross-Entropy & KL Gap',
        formula: 'H(p,q) = H(p) + D_KL(p‖q)',
        plainReason: 'Reality p weights how often model surprise penalty −log(q) strikes.',
        lessonId: 38,
      },
      {
        where: 'Mutual Information',
        formula: 'H(Y) − H(Y | X)',
        plainReason: 'Measures shared clues even on curvy nonlinear links where correlation is 0.',
        lessonId: 39,
      },
      {
        where: 'Decision Tree Split Gain',
        formula: 'H(parent) − ∑ H(child)',
        plainReason: 'Picks the threshold question that eliminates the most confusion.',
        lessonId: 50,
      },
    ],
    modernAIUsage:
      'Trains every frontier LLM (Cross-Entropy / Perplexity), anchors RLHF, DPO & GRPO with β·D_KL(π ‖ π_ref) penalties, drives contrastive learning (CLIP InfoNCE), and powers tree ensembles.',
  },
  {
    id: 'opt',
    pillar: 'Probability & Learning',
    symbol: 'SGD / Bias–Var',
    title: 'Optimization & Generalization Rails',
    oneLiner: 'Walks safely downhill on noisy mini-batches while stopping the model from memorizing training noise.',
    coreProblemSolved:
      'A flexible model can easily hit 100% accuracy on training rows and fail miserably on brand-new real-world data.',
    mentalModel:
      'Split data honestly (Train / Val / Test) with zero leakage; step downhill with mini-batch SGD + momentum/AdamW; restrain wiggliness with weight decay, dropout, and early stopping; evaluate rare classes with Precision, Recall & AUC.',
    whatBreaksWithoutIt:
      'Models overfit static noise, leak test answers into training, zigzag endlessly in narrow valleys, or hide catastrophic misses behind flattering raw accuracy.',
    examples: [
      {
        where: 'Train / Val / Test + No Leak',
        formula: 'scaler.fit(X_train)',
        plainReason: 'Keeps the sealed exam genuinely unseen from start to finish.',
        lessonId: 41,
      },
      {
        where: 'Bias² + Variance + Noise',
        formula: 'train vs val gap',
        plainReason: 'Both bad = underfit (bias); wide gap = overfit (variance).',
        lessonId: 44,
      },
      {
        where: 'Momentum & AdamW',
        formula: 'w ← w − η·m̂/(√v̂+ε) − λw',
        plainReason: 'Smooths zigzags, balances step sizes per weight, and decays oversized knobs.',
        lessonId: 46,
      },
      {
        where: 'Precision, Recall & Dropout',
        formula: 'F1 = 2PR/(P+R), scale ÷(1−p)',
        plainReason: 'Exposes rare-class misses and prevents fragile single-neuron crutches.',
        lessonId: 48,
      },
    ],
    modernAIUsage:
      'Every large-scale training run relies on AdamW + warmup + cosine LR decay + gradient accumulation + decontamination + dropout/early stopping + rigorous benchmark confidence intervals.',
  },
];
