# Stage 1 Synthesis: Foundations-Only Gap Analysis & Sequential Curriculum Blueprint

## Transparency Report on Source Ingestion
- **All 4 Playlist Video Lists (196/196 videos):** Directly fetched from YouTube (`research-notes/raw/*_playlist.json`).
  - Playlist 1 (*3Blue1Brown — Essence of Linear Algebra*): **16/16 videos**
  - Playlist 2 (*3Blue1Brown — Essence of Calculus*): **12/12 videos**
  - Playlist 3 (*StatQuest — Statistics Fundamentals*): **62/62 videos**
  - Playlist 4 (*StatQuest — Machine Learning*): **106/106 videos**
- **Transcripts:**
  - **3Blue1Brown (Playlists 1 & 2):** **28/28 official English verbatim transcripts** successfully fetched from `github.com/3b1b/captions` and saved under `research-notes/raw/01_linear_algebra/` and `research-notes/raw/02_calculus/`.
  - **StatQuest (Playlists 3 & 4):** **YouTube watch pages and Innertube player API blocked raw caption downloads** from this environment with `LOGIN_REQUIRED: Sign in to confirm you're not a bot`. No official public StatQuest transcript repo exists. Therefore, Playlists 3 & 4 were mapped strictly from the verified 168 exact playlist video titles and durations — NOT fabricated transcripts.

---

## Complete Ordered Curriculum (8 Phases, 56 Lessons — Strictly Sequential)
Every lesson assumes ONLY concepts from earlier lessons. Zero SOTA architecture bloat (no full Transformers, MoE, Diffusion, Mamba, CNNs, LSTMs, or RLHF).

