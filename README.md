# Intuition Atlas — ML Learner

A no-code learning path for understanding the mathematics, mechanisms, and practical foundations of machine learning, deep learning, and modern AI before implementing them.

## How to study

Open [Intuition Atlas](https://ramshankar11.github.io/ml-learner/) and follow **Continue**. The first visit opens a customer message at Meera’s lunch shop. Try quoting three boxes from two receipts. Keep that first guess for the final customer request. The next visit in this browser resumes your last course step. You can jump to your previous lesson if you studied in the earlier version.

The [course sequence](src/data/course.ts) contains 235 steps across the introduction and 18 phases. It interleaves all 132 lessons with the workshops, algorithm labs, core ideas, spoken checks, projects and modern AI applications. Each phase ends with a Python prediction. You can read all of it in order without choosing tabs.

- Predict the result on paper, reveal the reasoning, then try the experiment and independent calculation.
- After Lesson 42 the linear regression lab opens next. Lesson 46 leads to a complete training loop and a house-price project. After Lesson 85, trace all eight Transformer stages and compare the 11 algorithms.
- **Previous** retraces the course. **Course outline** lets you find a lesson by number or activity by name, go to the beginning without erasing scores, or open your review list. Prerequisites and glossary lessons open over the current step.
- **Continue** records the study step and advances. It never awards an independent calculation, quiz or Python pass. Worksheets and explanation ratings are self-assessed. The final course review lists unstudied steps, outstanding checks and flagged explanations.
- Progress stays in this browser’s local storage. Clearing site data removes it. Scratch notes and lab settings last only while the step is open. A link such as [?step=lesson-42](https://ramshankar11.github.io/ml-learner/?step=lesson-42) opens a specific course step.
- The original tabs are optional references under **Course outline → Browse the original reference views**. Existing lesson links such as `?lesson=42` and view links still work. **Resume course** brings you back to your saved step.

## Following the story

Each lesson opens with a decision or puzzle. Read up to the question and try answering in your own words. Then work through the explanation and the formal mathematics. “Where does this rule come from?” opens the derivation. “Work through the arithmetic on paper” includes a worked example, which may change the numbers to test whether the idea transfers. The quizzes and independent calculations are still separate.

Find a lesson in the outline by its number, technical title or a phrase you remember from the story. For example, “two minutes” and “z-score” both lead to Lesson 29.

For contributors, keep the lesson number in `src/data/chapters.ts` aligned with the curriculum. Use the existing course step key in `src/data/courseConnections.ts` to explain why a workshop, lab or exercise belongs at that point in the story.

## From the formulas to your first program

Each lesson includes **Where does this rule come from?** and a **Before coding** question. Use the 18 math workshops, 10 paper projects and five sets of inputs per Python exercise to practise with unfamiliar numbers. The browser displays Python as text and checks predictions locally. A correct prediction on any variant counts for its phase in the course.

The course revisits longer proofs after their required lessons. Research topics such as measure theory and stochastic differential equations are introductory workshops. The central limit theorem sketch identifies the Fourier results it uses. The [lesson-by-lesson review](docs/curriculum-audit.md) records earlier gaps and worked examples.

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
