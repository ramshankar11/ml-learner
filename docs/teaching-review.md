# Teaching review of the complete visual path

The review covers seven introductions and 132 lessons. Each row identifies the source used for comparison and the change in the player. The review focused on the starting problem, when symbols first appear, changes of example, what a worked calculation assumes, and the final application. The new wording and examples are original.

## How to read the source column

Transcript links point to public transcript excerpts, including third-party transcriptions that may contain errors. Written lessons are 3Blue1Brown’s illustrated explanations. Course material includes lecture notes, readings and slides. For paper links, the comparison concerns the method described in the abstract. A related reference covers a neighbouring idea or a teaching technique. It does not establish that the creator taught the exact topic. A source can inform several lessons. No link implies a line-by-line comparison of every slide or a claim that a whole video was viewed.

## Examples of decisions

- StatQuest motivates fitting by comparing a prediction with observations. The regression lesson now gives three observations with unequal jumps and a candidate line. The learner sees a vertical miss before deciding how to measure all the misses.
- The 3Blue1Brown matrix lessons track where directions go. Here, lesson 12 follows two basic directions and lesson 13 follows one input along two routes. Only then does the product of two matrices have a job to do.
- StatQuest’s mutual information example starts from deciding whether a variable is useful. Lesson 39 uses a clue that always disagrees with the answer but predicts it perfectly. The derivation about repeated independent draws now belongs with sample averages in lesson 33.
- The attention walkthrough in 3Blue1Brown starts with how context should affect a word. Lessons 81 and 82 separate finding a match from deciding how much information arrives. The first comparison uses rounded shares. The derivation calculates them from the scores.
- The opening of lesson 132 returns to the silent detector from lesson 48. The later question is how two kinds of error should affect deployment.

## Per-lesson decisions