### Phase 1: Zero-Background Math Survival Kit *(Pre-Math Fluency)* — 6 Lessons
1. **Functions as Input–Output Machines** `[Added Foundation]` — Knobs, rules, graphs, and composing two machines (`f(g(x))`).
2. **Coordinates, Slopes & Straight Lines (`y = mx + b`)** `[Added Foundation]` — Steepness, starting offset, and reading a 2D plot.
3. **Powers, Curves & Exponential Growth (`eˣ`)** `[From Playlist]` *(Calculus #5)* — Why multiplying repeatedly explodes faster than adding; why `e` is the natural growth number.
4. **Logarithms: Undoing Growth (`log`, `ln`)** `[From Playlist]` *(Stats #34)* — Counting doublings, turning tiny multiplied numbers into clean sums (`log(ab) = log a + log b`).
5. **Reading Compact Shorthand (`∑`, `∏`, subscripts `xᵢ`, `argmax`)** `[Added Foundation]` — Decoding sigma sums, products, indices, and "pick the winner" notation.
6. **Number Ranges & Floating-Point Overflow** `[Added Foundation]` — Why computers choke on `exp(1000)` (`Infinity`/`NaN`) or `0.0001^100` (underflow to `0`), and why logs save us.

### Phase 2: Spaces, Vectors & Tensors *(Essence of Linear Algebra)* — 8 Lessons
7. **Vectors as Arrows & Lists of Numbers** `[From Playlist]` *(LinAlg #1)* — Moving in space, adding tip-to-tail, scaling/stretching.
8. **Basis Vectors, Linear Combinations & Span** `[From Playlist]` *(LinAlg #2)* — Building any point from unit steps; redundant directions (dependence).
9. **Vector Length (Norms) & Distance (`L1`, `L2`)** `[Added Foundation]` — Measuring size & gap between two arrows; unit vectors.
10. **Dot Product: Measuring Alignment** `[From Playlist]` *(LinAlg #9)* — Projection × length; positive/zero/negative overlap.
11. **Cosine Similarity (Angle-Only Match)** `[From Playlist]` *(ML #71)* — Comparing direction while ignoring arrow length.
12. **Linear Transformations & Matrices** `[From Playlist]` *(LinAlg #3, #5)* — Warping a grid smoothly; columns = where basis arrows land.
13. **Matrix Multiplication & Non-Square Shapes** `[From Playlist]` *(LinAlg #4, #8)* — Chaining warps, jumping between dimensions, live inner-dimension matching.
14. **Transpose (`ᵀ`), Element-wise (`⊙`) & Broadcasting** `[Added Foundation]` — Flipping rows/columns, multiplying cell-by-cell, stretching shapes to match.

### Phase 3: Deeper Matrix Geometry *(When Space Squishes or Stays Put)* — 5 Lessons
15. **Higher-Rank Tensors (0D → 1D → 2D → 3D → 4D)** `[From Playlist]` *(ML #95)* — Stacking tables into batches without losing track of shapes.
16. **Determinant: How Much Space Stretches or Squishes** `[From Playlist]` *(LinAlg #6)* — Area/volume factor; flipping space inside-out; collapsing to zero.
17. **Inverse Matrices, Column Space & Rank** `[From Playlist]` *(LinAlg #7)* — Undoing a transformation; why some equations have no undo button.
18. **Change of Basis: Translating Between Grids** `[From Playlist]` *(LinAlg #13)* — Same arrow, different coordinate language (`A⁻¹ M A`).
19. **Eigenvectors & Eigenvalues** `[From Playlist]` *(LinAlg #14, #15)* — Special directions that only stretch without turning; preview of PCA & stability.

### Phase 4: Change, Slopes & Multivariable Calculus *(Essence of Calculus + Gaps)* — 8 Lessons
20. **Limits & Instantaneous Slope (Derivatives)** `[From Playlist]` *(Calc #1, #2, #7)* — Zooming in until a curve looks straight.
21. **Visual Slope Rules (`xⁿ`, `sin/cos`, `eˣ`, `ln x`)** `[From Playlist]` *(Calc #3, #5, #12)* — Geometry of how nudges ripple through everyday curves.
22. **The Product Rule & The Chain Rule** `[From Playlist]` *(Calc #4, ML #55)* — How a nudge multiplies through chained machines.
23. **Area Under a Curve (Integration)** `[From Playlist]` *(Calc #8, #9)* — Adding up tiny slices; slope vs area duality.
24. **Curvature (Second Derivative) & Local Approximations** `[From Playlist]` *(Calc #10, #11)* — Bowl vs hill, bending speed, Taylor straight/curved guesses.
25. **Partial Derivatives & 3D Landscapes** `[Added Foundation]` — Holding every knob still except one on a hilly surface.
26. **The Gradient Vector (`∇`) & Contour Maps** `[Added Foundation]` — Combining partial slopes into the steepest uphill compass arrow.
27. **Valleys, Hills, Saddle Points & Convexity** `[Added Foundation]` — Why flat slope doesn't always mean bottom of the valley.

### Phase 5: Data, Uncertainty & Probability *(StatQuest Stats + Gaps)* — 9 Lessons
28. **Histograms, Distributions & Averages** `[From Playlist]` *(Stats #1–4, #33, #51)* — Seeing data shape; mean vs median vs mode; spread & outliers.
29. **Variance, Standard Deviation & Feature Scaling** `[From Playlist]` *(Stats #7, #62)* + `[Added Foundation]` — Measuring wobble; why dividing by `N-1` matters; centering to mean 0, spread 1 (`z-score`).
30. **The Normal Distribution & Central Limit Theorem** `[From Playlist]` *(Stats #3, #25, #28–29)* — Why bell curves keep showing up whenever you average random things.
31. **Covariance, Correlation & Spurious Patterns** `[From Playlist]` *(Stats #18–19)* + `[Added Foundation]` — Do two numbers move together? Why correlation ≠ causation.
32. **Joint, Conditional Probability & Bayes' Theorem** `[From Playlist]` *(Stats #20–21)* + `[Added Foundation]` — Shrinking the world of possibilities and updating beliefs with evidence.
33. **Expected Value, Variance Rules & Law of Large Numbers** `[From Playlist]` *(Stats #22–23, #46)* + `[Added Foundation]` — Long-run average reward; why shuffling & averaging samples settles down.
34. **Odds, Log-Odds & Probability vs Likelihood** `[From Playlist]` *(Stats #54, #59–60)* — Flipping a coin vs judging how believable the coin is.
35. **Maximum Likelihood Estimation (MLE)** `[From Playlist]` *(Stats #55–58)* — Tuning a model's knob so the real data looks as unsurprising as possible.
36. **Testing Claims: Null, p-values, Confidence & Bootstrapping** `[From Playlist]` *(Stats #9–11, #14, #30, #35)* — Telling real signal apart from lucky randomness without fooling yourself.

### Phase 6: Information Theory & Turning Scores Into Decisions — 4 Lessons
37. **Surprise & Entropy (Measuring Uncertainty)** `[From Playlist]` *(ML #7)* + `[Added Foundation]` — Why rare events carry more bits of surprise; average confusion.
38. **Cross-Entropy & KL Divergence (How Wrong Is a Guess?)** `[From Playlist]` *(ML #84)* + `[Added Foundation]` — Paying extra penalty bits when your model predicts the wrong probability; distance between distributions.
39. **Mutual Information (Shared Clues)** `[From Playlist]` *(ML #8)* — How much knowing X shrinks uncertainty about Y (even for wiggly curves!).
40. **ArgMax, Softmax & Stable Log-Sum-Exp** `[From Playlist]` *(ML #82)* + `[Added Foundation]` — Turning messy raw scores into clean percentages, temperature sharpness, and subtracting `max(z)` so math never overflows.

### Phase 7: Classical Machine Learning & Optimization *(StatQuest ML + Gaps)* — 10 Lessons
41. **What Learning Means: Train, Validate, Test & Data Leakage** `[From Playlist]` *(ML #1–2)* + `[Added Foundation]` — Never grade yourself on the exact flashcards you memorized.
42. **Linear Regression & Least Squares (Fitting a Line)** `[From Playlist]` *(Stats #36–38, #40, #42, #45)* — Minimizing squared mistakes; `R²` score; design matrix form.
43. **Logistic Regression (Drawing a Soft Boundary)** `[From Playlist]` *(ML #16–18)* — Sigmoid bending straight scores into yes/no probabilities.
44. **Bias, Variance & Overfitting vs Underfitting** `[From Playlist]` *(ML #6)* — Memorizing noise vs missing the real pattern.
45. **Regularization: Ridge (`L2`), Lasso (`L1`) & Weight Decay** `[From Playlist]` *(ML #25–28)* — Tugging weights toward zero with a rubber band to keep models simple.
46. **Gradient Descent, Learning Rate & Zigzag Ravines** `[From Playlist]` *(ML #56)* + `[Added Foundation]` — Rolling downhill; predicting converge vs bounce vs explode; momentum & adaptive step intuition (Adam intuition).
47. **Stochastic & Mini-Batch Gradient Descent** `[From Playlist]` *(ML #57)* — Why noisy small-batch steps beat staring at the whole dataset first.
48. **Confusion Matrix, Precision, Recall & ROC/AUC** `[From Playlist]` *(ML #3–4, #23)*
49. **Principal Component Analysis (PCA) — Seeing Data's Best Angles** `[From Playlist]` *(ML #30–31)* — Payoff for covariance + eigenvectors!
50. **K-Means, KNN, Naive Bayes & Decision Trees** `[From Playlist]` *(ML #41, #43–44, #46, #52)* — Visual map of distance-, probability-, and split-based classic models.

### Phase 8: Core Neural Learning Primitives *(No Full Architectures)* — 6 Lessons
51. **One Neuron: Weighted Sum + Bias + Activation** `[From Playlist]` *(ML #76, #80)* — Why stacking straight lines stays a straight line, and how ReLU bends space.
52. **Encoding Categories & Meaning as Vectors (One-Hot → Dense Vectors)** `[From Playlist]` *(ML #50, #89)* — Turning words/categories into numbers without fake ordering.
53. **Multi-Input, Multi-Output Layers (Matrices as Neural Layers)** `[From Playlist]` *(ML #81, #96)* — Live shape tracking `(batch, in) · (in, out) + (out) → (batch, out)`.
54. **Computational Graphs & Backpropagation (Chain Rule in Reverse)** `[From Playlist]` *(ML #77–79, #85)* — Forward numbers → loss → backward blame arrows using live arithmetic.
55. **Training Stability: Vanishing/Exploding Gradients & Weight Scaling** `[Added Foundation]` — Multiplying ten `0.2`s or ten `3.0`s together; why initialization & mean-0/std-1 normalization keep signals healthy.
56. **Regularizing Neural Training: Early Stopping & Dropout Intuition** `[Added Foundation]` — Randomly hiding neurons during practice so no single neuron becomes a crutch.

---

### Notes on Excluded Optional Playlist 1 Videos
- Cross Products (Ch 10–11) & Cramer's Rule (Ch 12) & Abstract Vector Spaces (Ch 16) are kept as a small optional reference note inside the Glossary/Roadmap — they are rarely required prerequisites for ML/DL/LLM foundations, keeping our 56-lesson path laser-focused.
