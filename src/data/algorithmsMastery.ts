/**
 * Deep end-to-end mastery metadata for all 11 interactive algorithms (including Transformer).
 * Separated from algorithmsCatalog.ts so each file stays focused, scannable, and easy to maintain.
 */

export interface PipelinePhase {
  phase: string;
  stage: string;
  whatHappens: string;
  formulaNote: string;
  whatChanges: string;
}

export interface HyperparamNote {
  name: string;
  defaultHint: string;
  tooLow: string;
  tooHigh: string;
}

export interface FailureMode {
  trap: string;
  symptom: string;
  fix: string;
}

export interface AlgorithmMasterySpec {
  pipelinePhases: PipelinePhase[];
  hyperparameters: HyperparamNote[];
  failureModes: FailureMode[];
  variants: Array<{ name: string; upgrade: string }>;
  masteryChecklist: string[];
}

export const ALGORITHMS_MASTERY: Record<string, AlgorithmMasterySpec> = {
  'linear-reg': {
    pipelinePhases: [
      { phase: '1. Data Prep', stage: 'Scale & inspect outliers', whatHappens: 'Plot x vs y, standardize large feature units (x − μ)/σ if mixing scales, and check for skewed leverage points or missing values.', formulaNote: 'X ∈ ℝ^(n×d), y ∈ ℝ^n', whatChanges: 'Inputs become cleanly conditioned so gradient descent descends smoothly.' },
      { phase: '2. Initialize', stage: 'Pick starting knobs', whatHappens: 'Start slope m and intercept b at simple guesses (e.g., m = −0.2, b = 0.8 or 0). Alternatively, skip iteration entirely with closed-form OLS.', formulaNote: 'θ₀ = (m₀, b₀)', whatChanges: 'Creates the first candidate straight line before seeing any error.' },
      { phase: '3. Forward Pass', stage: 'Compute predictions ŷ', whatHappens: 'Plug every point xᵢ into the current line rule to generate a continuous forecast height ŷᵢ.', formulaNote: 'ŷᵢ = m·xᵢ + b', whatChanges: 'Produces one guess for every training example.' },
      { phase: '4. Loss / Objective', stage: 'Score average squared miss', whatHappens: 'Subtract true yᵢ from guess ŷᵢ to get signed residuals, square them so errors do not cancel, and average across all n points.', formulaNote: 'MSE = (1/n)∑(ŷᵢ − yᵢ)²', whatChanges: 'Collapses all point errors into one single convex bowl height.' },
      { phase: '5. Compute Gradients', stage: 'Find steepest downhill tilt', whatHappens: 'Differentiate MSE with respect to m and b. Each point pulls the slope proportionally to its error times its x coordinate.', formulaNote: '∂MSE/∂m = (2/n)∑(ŷᵢ−yᵢ)xᵢ', whatChanges: 'Reveals both direction and magnitude to adjust m and b.' },
      { phase: '6. Update & Iterate', stage: 'Take downhill steps', whatHappens: 'Nudge m and b opposite the gradient scaled by learning rate η. Repeat until gradient norm or MSE change Δ drops near 0.', formulaNote: 'm ← m − η·∂m, b ← b − η·∂b', whatChanges: 'With a suitable learning rate, the line moves toward a least-squares solution.' },
      { phase: '7. Diagnose & Validate', stage: 'Check R² & residual plot', whatHappens: 'Compare R² on a held-out validation split and plot residuals vs x: random scatter means good fit; a curved U-shape means you need nonlinear features.', formulaNote: 'R² = 1 − SSE / SST', whatChanges: 'Confirms whether a straight line truly fits the underlying physics.' },
    ],
    hyperparameters: [
      { name: 'Learning rate (η)', defaultHint: '0.005–0.04 (unscaled 0..10)', tooLow: 'Crawls slowly; wastes hundreds of steps before reaching bottom.', tooHigh: 'Overshoots the bowl walls and explodes to NaN.' },
      { name: 'L2 Penalty (Ridge λ)', defaultHint: '0 (plain OLS) or 0.01–10', tooLow: 'Correlated features can blow weights up to giant opposite values.', tooHigh: 'Underfits by crushing true signal slope toward flat zero.' },
      { name: 'L1 Penalty (Lasso α)', defaultHint: 'Small sparse value', tooLow: 'Keeps noisy useless columns in the model.', tooHigh: 'Drops genuinely helpful features to exact 0.' },
    ],
    failureModes: [
      { trap: 'Single extreme outlier', symptom: 'Line tilts wildly toward one weird point.', fix: 'Use Huber Loss (linear penalty for big errors) or inspect/remove bad sensor readings.' },
      { trap: 'Curved relationship', symptom: 'Residuals show a clear arch or U-pattern.', fix: 'Add polynomial features (x²), log-transform y, or switch to boosting / neural nets.' },
      { trap: 'Multicollinearity', symptom: 'Two input columns are nearly copies; weights flip signs violently.', fix: 'Drop duplicate columns, check VIF, or add Ridge (L2) regularization.' },
    ],
    variants: [
      { name: 'Closed-Form OLS', upgrade: 'Exact 1-shot matrix solve (XᵀX)⁻¹Xᵀy when X has full column rank; in practice use a stable least-squares solver.' },
      { name: 'Ridge (L2)', upgrade: 'Adds λ∑w² to stabilize correlated columns and shrink extreme weights.' },
      { name: 'Lasso (L1)', upgrade: 'Adds α∑|w| to drive irrelevant features to exact zero for automatic selection.' },
      { name: 'ElasticNet', upgrade: 'Blends L1 sparsity with L2 stability for wide datasets.' },
    ],
    masteryChecklist: [
      'Can you explain why MSE is convex in the linear-model parameters, and when a full-rank design gives a unique minimum?',
      'When would you pick closed-form OLS instead of iterative Gradient Descent?',
      'If learning rate η is slightly too big, what happens to the MSE vs Iteration curve?',
      'Why does a residual plot showing a U-shape prove a straight line is the wrong model?',
    ],
  },
  'logistic-reg': {
    pipelinePhases: [
      { phase: '1. Data Prep', stage: 'Center & scale features', whatHappens: 'Centering around mean 0 and std 1 keeps the dot-product score z safely inside the sensitive zone of the S-curve.', formulaNote: 'x_scaled = (x − μ) / σ', whatChanges: 'Prevents immediate saturation where sigmoid flattens out.' },
      { phase: '2. Initialize', stage: 'Start flat boundary', whatHappens: 'Initialize weights w₁, w₂ near small numbers and bias b = 0 so every dot starts near 50% uncertainty.', formulaNote: 'w₀ = (0.15, −0.15), b₀ = 0', whatChanges: 'No premature overconfident guesses.' },
      { phase: '3. Linear Score z', stage: 'Compute signed margin', whatHappens: 'Take a weighted sum of inputs plus bias. Positive z leans toward Group B; negative z leans toward Group A.', formulaNote: 'zᵢ = w₁x₁ + w₂x₂ + b', whatChanges: 'Maps every 2D point onto a single continuous confidence axis.' },
      { phase: '4. Sigmoid Squash', stage: 'Convert score → probability', whatHappens: 'Pass z through σ(z) so even z = ±50 neatly squashes inside (0, 1) as model probabilities (calibration requires evaluation).', formulaNote: 'pᵢ = 1 / (1 + e^(−zᵢ))', whatChanges: 'Gives interpretable odds rather than unbounded numbers.' },
      { phase: '5. Log-Loss (BCE)', stage: 'Penalize confident mistakes', whatHappens: 'Measure binary cross-entropy −[y·log(p) + (1−y)·log(1−p)]. Being 99% sure and wrong explodes the penalty near ∞.', formulaNote: 'L = −(1/n)∑[y log p + (1−y) log(1−p)]', whatChanges: 'Makes the logistic-regression objective convex in its linear parameters; a finite unique optimum requires additional conditions.' },
      { phase: '6. Gradient Update', stage: 'Rotate & shift boundary', whatHappens: 'Remarkably, ∂L/∂w simplifies to (pᵢ − yᵢ)·xᵢ—exact prediction error times feature! Nudge weights downhill each step.', formulaNote: 'w ← w − η·(1/n)∑(pᵢ−yᵢ)xᵢ', whatChanges: 'The green 50% line spins cleanly between the two groups.' },
      { phase: '7. Threshold & Audit', stage: 'Tune cutoff with matrix', whatHappens: 'Choose threshold τ (default 0.5) using Precision, Recall, and Confusion Matrix depending on whether false alarms or misses cost more.', formulaNote: 'pred = 1 if p ≥ τ else 0', whatChanges: 'Turns continuous probabilities into business decisions.' },
    ],
    hyperparameters: [
      { name: 'Decision threshold (τ)', defaultHint: '0.50 (lower for high recall)', tooLow: 'Flags almost everything positive (many false alarms).', tooHigh: 'Misses true positive cases (low recall).' },
      { name: 'Regularization (C = 1/λ)', defaultHint: '1.0', tooLow: 'Over-shrinks weights; underfits boundary angle.', tooHigh: 'Lets weights grow huge on separable data, making extreme overconfident odds.' },
      { name: 'Learning rate (η)', defaultHint: '0.1–0.8 (centered inputs)', tooLow: 'Boundary moves sluggishly.', tooHigh: 'Loss oscillates across the canyon.' },
    ],
    failureModes: [
      { trap: 'Using MSE with sigmoid', symptom: 'Training gets stuck on flat plateaus.', fix: 'Always use Binary Cross-Entropy (Log-Loss) derived from maximum likelihood.' },
      { trap: 'Circular or XOR clusters', symptom: 'Accuracy stalls around 50–65% no matter how long you train.', fix: 'Add interaction/polynomial terms (x₁x₂, x₁²+x₂²) or switch to RBF SVM / Trees / NN.' },
      { trap: 'Class imbalance (99% vs 1%)', symptom: '99% accuracy looks great while missing every real positive!', fix: 'Check Precision/Recall/F1, adjust threshold τ, or use class weights.' },
    ],
    variants: [
      { name: 'Softmax (Multinomial)', upgrade: 'Generalizes 2-class sigmoid to K classes—exact final layer of modern LLMs!' },
      { name: 'Ordinal Logistic', upgrade: 'Predicts ordered ratings (1–5 stars) with shared slopes.' },
      { name: 'L1/L2 Penalized Logit', upgrade: 'Prevents weight explosion when classes are perfectly separable.' },
    ],
    masteryChecklist: [
      'Why does the gradient (p − y)·x look identical to Linear Regression even though the formula has sigmoid + logs?',
      'What happens to Log-Loss if the model predicts 0.99 for class B when the true label is A?',
      'When would you intentionally lower the decision threshold from 0.50 down to 0.25?',
    ],
  },
  knn: {
    pipelinePhases: [
      { phase: '1. Store Dataset', stage: 'Lazy learning (0 training)', whatHappens: 'Unlike parametric models, k-NN fits no equation. It simply memorizes (or indexes into a KD-Tree/HNSW) all training examples.', formulaNote: 'fit cost = O(1)', whatChanges: 'The entire dataset IS the model.' },
      { phase: '2. Scale Features', stage: 'Equalize every ruler', whatHappens: 'Rescale columns so income ($80,000) does not drown out age (35) when measuring straight-line distance.', formulaNote: 'x′ = (x − μ) / σ', whatChanges: 'Prevents one large-unit column from dominating neighbor ranking.' },
      { phase: '3. Receive Query x*', stage: 'Measure all distances', whatHappens: 'Compute Euclidean, Manhattan, or Cosine distance from the mystery star to every stored training point.', formulaNote: 'd = √(∑(xᵢ − x*ᵢ)²)', whatChanges: 'Assigns every known dot an exact closeness score.' },
      { phase: '4. Sort & Keep Top k', stage: 'Draw k-neighbor circle', whatHappens: 'Sort distances ascending and select the closest k dots. The k-th dot defines the exact enclosing circle/ellipse radius.', formulaNote: 'Nₖ(x*) = smallest k distances', whatChanges: 'Filters out all faraway irrelevant examples.' },
      { phase: '5. Tally Votes', stage: 'Majority or distance weight', whatHappens: 'Let the k neighbors vote (optionally weighting closer neighbors by 1/d so near dots matter more than edge dots).', formulaNote: 'wᵢ = 1 / (dᵢ + ε)', whatChanges: 'Produces winner class and confidence fraction.' },
      { phase: '6. Bias-Variance Check', stage: 'Sweep k via CV', whatHappens: 'Plot validation accuracy across odd values k = 1, 3, 5, 7… to avoid noisy overfitting (k=1) or blurred over-smoothing (huge k).', formulaNote: 'k ≈ √n (starting heuristic)', whatChanges: 'Balances jagged local memory against smooth generalization.' },
    ],
    hyperparameters: [
      { name: 'Neighbors (k)', defaultHint: 'Odd integer 3–15', tooLow: 'k=1 memorizes every noisy outlier (high variance).', tooHigh: 'Blurs real group borders; defaults to global majority class (high bias).' },
      { name: 'Distance metric', defaultHint: 'Euclidean (L2) or Cosine', tooLow: 'Wrong metric distorts similarity (e.g., L2 on unnormalized text vectors).', tooHigh: 'High-order Minkowski emphasizes only the single worst coordinate.' },
      { name: 'Vote weighting', defaultHint: 'Uniform or 1/d', tooLow: 'Uniform lets a borderline k-th dot tie a spot-on neighbor.', tooHigh: 'Sharp weighting collapses toward k=1 sensitivity.' },
    ],
    failureModes: [
      { trap: 'Unscaled columns', symptom: 'Neighbor circle only checks one big-number feature.', fix: 'Always apply StandardScaler or MinMaxScaler before computing distances.' },
      { trap: 'Curse of dimensionality', symptom: 'In 500+ raw dimensions, every point looks almost equally far apart.', fix: 'Use PCA/embedding compression or switch to Cosine similarity + HNSW.' },
      { trap: 'Slow inference at scale', symptom: 'Checking 10M vectors on every query takes seconds.', fix: 'Use approximate nearest neighbors (HNSW, IVF, FAISS, ScaNN).' },
    ],
    variants: [
      { name: 'Weighted k-NN', upgrade: 'Weights each neighbor vote by 1/distance so closer matches speak louder.' },
      { name: 'HNSW / FAISS', upgrade: 'Graph-based approximate k-NN searching billions of LLM embeddings in milliseconds.' },
      { name: 'k-NN Regression', upgrade: 'Averages neighbor target numbers instead of majority voting labels.' },
    ],
    masteryChecklist: [
      'Why is k-NN called a "lazy" non-parametric algorithm?',
      'Why do odd values of k help prevent ties in 2-class classification?',
      'How does unscaled salary vs age completely break Euclidean distance?',
    ],
  },
  'decision-tree': {
    pipelinePhases: [
      { phase: '1. Root Impurity', stage: 'Score starting mix', whatHappens: 'Measure how tangled Class A and Class B are at the top node using Gini impurity (0 = pure, 0.5 = 50/50 coin flip).', formulaNote: 'G = 1 − ∑pₖ²', whatChanges: 'Sets the baseline impurity we want to reduce.' },
      { phase: '2. Scan Every Cut', stage: 'Test all features & thresholds', whatHappens: 'Sweep a dividing line across every column x, y and every midpoint between points. Record left/right counts and impurity.', formulaNote: '∀ axis, ∀ threshold t', whatChanges: 'Builds the Gini-vs-Threshold valley curve showing the best cut.' },
      { phase: '3. Compute Weighted Gain', stage: 'Pick greedy winner', whatHappens: 'Weight left and right Gini by child size fraction, then subtract from parent Gini. Pick whichever rule drops impurity most.', formulaNote: 'Gain = G_p − (nL/n)G_L − (nR/n)G_R', whatChanges: 'Locks in the single best yes/no rule at this node.' },
      { phase: '4. Split Recursively', stage: 'Grow left & right branches', whatHappens: 'Repeat the exact same search independently inside the left box and right box, forming nested axis-aligned rectangles.', formulaNote: 'Depth d → up to 2ᵈ leaves', whatChanges: 'Turns one straight cut into a detailed flowchart of rules.' },
      { phase: '5. Stopping Criteria', stage: 'Halt before memorizing', whatHappens: 'Stop splitting when a node is pure (G=0), reaches max_depth, has fewer than min_samples_leaf, or gain drops below threshold.', formulaNote: 'stop if depth == max_depth', whatChanges: 'Prevents carving one tiny box around every single noisy dot.' },
      { phase: '6. Prune & Predict', stage: 'Drop weak branches', whatHappens: 'Optionally cost-complexity prune branches that fail validation. New items follow true/false branches down to a leaf majority vote.', formulaNote: 'R_α(T) = R(T) + α·|leaves|', whatChanges: 'Produces clean, human-readable if/then decision paths.' },
    ],
    hyperparameters: [
      { name: 'Max depth', defaultHint: '3–8 (alone), 3–6 (boosting)', tooLow: 'Underfits with overly coarse boxes.', tooHigh: 'Memorizes every outlier point (classic overfitting).' },
      { name: 'Min samples leaf', defaultHint: '5–20 rows', tooLow: 'Allows 1-point fragile leaves.', tooHigh: 'Blocks valid smaller subgroups from splitting.' },
      { name: 'Criterion', defaultHint: 'Gini or Entropy', tooLow: 'Nearly identical in practice; Entropy uses log so slightly slower.', tooHigh: 'MSE/MAE used when predicting continuous numbers.' },
    ],
    failureModes: [
      { trap: 'Deep unpruned overfitting', symptom: '100% training accuracy, 68% validation accuracy.', fix: 'Limit max_depth, raise min_samples_leaf, or switch to Random Forest / Boosting.' },
      { trap: 'Diagonal boundaries', symptom: 'Draws clumsy staircase zig-zags along a simple sloped line.', fix: 'Use logistic/SVM/neural net or rotate features with PCA.' },
      { trap: 'High variance instability', symptom: 'Removing 2 rows flips the entire root split.', fix: 'Average hundreds of trees via Random Forest bagging.' },
    ],
    variants: [
      { name: 'CART', upgrade: 'Binary splits using Gini (classification) or MSE (regression)—standard in scikit-learn.' },
      { name: 'ID3 / C4.5', upgrade: 'Uses Entropy Information Gain / Gain Ratio for multi-way splits.' },
      { name: 'Random Forest', upgrade: 'Trains hundreds of trees on bootstrap samples + random feature subsets and averages them.' },
    ],
    masteryChecklist: [
      'Why does a pure leaf have Gini = 0.000 and a 50/50 split have Gini = 0.500?',
      'Why are single decision trees called "greedy"?',
      'Why do decision trees NOT require feature scaling?',
    ],
  },
  boosting: {
    pipelinePhases: [
      { phase: '1. Base Model F₀', stage: 'Start with flat mean', whatHappens: 'Every point begins with the exact same constant guess: the average target value ȳ (or log-odds for classification).', formulaNote: 'F₀(x) = mean(y)', whatChanges: 'Sets the horizontal baseline before any tree runs.' },
      { phase: '2. Compute Residuals', stage: 'Measure leftover errors', whatHappens: 'Subtract current prediction F_{t−1}(xᵢ) from true yᵢ. In fact, for MSE loss, negative gradient −∂L/∂F literally equals the residual!', formulaNote: 'rᵢ = yᵢ − F_{t−1}(xᵢ)', whatChanges: 'Creates a fresh error target for the next tiny tree.' },
      { phase: '3. Fit Weak Stump h_t', stage: 'Target biggest error pocket', whatHappens: 'Train a shallow tree (stump or depth 3–6) to predict residuals rᵢ—splitting wherever left vs right error averages diverge most.', formulaNote: 'h_t ≈ argmin ∑(rᵢ − h(xᵢ))²', whatChanges: 'Proposes a small corrective step for left vs right regions.' },
      { phase: '4. Shrink with η', stage: 'Take cautious correction', whatHappens: 'Scale the new stump’s output by learning rate η (e.g., 0.1–0.5) so no single tree overreacts to noise.', formulaNote: 'F_t(x) = F_{t−1}(x) + η·h_t(x)', whatChanges: 'Staircase bends closer to true dots without wild swings.' },
      { phase: '5. Repeat Rounds', stage: 'Fix remaining small misses', whatHappens: 'Each new round focuses strictly on what all previous trees combined still got wrong—reducing training MSE round after round.', formulaNote: 'F_T = F₀ + η∑h_t(x)', whatChanges: 'Turns weak 1-split rules into a razor-sharp nonlinear curve.' },
      { phase: '6. Early Stop', stage: 'Stop before fitting noise', whatHappens: 'Monitor validation error after every round; stop the instant validation loss flattens or creeps upward.', formulaNote: 'early_stopping_rounds = 50', whatChanges: 'Locks in peak generalization automatically.' },
    ],
    hyperparameters: [
      { name: 'Learning rate (η)', defaultHint: '0.03–0.15 (paired with more trees)', tooLow: 'Needs thousands of trees to converge.', tooHigh: 'Overfits quickly and overshoots clean flat plateaus.' },
      { name: 'Number of trees (T)', defaultHint: '100–2,000 + early stopping', tooLow: 'High bias / flat underfitted staircase.', tooHigh: 'Eventually memorizes random noise.' },
      { name: 'Tree max depth', defaultHint: '3–6 (small weak learners)', tooLow: 'Depth 1 cannot model x₁×x₂ interactions.', tooHigh: 'Each round overfits hard before shrinking.' },
    ],
    failureModes: [
      { trap: 'Noisy outlier labels', symptom: 'Later trees chase one mislabeled row obsessively.', fix: 'Use Huber/L1 loss, cap leaf weights (XGBoost λ), and lower η.' },
      { trap: 'Comparing to Random Forest blindly', symptom: 'Tuning Boosting with depth=20 like RF destroys accuracy.', fix: 'Keep boosted trees shallow (3–6) and control capacity with η + early stopping.' },
    ],
    variants: [
      { name: 'XGBoost', upgrade: 'Adds 2nd-order Hessian curvature + L1/L2 leaf regularization γ, λ for sharper, safer steps.' },
      { name: 'LightGBM', upgrade: 'Histogram binning + leaf-wise growth—dramatically faster on million-row tables.' },
      { name: 'CatBoost', upgrade: 'Oblivious symmetric trees + native ordered encoding for categorical text columns.' },
      { name: 'Random Forest (Contrast)', upgrade: 'Parallel independent trees averaged together to slash variance (no residual chaining).' },
    ],
    masteryChecklist: [
      'What exact target does tree #2 try to predict in Gradient Boosting?',
      'Why is Random Forest parallel while Gradient Boosting is strictly sequential?',
      'Why does shrinking each tree by η = 0.1 usually beat η = 1.0 on unseen data?',
    ],
  },
  svm: {
    pipelinePhases: [
      { phase: '1. Scale & Encode', stage: 'Encode labels −1 / +1', whatHappens: 'Standardize all features so margins treat every axis equally, and encode the two classes symmetrically as yᵢ ∈ {−1, +1}.', formulaNote: 'yᵢ ∈ {−1, +1}', whatChanges: 'Makes geometric margin checks cleanly signed.' },
      { phase: '2. Define Hyperplane', stage: 'Center line + ±1 rails', whatHappens: 'Set decision line w·x + b = 0 plus two parallel street edges at w·x + b = +1 and −1.', formulaNote: 'margin width = 2 / ‖w‖', whatChanges: 'Smaller weights ‖w‖ physically widen the safety street!' },
      { phase: '3. Check Functional Margin', stage: 'Find edge & trespassers', whatHappens: 'Evaluate mᵢ = yᵢ(w·xᵢ + b). Points with mᵢ ≥ 1 sit safely outside; mᵢ ∈ [0,1) sit inside the street; mᵢ < 0 are wrong.', formulaNote: 'mᵢ = yᵢ(w·xᵢ + b)', whatChanges: 'Highlights the exact Support Vectors holding up the street.' },
      { phase: '4. Balance Objective', stage: 'Wide street vs hinge errors', whatHappens: 'Minimize ½‖w‖² (make street wide) plus C × ∑max(0, 1 − mᵢ) (penalize violations inside or across the street).', formulaNote: 'min ½‖w‖² + C∑max(0, 1−mᵢ)', whatChanges: 'Controls the soft-margin tradeoff with one knob C.' },
      { phase: '5. Solve Convex Optimum', stage: 'Support vectors lock line', whatHappens: 'Move w, b via subgradient descent / QP dual solver. Distant safe points exert ZERO pull once safely beyond ±1.', formulaNote: 'αᵢ = 0 for all non-SV dots', whatChanges: 'Unique globally optimal max-margin boundary.' },
      { phase: '6. Optional Kernel Lift', stage: 'Bend curves with RBF', whatHappens: 'Replace dot product xᵢ·xⱼ with kernel K(xᵢ, xⱼ) = exp(−γ‖xᵢ−xⱼ‖²) to draw smooth curved boundaries without extra columns.', formulaNote: 'K(x, x′) = e^(−γ‖x−x′‖²)', whatChanges: 'Turns concentric rings and spirals cleanly separable.' },
    ],
    hyperparameters: [
      { name: 'Penalty (C)', defaultHint: '0.1–10', tooLow: 'Soft wide street ignoring many violations (underfit risk).', tooHigh: 'Hard narrow street chasing single noisy outliers (overfit risk).' },
      { name: 'RBF gamma (γ)', defaultHint: 'scale (1 / (d·var))', tooLow: 'Overly smooth nearly linear boundary.', tooHigh: 'Tiny tight islands wrapped around every training point.' },
    ],
    failureModes: [
      { trap: 'Unscaled data', symptom: 'Margin street squashes flat along the big-number column.', fix: 'Always standardize features first.' },
      { trap: 'No calibrated probabilities', symptom: 'Raw signed distance ≠ true % chance.', fix: 'Apply Platt scaling / sigmoid calibration when you need percentages.' },
      { trap: 'Slow on 100k+ rows', symptom: 'Kernel matrix size grows as n².', fix: 'Use LinearSVC, SGD hinge, or switch to boosting / neural nets.' },
    ],
    variants: [
      { name: 'Linear SVM (LinearSVC)', upgrade: 'Scales linearly to huge sparse text vectors.' },
      { name: 'RBF Kernel SVM', upgrade: 'Smooth flexible curves on small-to-medium complex tables.' },
      { name: 'SVR (Regression)', upgrade: 'Flips margin into an ε-insensitive tube for predicting numbers.' },
    ],
    masteryChecklist: [
      'Why does minimizing ½‖w‖² physically maximize the width 2/‖w‖ of the separating street?',
      'Which points in the dataset actually determine where the final SVM line sits?',
      'What changes visually when you turn penalty C from 0.2 up to 10?',
    ],
  },
  'naive-bayes': {
    pipelinePhases: [
      { phase: '1. Class Priors', stage: 'Count base rates', whatHappens: 'Measure what fraction of training rows belong to each class before checking any features.', formulaNote: 'P(c) = n_c / n', whatChanges: 'Sets starting odds favoring common classes.' },
      { phase: '2. Fit Per-Clue Stats', stage: 'Independent bell or counts', whatHappens: 'For numeric features, record mean μ and variance σ² separately per class and per column (zero cross-column covariance!).', formulaNote: 'μ_{c,j}, σ²_{c,j}', whatChanges: 'Draws axis-aligned 1D Gaussian curves along every axis.' },
      { phase: '3. Laplace Smoothing', stage: 'Block zero wipeouts', whatHappens: 'Add small smoothing (+ε variance or +α word pseudocount) so one unseen word never multiplies the whole score by 0.', formulaNote: '(count+α)/(N+αV)', whatChanges: 'Keeps probabilities finite on unfamiliar test inputs.' },
      { phase: '4. Score Likelihoods', stage: 'Read clue height per class', whatHappens: 'Evaluate each clue independently under every class bell curve and multiply—or add logs to prevent float underflow!', formulaNote: 'log P(c) + ∑log P(xⱼ|c)', whatChanges: 'Gives raw unnormalized evidence strength per class.' },
      { phase: '5. Normalize Posterior', stage: 'Apply Bayes denominator', whatHappens: 'Divide each class score by the sum across all classes (log-sum-exp in log space) so percentages cleanly total 100%.', formulaNote: 'P(c|x) = raw_c / ∑raw_k', whatChanges: 'Outputs instant classification and confidence.' },
    ],
    hyperparameters: [
      { name: 'Smoothing (α / var_smooth)', defaultHint: 'α = 1.0 (text), 1e-9 (Gaussian)', tooLow: 'Single rare clue crashes posterior to 0% or 100%.', tooHigh: 'Washes out genuine word differences toward uniform prior.' },
      { name: 'Prior override', defaultHint: 'Empirical class rates', tooLow: 'Ignores real base-rate prevalence.', tooHigh: 'Extreme prior overwhelms moderate feature evidence.' },
    ],
    failureModes: [
      { trap: 'Double-counted correlated clues', symptom: 'Confidence shows 99.99% when real odds are ~75%.', fix: 'Treat Naive Bayes ranking as useful, but calibrate odds or use Logistic Regression.' },
      { trap: 'Float underflow on long text', symptom: 'Multiplying 500 tiny word odds equals 0.0000 in 64-bit math.', fix: 'Always compute sums in log-probability space!' },
    ],
    variants: [
      { name: 'Multinomial NB', upgrade: 'Classic fast baseline for spam filtering & bag-of-words counts.' },
      { name: 'Complement NB', upgrade: 'Corrects severe class imbalance in text categorization.' },
      { name: 'Bernoulli NB', upgrade: 'Tracks word presence (yes/no) instead of frequency count.' },
    ],
    masteryChecklist: [
      'What exact assumption makes Naive Bayes "naive", and why does it still work surprisingly well?',
      'Why do real implementations add log-probabilities instead of multiplying raw probabilities?',
      'How does Laplace smoothing protect against an unseen word at test time?',
    ],
  },
  kmeans: {
    pipelinePhases: [
      { phase: '1. Scale & Choose K', stage: 'Pick cluster count K', whatHappens: 'Scale features so distances are fair across columns, then pick how many groups K to search for (checked later with Elbow curve).', formulaNote: 'choose K ∈ {2, 3, …}', whatChanges: 'Fixes the number of moving diamond centroids.' },
      { phase: '2. Seed Centroids', stage: 'Place starting diamonds', whatHappens: 'Drop K starting centers (random or smart K-Means++ picking far-apart seeds so they do not clump together).', formulaNote: 'μ₁⁰, …, μ_K⁰', whatChanges: 'Defines initial Voronoi territories across the map.' },
      { phase: '3. Assign Step', stage: 'Join nearest diamond', whatHappens: 'Measure squared Euclidean distance from every point to all K centroids and assign each dot to its single closest team.', formulaNote: 'cᵢ = argmin_k ‖xᵢ − μ_k‖²', whatChanges: 'Freezes centroids while updating dot memberships.' },
      { phase: '4. Update Step', stage: 'Move diamond to mean', whatHappens: 'Freeze dot teams and relocate each centroid straight to the average (x, y) center of all points currently assigned to it.', formulaNote: 'μ_k = mean(xᵢ : cᵢ = k)', whatChanges: 'Guaranteed to lower or maintain total Inertia every round!' },
      { phase: '5. Convergence Check', stage: 'Stop when Δ = 0', whatHappens: 'Repeat Assign → Update until zero points switch groups and centroids stop drifting.', formulaNote: 'Δ Inertia ≈ 0', whatChanges: 'Settles into a local minimum partition.' },
      { phase: '6. Multi-Start & Elbow', stage: 'Pick best seed run', whatHappens: 'Re-run 10+ times with different seeds keeping the lowest final Inertia, and compare K = 1..5 on the Elbow Curve.', formulaNote: 'best = min over restarts', whatChanges: 'Avoids unlucky starting traps and picks sensible K.' },
    ],
    hyperparameters: [
      { name: 'Clusters (K)', defaultHint: 'Elbow / Silhouette optimum', tooLow: 'Merges clearly separate natural groups.', tooHigh: 'Splits single real clusters into arbitrary slices.' },
      { name: 'Init strategy', defaultHint: 'K-Means++ (10+ restarts)', tooLow: 'Plain random seeds risk dead empty clusters or awkward splits.', tooHigh: 'Slightly slower init, dramatically better reliability.' },
    ],
    failureModes: [
      { trap: 'Bad initial seeds', symptom: 'One diamond grabs two blobs while two diamonds split one blob.', fix: 'Use K-Means++ seeding and n_init ≥ 10 restarts.' },
      { trap: 'Crescents, rings, or uneven sizes', symptom: 'Chops moons right down the middle.', fix: 'Use DBSCAN (density) or Gaussian Mixture Models (elliptical blobs).' },
      { trap: 'Extreme outliers', symptom: 'Mean gets pulled off-center into empty space.', fix: 'Use K-Medoids or filter anomalies before clustering.' },
    ],
    variants: [
      { name: 'K-Means++', upgrade: 'Smart probabilistic farthest-seed initialization—now default everywhere.' },
      { name: 'Mini-Batch K-Means', upgrade: 'Updates centroids from tiny random batches to cluster millions of rows fast.' },
      { name: 'GMM (EM)', upgrade: 'Soft probabilistic elliptical clusters instead of hard circular Voronoi cuts.' },
    ],
    masteryChecklist: [
      'Why does Inertia strictly decrease (or stay flat) on every Assign and Update step?',
      'Why should you run K-Means multiple times with different seeds?',
      'What shape of data completely defeats K-Means even with perfect seeds?',
    ],
  },
  pca: {
    pipelinePhases: [
      { phase: '1. Center & Scale', stage: 'Shift cloud mean to (0,0)', whatHappens: 'Subtract each column mean (and usually divide by std so huge units do not steal PC1 automatically).', formulaNote: 'X_c = (X − μ) / σ', whatChanges: 'Centers the coordinate frame right on the cloud balance point.' },
      { phase: '2. Covariance Matrix', stage: 'Measure how axes move together', whatHappens: 'Compute pairwise variance and correlation matrix Σ = (1/n)X_cᵀX_c summarizing cloud tilt and stretch.', formulaNote: 'Σ = [[sₓₓ, sₓᵧ], [sₓᵧ, sᵧᵧ]]', whatChanges: 'Turns the full scatter cloud into a compact d×d matrix.' },
      { phase: '3. Eigendecomposition', stage: 'Find principal axes (PC1, PC2…)', whatHappens: 'Solve Σv = λv (or SVD of X_c). Each eigenvector v is a perpendicular direction; eigenvalue λ equals variance along it.', formulaNote: 'Σvᵢ = λᵢvᵢ, λ₁ ≥ λ₂ ≥ …', whatChanges: 'Automatically discovers the exact max-variance rotation.' },
      { phase: '4. Rank via Scree Plot', stage: 'Keep top k directions', whatHappens: 'Sort eigenvalues largest-to-smallest and keep top k axes until cumulative kept variance reaches your target (e.g., 95%).', formulaNote: 'kept = (∑_{i≤k} λᵢ) / ∑λ', whatChanges: 'Trades tiny noisy wiggle room for huge storage savings.' },
      { phase: '5. Project to kD', stage: 'Drop perpendicular errors', whatHappens: 'Multiply centered data by the top k eigenvectors: z = X_c·W_k. Every dropped component adds up to exact reconstruction MSE.', formulaNote: 'Kept + Lost = Total Variance', whatChanges: 'Compresses 2D → 1D (or 1,000D → 50D) coordinates.' },
      { phase: '6. Reconstruct / Inspect', stage: 'Check lost detail', whatHappens: 'Reconstruct x̂ = μ + z·W_kᵀ to verify what information stayed intact versus what perpendicular detail vanished.', formulaNote: 'MSE_rec = ∑ dropped λᵢ', whatChanges: 'Verifies compression quality objectively.' },
    ],
    hyperparameters: [
      { name: 'Components kept (k)', defaultHint: '90–99% explained variance', tooLow: 'Crushes genuine structure together into flat overlap.', tooHigh: 'Keeps noisy tiny dimensions with little compression benefit.' },
      { name: 'Standardize before PCA?', defaultHint: 'Yes when units differ', tooLow: 'A column in dollars drowns out percentages completely.', tooHigh: 'Only skip when all columns already share exact physical units.' },
    ],
    failureModes: [
      { trap: 'Curved manifolds (Swiss roll)', symptom: 'Straight plane smashes folded layers right on top of each other.', fix: 'Use nonlinear UMAP, t-SNE (visualization), or Autoencoders.' },
      { trap: 'Assuming high variance = high label usefulness', symptom: 'PC1 drops a tiny column that actually predicted the target!', fix: 'Remember PCA is unsupervised—check supervised feature importance or PLS.' },
    ],
    variants: [
      { name: 'Truncated SVD', upgrade: 'Runs straight on sparse matrices without centering (ideal for text TF-IDF).' },
      { name: 'LoRA (Modern LLM link)', upgrade: 'Low-rank matrix updates ΔW = B·A exploit the exact same low-dimensional bottleneck idea.' },
      { name: 'UMAP / t-SNE', upgrade: 'Nonlinear neighbor-preserving 2D maps for complex embeddings.' },
    ],
    masteryChecklist: [
      'What exact geometric rule links eigenvectors (v₁, v₂) together?',
      'Why does minimizing perpendicular drop-line error equal maximizing kept variance along the line?',
      'How do eigenvalues λ₁ and λ₂ relate to Total Variance?',
    ],
  },
  'neural-net': {
    pipelinePhases: [
      { phase: '1. Architecture & Init', stage: 'Wire layers + break symmetry', whatHappens: 'Choose layer widths and activations (ReLU/GELU/Tanh/Sigmoid). Initialize weights randomly (He/Xavier) so neurons learn different features.', formulaNote: '1 → 2 hidden → 1 (7 params)', whatChanges: 'Creates a flexible piecewise-bent function family.' },
      { phase: '2. Forward Hidden Pass', stage: 'Multiply, shift, bend', whatHappens: 'Each hidden neuron computes weighted sum z = wx + b, then passes through activation h = σ(z). Without nonlinear bends, stacked layers collapse flat!', formulaNote: 'zⱼ = wⱼx + bⱼ, hⱼ = act(zⱼ)', whatChanges: 'Produces hidden feature activations ready to combine.' },
      { phase: '3. Forward Output & Loss', stage: 'Score prediction mistake', whatHappens: 'Combine hidden activations linearly into ŷ, then measure Loss = ½(ŷ − y)² comparing guess against true target.', formulaNote: 'L = ½(ŷ − y)²', whatChanges: 'Gives one scalar number measuring total wrongness.' },
      { phase: '4. Output Gradients', stage: 'Blame final weights', whatHappens: 'Compute ∂L/∂ŷ = ŷ − y, then multiply by each hidden output hⱼ to immediately learn ∂L/∂vⱼ and ∂L/∂b_out.', formulaNote: '∂L/∂vⱼ = (ŷ − y)·hⱼ', whatChanges: 'Tells output weights how hard to pull up or down.' },
      { phase: '5. Chain Rule Backprop', stage: 'Push blame backward', whatHappens: 'Multiply incoming error by output weight vⱼ AND local activation derivative act′(zⱼ), then by input x. One sweep updates ALL weights!', formulaNote: '∂L/∂wⱼ = (ŷ−y)·vⱼ·act′(zⱼ)·x', whatChanges: 'Assigns exact credit/blame to every hidden knob.' },
      { phase: '6. Optimizer Update', stage: 'Step downhill (SGD / Adam)', whatHappens: 'Subtract η × gradient from every weight simultaneously. Repeat across mini-batches and epochs; real DL adds momentum & adaptive scaling (AdamW).', formulaNote: 'θ ← θ − η·∇L(θ)', whatChanges: 'Gradually bends the predicted curve right onto the data!' },
    ],
    hyperparameters: [
      { name: 'Activation function', defaultHint: 'ReLU / GELU (hidden layers)', tooLow: 'Sigmoid/Tanh saturate in tails causing vanishing gradients.', tooHigh: 'Plain ReLU can get stuck "dead" at 0 forever if z stays negative.' },
      { name: 'Learning rate (η)', defaultHint: '0.01–0.05 (tiny lab), 1e-4–3e-4 (AdamW)', tooLow: 'Painfully slow loss reduction.', tooHigh: 'Loss spikes wildly or weights blow up to NaN.' },
      { name: 'Width & Depth', defaultHint: 'Match data complexity', tooLow: 'Cannot bend sharply enough for complex curves.', tooHigh: 'Overfits small datasets unless regularized with dropout/weight decay.' },
    ],
    failureModes: [
      { trap: 'Dead ReLU neuron', symptom: 'Neuron gate reads OFF (h=0, ∂=0) and never recovers.', fix: 'Lower learning rate, use He init, or switch to LeakyReLU / GELU.' },
      { trap: 'Vanishing Sigmoid gradient', symptom: 'Early layer weights barely move even when output error is huge!', fix: 'Switch to ReLU/GELU, add LayerNorm/BatchNorm, and use residual skip connections.' },
      { trap: 'Zero initialization symmetry', symptom: 'Every hidden neuron computes identical gradients forever.', fix: 'Always initialize weights with small random variance.' },
    ],
    variants: [
      { name: 'AdamW Optimizer', upgrade: 'Tracks per-weight momentum + RMS scale + decoupled weight decay (default for LLMs).' },
      { name: 'ResNet Skip Connections', upgrade: 'Adds x + F(x) so gradients flow cleanly through 100+ layers.' },
      { name: 'CNN / RNN / Transformer', upgrade: 'Specialized layer wiring patterns for images, audio, and sequences.' },
    ],
    masteryChecklist: [
      'Why would stacking 50 linear layers with NO ReLU/Tanh still behave like a single straight line?',
      'In this lab, what happens to ∂L/∂w₂ the moment neuron 2’s z₂ drops below zero under ReLU?',
      'Why does Sigmoid shrink backward gradients compared to ReLU when z is large positive or negative?',
    ],
  },
  transformer: {
    pipelinePhases: [
      { phase: '1. Tokenize', stage: 'Text → dictionary IDs', whatHappens: 'Split raw text into sub-word tokens (e.g., "The", "cat", "sat", "on", "it") and look up each token’s integer vocabulary ID.', formulaNote: 'text → [id₁, id₂, …, id_T]', whatChanges: 'Converts human words into numeric indices.' },
      { phase: '2. Embed + Pos', stage: 'Lookup vector + order wave', whatHappens: 'Fetch each token’s dense meaning vector E[id] and ADD a sinusoidal (or RoPE) positional stamp so word order is preserved in parallel.', formulaNote: 'X = E + PE   shape [T × d]', whatChanges: 'Every word now carries BOTH meaning AND seat position.' },
      { phase: '3. Q, K, V Projections', stage: 'Split into 3 roles per head', whatHappens: 'Multiply X by three learned matrices W_Q, W_K, W_V creating what each word asks for (Q), advertises (K), and shares (V).', formulaNote: 'Q=XW_Q, K=XW_K, V=XW_V', whatChanges: 'Turns one token vector into targeted lookup vectors.' },
      { phase: '4. Scaled Attention', stage: 'Score, scale, mask, softmax', whatHappens: 'Score all word pairs via QKᵀ, divide by √d_k to avoid clipping, mask future words to −∞ (causal), and softmax each row to 100%.', formulaNote: 'softmax(QKᵀ/√dₖ + M)·V', whatChanges: 'Every word blends context straight from earlier relevant words!' },
      { phase: '5. Multi-Head Mix', stage: 'Parallel syntax & meaning', whatHappens: 'Run multiple heads side by side (e.g., Head 1 tracks local order, Head 2 links nouns/pronouns), concatenate, and project via W_O.', formulaNote: 'Concat(H₁,…,Hₕ) · W_O', whatChanges: 'Captures several different linguistic relationships at once.' },
      { phase: '6. Add & LayerNorm', stage: 'Residual stream stability', whatHappens: 'Add original input X straight onto attention output (skip highway), then normalize each token vector to mean 0 and std 1.', formulaNote: 'LN(X + Attn(X))', whatChanges: 'Preserves original identity while preventing exploding activations.' },
      { phase: '7. Feed-Forward MLP', stage: 'Process each token deeply', whatHappens: 'Expand each token vector wider (d → 4d), apply smooth GELU nonlinearity, contract back (4d → d), then Add & LayerNorm again.', formulaNote: 'LN(Z + W₂·GELU(W₁Z+b₁))', whatChanges: 'Stores factual knowledge and refines each token independently.' },
      { phase: '8. Logits, Loss & Step', stage: 'Predict next word & train', whatHappens: 'Project final token vector onto vocabulary logits, apply softmax with temperature T, score Cross-Entropy −log P(target), and backprop!', formulaNote: 'L = −log softmax(h·W_U)[y]', whatChanges: 'Turns internal representations straight into next-token predictions.' },
    ],
    hyperparameters: [
      { name: 'Temperature (T)', defaultHint: '0.0 (greedy) to 1.0 (creative)', tooLow: 'Repeats safest predictable phrases robotically.', tooHigh: 'Flattens probabilities toward random incoherent picks.' },
      { name: 'Model width (d_model) & heads', defaultHint: 'd_k = 64–128 per head', tooLow: 'Too narrow to hold rich grammar + world facts simultaneously.', tooHigh: 'Explodes memory and FLOPs quadratically.' },
      { name: 'Context length (T)', defaultHint: '2k–128k+ tokens', tooLow: 'Forgets earlier paragraphs quickly.', tooHigh: 'Attention T×T matrix & KV-cache consume huge GPU VRAM.' },
    ],
    failureModes: [
      { trap: 'Forgetting √dₖ scaling', symptom: 'Attention weights snap to hard 0/1 spikes; gradients vanish immediately.', fix: 'Always divide QKᵀ by √dₖ before masking and softmax.' },
      { trap: 'Missing causal mask during decoding', symptom: 'Training accuracy hits 100% by cheating off the next word, then fails live!', fix: 'Fill all future cells (j > i) with −∞ before softmax in decoder-only LLMs.' },
      { trap: 'Quadratic O(T²) cost', symptom: 'Doubling prompt length quadruples attention compute.', fix: 'Use FlashAttention tiling, KV caching, and Grouped-Query Attention (GQA).' },
    ],
    variants: [
      { name: 'Decoder-Only (GPT / Gemini)', upgrade: 'Causal masked stack trained end-to-end on next-token prediction.' },
      { name: 'RoPE + RMSNorm + SwiGLU', upgrade: 'Modern frontier upgrades replacing sine/cos PE, full LayerNorm, and GELU.' },
      { name: 'GQA & KV Cache', upgrade: 'Shares Key/Value heads across Queries to cut inference memory dramatically.' },
      { name: 'Mixture of Experts (MoE)', upgrade: 'Routes each token to only 2 of many FFN experts for huge scale at low cost.' },
    ],
    masteryChecklist: [
      'Why does a Transformer need Positional Encoding when an RNN did not?',
      'What happens inside the attention matrix when Causal Mask is turned ON vs OFF?',
      'What is the distinct job of Self-Attention versus the Feed-Forward MLP block?',
      'Why does dividing QKᵀ by √dₖ keep training healthy?',
    ],
  },
};
