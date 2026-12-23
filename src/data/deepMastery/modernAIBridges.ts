export interface ModernAIBridgeSpec {
  id: string;
  name: string;
  category: 'Architecture' | 'Efficiency' | 'Generation' | 'Alignment & Agents';
  tagline: string;
  prerequisiteLessons: number[];
  linkedAlgorithmId?: string;
  mathPipeline: string[];
  problemItSolved: string;
  howItWorksPlain: string;
  sayOutLoud: string;
}

/**
 * Connects Lessons 1–56 and Algorithms 1–11 directly to today’s frontier AI innovations
 * so learners finish ready to read current papers and engineering blogs confidently.
 */
export const MODERN_AI_BRIDGES: ModernAIBridgeSpec[] = [
  {
    id: 'attention-flash',
    name: 'Self-Attention, KV Cache & FlashAttention',
    category: 'Architecture',
    tagline: 'How models link words across 100,000+ token documents at blazing speed.',
    prerequisiteLessons: [10, 13, 15, 29, 40],
    linkedAlgorithmId: 'transformer',
    mathPipeline: [
      'Project tokens into Q, K, V matrices (L13, L53)',
      'Dot-product match Q·Kᵀ divided by √d_k so variance stays calm (L10, L29)',
      'Apply causal mask + safe Softmax to get attention weights (L6, L32, L40)',
      'Weighted sum of Values V + residual add x + Block(RMSNorm(x)) (L55)',
    ],
    problemItSolved:
      'Old RNNs processed words one-by-one and forgot early clues. Standard attention solved parallelism, yet O(T²) memory blew up on long contexts.',
    howItWorksPlain:
      'KV Cache saves already-computed Keys and Values during generation so each new token only computes one new row instead of re-reading the entire prompt. FlashAttention tiles Q·Kᵀ into tiny blocks inside ultra-fast GPU SRAM, tracking a running max-subtraction (online Log-Sum-Exp) so it gets the exact same Softmax answer without ever storing the giant T×T matrix in slow memory.',
    sayOutLoud:
      'Attention lets every word ask a Question vector, match against every earlier word’s Key vector via scaled dot product, and blend matching Value vectors. KV Cache avoids recomputing past tokens during chat, and FlashAttention uses online max-subtraction to compute the exact same attention in fast GPU memory.',
  },
  {
    id: 'rope-multimodal',
    name: 'RoPE & Unified Multimodal Embeddings',
    category: 'Architecture',
    tagline: 'Putting word order, images, audio, and video into one shared geometric space.',
    prerequisiteLessons: [11, 18, 21, 52],
    linkedAlgorithmId: 'transformer',
    mathPipeline: [
      'Tokenize text / chop images into ViT patches / slice audio frames (L15)',
      'Project every modality into shared embedding vectors of size D (L52)',
      'Rotate Q and K pairs by position angle m·θ using RoPE (L18, L21)',
      'Align image-text pairs using Cosine Similarity + InfoNCE loss (L11, L39)',
    ],
    problemItSolved:
      'Dot-product attention is naturally blind to order (“dog bites man” = “man bites dog”), and early systems needed completely separate models for sight, sound, and text.',
    howItWorksPlain:
      'Rotary Position Embeddings (RoPE) spin each 2D coordinate pair of Q and K by an angle tied to its token position—so when Q and K take a dot product, the absolute positions cancel and ONLY the relative distance (m − n) survives! Multimodal models align images, audio, and words into the same coordinate neighborhood so one Transformer reasons seamlessly across all of them.',
    sayOutLoud:
      'RoPE injects word order by rotating Query and Key vectors in 2D pairs so their dot product naturally measures relative distance between tokens. Multimodal models chop images and audio into patch vectors mapped into the exact same embedding space as text, allowing one model to connect words, sight, and sound directly.',
  },
  {
    id: 'lora-quant',
    name: 'LoRA, Low-Rank Compression & Quantization',
    category: 'Efficiency',
    tagline: 'Fine-tuning and running 70-billion-parameter models on a single laptop or GPU.',
    prerequisiteLessons: [6, 17, 19, 49, 53],
    linkedAlgorithmId: 'pca',
    mathPipeline: [
      'Start from frozen giant weight matrix W of shape (4096, 4096) (L53)',
      'Factor update ΔW into two thin low-rank matrices B·A with rank r = 8 (L17, L49)',
      'Shrink stored weights from 32-bit float → BF16 / FP8 / INT4 (L6)',
      'Rescale quantized ranges per block so tiny outliers never clip (L29)',
    ],
    problemItSolved:
      'Full fine-tuning and storing 70B+ parameter weights in 32-bit floats demands hundreds of gigabytes of GPU VRAM that most teams do not have.',
    howItWorksPlain:
      'Just like PCA/SVD discovers that most real information lives in a handful of key directions, task fine-tuning updates ΔW turn out to be very low-rank. LoRA freezes W and trains only B (4096×8) and A (8×4096)—slashing trainable weights by 99%+. Quantization compresses number precision using careful scale factors (trading microscopic rounding noise for 4×–8× smaller memory).',
    sayOutLoud:
      'LoRA exploits low-rank matrix math: instead of updating all 16 million numbers in a giant layer, you freeze it and add a product of two tiny thin matrices (rank 8 or 16). Quantization shrinks weights from 16-bit to 8-bit or 4-bit numbers using smart scaling, letting massive models fit on everyday GPUs.',
  },
  {
    id: 'moe',
    name: 'Mixture of Experts (MoE) & Sparse Routing',
    category: 'Efficiency',
    tagline: 'Scaling model knowledge to a trillion parameters while activating only a tiny slice per token.',
    prerequisiteLessons: [5, 40, 51, 53],
    linkedAlgorithmId: 'neural-net',
    mathPipeline: [
      'Router linear layer scores all E experts: g = x · W_router (L53)',
      'Pick top-k winners (e.g. 2 of 64) and apply Softmax over them (L5, L40)',
      'Run only those k selected SwiGLU FFN experts (skip the other 62!) (L51)',
      'Blend expert outputs by gate weights + load-balance penalty (L33, L45)',
    ],
    problemItSolved:
      'In a dense model, every single word activates 100% of parameters—making giant models impossibly slow and expensive to run per token.',
    howItWorksPlain:
      'MoE splits the giant feed-forward layer into dozens of specialist “experts” (e.g., code, math, grammar, history). A tiny router picks the best 2 experts for each individual token, giving the model massive total capacity while keeping compute speed close to a much smaller model. A small load-balancing loss stops the router from lazily sending every token to the same single expert.',
    sayOutLoud:
      'Mixture of Experts keeps dozens of specialized sub-networks side by side, yet only wakes up the top 2 for each token using a tiny Softmax router. That lets a model hold giant total knowledge while paying only a small fraction of the compute cost per word.',
  },
  {
    id: 'diffusion',
    name: 'Diffusion Models & Flow Matching',
    category: 'Generation',
    tagline: 'Turning pure bell-curve static into sharp, photorealistic images and video.',
    prerequisiteLessons: [23, 26, 30, 42, 55],
    mathPipeline: [
      'Forward corruption: smoothly blend real image with Gaussian noise ε (L30)',
      'Train neural net (U-Net / DiT) with MSE to predict noise or velocity (L42)',
      'Reverse generation: integrate tiny predicted denoising steps t = 1 → 0 (L23)',
      'Guide direction toward text prompt embedding (Classifier-Free Guidance) (L26)',
    ],
    problemItSolved:
      'Generating a crisp high-res image in one single shot blurs fine details together; older GANs were notoriously unstable and collapsed to repetitive pictures.',
    howItWorksPlain:
      'Destroying an image by gradually adding Gaussian bell-curve noise is trivial. A Diffusion / Flow Matching model simply practices the exact reverse: given a noisy image and timestep t, predict which direction points back toward a clean image matching the prompt (minimizing MSE!). At generation time, start from pure static and integrate 20–50 gentle denoising steps.',
    sayOutLoud:
      'Diffusion models learn to reverse noise destruction: during training they add Gaussian static to real images and train a network with simple squared error to predict the clean direction back. To create a brand-new picture, they start from pure random noise and take dozens of tiny guided steps toward the text prompt.',
  },
  {
    id: 'rlhf-dpo',
    name: 'RLHF, DPO & GRPO (Alignment & Reasoning)',
    category: 'Alignment & Agents',
    tagline: 'Turning raw next-word autocomplete into helpful, honest, step-by-step reasoning models.',
    prerequisiteLessons: [32, 33, 34, 38, 40],
    linkedAlgorithmId: 'logistic-reg',
    mathPipeline: [
      'Start from SFT model policy π_ref (the prior) (L32, L35)',
      'Score candidate outputs using human preferences or verifiable tests (L33)',
      'Update π to boost better answers while capping drift via KL penalty (L38)',
      'Sample multiple reasoning paths and reinforce winning chains (GRPO) (L33, L40)',
    ],
    problemItSolved:
      'Pre-training only teaches next-token imitation from the internet—it does not automatically make a model follow instructions safely, refuse nonsense, or verify math.',
    howItWorksPlain:
      'RLHF trains a reward model on pairwise human choices, then runs RL (PPO) to maximize expected reward minus β·D_KL(π ‖ π_ref) so the model never games the reward into gibberish. DPO simplifies this algebraically into a clean logistic/log-ratio loss straight on preference pairs. GRPO skips the reward network for math/code tasks with checkable tests—sampling a group of tries and nudging probabilities toward whichever reasoning steps passed!',
    sayOutLoud:
      'Post-training teaches a pre-trained model what humans and objective tests actually prefer. RLHF, DPO, and GRPO all balance maximizing expected reward against a KL-divergence leash keeping the model grounded near its base language skills.',
  },
  {
    id: 'rag-search',
    name: 'RAG, Vector Databases & Hybrid Search',
    category: 'Alignment & Agents',
    tagline: 'Connecting an LLM to private, live, verifiable facts without retraining weights.',
    prerequisiteLessons: [9, 11, 48, 50, 52],
    linkedAlgorithmId: 'knn',
    mathPipeline: [
      'Chunk documents and convert each chunk into a dense embedding vector (L52)',
      'Index vectors for fast approximate Nearest Neighbor lookup (HNSW) (L9, L50)',
      'Embed user query → fetch top-k matches via Cosine Similarity + BM25 (L11)',
      'Measure retrieval quality using Recall@k before judging LLM answers (L48)',
    ],
    problemItSolved:
      'Frozen LLMs cannot see today’s news, private company docs, or citations—and hallucinate confidently when forced to guess missing facts.',
    howItWorksPlain:
      'Retrieval-Augmented Generation (RAG) is modern supercharged KNN over meaning vectors! Before generating an answer, the app searches a vector database for the k closest document chunks (often blending semantic cosine similarity with exact keyword BM25 search + a reranker), pastes them into the prompt, and measures success carefully with Recall@k.',
    sayOutLoud:
      'RAG gives an LLM an open-book exam: convert your documents into embedding vectors, use fast nearest-neighbor cosine search to retrieve the most relevant passages for any question, and place them straight into context so answers stay current and grounded.',
  },
  {
    id: 'scaling-reasoning',
    name: 'Scaling Laws, Double Descent & Test-Time Compute',
    category: 'Alignment & Agents',
    tagline: 'Why bigger compute, cleaner data, and extra thinking tokens keep unlocking new abilities.',
    prerequisiteLessons: [3, 4, 41, 44, 47],
    mathPipeline: [
      'Measure loss L on log–log axes vs parameters N, tokens D, compute C (L3, L4)',
      'Balance model size and data smoothly (Chinchilla-style ratio) (L44, L47)',
      'Eliminate benchmark contamination via strict train/test deduplication (L41)',
      'Trade extra inference thinking steps (search / CoT) for higher accuracy (L33)',
    ],
    problemItSolved:
      'Spending tens of millions on training compute requires predicting which mixture of model size, data volume, and inference effort actually drops error the most.',
    howItWorksPlain:
      'Empirically, LLM loss falls smoothly as a predictable power law—a straight line on a log–log graph—as you scale compute, model size, and clean data together. Beyond training time, reasoning models now scale “test-time compute”: letting the model spend extra tokens drafting, checking, and backtracking on tough math or code problems before committing to a final answer.',
    sayOutLoud:
      'Scaling laws show that loss drops predictably as power laws when you balance model size, clean diverse data, and training compute—forming clean lines on log–log plots. Modern reasoning systems add a second lever called test-time compute, trading extra thinking and verification steps at answer time for sharper accuracy.',
  },
];
