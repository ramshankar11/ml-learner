# Intuition Atlas — ML Learner

A no-code learning path for understanding the mathematics, mechanisms, and practical foundations of machine learning, deep learning, and modern AI before implementing them.

## How to study

Open [Intuition Atlas](https://ramshankar11.github.io/ml-learner/) and follow **Continue**. The reading path has seven short introductions and all 132 lessons, followed by a review. The first example uses three input–output pairs to introduce a model. The last lessons work through a complete training update and the choice of a model for a new task.

Each reading starts with **Play lesson**. Follow the drawing through the explanation, equations and worked example. **Trace** replays the changes in the current diagram while the lesson stays paused. Turn on **Pause at questions** to hold the answer until you continue. For one-dimensional comparisons you can also predict whether the next value will be lower, the same or higher. The reveal explains what changed. The chapter menu lets you revisit a step. Narration uses the browser’s English voice when available. Muting it keeps the timed captions. **Recall this idea** replays the visual reasoning, and **Check reasoning** offers a separate practice question.

In a worked example, move the **Worked example step** slider to follow a calculation. The diagram, explanation and highlighted equation move together. The last part of each lesson asks how to use the result. **See steps** takes you back to the calculation behind it.

Each reading also puts a worked visual example beside the explanation. In Lesson 29 the same observation is measured against two different spreads. In Lesson 42, moving a line changes the three prediction errors and their total. The diagrams, calculations and reasoning are visible immediately. Sliders let you vary the numbers without leaving the page or changing your progress.

The readings work through the notation and derivations on the page. For example, Lesson 42 derives the slope and intercept from three observations and checks the result against predicting the mean. **Practise this lesson** opens the paper exercise, lab or worksheet and independent check separately. The course outline keeps the other 96 activities available beside their related lessons. These include 18 mathematical workshops, 11 algorithm labs, 10 paper projects and 18 Python predictions. Reading does not require a code editor or a quiz pass.

- **Continue** marks a page as studied and advances to the next reading. **Previous** returns to the preceding reading. From a bookmarked activity, Previous leads to its associated lesson and Continue moves to the following reading.
- **Course outline** finds a lesson by number, title or wording from its explanation. It also offers a way to start again without erasing scores. The original tab views remain available for reference.
- The review separates unread pages and topics explicitly marked for review from optional practice scores. Completing a reading does not award a practice pass.
- The browser stores your place and progress locally. Clearing site data removes it. Existing links such as [Lesson 42](https://ramshankar11.github.io/ml-learner/?step=lesson-42) and older lesson and activity bookmarks still work. Temporary exercise notes and lab settings can reset when you leave the page.

## Editing the course

The [chapter text](src/data/chapters.ts) uses one array of paragraphs per lesson ID. Wrap mathematical expressions in dollar signs. A formula in a paragraph of its own displays on a separate line. [Reading navigation](src/data/courseConnections.ts) derives the main path and optional material from the [full catalogue](src/data/course.ts). Keep destination keys stable for saved progress and bookmarks.

[Lesson playback](src/data/lessonTrack.ts) links each reading to either a [multi-part derivation](src/data/derivations.ts) or a sequence in [math](src/data/mathScenes.ts), [models](src/data/modelScenes.ts), [neural networks](src/data/neuralScenes.ts) or [modern AI](src/data/modernScenes.ts). The frame index connects the equation and spoken text to [the drawing](src/components/course/LessonVisual.tsx). Keep the example consistent. End a spoken step with a question before showing the answer so the player leaves thinking time. Run `npm test` to check coverage, equations, geometry changes and selected numerical examples.

For each row in [workings](src/data/workings.ts), write a corresponding line in [explanations](src/data/explanations.ts) that explains the reason for the operation in spoken language. Keep its symbols and exact calculation in the equation. Close with a specific question and application grounded in the final diagram. The player, reading and search share these lines. The tests check row counts, final diagram selection and distinct shapes after removing SVG text.

The [diagram plans](src/components/course/visuals/Companion.tsx) cover later paragraphs, figures and worked examples. Each numbered section starts at that paragraph and continues until the next section. An array points into the existing opening. A study draws its own example and can specify an explicit cue per row. Keep scales fixed through a comparison, replace the drawing when the numbers change and check that the route back through **Trace** makes sense. Interactive plots keep their controls. The tests render every playback step, check that diagrams are present before the equation and caption, and check for visual changes within each worked example.

[Visual lessons](src/data/visualLessons.ts) pairs each reading with a question, a diagram or worked comparison and an interpretation. The first argument to `show` is the one-based paragraph number after which the example appears. Heading pairs specify the paragraph where a new section begins. When editing a lesson, check those positions and verify that the numbers in the [figure](src/components/course/Figure.tsx) agree with the surrounding calculation. Search includes questions and headings.

Advanced mathematical workshops introduce topics such as measure theory and stochastic differential equations. Longer arguments and proof sketches are available with the related lessons. The [curriculum audit](docs/curriculum-audit.md) documents earlier revisions.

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