| Lesson | Comparison source | What the learner sees before the calculation |
| --- | --- | --- |
| Intro 1 · What a model learns | Related [StatQuest transcript](https://readthebit.com/v/q-BiW5srMFQ/how-ai-works-in-super-simple-terms) | Start with a prediction a reader can check, using an empty table entry. |
| Intro 2 · Inputs, targets and predictions | Related [StatQuest transcript](https://readthebit.com/v/aFDOzpTeg0s/the-essence-of-linear-regression) | Separate a known input from the hidden outcome by covering one cell. |
| Intro 3 · How to read a model equation | Related [StatQuest transcript](https://readthebit.com/v/ZTt9gsGcdDo/essential-matrix-algebra-for-neural-networks-clearly-explained) | Run the same operation on two rows before replacing the numbers with letters. |
| Intro 4 · Parameters and the model’s output | [StatQuest transcript](https://readthebit.com/v/aFDOzpTeg0s/the-essence-of-linear-regression) | Contrast a fixed error with a growing error to distinguish the two controls on a line. |
| Intro 5 · Error, loss and averages | [StatQuest transcript](https://readthebit.com/v/7ArmBVF2dCs/linear-regression-clearly-explained) | Keep signed misses visible before choosing how to score them. |
| Intro 6 · Training and generalisation | [MIT transcript](https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/a21d6ac42e8b2bb03204d4a50660a026_0x4PfWpy-ls.pdf) | Reserve a row before adjusting the rule. |
| Intro 7 · Where machine learning fits in AI | [StatQuest transcript](https://readthebit.com/v/q-BiW5srMFQ/how-ai-works-in-super-simple-terms) | Separate learning a rule from using it on new data. |
| 1 · Functions and composition | Related [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/matrix-multiplication) | Swap the order of two operations on the same input. |
| 2 · The slope and intercept of a line | [StatQuest transcript](https://readthebit.com/v/aFDOzpTeg0s/the-essence-of-linear-regression) | Recover a fixed fee from a change in price. |
| 3 · Powers and exponential growth | Related [MIT lecture page](https://live.ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/resources/the-geometric-series/) | Show a slower start overtaking a constant addition. |
| 4 · Logarithms | Related [3Blue1Brown transcript](https://2outube.com/watch?v=GlYgs6v2YfU) | Read doubling backwards before introducing a log. |
| 5 · Reading sums, products and indices | Related [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/gradient-descent) | Compare the costs of squaring before and after adding errors. |
| 6 · Precision and numerical limits | [MIT course material](https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/2f313023ae3404bc217a81a31b227170_MIT18_335JS19_lec2.pdf) | Zoom into the gap between two representable values. |
| 7 · Vectors | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/vectors) | Plot the same measurements before and after swapping positions. |
| 8 · Linear combinations, span and basis | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/span) | Separate a rescaled copy from a new direction. |
| 9 · Length and distance | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/vectors) | Slide two points together to preserve their displacement. |
| 10 · The dot product | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/dot-products) | Give opposite signs to two pieces of evidence. |
| 11 · Cosine similarity | [StatQuest transcript](https://readthebit.com/v/e9U0QAFbfLI/cosine-similarity-clearly-explained) | Let a longer document win the wrong comparison. |
| 12 · Matrices as linear transformations | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/linear-transformations) | Switch from the rows computing scores to the columns moving the grid. |
| 13 · Matrix multiplication | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/matrix-multiplication) | Trace both routes into one output before computing the combined entry. |
| 14 · Transposes and broadcasting | [StatQuest transcript](https://readthebit.com/v/ZTt9gsGcdDo/essential-matrix-algebra-for-neural-networks-clearly-explained) | Keep the measurement labels in view as rows become columns. |
| 15 · Tensor shapes | Related [StatQuest transcript](https://readthebit.com/v/ZTt9gsGcdDo/essential-matrix-algebra-for-neural-networks-clearly-explained) | Ask for an address within a stack of tables. |
| 16 · The determinant | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/determinant) | Contrast flattening a patch with tilting it. |
| 17 · Rank and inverse matrices | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/inverse-matrices) | Show two distinct inputs giving the same result. |
| 18 · Changing the basis | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/change-of-basis) | Hold the point still while changing its address. |
| 19 · Eigenvectors and eigenvalues | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/eigenvalues) | Find a direction repeated multiplication keeps on one line. |
| 20 · Derivatives and limits | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/derivatives) | Shrink the interval on a curved loss before measuring a local slope. |
| 21 · Derivatives of common functions | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/derivatives-power-rule/) | Reveal the three slabs before differentiating a cube. |
| 22 · The chain rule and product rule | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/chain-rule-and-product-rule/) | Track the size of a change before and after each stage. |
| 23 · Integration | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/area-and-slope/) | Compare trips that end at the same speed but cover different distances. |
| 24 · Curvature and the second derivative | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/taylor-series) | Match height and slope before revealing the error from curvature. |
| 25 · Partial derivatives | [MIT transcript](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/2XraaWefBd8_transcript.pdf) | Freeze one control so its effect can be distinguished from the other. |
| 26 · The gradient | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/gradient-descent) | Join two separate measurements of steepness into one downhill move. |
| 27 · Minima, saddle points and convexity | [MIT course material](https://live.ocw.mit.edu/courses/16-s498-risk-aware-and-robust-nonlinear-planning-fall-2019/9d5e3e132a5733e5152fc06abff3be95_MIT16_S498f19_L2.pdf) | Slice through a flat point in opposite directions. |
| 28 · Distributions and averages | Related [3Blue1Brown transcript](https://2outube.com/watch?v=zeJD6dqJ5lo) | Put a rare large mistake beside a cluster of ordinary ones. |
| 29 · Variance, standard deviation and z-scores | Related [3Blue1Brown transcript](https://2outube.com/watch?v=zeJD6dqJ5lo) | Compare the same reading on two different scales of variation. |
| 30 · The normal distribution and sample means | [3Blue1Brown transcript](https://2outube.com/watch?v=zeJD6dqJ5lo) | Enumerate the different routes to a middle average. |
| 31 · Covariance and correlation | [MIT course material](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf) | Centre both measurements before comparing movement. |
| 32 · Conditional probability and Bayes’ rule | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/bayes-theorem) | Count real cases and alerts separately before reversing a condition. |
| 33 · Expected value and sample averages | [MIT course material](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf) | Share one rare cost over many predictions. |
| 34 · Odds, log-odds and likelihood | [MIT course material](https://live.ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_statistics.pdf#page=24) | Keep the successes and change only the denominator. |
| 35 · Maximum likelihood estimation | [MIT course material](https://live.ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_statistics.pdf#page=6) | Make perfect confidence fail on the observed exceptions. |
| 36 · Hypothesis tests and uncertainty | [MIT course material](https://live.ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_statistics.pdf#page=91) | Count sequences under an equal-chance assumption. |
| 37 · Surprise and entropy | [MIT course material](https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/32dce72d547d449d4cfe2012a8297ba2_MIT18_600F19_lec33.pdf) | Isolate the most common outcome with a single question. |
| 38 · Cross-entropy and KL divergence | [3Blue1Brown transcript](https://2outube.com/watch?v=GlYgs6v2YfU) | Score a forecast against what actually happens. |
| 39 · Mutual information | [StatQuest transcript](https://2outube.com/watch?v=eJIp_mgVLwE) | Ask if a feature helps even when it always disagrees. |
| 40 · Softmax and temperature | [StatQuest transcript](https://readthebit.com/v/KphmOJnLAdI/the-matrix-math-behind-transformer-neural-networks-one-step-at-a-time) | Distinguish the winning token from how often it will be drawn. |
| 41 · Training, validation and testing | [MIT transcript](https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/a21d6ac42e8b2bb03204d4a50660a026_0x4PfWpy-ls.pdf) | Assign separate jobs to fitting, choosing and reporting. |
| 42 · Linear regression and least squares | [StatQuest transcript](https://readthebit.com/v/7ArmBVF2dCs/linear-regression-clearly-explained) | Show a plausible line missing the middle observation, then compare alternatives. |
| 43 · Logistic regression | [MIT transcript](https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/a21d6ac42e8b2bb03204d4a50660a026_0x4PfWpy-ls.pdf) | Show where a straight score breaks the limits of probability. |
| 44 · Bias, variance and overfitting | [MIT course material](https://ocw.mit.edu/courses/6-034-artificial-intelligence-spring-2005/6b1485e54f05bae62b16e465ed283220_ch8_mach4.pdf) | Compare a stable wrong answer with an unstable centred one. |
| 45 · Regularisation | Related [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1EskMaXCbEZPekQ-T9HQPFrbzJDExbEi8_transcript.pdf) | Perturb inputs to break the cancellation between large weights. |
| 46 · Gradient descent | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/gradient-descent) | Check the effect of a small move before computing a derivative. |
| 47 · Stochastic and mini-batch updates | Related [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1EskMaXCbEZPekQ-T9HQPFrbzJDExbEi8_transcript.pdf) | Put conflicting per-example slopes beside their average. |
| 48 · Evaluating a classifier | Related [MIT transcript](https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/a21d6ac42e8b2bb03204d4a50660a026_0x4PfWpy-ls.pdf) | Compute the cost in missed positives before introducing accuracy. |
| 49 · Principal component analysis | [MIT course material](https://ocw.mit.edu/courses/6-034-artificial-intelligence-spring-2005/6b1485e54f05bae62b16e465ed283220_ch8_mach4.pdf) | Look for a single direction that preserves differences between pairs. |
| 50 · Comparing classical learning methods | [MIT course material](https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/4efa5e563ccb9d54fdd72068a8dda879_MIT6_034F10_tutor03.pdf) | Ask which answers are supplied with the measurements before choosing a method. |
| 51 · A single neuron | [StatQuest transcript](https://2outube.com/watch?v=CqOfi41LfDw) | Construct a bend with one threshold. |
| 52 · Representing categories | [StatQuest transcript](https://readthebit.com/v/589nCGeWG1w/one-hot-label-target-and-k-fold-target-encoding-clearly-explained) | Make the false ordering of numbered labels produce a visible error. |
| 53 · Layers and matrix shapes | [StatQuest transcript](https://readthebit.com/v/ZTt9gsGcdDo/essential-matrix-algebra-for-neural-networks-clearly-explained) | Count answers for a batch before multiplying tables. |
| 54 · Backpropagation | [3Blue1Brown transcript](https://2outube.com/watch?v=Ilg3gGewQ5U) | Trace the last doubling before assigning influence to an earlier weight. |
| 55 · Vanishing and exploding gradients | Related [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/backpropagation-calculus) | Compare repeated amplification and attenuation. |
| 56 · Early stopping and dropout | [MIT transcript](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/1bbvKQhILQ2U9FsiYEGD4TgEWvyHKfOWn_transcript.pdf) | Distinguish choosing a saved version from removing signals during training. |
| 57 · Jacobians and Hessians | [MIT course material](https://live.ocw.mit.edu/courses/16-s498-risk-aware-and-robust-nonlinear-planning-fall-2019/9d5e3e132a5733e5152fc06abff3be95_MIT16_S498f19_L2.pdf) | Nudge one input and observe both outputs before filling a table of slopes. |
| 58 · Singular value decomposition | [MIT lecture page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-29-singular-value-decomposition/index.html) | Compare stretches on equal length inputs before factorisation. |
| 59 · Initialising weights | Related [MIT course material](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec9.pdf) | Compare layers with very different numbers of incoming signals. |
| 60 · Activations and normalisation | [StatQuest transcript](https://readthebit.com/v/2FaI2Fen1mQ/the-gelu-silu-and-swiglu-activation-functions-clearly-explained) | Compare the same input gap on steep and flat parts of a response curve. |
| 61 · Momentum and adaptive step sizes | [MIT course material](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec9.pdf) | Let one component cancel while another persists. |
| 62 · Adam and AdamW | [MIT course material](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec9.pdf) | Expose the artificial zeros in the first moving average. |
| 63 · Learning rate schedules and gradient clipping | Related [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1EskMaXCbEZPekQ-T9HQPFrbzJDExbEi8_transcript.pdf) | Separate an unexpected spike from a planned slowdown. |
| 64 · Preparing data for a model | [StatQuest transcript](https://readthebit.com/v/KXOTSkPL2X4/catboost-part-1-ordered-target-encoding) | Apply the leakage question to a missing measurement. |
| 65 · Types of learning and inductive bias | Related [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/neural-networks) | Make two perfect training fits disagree on a new input. |
| 66 · Decision trees and random forests | [MIT course material](https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/4efa5e563ccb9d54fdd72068a8dda879_MIT6_034F10_tutor03.pdf) | Compare a useful split with one that preserves the original mixture. |
| 67 · Gradient boosting | Related [StatQuest transcript](https://readthebit.com/v/KXOTSkPL2X4/catboost-part-1-ordered-target-encoding) | Show why adding the target itself would overshoot. |
| 68 · Support vector machines | [StatQuest transcript](https://readthebit.com/v/Xl-yulnYZmI/support-vector-machines-svm-concepts-and-code) | Move the boundary without changing any training labels. |
| 69 · Clustering and anomaly detection | [MIT course material](https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/9258e775e0bf57ee47b6ddabe1834003_MIT15_071S17_Unit6_Recitation.pdf) | Contrast an isolated point with a dense neighbourhood. |
| 70 · Cross-validation and calibration | [MIT transcript](https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/7c8e88446398b8f669260e0697831267_CROEh9u0VLM.pdf) | Hold out each pair once, then compare predictions with frequencies. |
| 71 · Convolution | [MIT transcript](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/1eYwiq8AY8qzsRKWaBKXI1a8ooXyByOZT_transcript.pdf) | Slide the same brightness comparison across three locations. |
| 72 · Pooling, stride and receptive fields | [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1KvvlHUSE4HgkCf3cmUwrDlTujQukGzge_transcript.pdf) | Show exactly which position is lost when only a maximum survives. |
| 73 · Recurrent neural networks | [StatQuest transcript](https://2outube.com/watch?v=RHGiXPuo_pI) | Reverse the timing of the same signal without changing the sum. |
| 74 · Long short-term memory | [StatQuest transcript](https://2outube.com/watch?v=RHGiXPuo_pI) | Let a useful signal fade before introducing gates. |
| 75 · Gated recurrent units | [arXiv paper](https://arxiv.org/abs/1406.1078) | Contrast a proposal with the share that replaces the old memory. |
| 76 · Residual connections | [arXiv paper](https://arxiv.org/abs/1512.03385) | Follow the input directly to a sum with a small correction. |
| 77 · Sequence-to-sequence models | [StatQuest transcript](https://2outube.com/watch?v=L8HKweZIOmg) | Use different lengths on the reading and writing sides. |
| 78 · Graph neural networks | [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1SNj3DNzIOrRbHBARNi0mYwbBZW5AEB3B_transcript.pdf) | Restrict a message to a single edge before adding a second round. |
| 79 · Tokenisation and vocabulary | [Karpathy transcript](https://2outube.com/watch?v=7xTGNNLPyMI) | Merge a repeated adjacent pair and count the positions saved. |
| 80 · Position encodings | [StatQuest transcript](https://readthebit.com/v/zxQyTK8quyY/transformer-neural-networks-chatgpt-s-foundation-clearly-explained) | Swap two names and keep the vocabulary unchanged. |
| 81 · Queries, keys and values | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/attention) | Give context a job before naming the lookup roles. |
| 82 · Scaled dot-product attention | [3Blue1Brown transcript](https://2outube.com/watch?v=eMlx5fFNoYc) | Compare a large share of a small value with the reverse. |
| 83 · Attention masks | [StatQuest transcript](https://readthebit.com/v/bQ5BoolX9Ag/decoder-only-transformers-chatgpts-specific-transformer-clearly-explained) | Cover the actual future answer before showing the mask. |
| 84 · Multi-head attention | [StatQuest transcript](https://readthebit.com/v/zxQyTK8quyY/transformer-neural-networks-chatgpt-s-foundation-clearly-explained) | Make two different pairs lose their distinction in the same average. |
| 85 · Inside a Transformer block | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/mlp) | Separate information exchange between tokens from processing within a token. |
| 86 · Encoder and decoder architectures | [StatQuest transcript](https://readthebit.com/v/zxQyTK8quyY/transformer-neural-networks-chatgpt-s-foundation-clearly-explained) | Compare reading the full source with generating only a reply prefix. |
| 87 · Transformer memory and computation | Related [StatQuest transcript](https://readthebit.com/v/KphmOJnLAdI/the-matrix-math-behind-transformer-neural-networks-one-step-at-a-time) | Double the sides of a comparison grid. |
| 88 · Generative models | [Karpathy transcript](https://readthebit.com/v/PaCmpygFfXo/the-spelled-out-intro-to-language-modeling-building-makemore) | Contrast the most likely first choice with the most likely whole sequence. |
| 89 · Autoencoders | [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1xTziDjvqZIOByZ-xXDK-BV8SdnztRAGZ_transcript.pdf) | Compress two related quantities without a separate label. |
| 90 · Variational autoencoders | [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1xTziDjvqZIOByZ-xXDK-BV8SdnztRAGZ_transcript.pdf) | Start with gaps in usable codes before adding spread. |
| 91 · Generative adversarial networks | [arXiv paper](https://arxiv.org/abs/1406.2661) | Ask who supplies a learning signal when there is no single correct sample. |
| 92 · Adding noise in diffusion models | [Welch Labs on 3Blue1Brown transcript](https://2outube.com/watch?v=iv-5mZ_9CPY) | Start from the known noise target used to train a generator. |
| 93 · Reversing the diffusion process | [Welch Labs on 3Blue1Brown transcript](https://2outube.com/watch?v=iv-5mZ_9CPY) | Run one known mixture backwards to expose the cost of noise error. |
| 94 · Flow matching | [Welch Labs on 3Blue1Brown transcript](https://2outube.com/watch?v=iv-5mZ_9CPY) | Trace motion between endpoints before predicting a field. |
| 95 · Contrastive learning | [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1l8PjEaaBW_2_khhxnZawcrBEZsfbuLO2_transcript.pdf) | Give the wrong caption the same match as the correct one. |
| 96 · Reinforcement learning | [StatQuest transcript](https://2outube.com/watch?v=Z-T0iJEXiwM) | Contrast an immediate payoff with access to another choice. |
| 97 · Value functions and the Bellman equation | [StatQuest transcript](https://2outube.com/watch?v=Z-T0iJEXiwM) | Separate what happens next from the value already assigned to it. |
| 98 · Exploration and Q-learning | [StatQuest transcript](https://2outube.com/watch?v=Z-T0iJEXiwM) | Make the better action unknowable without exploration. |
| 99 · Policy gradients | [StatQuest transcript](https://readthebit.com/v/9hbQieQh7-o/reinforcement-learning-with-neural-networks-essential-concepts) | Measure success relative to what was expected. |
| 100 · Actor–critic methods and PPO | [Kilcher transcript](https://readthebit.com/v/bAWV_yrqx4w/grpo-explained-deepseekmath-pushing-the-limits-of-mathematical-reasoning-in) | Compare the amount of improvement with the change in action probability. |
| 101 · Imitation, offline learning and reward design | [arXiv paper](https://arxiv.org/abs/2005.01643) | Trace a first departure from the demonstrated path. |
| 102 · Learning from a sequence of actions | [StatQuest transcript](https://2outube.com/watch?v=Z-T0iJEXiwM) | Send one final reward back along a short sequence. |
| 103 · Next-token prediction | [StatQuest transcript](https://readthebit.com/v/bQ5BoolX9Ag/decoder-only-transformers-chatgpts-specific-transformer-clearly-explained) | Move the targets one place ahead of the inputs. |
| 104 · Pretraining and perplexity | [3Blue1Brown transcript](https://2outube.com/watch?v=GlYgs6v2YfU) | Interpret each probability as a number of equal alternatives. |
| 105 · Supervised fine-tuning | [StatQuest transcript](https://readthebit.com/v/q-BiW5srMFQ/how-ai-works-in-super-simple-terms) | Preserve the question as context while scoring the reply. |
| 106 · Low-rank adaptation | [arXiv paper](https://arxiv.org/abs/2106.09685) | Count weights on a narrow alternative route. |
| 107 · Learning from preferences | [arXiv paper](https://arxiv.org/abs/2203.02155) | Shift both scores without changing the preference. |
| 108 · Reinforcement learning from human feedback | [arXiv paper](https://arxiv.org/abs/2203.02155) | Give reward and departure from the original model separate costs. |
| 109 · Direct preference optimisation | [arXiv paper](https://arxiv.org/abs/2305.18290) | Increase both probabilities without changing their ratio. |
| 110 · Decoding and sampling | [Karpathy transcript](https://readthebit.com/v/zjkBMFhNj_g/1hr-talk-intro-to-large-language-models) | Partition a line before making a random choice. |
| 111 · Prefill, decoding and the KV cache | [Welch Labs transcript](https://readthebit.com/v/0VLAoVGf_74/how-deepseek-rewrote-the-transformer-mla) | Separate what can be reused from what a new query must do. |
| 112 · Quantisation and memory | Related [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1l-sSTvQ_qPp6bJ1asJ0JWZxT6738o4C__transcript.pdf) | Merge two weights through rounding before counting bits. |
| 113 · From training to deployment | Related [Pope transcript](https://2outube.com/watch?v=xmkSf5IS-zw) | Trace identical raw inputs through different preparation steps. |
| 114 · Embeddings and retrieval | [StatQuest transcript](https://2outube.com/watch?v=GDN649X_acE) | Contrast a close match with evidence of a current price. |
| 115 · Retrieval-augmented generation | [StatQuest transcript](https://2outube.com/watch?v=GDN649X_acE) | Separate finding a passage from using a fact in it. |
| 116 · Tools and agent loops | [arXiv paper](https://arxiv.org/abs/2210.03629) | Distinguish a proposed operation from an observed result. |
| 117 · Multimodal models | [arXiv paper](https://arxiv.org/abs/2106.04560) | Keep patch locations visible as a grid becomes a sequence. |
| 118 · Evaluating an AI system | Related [Agent evaluation transcript](https://2outube.com/watch?v=TK9MN22q6E0) | Compare the same cases across versions and count changed answers. |
| 119 · Compute, batching and scaling | [Pope transcript](https://2outube.com/watch?v=xmkSf5IS-zw) | Count repeated uses of a weight before estimating total work. |
| 120 · Monitoring and drift | Related [MIT lecture page](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/resources/mit6_7960f24_lec17_mp4/) | Change the incoming mix while keeping both group error rates fixed. |
| 121 · Bayesian learning | [3Blue1Brown written lesson](https://www.3blue1brown.com/lessons/bayes-theorem) | Compare the same new evidence after small and large samples. |
| 122 · Sources of uncertainty | [arXiv paper](https://arxiv.org/abs/1703.04977) | Separate disagreement between models from spread inside each model. |
| 123 · Distillation and pruning | [MIT transcript](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/1l-sSTvQ_qPp6bJ1asJ0JWZxT6738o4C__transcript.pdf) | Keep the losing class visible for two predictions with the same winner. |
| 124 · Mixture of experts | [Pope transcript](https://2outube.com/watch?v=xmkSf5IS-zw) | Separate work per input from the number of networks in memory. |
| 125 · Efficient attention | [arXiv paper](https://arxiv.org/abs/2205.14135) | Track two running totals before changing memory layout. |
| 126 · State-space models | [MIT course material](https://ocw.mit.edu/courses/14-384-time-series-analysis-fall-2013/3dcb917d20ece78852cd398a3f7b5e64_MIT14_384F13_lec21.pdf) | Trace a fading signal before introducing state updates. |
| 127 · Group relative policy optimisation | [Kilcher transcript](https://readthebit.com/v/bAWV_yrqx4w/grpo-explained-deepseekmath-pushing-the-limits-of-mathematical-reasoning-in) | Compare replies with other replies to the same question. |
| 128 · Distributed training and gradient accumulation | Related [Karpathy transcript](https://readthebit.com/v/l8pRSuU81PU/let-s-reproduce-gpt-2-124m) | Give the devices different amounts of work before averaging. |
| 129 · Time series forecasting | Related [MIT transcript](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/16pa7Obkan28QRjHYdhIdvBZOcgNUUhwJ_transcript.pdf) | Freeze observations at the forecast time and advance the cutoff. |
| 130 · Causal effects | [MIT transcript](https://ocw.mit.edu/courses/14-310x-data-analysis-for-social-scientists-spring-2023/1dQJMq_v5P-CU1UDnu_3IgZ5W1i7zyZUU_transcript.pdf) | Compare baseline prospects before treatment outcomes. |
| 131 · A complete training step | Related [Karpathy transcript](https://readthebit.com/v/kCc8FmEb1nY/let-s-build-gpt-from-scratch-in-code-spelled-out) | Follow one error through scores, weights and a second prediction. |
| 132 · Choosing a model and testing it | [arXiv paper](https://arxiv.org/abs/1811.12808) | Use the cost of a miss to overturn a choice based on accuracy. |
