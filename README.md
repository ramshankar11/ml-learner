# Intuition Atlas — ML Learner

A no-code learning path for understanding the mathematics, mechanisms, and practical foundations of machine learning, deep learning, and modern AI before implementing them.

## How to study

Open [Intuition Atlas](https://ramshankar11.github.io/ml-learner/). The player takes you through seven introductions and 132 lessons. Each lesson opens with a problem you can reason through from a picture. The next slide shows the answer. The lesson connects that picture to a formula and works through the calculation. The last slide brings the diagram and calculation back together and highlights the idea they explain.

- Return to the same browser to pick up at your saved slide. Tap **Resume** in the middle of a lesson. Tap the speed number to change the pace.
- Use **Next** to move one step at a time or **Play** for timed playback. Narration uses the browser’s English voice when available.
- The final frame leads to **Next lesson**. Use **Finish** on the last lesson. There is no separate reading, assessment or practice route.
- **Course outline** accepts a lesson number, topic, acronym or phrase. A result with a step number opens that part of the lesson. For example, search for “transpose” to find both the definition and the step in backpropagation that explains why a transpose appears. Use your browser’s Back action to return to the slide you left. Only advancing from the final frame marks a lesson as completed. If you skip ahead, the finish screen can take you to the first unfinished lesson.
- Progress and playback positions live in this browser. Existing [lesson links](https://ramshankar11.github.io/ml-learner/?step=lesson-42) keep working. Old activity links open the associated lesson. Prior activity scores stay in storage.

## Editing the course

The [teaching review](docs/teaching-review.md) records the comparison source and teaching decision for each lesson. Write the [question and visual answer](src/data/openings.ts) together. Check the [opening diagram](src/components/course/visuals/Opening.tsx) against the first mathematical step and make any switch of examples explicit. The first two slides should make sense before a learner can read the equation.

The [chapter text](src/data/chapters.ts) uses one array of paragraphs per lesson ID. Wrap mathematical expressions in dollar signs. A formula in a paragraph of its own displays on a separate line. [Reading navigation](src/data/courseConnections.ts) derives the player path and legacy link destinations from the [full catalogue](src/data/course.ts). Keep destination keys stable for saved progress and bookmarks.

[Lesson playback](src/data/lessonTrack.ts) links each reading to either a [multi-part derivation](src/data/derivations.ts) or a sequence in [math](src/data/mathScenes.ts), [models](src/data/modelScenes.ts), [neural networks](src/data/neuralScenes.ts) or [modern AI](src/data/modernScenes.ts). The frame index connects the equation and spoken text to [the drawing](src/components/course/LessonVisual.tsx). Keep the example consistent. End a spoken step with a question before showing the answer so the player leaves thinking time. Run `npm test` to check coverage, equations, geometry changes and selected numerical examples.

For each row in [workings](src/data/workings.ts), write a corresponding line in [explanations](src/data/explanations.ts) that explains the reason for the operation in spoken language. Keep its symbols and exact calculation in the equation. Close with a specific question and application grounded in the final diagram. The closing calculation defaults to the last worked line. Supply a short `result` equation if the closing question compares different quantities. The player and search share these lines.

[Lesson headings](src/data/lessonGuide.ts) describe the reasoning at paragraph transitions. Keep aliases here for abbreviations and alternative spellings. [Outline search](src/data/lessonSearch.ts) uses the same chapter starts as the player so learners enter a calculation at its setup. The tests check row counts, final diagram selection and distinct shapes after removing SVG text.

The [diagram plans](src/components/course/visuals/Companion.tsx) cover later paragraphs, figures and worked examples. Each numbered section starts at that paragraph and continues until the next section. An array points into the existing opening. A study draws its own example and can specify an explicit cue per row. Keep scales fixed through a comparison, replace the drawing when the numbers change and check the same step when seeking backwards. Interactive plots keep their controls. The tests render every playback step, check that diagrams are present before the equation and caption, and check for visual changes within each worked example.

[Visual lessons](src/data/visualLessons.ts) pairs each reading with a question, a diagram or worked comparison and an interpretation. The first argument to `show` is the one-based paragraph number after which the example appears. Heading pairs specify the paragraph where a new section begins. When editing a lesson, check those positions and verify that the numbers in the [figure](src/components/course/Figure.tsx) agree with the surrounding calculation. Search includes questions and headings.

The [worked examples](src/data/inlineLessons.ts) bring the workshop topics, proof sketches, model comparison, projects and modern AI connections into the normal slide sequence. Each frame needs a matching [drawing](src/components/course/visuals/inline.tsx). Keep the source key for the coverage tests. The older standalone views, coding exercises and quizzes remain in the source tree for historical context. The [curriculum audit](docs/curriculum-audit.md) documents earlier revisions.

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

The repository's existing GitHub Pages workflow deploys from main. Lesson IDs 1–56 and the existing local-storage progress key are preserved. New teaching belongs in the visual player. Guide/graph coverage, formula rendering, UI static rendering and numerical experiment tests run with the original math test suite.
