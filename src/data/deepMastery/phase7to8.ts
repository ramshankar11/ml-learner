import type { DeepMasterySpec } from './types';

/**
 * First-principles deep mastery guides for Lessons 41–56
 * (Phase 7: Classical ML & Optimization, Phase 8: Core Neural Learning Primitives).
 */
export const DEEP_MASTERY_P7_P8: Record<number, DeepMasterySpec> = {
  41: {
    lessonId: 41,
    formulaQuestion:
      'Why do we need THREE separate splits (Train, Validation, Test) instead of just splitting into Train and Test?',
    formulaPieces: [
      {
        symbol: 'Train set (~70–80%)',
        whyItIsHere:
          'The textbook the model studies from—used directly to adjust weights w and b by minimizing loss.',
        ifRemoved:
          'The model has zero examples to learn patterns from.',
      },
      {
        symbol: 'Validation set (~10–15%)',
        whyItIsHere:
          'The practice quiz you use to pick model choices (learning rate, depth, dropout, early stopping) without touching the final exam.',
        ifRemoved:
          'If you tune hyperparameters on the Test set 50 times, you secretly overfit to the Test set by selection bias!',
      },
      {
        symbol: 'Test set (locked vault)',
        whyItIsHere:
          'The sealed final exam opened ONCE at the very end to report an honest estimate of real-world performance on brand-new data.',
        ifRemoved:
          'You never know whether your model actually generalizes or just memorized quirks.',
      },
      {
        symbol: 'fit() on train ONLY',
        whyItIsHere:
          'Prevents data leakage: scalers (mean/std), imputers, PCA, and target stats must never peek at validation or test rows.',
        ifRemoved:
          'A model leaking future timestamps or global test stats scores 99% in your notebook and fails miserably on day 1 in production.',
      },
    ],
    workedExampleTitle: 'How one innocent line of scaling leaks the future into your exam',
    workedSteps: [
      'Suppose you want to predict tomorrow’s stock price from the last 10 days (time-series data).',
      'Mistake 1 (random split): shuffling days puts Tuesday in Train and Monday in Test—your model peeks at Tuesday to guess Monday!',
      'Mistake 2 (leaky scaler): computing mean and std across ALL rows before splitting lets a wild future spike affect your training normalization.',
      'Fix: split chronologically (Jan–Sep Train, Oct Val, Nov–Dec Test), compute mean/std on Jan–Sep ONLY, then apply those exact frozen numbers to Oct and Nov–Dec.',
    ],
    sayOutLoud:
      'Train is the textbook for fitting weights, Validation is the practice quiz for choosing model settings, and Test is the locked final exam opened once for an honest score. Data leakage happens whenever any clue from the future or the test set sneaks into training—including computing normalization averages before splitting.',
    misconception: {
      myth: 'If my train score and test score are both 99%, my model is guaranteed to be brilliant.',
      truth:
        'A suspiciously high 99% score is the #1 symptom of data leakage (like an ID column, duplicate row, or post-outcome field accidentally sitting in X).',
    },
    modernAIBridge:
      'Frontier LLM labs run aggressive decontamination (n-gram & embedding deduplication) so public math and coding benchmarks do not accidentally leak into trillion-token web pre-training corpora.',
  },

  42: {
    lessonId: 42,
    formulaQuestion:
      'Why does Linear Regression minimize squared residuals ∑(yᵢ − ŷᵢ)², and what does R² = 0.75 literally tell you?',
    formulaPieces: [
      {
        symbol: 'ŷ = w·x + b',
        whyItIsHere:
          'Draws the simplest possible straight-line rule: starting height b (intercept) plus slope w per unit of x.',
        ifRemoved:
          'Drop b and every line is forcibly chained to (0, 0), ruining predictions for data shifted away from zero.',
      },
      {
        symbol: '(yᵢ − ŷᵢ)²',
        whyItIsHere:
          'Squaring removes sign cancellation. With independent design columns the least-squares minimum is unique. Duplicated columns can give many equally good weights.',
        ifRemoved:
          'Without squaring, a +10 miss and −10 miss cancel to 0—claiming a terrible flat line has zero total error.',
      },
      {
        symbol: 'w* = (XᵀX)⁻¹ Xᵀy',
        whyItIsHere:
          'For a full-column-rank design X, setting the gradient to zero gives XᵀXw=Xᵀy. Only then can we invert XᵀX this way. Include a column of ones for the intercept.',
        ifRemoved:
          'Without solving (or running gradient descent), you would have to guess slopes by hand.',
      },
      {
        symbol: 'R² = 1 − SS_res / SS_tot',
        whyItIsHere:
          'Compares your line’s error (SS_res) against the dumbest possible baseline: always guessing the flat mean ȳ (SS_tot). R² = 0.75 means your model eliminated 75% of baseline variance!',
        ifRemoved:
          'Raw MSE depends on units (is MSE = 500 great or awful?), whereas R² puts fit quality on a universal scale up to 1.0.',
      },
    ],
    workedExampleTitle: 'Fitting 3 points and computing R² in your head',
    workedSteps: [
      'Data: (x=1, y=2), (x=2, y=4), (x=3, y=5). Mean of y is ȳ = (2+4+5)/3 = 3.67.',
      'Dumb baseline (always guess ȳ = 3.67): squared misses SS_tot = (2−3.67)² + (4−3.67)² + (5−3.67)² = 2.78 + 0.11 + 1.78 = 4.67.',
      'Best line ŷ = 1.5x + 0.67 predicts: [2.17, 3.67, 5.17].',
      'Model squared misses SS_res = (2−2.17)² + (4−3.67)² + (5−5.17)² = 0.03 + 0.11 + 0.03 = 0.17.',
      'R² = 1 − (0.17 / 4.67) = 1 − 0.036 = 0.964! The line explains 96.4% of the variation in y.',
    ],
    sayOutLoud:
      'Linear regression drops a straight line through data by minimizing the sum of squared vertical gaps, which gives a convex loss. The predictions on the training rows can be unique even when the weights are not. R² compares those squared gaps against always guessing the plain average—telling you what percentage of the wobble your line explained.',
    misconception: {
      myth: 'High R² (like 0.95) always proves a straight line is the right model.',
      truth:
        'A curved dataset can still score R² = 0.95 with a line while systematically missing the ends! Always check the residual plot (y − ŷ vs x)—it should look like random static, not a U-shape.',
    },
    modernAIBridge:
      'Every single neuron’s core computation z = W·x + b is multi-dimensional linear regression; linear probes inside interpretability research use simple linear regression on LLM hidden states to discover what concepts a model secretly represents!',
  },

  43: {
    lessonId: 43,
    formulaQuestion:
      'Why does Logistic Regression have the word “regression” in its name when it’s actually a classifier?',
    formulaPieces: [
      {
        symbol: 'z = w·x + b',
        whyItIsHere:
          'First computes a straight-line linear score (log-odds / logit!) ranging freely from −∞ to +∞—that is the “regression” part inside.',
        ifRemoved:
          'You would have no weighted feature combination driving the yes/no decision.',
      },
      {
        symbol: 'σ(z) = 1 / (1 + e⁻ᶻ)',
        whyItIsHere:
          'Bends that unbounded score smoothly into an S-curve strictly between 0 and 1 so the output behaves like an honest probability.',
        ifRemoved:
          'Using raw linear regression for yes/no labels predicts impossible numbers like −0.4 or +1.8 and swings wildly when one easy outlier sits far out.',
      },
      {
        symbol: 'BCE loss −[y ln p + (1−y) ln(1−p)]',
        whyItIsHere:
          'Binary Cross-Entropy! If true label y = 1, only −ln(p) survives; if y = 0, only −ln(1−p) survives. Gives a convex single bowl AND clean gradient (p − y)·x!',
        ifRemoved:
          'Pairing sigmoid with squared error (MSE) creates a bumpy non-convex landscape with flat plateaus where gradient descent stalls.',
      },
      {
        symbol: 'decision threshold (e.g. 0.5)',
        whyItIsHere:
          'Converts the soft probability into a hard Yes/No action—and lets you raise it (e.g. 0.8) to avoid false alarms or lower it (0.2) to never miss dangerous cases.',
        ifRemoved:
          'Hard-coding 0.5 ignores real-world asymmetric costs (missing cancer vs ordering one extra blood test!).',
      },
    ],
    workedExampleTitle: 'How sigmoid turns a linear score into a probability and clean gradient',
    workedSteps: [
      'Suppose spam filter computes z = +2.0 for an email containing “FREE WINNER”.',
      'Sigmoid converts z = +2.0 → p = 1 / (1 + e⁻²) = 1 / 1.135 = 0.88 (88% spam probability).',
      'If the email really IS spam (y = 1): loss = −ln(0.88) = 0.13 (tiny!). Gradient factor = p − y = 0.88 − 1.0 = −0.12 (tiny gentle nudge upward).',
      'If the email was actually from your boss (y = 0): loss = −ln(0.12) = 2.12 (HUGE penalty!). Gradient factor = p − y = 0.88 − 0 = +0.88 (strong push downward!).',
    ],
    sayOutLoud:
      'Logistic regression runs a straight-line score inside an S-curve (sigmoid) to output clean 0-to-1 probabilities instead of impossible percentages. It trains with binary cross-entropy loss so confident mistakes get hammered while the gradient stays cleanly proportional to (prediction − truth).',
    misconception: {
      myth: 'Logistic regression is a weaker linear model that only guesses 0 or 1.',
      truth:
        'It outputs calibrated continuous probabilities (not just 0/1!), and with good features or embeddings it is often an unbeatable fast baseline in production ML.',
    },
    modernAIBridge:
      'Logistic regression is literally a 1-layer neural network with a sigmoid output; its multi-class twin (Linear + Softmax + Cross-Entropy) sits at the very top of every modern Vision Transformer and LLM.',
  },

  44: {
    lessonId: 44,
    formulaQuestion:
      'Why is total test error equal to Bias² + Variance + Irreducible Noise—and why do they fight each other?',
    formulaPieces: [
      {
        symbol: 'Bias² (underfitting)',
        whyItIsHere:
          'Error from stubborn wrong assumptions—like forcing a straight line onto a curved roller-coaster. Even with infinite data, a rigid model stays systematically off.',
        ifRemoved:
          'You would think making a model super tiny always makes it better, missing that it can become too dumb to capture real patterns.',
      },
      {
        symbol: 'Variance (overfitting)',
        whyItIsHere:
          'Error from extreme sensitivity to which random sample you trained on—like a degree-15 squiggly polynomial that memorizes every speck of noise and swings wildly on new datasets.',
        ifRemoved:
          'You would crank complexity to infinity just because training error drops to 0.00%.',
      },
      {
        symbol: 'Irreducible Noise σ²',
        whyItIsHere:
          'True randomness baked into the universe (e.g., two identical houses selling for slightly different prices). No model—not even an infinite-parameter God model—can beat σ².',
        ifRemoved:
          'Teams waste months chasing 100.0% accuracy on inherently noisy human labels.',
      },
      {
        symbol: 'train vs val gap',
        whyItIsHere:
          'The diagnostic signature: both bad = high bias (underfit). Train great, val awful = high variance (overfit). Both low and tight = sweet spot!',
        ifRemoved:
          'Looking at training error alone always rewards pure memorization.',
      },
    ],
    workedExampleTitle: 'Diagnosing three models on the exact same noisy parabola dataset',
    workedSteps: [
      'Model A (straight line): Train error = 18.0, Val error = 19.2. Both high and close → High Bias (too simple!).',
      'Model B (degree-12 wiggle): Train error = 0.2, Val error = 26.5. Tiny train, massive val gap → High Variance (memorized static!).',
      'Model C (degree-2 parabola): Train error = 3.1, Val error = 3.4. Both low and tight → Right balance (almost hitting irreducible noise ≈ 3.0!).',
      'Playbook fix: High Bias? Add features, bigger model, train longer. High Variance? More data, simpler model, regularization, or dropout.',
    ],
    sayOutLoud:
      'Bias is being stubbornly wrong on average because your model is too simple; variance is wobbling wildly on new data because your model memorized training noise. Good machine learning balances both by watching the gap between training error and validation error.',
    misconception: {
      myth: 'Once a deep neural network has more parameters than training examples, test error must explode forever.',
      truth:
        'Modern deep nets often exhibit “double descent”—after memorizing the training set, making the model even bigger (with smooth regularization and SGD) lets it interpolate smoothly and drop test error again!',
    },
    modernAIBridge:
      'LLMs avoid variance overfitting despite hundreds of billions of parameters thanks to massive diverse training data (often seen only 1–2 epochs!), weight decay, dropout, and implicit smoothness of AdamW.',
  },

  45: {
    lessonId: 45,
    formulaQuestion:
      'Why does L2 (Ridge) shrink weights gently toward zero while L1 (Lasso) snaps weights to EXACTLY 0.00?',
    formulaPieces: [
      {
        symbol: 'λ (lambda strength)',
        whyItIsHere:
          'The dial trading off “fit training data perfectly” versus “keep weights small and calm.” λ = 0 gives zero regularization; huge λ shrinks everything flat.',
        ifRemoved:
          'Without λ controlling penalty strength, you cannot tune how strongly to fight overfitting.',
      },
      {
        symbol: '+ λ ∑ wⱼ² (L2 / Ridge)',
        whyItIsHere:
          'Acts like a smooth rubber band pulling weights toward 0. Its slope is 2λw: huge when w is big (strong pull!), tiny near 0 (never quite snaps w to exact zero).',
        ifRemoved:
          'Without L2, correlated features explode to +1,000,000 and −1,000,000 canceling each other out on training data and blowing up on test data.',
      },
      {
        symbol: '+ λ ∑ |wⱼ| (L1 / Lasso)',
        whyItIsHere:
          'Creates a diamond-shaped constraint with sharp corners sitting right on the axes, AND keeps a constant pull (±λ) all the way down to 0—deleting useless features cleanly to exact 0.0!',
        ifRemoved:
          'If you need sparse feature selection (keeping 12 real drivers out of 500 noisy columns), L2 keeps all 500 tiny and non-zero.',
      },
      {
        symbol: 'weight decay (exclude bias b)',
        whyItIsHere:
          'We shrink slopes w (which control sensitivity/wiggliness), NOT intercept b (which just shifts the average height up or down).',
        ifRemoved:
          'Penalizing bias b artificially drags predictions toward 0 even when average house price is $400,000!',
      },
    ],
    workedExampleTitle: 'Comparing the gradient pull of L2 vs L1 when weight w = 0.05 (nearly useless)',
    workedSteps: [
      'Take penalty strength λ = 1.0 and a tiny weight w = 0.05.',
      'L2 penalty gradient = 2 · λ · w = 2 × 1 × 0.05 = 0.10 (tiny gentle whisper—shrinks slower and slower as w → 0).',
      'L1 penalty gradient = λ · sign(w) = 1.0 × (+1) = 1.00 (still pulling ten times harder than L2 even at w = 0.05!).',
      'Result: L2 makes correlated features share weights nicely (e.g., [0.5, 0.5]); L1 zeroes out redundant features completely (e.g., [1.0, 0.0]).',
    ],
    sayOutLoud:
      'Regularization adds a size tax to the loss so weights cannot grow wild to memorize noise. L2 (Ridge) squares weights like a smooth rubber band that shares blame evenly across features, while L1 (Lasso) uses absolute value whose constant pull and sharp corners snap useless weights cleanly to exact zero.',
    misconception: {
      myth: 'Regularization always makes training loss look better.',
      truth:
        'Regularization deliberately makes training loss slightly worse so validation and test performance improve!',
    },
    modernAIBridge:
      'Almost every frontier LLM trains with AdamW, where the “W” stands for decoupled Weight Decay (clean L2 shrinkage on weights only—never biases or LayerNorm scales) to keep activations smooth and prevent overfitting.',
  },

  46: {
    lessonId: 46,
    formulaQuestion:
      'Why does the update rule w_new = w − η · ∇L have BOTH a minus sign and a learning rate η—and how does Momentum fix zigzagging?',
    formulaPieces: [
      {
        symbol: '− (minus sign)',
        whyItIsHere:
          'Gradient ∇L points straight uphill toward WORSE loss; subtracting it flips the step straight downhill.',
        ifRemoved:
          'Adding +η·∇L climbs straight up the error mountain into Infinity!',
      },
      {
        symbol: 'η (learning rate)',
        whyItIsHere:
          'Sets step size. Too tiny = crawls for weeks and misses deadline. Too huge = vaults clean over the valley floor to the opposite wall and explodes!',
        ifRemoved:
          'Using raw gradient directly (η = 1) explodes instantly on steep curves like L = 10x² (w: 1 → −19 → +361!).',
      },
      {
        symbol: 'v = β·v + ∇L (Momentum)',
        whyItIsHere:
          'Remembers a rolling average of past slopes like a heavy bowling ball! Opposite zigzags across canyon walls cancel out while steady downhill speed accumulates.',
        ifRemoved:
          'Pure gradient descent wastes 90% of its steps bouncing side-to-side inside skinny valleys instead of gliding down the trough.',
      },
      {
        symbol: '1 / √(v̂ + ε) (Adam)',
        whyItIsHere:
          'Divides each weight’s step by its own recent gradient size—shrinking steep-wall bounces and boosting sluggish flat directions automatically!',
        ifRemoved:
          'One global learning rate η cannot work well for both a 100× steep dimension and a 0.01× flat dimension simultaneously.',
      },
    ],
    workedExampleTitle: 'Watching learning rate make or break L(w) = 10·w² starting at w = 1',
    workedSteps: [
      'Gradient is dL/dw = 20·w. Minimum is at w = 0 (loss 0).',
      'Too big (η = 0.2): w₁ = 1 − 0.2×20 = −3. w₂ = −3 − 0.2×(−60) = +9. w₃ = −27! Explodes off the chart!',
      'Exact jump (η = 0.05): w₁ = 1 − 0.05×20 = 0.00! Lands dead-center in one step!',
      'Too tiny (η = 0.005): w₁ = 0.90, w₂ = 0.81, w₃ = 0.729 — steady but super slow. (Good rule: warm up η, then cosine-decay η down!)',
    ],
    sayOutLoud:
      'Gradient descent walks downhill one step at a time by subtracting a scaled fraction (learning rate η) of the local slope. Momentum adds a heavy rolling average so opposing zigzags cancel out, and Adam rescales every single weight’s step size using its own recent slope history.',
    misconception: {
      myth: 'If loss bounces up and down wildly during training, you should immediately add more layers or data.',
      truth:
        'Oscillating or exploding loss (NaN!) is almost always solved first by cutting the learning rate by 3×–10× and adding gradient clipping.',
    },
    modernAIBridge:
      'Modern LLM training combines AdamW + linear learning-rate warmup (so random initial slopes don’t blow up) + cosine decay (gentle landing in the valley) + gradient clipping (capping max arrow length at 1.0).',
  },

  47: {
    lessonId: 47,
    formulaQuestion:
      'Why is taking noisy steps on 32 examples (Mini-Batch SGD) way better than computing the exact gradient on all 1,000,000 examples?',
    formulaPieces: [
      {
        symbol: 'full batch (N = 1M)',
        whyItIsHere:
          'Gives the exact smooth true downhill direction across every single example.',
        ifRemoved:
          'Wait—you often DO want to skip it! Computing 1M forward/backward passes just to take ONE single step wastes massive time and gets stuck easily on sharp valleys.',
      },
      {
        symbol: 'single example (batch = 1)',
        whyItIsHere:
          'Updates instantly after 1 row, though every single step jumps wildly depending on whether that one row is weird.',
        ifRemoved:
          'Also fails to use GPU parallel matrix hardware—leaving 99% of your GPU idle.',
      },
      {
        symbol: 'mini-batch (B = 32..4096)',
        whyItIsHere:
          'Sweet spot! E[batch gradient] = exact true gradient (unbiased!), averages out wild single-row noise by √B, saturates GPU cores, and updates thousands of times per epoch!',
        ifRemoved:
          'Without mini-batches, modern deep learning on billion-row datasets could not run in a human lifetime.',
      },
      {
        symbol: 'shuffle each epoch',
        whyItIsHere:
          'Prevents batches sorted by class (all cats, then all dogs) from yanking the weights violently back and forth.',
        ifRemoved:
          'Unshuffled ordered data breaks the unbiased expectation assumption and slows or ruins convergence.',
      },
    ],
    workedExampleTitle: 'Speed and noise comparison on 10,000 training examples',
    workedSteps: [
      'Full-batch GD: reads all 10,000 rows → takes 1 weight update. After 1 epoch: 1 update total.',
      'Mini-batch SGD (B = 100): reads 100 rows → updates! After 1 epoch: 100 updates! And noise shrinks by √100 = 10× compared to batch=1.',
      'Bonus surprise: slight mini-batch noise acts like natural regularization—jiggling the model out of skinny fragile cracks into wide, flat, generalizing valleys!',
    ],
    sayOutLoud:
      'Mini-batch SGD takes quick steps using a small shuffled handful of data instead of waiting to read the entire dataset for one perfect step. On average those steps still point cleanly downhill, GPUs crunch each batch in parallel, and the small wiggle even helps escape saddle points and brittle minima.',
    misconception: {
      myth: 'Mini-batch gradient noise is purely a bad side effect we wish we could always turn down to zero.',
      truth:
        'Extremely huge batch sizes often generalize slightly worse unless learning rate and regularization are carefully retuned—moderate batch noise helps find flatter valleys.',
    },
    modernAIBridge:
      'When LLM clusters lack enough memory for a giant batch of 4 million tokens at once, they use Gradient Accumulation: run 16 smaller micro-batches, sum their gradients cleanly, and call optimizer.step() once!',
  },

  48: {
    lessonId: 48,
    formulaQuestion:
      'Why can a 99%-accurate fraud detector still be completely useless—and how do Precision, Recall, and ROC/AUC catch it?',
    formulaPieces: [
      {
        symbol: 'Precision = TP / (TP + FP)',
        whyItIsHere:
          'Asks: “Of all the times my model yelled ALARM, how often was it actually right?” (Protects users from annoying false alarms like blocking real credit cards!).',
        ifRemoved:
          'A paranoid model that flags everyone catches 100% of fraud yet destroys user trust with endless false blocks.',
      },
      {
        symbol: 'Recall = TP / (TP + FN)',
        whyItIsHere:
          'Asks: “Of all the REAL frauds that actually existed, how many did my model catch?” (Protects against dangerous misses like undetected cancer!).',
        ifRemoved:
          'A timid model that flags only 1 super-obvious case gets 100% precision while missing 99% of real danger.',
      },
      {
        symbol: 'F1 = 2·P·R / (P + R)',
        whyItIsHere:
          'Harmonic mean (NOT plain average!)—punishes extreme imbalance. Precision = 1.0 and Recall = 0.0 gives plain average 0.50, yet F1 = 0.00!',
        ifRemoved:
          'Plain arithmetic averaging lets a useless extreme score look deceptively decent.',
      },
      {
        symbol: 'ROC / AUC (0.5 to 1.0)',
        whyItIsHere:
          'Tests every possible threshold at once. AUC literally equals the chance a random true positive gets ranked higher than a random true negative! (0.5 = coin flip, 1.0 = perfect!).',
        ifRemoved:
          'Judging at one fixed threshold (0.5) hides whether a model ranks examples brilliantly and simply needs a threshold shift.',
      },
    ],
    workedExampleTitle: 'Exposing a lazy “always predict healthy” 99% accurate model',
    workedSteps: [
      'Dataset: 1,000 patients — 10 truly sick, 990 healthy (1% rare disease).',
      'Lazy model predicts “Healthy” for every single person.',
      'Accuracy = 990 / 1,000 = 99.0%! Looks amazing on a slide deck!',
      'Recall = TP / (TP + FN) = 0 / (0 + 10) = 0.0%! It killed every single sick patient!',
      'Precision = 0 / 0 (undefined / 0). For rare events, always check Recall, Precision, F1, and PR-AUC (Precision-Recall curve)!',
    ],
    sayOutLoud:
      'Raw accuracy hides total failure whenever one class is rare, because predicting the common label all the time looks impressive. Precision checks how trustworthy your positive alarms are, Recall checks how many real positives you caught, and ROC-AUC measures ranking quality across every possible threshold at once.',
    misconception: {
      myth: 'High ROC-AUC automatically means your model’s Precision is great at your production threshold.',
      truth:
        'When positives are super rare (0.1% fraud), a tiny 1% false-positive rate still swamps real positives 10-to-1! Use a Precision-Recall curve (PR-AUC) for heavily imbalanced data.',
    },
    modernAIBridge:
      'AI safety guardrails, RAG retrieval pipelines (Recall@k!), and hallucination detectors constantly tune the Precision-Recall tradeoff—deciding whether to favor zero missed harmful prompts or zero annoying false refusals.',
  },

  49: {
    lessonId: 49,
    formulaQuestion:
      'Why does PCA rotate the data to maximize variance—and why MUST you standardize columns before running it?',
    formulaPieces: [
      {
        symbol: 'x − μ (center first)',
        whyItIsHere:
          'Slides the cloud of points so its balance point sits at (0, 0); otherwise the first direction just points from origin to the cloud’s center instead of its spread!',
        ifRemoved:
          'PC1 wastes its axis pointing at the mean rather than capturing how data varies.',
      },
      {
        symbol: 'Cov = (1/N) XᵀX',
        whyItIsHere:
          'Packs every pair’s variance (diagonal) and covariance (off-diagonal) into one neat symmetric matrix.',
        ifRemoved:
          'Without covariance, you cannot discover which correlated features carry redundant duplicate information.',
      },
      {
        symbol: 'eigenvectors (PC1, PC2...)',
        whyItIsHere:
          'Finds brand-new perpendicular camera angles lined up straight along the cloud’s widest stretched directions—turning correlated blobs into clean uncorrelated axes!',
        ifRemoved:
          'Keeping raw slanted axes leaves duplicated signal split awkwardly across columns.',
      },
      {
        symbol: 'λᵢ / ∑λ (explained variance)',
        whyItIsHere:
          'Each eigenvalue λᵢ tells you the exact spread preserved along that axis—so keeping the top k axes whose eigenvalues sum to 95% compresses data with only 5% lost spread!',
        ifRemoved:
          'Without eigenvalues, you have no idea whether dropping from 100D to 3D preserved 98% of the picture or crushed 80% of it.',
      },
    ],
    workedExampleTitle: 'Why forgetting to scale turns PCA into a useless unit detector',
    workedSteps: [
      'Suppose every row has Age (20–60, std = 10) and Salary ($30,000–$120,000, std = 25,000).',
      'Without z-score scaling: Salary variance is 625,000,000 vs Age variance 100 (6 million times larger!).',
      'PCA blindly screams “PC1 = 100% Salary!” and completely throws Age in the trash—just because dollars are bigger numbers than years!',
      'Standardize both to mean 0, std 1 first: now both start with equal variance 1.0, so PCA discovers the true shared pattern (e.g., PC1 = career seniority rising in both Age and Salary together!).',
    ],
    sayOutLoud:
      'PCA centers and scales your data, then rotates your coordinate axes to find the camera angles that preserve the widest spread (the eigenvectors of the covariance matrix). Dropping the skinniest leftover directions compresses high-dimensional tables cleanly while keeping most of the real pattern intact.',
    misconception: {
      myth: 'PCA preserves the most important columns for predicting target label y.',
      truth:
        'PCA is completely unsupervised—it never even sees y! A tiny low-variance direction might hold the exact subtle clue that separates class A from class B.',
    },
    modernAIBridge:
      'PCA is mathematically solved via SVD (Singular Value Decomposition)—the same matrix factorization powering LoRA low-rank adapters, embedding compression, and dimensionality diagnostics in modern LLM mechanistic interpretability.',
  },

  50: {
    lessonId: 50,
    formulaQuestion:
      'How do K-Means, KNN, Naive Bayes, and Decision Trees represent four completely different ways of thinking about data?',
    formulaPieces: [
      {
        symbol: 'K-Means (assign ↔ recenter)',
        whyItIsHere:
          'Unsupervised grouping with NO labels! Repeats two simple moves: assign each point to the nearest centroid, then slide each centroid to the average of its assigned group.',
        ifRemoved:
          'Without knowing k in advance (or checking the elbow), you can split natural clouds awkwardly or get stuck on bad random starting centers (fixed by K-Means++).',
      },
      {
        symbol: 'KNN (vote by k neighbors)',
        whyItIsHere:
          'Zero training phase! Simply stores data and asks the k closest examples when a new point arrives—pure distance intuition.',
        ifRemoved:
          'Needs feature scaling (otherwise big-unit columns dominate distance!) and struggles in very high dimensions where everything sits far apart (curse of dimensionality).',
      },
      {
        symbol: 'Naive Bayes (∏ P(xᵢ | class))',
        whyItIsHere:
          'Plays Bayes’ Rule assuming every word/feature clue is conditionally independent given the class—turning a giant joint table into fast multiplied (or log-added!) counts.',
        ifRemoved:
          'Even though the “naive” independence claim is slightly false (e.g., “New” and “York” appear together), the ranking order is often remarkably accurate and blisteringly fast!',
      },
      {
        symbol: 'Decision Tree (greedy splits)',
        whyItIsHere:
          'Plays 20 Questions! Picks whichever single threshold split cuts Entropy (or Gini impurity) the most, building human-readable if/else rules—no scaling needed!',
        ifRemoved:
          'One unpruned deep tree memorizes noise (high variance!), which is why Random Forests average hundreds of diverse trees and XGBoost stacks tiny error-fixing trees sequentially.',
      },
    ],
    workedExampleTitle: 'Picking the right classic instinct on 4 real problems',
    workedSteps: [
      'Customer segments with zero labels? K-Means finds k representative shopper personas fast.',
      'Blazing-fast baseline spam filter from word counts? Naive Bayes adds log-probabilities in microseconds.',
      'Tabular loan-approval data with mixed units and missing rules? Decision Trees (specifically Gradient Boosted Trees / XGBoost) STILL dominate deep nets on most tabular spreadsheets!',
      'Semantic search over millions of documents? Approximate KNN (vector databases like HNSW) retrieves the closest embedding vectors in milliseconds!',
    ],
    sayOutLoud:
      'These four classic algorithms cover four core instincts: K-Means discovers hidden clusters by alternating assign-and-recenter; KNN lets nearby examples vote; Naive Bayes combines independent probability clues with Bayes’ Rule; and Decision Trees play 20 questions to shrink entropy cleanly.',
    misconception: {
      myth: 'Neural networks always beat classic models like Decision Trees / XGBoost on every dataset.',
      truth:
        'For structured tabular spreadsheets (rows of ages, incomes, dates, categories), Gradient Boosted Decision Trees routinely beat deep neural nets in both accuracy and training speed!',
    },
    modernAIBridge:
      'Modern RAG (Retrieval-Augmented Generation) is literally supercharged KNN over dense embedding vectors—fetching the top-k closest text chunks from a vector database right before feeding them into an LLM prompt!',
  },

  51: {
    lessonId: 51,
    formulaQuestion:
      'Why does a neuron need a NONLINEAR activation like ReLU(z) instead of just stacking clean linear steps W·x + b?',
    formulaPieces: [
      {
        symbol: '∑ wᵢ·xᵢ (weighted sum)',
        whyItIsHere:
          'Scores how much the input vector x aligns with this neuron’s learned template pattern w (literally a dot product!).',
        ifRemoved:
          'Every feature would contribute equally instead of letting the neuron focus on specific patterns (like vertical edges or question marks).',
      },
      {
        symbol: '+ b (bias)',
        whyItIsHere:
          'Shifts the firing threshold left or right—letting a neuron stay silent until total evidence clears a bar (or fire by default!).',
        ifRemoved:
          'Every decision boundary is pinned forcibly through (0, 0), unable to model thresholds like “price > $100.”',
      },
      {
        symbol: 'ReLU = max(0, z)',
        whyItIsHere:
          'Bends the straight line at zero (a crisp hinge!). Stacking simple hinges lets networks sculpt arbitrarily curvy surfaces—and solves XOR, which NO single straight line can solve!',
        ifRemoved:
          'Two linear layers stacked together collapse algebraically into ONE single linear layer: W₂(W₁x) = (W₂W₁)x! A 1,000-layer linear network has the exact brainpower of a 1-layer line!',
      },
      {
        symbol: 'GELU / SiLU / SwiGLU',
        whyItIsHere:
          'Smooth modern cousins of ReLU used in Transformers so tiny negative values still pass a gentle nonzero gradient instead of dying abruptly at 0.',
        ifRemoved:
          'Dead ReLU neurons stuck permanently at z < 0 output slope 0 forever and stop learning.',
      },
    ],
    workedExampleTitle: 'Why a straight line fails XOR—and how 2 ReLU hinges fold space to solve it',
    workedSteps: [
      'XOR truth table: (0,0)→0, (1,1)→0, (1,0)→1, (0,1)→1. Try drawing ONE straight line on paper separating the 1s from the 0s—physically impossible!',
      'Hidden neuron 1 (h₁ = ReLU(x₁ + x₂ − 0.5)): fires 0.5 for (1,0)/(0,1), 1.5 for (1,1), 0 for (0,0).',
      'Hidden neuron 2 (h₂ = ReLU(x₁ + x₂ − 1.5)): fires 0 for (0,0)/(1,0)/(0,1), and 0.5 for (1,1)!',
      'Output: 2·h₁ − 6·h₂! Check all 4 corners: (0,0)→0, (1,0)→1, (0,1)→1, (1,1)→2(1.5) − 6(0.5) = 0! Exact XOR solved!',
    ],
    sayOutLoud:
      'One neuron takes a weighted dot product of its inputs, adds a shift bias, and passes the result through a nonlinear bend like ReLU. Without that bend, a thousand stacked layers collapse into one flat straight line—with it, even tiny layers can fold space to solve XOR and sculpt any complex pattern.',
    misconception: {
      myth: 'A neuron literally simulates the full electrochemical biology of a human brain cell.',
      truth:
        'It is just a super simple mathematical hinge (dot product + threshold + bend). The real magic comes from composing millions of hinges with gradient descent.',
    },
    modernAIBridge:
      'Every modern Transformer MLP block (Llama, Gemini, Qwen) upgrades ReLU to SwiGLU—multiplying two projected linear streams with a smooth SiLU gate to dynamically route which features pass forward.',
  },

  52: {
    lessonId: 52,
    formulaQuestion:
      'Why not just encode words as integers (cat=1, dog=2, pizza=3) instead of huge dense embedding vectors?',
    formulaPieces: [
      {
        symbol: 'one-hot [0, 1, 0, ...]',
        whyItIsHere:
          'Avoids inventing fake math orderings (integer coding wrongly claims “cat + dog = pizza” because 1 + 2 = 3, and puts pizza closer to dog than to cat!).',
        ifRemoved:
          'Assigning arbitrary integers forces linear layers to treat category IDs as ranked quantities.',
      },
      {
        symbol: 'E[token_id] (lookup table)',
        whyItIsHere:
          'Multiplying a one-hot vector by embedding matrix E simply plucks out row token_id—storing a compact learned coordinate vector (e.g., 4,096 numbers) for every word.',
        ifRemoved:
          'Pure one-hot vectors over a 100k vocabulary waste huge sparse space and claim “car” is just as unrelated to “truck” as it is to “banana” (dot product = 0!).',
      },
      {
        symbol: 'learned geometry',
        whyItIsHere:
          'Training automatically pulls words used in similar contexts near each other—turning meaning into actual angles and directions in space!',
        ifRemoved:
          'Hand-coding meaning dimensions for every human concept would take forever and miss subtle context clues.',
      },
      {
        symbol: 'cos(u, v) (neighbors)',
        whyItIsHere:
          'Lets you measure semantic similarity directly with angle/dot product—ignoring rare-vs-common vector length differences.',
        ifRemoved:
          'You could not retrieve related documents, synonyms, or matching image-text pairs cleanly.',
      },
    ],
    workedExampleTitle: 'How fake integers break logic while a 2D embedding builds meaning',
    workedSteps: [
      'Fake integer code: Apple=1, Car=2, Banana=3. Average of Apple and Banana = (1+3)/2 = 2 = Car! Total nonsense!',
      'One-hot code: Apple=[1,0,0], Car=[0,1,0], Banana=[0,0,1]. Dot product(Apple, Banana) = 0 — treats two fruits as total strangers!',
      'Learned 2D embedding (food-ness, vehicle-ness): Apple=[0.95, 0.05], Banana=[0.92, 0.08], Car=[0.04, 0.96].',
      'Check cosine match: Apple·Banana ≈ 0.99 (almost identical!), Apple·Car ≈ 0.09 (far apart!). And directions capture analogies like king − man + woman ≈ queen!',
    ],
    sayOutLoud:
      'Numbering categories 1, 2, 3 invents fake math orderings, while one-hot vectors treat every word as equally unrelated. Dense embeddings fix both by giving every word a learned list of coordinates so similar meanings naturally sit close together in space.',
    misconception: {
      myth: 'Every single slot in an embedding vector means one crisp human word like slot #4 = “royalty”.',
      truth:
        'Concepts are usually spread across combinations of many coordinates (superposition)—individual slots look messy, yet directions across the whole vector represent crisp ideas.',
    },
    modernAIBridge:
      'Modern multimodal AI embeds text tokens, image patches (ViT), audio frames, and code inside the SAME shared vector space (like CLIP/Gemini)—allowing a photo of a dog and the word “puppy” to land right beside each other.',
  },

  53: {
    lessonId: 53,
    formulaQuestion:
      'Why is a full neural layer written Y = X · W + b instead of looping over every neuron one by one?',
    formulaPieces: [
      {
        symbol: 'X (B, d_in)',
        whyItIsHere:
          'Stacks all B examples in the mini-batch as rows, each holding its d_in input numbers.',
        ifRemoved:
          'Looping example-by-example leaves 99% of GPU parallel cores idle.',
      },
      {
        symbol: 'W (d_in, d_out)',
        whyItIsHere:
          'Holds one column per output neuron—so multiplying X · W computes EVERY example × EVERY neuron dot product in one single hardware-accelerated Matrix Multiply!',
        ifRemoved:
          'A Python for-loop over 4,096 neurons would run hundreds of times slower.',
      },
      {
        symbol: '+ b (1, d_out) broadcast',
        whyItIsHere:
          'Adds each neuron’s personal threshold bias across all B rows in the batch automatically via broadcasting.',
        ifRemoved:
          'Every neuron would share zero shift and lose flexibility.',
      },
      {
        symbol: 'inner dims snap (d_in = d_in)',
        whyItIsHere:
          'Shape check (B, d_in) @ (d_in, d_out) → (B, d_out) instantly tells you how many parameters exist (d_in × d_out + d_out) and catches bugs before running!',
        ifRemoved:
          'A single transposed dimension crashes with a shape mismatch.',
      },
    ],
    workedExampleTitle: 'Counting the exact shape and parameter budget of one dense layer',
    workedSteps: [
      'Suppose a mini-batch has B = 64 images, each flattened to d_in = 784 pixel values → X has shape (64, 784).',
      'Feed X into a layer with d_out = 128 neurons. Weight matrix W must have shape (784, 128).',
      'Inner shapes 784 and 784 match and vanish → Output Y has shape (64, 128) (64 examples, each now described by 128 learned features!).',
      'Parameter count: 784 × 128 = 100,352 weights + 128 biases = 100,480 trainable knobs in just ONE layer!',
    ],
    sayOutLoud:
      'A dense layer is literally just packing every neuron’s weights into columns of one matrix W so the GPU computes every neuron on every example in a single matrix multiply: Y = XW + b. Reading the inner matching shapes (B, in) @ (in, out) → (B, out) lets you verify any architecture at a glance.',
    misconception: {
      myth: 'Bigger matrix layers only process more data faster—the math is different from individual neurons.',
      truth:
        'It is the exact same weighted-sum math for each neuron; packing into a matrix simply lets GPUs execute billions of those dot products simultaneously.',
    },
    modernAIBridge:
      'Inside a Transformer, almost all of the FLOPs and parameters live inside dense matrix multiplies (Q/K/V/O projections and the FFN/MLP up-and-down matrices)—which is why specialized hardware like NVIDIA Tensor Cores and Google TPUs are built specifically to accelerate giant matrix multiplies!',
  },

  54: {
    lessonId: 54,
    formulaQuestion:
      'How does Backpropagation assign exact blame to millions of weights in just ONE backward pass?',
    formulaPieces: [
      {
        symbol: 'forward tape (cache)',
        whyItIsHere:
          'During the forward pass, every node saves its input/output value locally because local slopes (like x inside y = x·w) depend on those exact values!',
        ifRemoved:
          'Without caching activations, you cannot compute backward gradients (which is why training takes much more GPU memory than inference!).',
      },
      {
        symbol: 'upstream grad (∂L / ∂out)',
        whyItIsHere:
          'The blame message arriving from the right side: “hey node, nudging your output up by +1 changes the final loss by this much.”',
        ifRemoved:
          'A node knows its own local slope, but not whether the rest of the network amplifies or flips its error.',
      },
      {
        symbol: 'local × upstream (Chain Rule)',
        whyItIsHere:
          'Each simple gate (+, ×, ReLU) multiplies the incoming upstream blame by its own tiny local slope—sending the updated blame left to its inputs!',
        ifRemoved:
          'Skipping the multiplication breaks gradient credit assignment completely.',
      },
      {
        symbol: 'split fork = ADD grads',
        whyItIsHere:
          'If one weight or vector feeds into TWO branches downstream, its total blame equals the SUM of the blame returning from both branches!',
        ifRemoved:
          'Overwriting instead of adding drops half the learning signal on residual connections, RNNs, and shared embeddings.',
      },
    ],
    workedExampleTitle: 'Walking forward and backward through L = (w·x + b − y)² by hand',
    workedSteps: [
      'Given x = 3, y = 10, start with w = 2, b = 1.',
      'FORWARD: mul m = w·x = 2·3 = 6. Add pred = m + b = 6 + 1 = 7. Error e = pred − y = 7 − 10 = −3. Loss L = e² = 9.',
      'BACKWARD starts at end: dL/dL = 1.0. Through square (e²): local slope 2e = −6 → dL/de = 1 × (−6) = −6.',
      'Through subtract (pred − 10): local slope +1 → dL/dpred = −6. Through add (m + b): both branches get −6 directly! So dL/db = −6 and dL/dm = −6.',
      'Through multiply (w·x): local slope w→x is x=3, so dL/dw = −6 × 3 = −18! Check intuition: nudging w UP increases pred from 7 toward 10, which cuts loss sharply (negative gradient!).',
    ],
    sayOutLoud:
      'Backpropagation runs forward to record each node’s value, then walks backward from the final loss passing blame one simple gate at a time. Each node only multiplies the blame coming from its right by its own tiny local slope—so even a billion-weight network gets every exact gradient in roughly the cost of one extra forward pass!',
    misconception: {
      myth: 'Backprop recomputes the whole chain rule separately for each of the billion weights (taking forever).',
      truth:
        'Reverse-mode autodiff shares downstream work across every earlier weight—so getting 1 BILLION weight gradients takes only ~2× the compute of one forward pass!',
    },
    modernAIBridge:
      'PyTorch’s autograd executes this exact node-by-node graph walk automatically; FlashAttention and gradient checkpointing trade a tiny bit of cheap recomputation to avoid storing giant forward caches in GPU memory.',
  },

  55: {
    lessonId: 55,
    formulaQuestion:
      'Why does multiplying 20 layers of 0.5× shrink gradients to 0.000001—and how do Norm & Residuals fix it?',
    formulaPieces: [
      {
        symbol: '0.5²⁰ ≈ 0.000001 (vanishing)',
        whyItIsHere:
          'Because Backprop multiplies local slopes layer after layer, any chain of slopes slightly below 1 (like sigmoid’s max slope 0.25!) shrinks exponentially to zero—freezing early layers dead!',
        ifRemoved:
          'Early layers stop learning completely while only the last layer near the loss improves.',
      },
      {
        symbol: '2.0²⁰ ≈ 1,048,576 (exploding)',
        whyItIsHere:
          'Flip side! Slopes slightly above 1 multiply exponentially to Infinity → NaN crash!',
        ifRemoved:
          'Training diverges violently after just a handful of steps.',
      },
      {
        symbol: 'x + F(x) (Residual skip)',
        whyItIsHere:
          'Adds a direct highway straight from input x to output! During backprop, the derivative of x is literally +1—creating an unimpeded gradient expressway right back to layer 1!',
        ifRemoved:
          'Deep networks beyond ~15–20 layers degrade sharply in accuracy without residual highways.',
      },
      {
        symbol: 'LayerNorm / RMSNorm + init √(2/in)',
        whyItIsHere:
          'Centers and scales layer signals to mean ≈ 0, std ≈ 1 (and smart He/Xavier init keeps initial variance near 1.0) so numbers neither shrink to dust nor explode to Infinity.',
        ifRemoved:
          'Internal activations drift wildly in scale as depth grows, wrecking gradient conditioning.',
      },
    ],
    workedExampleTitle: 'Watching a gradient signal survive 10 layers with vs without a skip connection',
    workedSteps: [
      'Old 10-layer sigmoid net: max derivative of sigmoid is 0.25 at x = 0. Across 10 layers: 0.25¹⁰ = 0.00000095 (less than 1 millionth of the loss signal reaches layer 1!).',
      'Exploding weights (scale 2.0 per layer): 2.0¹⁰ = 1,024; across 30 layers: 1 billion → instant NaN!',
      'With He init (std = √(2/fan_in)) + ReLU + LayerNorm: each layer preserves std ≈ 1.0, so signal travels cleanly all the way through.',
      'With Residual x + F(x): even if layer F has tiny slope 0.01, the total slope is (1 + 0.01) = 1.01 — the highway carries the full gradient cleanly back to layer 1!',
    ],
    sayOutLoud:
      'Backprop multiplies one slope per layer, so numbers slightly below 1 vanish to zero and numbers slightly above 1 explode to NaN. Deep AI solves this with three simple shields: balanced initialization, normalization (LayerNorm/RMSNorm) to keep signals unit-scale, and residual highways (x + F(x)) giving gradients a direct +1 lane straight to early layers.',
    misconception: {
      myth: 'If gradients explode, the only fix is deleting layers to make the network shallow.',
      truth:
        'Using Pre-Norm (RMSNorm before each block), residual connections, proper initialization, and gradient clipping lets Transformers train stably to 100+ layers deep!',
    },
    modernAIBridge:
      'Every single modern LLM (Llama, Gemini, GPT, DeepSeek) wraps both Attention and MLP inside a Pre-RMSNorm Residual block: x = x + Block(RMSNorm(x))—plus RoPE and QK-Norm to prevent exploding attention logits at long context lengths.',
  },

  56: {
    lessonId: 56,
    formulaQuestion:
      'Why does randomly shutting OFF 20% of neurons during training (Dropout) actually make a network SMARTER?',
    formulaPieces: [
      {
        symbol: 'Early Stopping',
        whyItIsHere:
          'Monitors validation loss after every epoch: the moment val loss starts climbing back up while train loss keeps dropping, STOP and restore the best checkpoint!',
        ifRemoved:
          'Training forever lets the model spend extra epochs memorizing exact noise quirks in the training set.',
      },
      {
        symbol: 'mask mᵢ ∈ {0, 1}',
        whyItIsHere:
          'Randomly silences fraction p of neurons on EVERY single training step—forcing surviving neurons to solve the task independently instead of relying on one fragile “star” neuron crutch.',
        ifRemoved:
          'Neurons co-adapt into brittle memorize-only committees that shatter on slightly new test examples.',
      },
      {
        symbol: '÷ (1 − p) (inverted scale)',
        whyItIsHere:
          'If you drop 50% of neurons, the remaining sum drops by half! Scaling active neurons up by 1/(1−p) keeps the average signal height identical so you can turn Dropout cleanly OFF at test time.',
        ifRemoved:
          'Without rescaling, test-time outputs suddenly jump to 2× their training magnitude and misclassify everything!',
      },
      {
        symbol: 'implicit ensemble',
        whyItIsHere:
          'With N neurons, each forward pass trains a slightly different random sub-network—approximating averaging thousands of diverse models inside one single network!',
        ifRemoved:
          'Actually training 100 separate giant neural networks would cost 100× the compute.',
      },
    ],
    workedExampleTitle: 'Tracing inverted Dropout (p = 0.5) on a single 4-neuron vector',
    workedSteps: [
      'Original neuron outputs before Dropout: [2, 4, 6, 8]. Average value = 5.0.',
      'Random coin flips drop 50% (say keep neurons 1 & 4): masked = [2, 0, 0, 8]. Raw average plunged to 2.5!',
      'Inverted Dropout scales survivors by 1 / (1 − 0.5) = 2× → [4, 0, 0, 16]. New average = 20 / 4 = 5.0 (matches training expectation!).',
      'At test/inference time: turn Dropout OFF completely and keep [2, 4, 6, 8] untouched—average is 5.0 automatically!',
    ],
    sayOutLoud:
      'Early stopping halts training right as validation error bottoms out before memorization sets in. Dropout randomly silences neurons during training (scaling survivors up so averages stay steady), stopping any single neuron from becoming a brittle crutch and acting like a cheap ensemble of many sub-networks.',
    misconception: {
      myth: 'Dropout should stay turned ON during production inference to keep the model accurate.',
      truth:
        'During inference, Dropout is turned OFF so you get the full deterministic ensemble power (exception: Monte Carlo Dropout intentionally leaves it on to estimate uncertainty!).',
    },
    modernAIBridge:
      'In modern billion-parameter LLM pre-training, massive diverse datasets (trillions of tokens seen once) naturally reduce overfitting, so labs often use tiny dropout (0.0–0.1) paired with weight decay and checkpoint averaging (Model Soups / SWA) — while heavy dropout stays vital on smaller fine-tuning datasets!',
  },
};
