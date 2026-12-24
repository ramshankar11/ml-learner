# Intuition Atlas — ML Learner

A no-code learning path for understanding the mathematics, mechanisms, and practical foundations of machine learning, deep learning, and modern AI before implementing them.

## How to study

Open **Foundations → Study roadmap** and start from your current level. Each lesson explains the problem, the name and purpose of the concept, the complete equations and their notation, a small by-hand calculation, what the result means, and an application. Use the experiment to predict what changes when one variable moves; then solve the independent practice question before revealing the answer. The original 56 lessons also retain their detailed explanations, quizzes and algorithm-specific interactive labs.

Aim to explain a formula's inputs, outputs, assumptions, and why it is appropriate, not merely recall its name. If a step is confusing, revisit the linked prerequisite. Arithmetic, algebra, notation and variable distinctions are available in Math refreshers. A completed quiz or self-reviewed worksheet records activity, not automatically verified mastery.

## Curriculum (132 lessons; 18 phases)

| Phase | Lessons | Intended understanding |
| --- | --- | --- |
| 1. Math Kit | 1–6 | Functions, lines, powers, logs, notation and finite-precision numbers |
| 2. Vectors | 7–14 | Coordinates, norms, dot products, similarity and matrix operations |
| 3. Matrix Geometry | 15–19 | Tensors, determinant, rank, inverses, basis and eigenvectors |
| 4. Calculus | 20–27 | Derivatives, chain/product rule, integration, gradients and loss landscapes |
| 5. Probability | 28–36 | Distributions, scaling, correlation, Bayes, expectation, likelihood and statistical tests |
| 6. Information Theory | 37–40 | Entropy, cross-entropy, KL, mutual information and softmax |
| 7. Classical ML | 41–50 | Splits, regressions, regularization, optimization, metrics, PCA and classic models |
| 8. Neural Bricks | 51–56 | Neurons, embeddings, dense layers, backpropagation and generalization |
| 9. Advanced Math & Optimization | 57–64 | Jacobians/Hessians, SVD, initialization, activations, normalization, AdamW and preparation |
| 10. Classical ML & Paradigms | 65–70 | Supervised/unsupervised/self-supervised learning, trees, forests, boosting, SVM, clustering and evaluation |
| 11. Neural Architectures | 71–78 | CNN, pooling, RNN, LSTM, GRU, residuals, seq2seq, graphs |
| 12. Transformers | 79–87 | Tokenization, positions/RoPE, Q/K/V, attention, masks, heads, blocks and scaling |
| 13. Generative AI | 88–95 | Autoregression, autoencoders, VAE, GAN, forward/reverse diffusion, flows, contrastive conditioning |
| 14. Reinforcement Learning | 96–102 | MDP, returns, Bellman, Q-learning, policy gradients, actor–critic/PPO and reward design |
| 15. LLMs | 103–113 | Output heads, pretraining, SFT, LoRA, reward models, RLHF, DPO, decoding, cache, quantization, lifecycle |
| 16. AI Systems | 114–120 | Embedding retrieval, RAG, agents, multimodal, evaluation, compute and deployment |
| 17. Advanced AI | 121–130 | Bayesian/MAP, uncertainty, distillation, MoE, efficient attention, state space, GRPO, distributed learning, forecasting and causal reasoning |
| 18. Capstones | 131–132 | Calculate a complete tiny language-model output-head update and choose a system for a real problem |

This is a broad foundation, not an exhaustive catalogue of every AI research field. The later experiments use small numerical examples to clarify one operation at a time; they do not train real large models. Once you can explain and reproduce these mechanisms, the next stage is implementing the same calculations in code and validating behavior on real datasets.

## Development

```sh
npm install --legacy-peer-deps
npm run dev
npm run lint
npm test
npm run build
```

The repository's existing GitHub Pages workflow deploys from main. Lesson IDs 1–56 and the existing local-storage progress key are preserved. New lessons have their own guide, numerical experiment and practice activity. Guide/graph coverage, formula rendering, UI static rendering and numerical experiment tests run with the original math test suite.
