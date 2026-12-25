# Curriculum review and learning path

Review date 24 December 2026 · [Baseline ff8181f](https://github.com/ramshankar11/ml-learner/tree/ff8181fdb03dc455152bff59cf1f24124e682af6)

The baseline contains 132 lessons across 18 phases. A beginner can still get stuck between two correct equations. The missing step might be a definition, a reason for a denominator, a change of notation or an assumption about the data. The review found nine corrections or clarifications, 79 places to add a teaching step and 44 opportunities for further practice. The lesson notes below record the **baseline findings**. The implementation uses new examples in some places, so the proposed wording and numbers are illustrative.

## Changes by area

| Area | What changed | Where to check |
| --- | --- | --- |
| Starting point | Seven optional steps use shop bills to introduce predictions, parameters, targets, error, training and generalization. | [Phase 0](../src/components/engine/BeforeYouStart.tsx) |
| Lessons | Each lesson gains a reason for the operation, a fresh numerical problem and a worked solution. Applications are marked as previews. | [All 132 examples](../src/data/lessonReasoning.ts) |
| Skill Tree | Direct prerequisites use the same lesson records as the guides. There are now 487 references, all to earlier lessons. The final lesson separates three design routes. | [Curriculum](../src/data/curriculum.ts) and [later phases](../src/data/advanced) |
| Algorithms | Primary buttons take their labels from the destination. Each lab links to supporting lessons. | [Algorithm catalog](../src/data/algorithmsCatalog.ts) |
| Foundations | 12 building blocks, eight bridges to modern AI and 12 spoken checks have lesson routes. Ten paper projects combine multiple skills. | [Routes](../src/data/studyRoutes.ts) and [paper projects](../src/components/engine/Projects.tsx) |
| Glossary | Resolved gradient, eigenvector and matrix multiplication links. Added searchable terms and lesson links. | [Glossary](../src/data/glossary.ts) and [additional terms](../src/data/extraTerms.ts) |
| Progress | Quiz passes, worksheet reviews and independent calculations have distinct counts. Revealing a calculation preserves its unsolved state. Original lesson IDs and the local storage key are retained. | [Progress](../src/store/progress.ts) |

## Three worked examples

### Why can the same value have two z-scores?

The original guide described a fixed dataset and the lab started in sample mode. Hold the data fixed to see why the choice matters.

For 10, 12 and 14 the mean is 12. Subtract it to obtain −2, 0 and 2. These add to zero, hiding the spread. Squaring gives 4, 0 and 4. Their sum is 8.

Describe these three values. Divide by 3. Variance = 8/3, standard deviation ≈ 1.633 and z for 14 ≈ 2/1.633 = 1.225.

Estimate a larger population’s variance. For independent, identically distributed draws with finite variance, estimating the mean from the same sample uses one degree of freedom. The deviations must sum to zero, so knowing any two determines the third. Dividing by 3−1 corrects the variance estimate on average. The sample variance is 4 and the sample standard deviation is 2. Standardizing 14 against those statistics gives 1.

The correction applies to the variance estimator. It does not promise a closer estimate in every sample. A z-score has no physical unit. For ML, fit the chosen scaler on training data and reuse those numbers.

### Why is the gradient negative when the residual is positive?

L2 defines residual as actual minus predicted. L42 uses the reverse difference inside its derivative. With x=2, target 5, w=1 and b=0, the prediction is 2. The residual is +3. Write e=prediction−target=−3. Either sign squared yields loss 9.

For L=e², the slope with respect to e is 2e=−6. Increasing w by one increases the prediction by x=2. Chain the slopes to get −6 × 2 = −12. Increasing b by one raises the prediction by one, giving −6 × 1 = −6. Subtracting 0.1 times those gradients gives w=2.2 and b=0.6. The new prediction is 5.

One row admits many exact fits. Both w=2, b=1 and w=1, b=3 give 5. Squared loss alone does not guarantee unique parameters. This is why L17 matters for L42.

### Why does attention divide by a square root?

First teach L81’s query, key and value. Under the simplifying assumptions of independent, centered unit-variance coordinates with independent products, each query–key product has variance 1. Summing four products gives variance 4 and standard deviation 2. Dividing the score by √4 = 2 brings its standard deviation back to 1. This controls scale as the width grows.

Take the already scaled scores [2,1]. Their sum is 3. Subtract the maximum, exponentiate and divide by the sum. The weights become [1, 0.368]/1.368 ≈ [.731,.269]. Only the weights must sum to one. For scalar values 2 and 4, the answer is .731×2 + .269×4 ≈ 2.538.

## Algorithm destinations

| Algorithm | Main lesson | Review alongside |
| --- | --- | --- |
| Linear Regression | L42 | L46 |
| Logistic Regression | L43 | L38, L48 |
| k-Nearest Neighbors | L50 | L9, L29 |
| Decision Tree | L66 | L50 |
| Random Forest & Gradient Boosting | L67 | L66, L44 |
| Support Vector Machine | L68 | L10 |
| Naive Bayes | L50 | L32 |
| K-Means Clustering | L50 | L69 |
| PCA (Principal Component Analysis) | L49 | L58 |
| Neural Network & Backpropagation | L54 | L51, L53 |
| Transformer Architecture | L85 | L79, L81, L82, L83, L84, L103 |

## Original review by lesson

Read each note against the baseline. The lesson links point to the published app and reflect this revision once deployed. Use the review as a study checklist. Explain the disputed step in your own words, then solve the fresh example in the lesson.

### 1. Zero-Background Math Survival Kit

- **[L1 · Functions](https://ramshankar11.github.io/ml-learner/?lesson=1)** · Add a step — Start with one input, one rule and one output. In 2x + 3, 2x means 2 × x. Let the learner change x once and the multiplier once before introducing composition. The optional refresher already contains a gradient update. Label that part for later.
- **[L2 · Lines & Slopes](https://ramshankar11.github.io/ml-learner/?lesson=2)** · Practise — Keep the two-point example. Read Δ as “change in” and predict what raising b by 1 does at every x. Keep a note that residual here is actual minus predicted.
- **[L3 · Exponentials (eˣ)](https://ramshankar11.github.io/ml-learner/?lesson=3)** · Add a step — The derivative is marked L20 but still appears as a main equation. Teach powers and repeated ratios first. Label the derivative and softmax as optional previews so a beginner knows the current goal.
- **[L4 · Logarithms](https://ramshankar11.github.io/ml-learner/?lesson=4)** · Clarify or correct — The claim that a log preserves order needs a base above 1. With base ½, log(1) = 0 and log(2) = −1. Use plain factors before discussing independent event probabilities.
- **[L5 · Math Shorthand](https://ramshankar11.github.io/ml-learner/?lesson=5)** · Add a step — Demonstrate min and argmin next to max and argmax. For losses [7,1,4], the minimum is 1 and the minimizing index is 2 using one-based counting. L41 needs this distinction.
- **[L6 · Overflow & Logs](https://ramshankar11.github.io/ml-learner/?lesson=6)** · Add a step — The numerical shift works. Add the missing equality eᶻ = eᶜ × e⁽ᶻ⁻ᶜ⁾, factor eᶜ out of the sum, then apply the L4 log-product rule. Explain that 64-bit is a finite storage format.

### 2. Spaces, Vectors & Tensors

- **[L7 · Vectors](https://ramshankar11.github.io/ml-learner/?lesson=7)** · Practise — Keep the coordinate-by-coordinate example. Ask whether swapping the two entries preserves what the measurements mean.
- **[L8 · Span & Basis](https://ramshankar11.github.io/ml-learner/?lesson=8)** · Practise — Keep the failed basis example. Ask which coordinate is impossible to change when both arrows lie on the same line.
- **[L9 · Norms](https://ramshankar11.github.io/ml-learner/?lesson=9)** · Add a step — Show why the straight-line length is √(3²+4²) using a right triangle, then normalize. Explain that the zero vector has no direction to preserve.
- **[L10 · Dot Product](https://ramshankar11.github.io/ml-learner/?lesson=10)** · Add a step — Show why the arithmetic and angle formulas agree. With a = (1,0) and b = (3,4), the dot product 3 is also 1 × 5 × 3/5. Then interpret the result as a projection times a length.
- **[L11 · Cosine Sim](https://ramshankar11.github.io/ml-learner/?lesson=11)** · Practise — Compare parallel arrows of different lengths. Ask why dividing by both lengths removes scale and why a zero vector breaks the division.
- **[L12 · Matrices](https://ramshankar11.github.io/ml-learner/?lesson=12)** · Practise — Match each row of the matrix to the L10 dot product. Have the learner label the number of inputs and outputs before multiplying.
- **[L13 · Matrix Multiply](https://ramshankar11.github.io/ml-learner/?lesson=13)** · Practise — Keep the AB versus BA calculation. Have the learner point to the output cell for which a particular row and column are needed.
- **[L14 · Transpose & ⊙](https://ramshankar11.github.io/ml-learner/?lesson=14)** · Practise — Use the same 2×2 example to distinguish swapping axes, multiplying matching entries and repeating a bias across rows.

### 3. Deeper Matrix Geometry

- **[L15 · Tensors](https://ramshankar11.github.io/ml-learner/?lesson=15)** · Add a step — Give a three-piece sentence before introducing B, T and D. Define a token as one piece of text. Compare first position in zero-based and one-based notation. Distinguish axis count from matrix rank.
- **[L16 · Determinant](https://ramshankar11.github.io/ml-learner/?lesson=16)** · Add a step — Draw how the two columns span a parallelogram. Show why swapping them flips the sign while preserving ordinary area. A zero area means the two independent directions collapsed.
- **[L17 · Inverses & Rank](https://ramshankar11.github.io/ml-learner/?lesson=17)** · Practise — Use the rank-one example to show two different inputs with the same output. Explain that a numeric inverse cannot restore the lost coordinate.
- **[L18 · Change of Basis](https://ramshankar11.github.io/ml-learner/?lesson=18)** · Add a step — Multiply P⁻¹AP in the worked example to get rows [1, ½] and [0, 1]. Acting on (3,4) now gives (5,4). This completes the advertised change of basis.
- **[L19 · Eigenvectors](https://ramshankar11.github.io/ml-learner/?lesson=19)** · Add a step — The example tests candidate directions. Show how to find them too. For diag(3,1), solve (3−λ)(1−λ)=0 and insert λ=3 to get v₂=0.

### 4. Change, Slopes & Multivariable Calculus

- **[L20 · Derivatives](https://ramshankar11.github.io/ml-learner/?lesson=20)** · Add a step — Expand (3+h)² as (3+h)(3+h). Cancel only while h is nonzero. Taking the limit afterward explains why the calculation never divides by zero.
- **[L21 · Slope Rules](https://ramshankar11.github.io/ml-learner/?lesson=21)** · Add a step — The check combines terms and constant multipliers. Show why differentiating 2x³ + 5x gives 2·3x² + 5·1 before testing it. Connect sine and cosine to the angle refresher.
- **[L22 · Chain Rule](https://ramshankar11.github.io/ml-learner/?lesson=22)** · Add a step — First work a product of two functions, then a composition. For x × x both factors change, giving x + x. For (3x+1)² the outer slope multiplies the inner slope.
- **[L23 · Integrals](https://ramshankar11.github.io/ml-learner/?lesson=23)** · Practise — Keep the speed-to-distance example. Ask why a negative velocity contributes negative displacement and how total distance differs.
- **[L24 · Curvature](https://ramshankar11.github.io/ml-learner/?lesson=24)** · Add a step — The Taylor approximation appears quickly. Compare the estimate at x=0 for f(x)=x² with and without the ½ f″h² term. Label the general expansion as an approximation near a point.
- **[L25 · Partial Slopes](https://ramshankar11.github.io/ml-learner/?lesson=25)** · Add a step — Link L21 as well as L20. Rewrite the loss with w₂ frozen at 2, so w₁² + 6w₁ + 4 has derivative 2w₁ + 6. That turns a partial derivative into a familiar one.
- **[L26 · Gradient (∇)](https://ramshankar11.github.io/ml-learner/?lesson=26)** · Add a step — Tie the bowl to prediction error. For a target of 3, the loss (w−3)² at w=1 has slope −4. Subtracting a small negative quantity increases w, toward 3.
- **[L27 · Landscapes](https://ramshankar11.github.io/ml-learner/?lesson=27)** · Add a step — Separate a stationary point from a minimum. Use t=½ in the convexity formula to compare a midpoint with the average of two endpoint heights.

### 5. Data, Uncertainty & Probability

- **[L28 · Distributions](https://ramshankar11.github.io/ml-learner/?lesson=28)** · Add a step — Put a small probability primer here. Define outcome, event, random variable and frequency. Two heads in four trials is observed frequency ½, which alone does not establish the coin’s true probability.
- **[L29 · Spread & z-Score](https://ramshankar11.github.io/ml-learner/?lesson=29)** · Clarify or correct — The main example uses N, the lab starts at N−1 and writes a unit-free z result with σ attached. Run [10,12,14] both ways. The population z for 14 is 1.225 and the sample-based score is 1. Show z alone, then explain its distance in words.
- **[L30 · Bell Curve & CLT](https://ramshankar11.github.io/ml-learner/?lesson=30)** · Add a step — E[X̄] appears before the dedicated expectation lesson at L33. Introduce E as an average over repeated experiments. Compare the spread of individual values with the spread of means and shade an interval under the density.
- **[L31 · Correlation](https://ramshankar11.github.io/ml-learner/?lesson=31)** · Practise — Keep the paired deviations. Multiply all Y values by 10 to show why covariance changes and correlation stays fixed. Test the undefined constant-column case.
- **[L32 · Bayes Rule](https://ramshankar11.github.io/ml-learner/?lesson=32)** · Add a step — Build a 2×2 counts table before Bayes’ theorem. Of 20 spam emails, 10 have the keyword. Of the 18 emails with the keyword, 10 are spam. The numerator stays 10 and the denominator changes.
- **[L33 · Expected Value](https://ramshankar11.github.io/ml-learner/?lesson=33)** · Practise — Keep the game with a 2-point expected value even though no single outcome pays 2. Ask how a short run can differ from the expectation.
- **[L34 · Log-Odds](https://ramshankar11.github.io/ml-learner/?lesson=34)** · Add a step — Start with eight successes for two failures. Derive p=odds/(1+odds), then substitute odds=eᶻ. That turns sigmoid into the inverse of log-odds.
- **[L35 · MLE](https://ramshankar11.github.io/ml-learner/?lesson=35)** · Add a step — Explain that H,H,H,T is one ordered sequence. Counting any three heads out of four adds four possible orders. That factor changes the likelihood value but leaves the best p unchanged.
- **[L36 · Tests & Bootstrap](https://ramshankar11.github.io/ml-learner/?lesson=36)** · Add a step — Teach the null model, test statistic and tail separately. Then show why resampling with replacement can select the same row twice. Give one question for each method.

### 6. Information Theory & Decisions

- **[L37 · Entropy](https://ramshankar11.github.io/ml-learner/?lesson=37)** · Practise — Use fair and certain coins as anchors. Explicitly take a zero-probability event’s entropy contribution as zero by a limit, without computing log(0).
- **[L38 · Cross-Entropy](https://ramshankar11.github.io/ml-learner/?lesson=38)** · Add a step — Introduce a one-hot target as zeros with a single 1 before the L52 embedding use. L37 uses bits and L38 uses nats. Calculate H, cross-entropy and KL with one log base on a nontrivial two-class target.
- **[L39 · Mutual Info](https://ramshankar11.github.io/ml-learner/?lesson=39)** · Add a step — Add L32 to the prerequisites. Obtain marginal probabilities by adding rows and columns of a two-way table. Then compare each joint probability with the product of its marginals.
- **[L40 · Softmax](https://ramshankar11.github.io/ml-learner/?lesson=40)** · Practise — Keep the two-score temperature comparison. Add one equal-score case and one common shift to check what leaves probabilities unchanged.

### 7. Classical Machine Learning & Optimization

- **[L41 · Data Splits](https://ramshankar11.github.io/ml-learner/?lesson=41)** · Add a step — Define feature, target, parameter, hyperparameter and loss in one table before argmin. Introduce the learning types from L65 here. Explain why fitting a scaler on held-out rows leaks information.
- **[L42 · Linear Reg](https://ramshankar11.github.io/ml-learner/?lesson=42)** · Clarify or correct — The deep dive promises one unique best fit. L17 correctly warns that duplicate features can make weights nonunique. State the full-column-rank requirement for the inverse formula. Link L22, L25 and L26 and reconcile the error signs as shown above.
- **[L43 · Logistic Reg](https://ramshankar11.github.io/ml-learner/?lesson=43)** · Add a step — Link L38 and L22. Show dℓ/dp=(p−y)/(p(1−p)) and dp/dz=p(1−p). Multiplication cancels the denominator, leaving p−y. The weight contributes one more factor x.
- **[L44 · Bias & Variance](https://ramshankar11.github.io/ml-learner/?lesson=44)** · Practise — The two-training-sample example separates squared bias from variance well. Ask which number would change if irreducible measurement noise increased.
- **[L45 · Regularization](https://ramshankar11.github.io/ml-learner/?lesson=45)** · Add a step — Compare the L1 and L2 slopes for the same positive and negative weight. Flag the corner at zero. Explain why rescaling a feature changes how much a given coefficient is penalized.
- **[L46 · Gradient Descent](https://ramshankar11.github.io/ml-learner/?lesson=46)** · Clarify or correct — The equation panel asks for a missing glossary key called gradient. Point it to nabla. Preserve the too-large learning-rate example and explain the momentum convention before L61.
- **[L47 · Mini-Batch SGD](https://ramshankar11.github.io/ml-learner/?lesson=47)** · Practise — Use the two batches. Recalculate the second batch’s slopes after the first update, so the learner sees why two sequential updates differ from one full-batch step.
- **[L48 · Eval Metrics](https://ramshankar11.github.io/ml-learner/?lesson=48)** · Add a step — Start from a table of four counts and label predicted versus actual axes. Explain zero denominators. Add a second threshold so the learner sees a change in precision and recall.
- **[L49 · PCA](https://ramshankar11.github.io/ml-learner/?lesson=49)** · Clarify or correct — The equation panel uses an unresolved eigenvector key. Use eigen. Link L13 and L14 and show why multiplying the covariance matrix by (1,1) gives 4(1,1).
- **[L50 · Classic Models](https://ramshankar11.github.io/ml-learner/?lesson=50)** · Add a step — Four models share one lesson and the check tests only one. Give separate exercises for assigning and updating a center, voting, multiplying class scores and comparing split gains. Link the corresponding labs.

### 8. Core Neural Learning Primitives

- **[L51 · One Neuron](https://ramshankar11.github.io/ml-learner/?lesson=51)** · Practise — Keep the on/off calculation. Ask why stacking weighted sums without nonlinearities still yields an affine rule and how the bend changes that.
- **[L52 · Embeddings](https://ramshankar11.github.io/ml-learner/?lesson=52)** · Add a step — Introduce vocabulary, token ID and one-hot vector side by side. Explain that a learned embedding is a row of adjustable numbers and its index is only an address.
- **[L53 · Dense Layers](https://ramshankar11.github.io/ml-learner/?lesson=53)** · Clarify or correct — The equation panel exposes matMul without a matching glossary entry. Add a matrix-multiplication entry linked to L13. Connect the row-vector convention xW to the column-vector Ax in L12.
- **[L54 · Backprop](https://ramshankar11.github.io/ml-learner/?lesson=54)** · Add a step — The guide works through a single affine output. Add a two-weight chain and a shared branch whose gradient contributions must be added. Separate calculating the gradients from updating the parameters.
- **[L55 · Gradient Flow](https://ramshankar11.github.io/ml-learner/?lesson=55)** · Clarify or correct — The lab narrative promises a reset to mean 0 and spread 1 at every layer. Show centering, ε and the learned scale and shift separately. Constant inputs and a learned shift are counterexamples to that promise.
- **[L56 · Neural Reg](https://ramshankar11.github.io/ml-learner/?lesson=56)** · Practise — Use expected activation to justify division by the keep probability. Contrast dropout during training with the frozen validation checkpoint used at inference.

### 9. Advanced Math & Optimization

- **[L57 · Jacobians](https://ramshankar11.github.io/ml-learner/?lesson=57)** · Add a step — The worked example computes a Jacobian. Add a Hessian too. For L=x²+3xy+y² the gradient is (2x+3y,3x+2y), so its derivative has rows [2,3] and [3,2].
- **[L58 · SVD](https://ramshankar11.github.io/ml-learner/?lesson=58)** · Add a step — The question promises rectangular matrices but the example uses a square diagonal one. Map (x,y,z) to (5x,2y) and show that the third direction disappears. Identify what U, Σ and Vᵀ do in order.
- **[L59 · Initialization](https://ramshankar11.github.io/ml-learner/?lesson=59)** · Add a step — Work out why independent zero-mean contributions add variances. Distinguish variance from second moment when ReLU removes negative values.
- **[L60 · Activations & Norm](https://ramshankar11.github.io/ml-learner/?lesson=60)** · Add a step — Explain Φ(1) as the area to the left of 1 under the standard normal curve from L30. Connect it to GELU. Add a short tanh example for L74 and distinguish batch statistics from token statistics.
- **[L61 · Adaptive Steps](https://ramshankar11.github.io/ml-learner/?lesson=61)** · Add a step — L46 uses a velocity with the full gradient. Here the moving average uses (1−β)g. For β=.9 and g=4 from zero, the two states are 4 and .4. Explain the scaling before calling both momentum.
- **[L62 · Adam & AdamW](https://ramshankar11.github.io/ml-learner/?lesson=62)** · Add a step — Show how the first-step bias correction recovers 3 from .3/.1. Contrast applying decay directly to w with putting an L2 term inside the adaptive gradient.
- **[L63 · Schedules & Clip](https://ramshankar11.github.io/ml-learner/?lesson=63)** · Practise — Keep the [6,8] clipping example. Ask what happens when the norm is already below the threshold, including a zero gradient. Avoid dividing by zero.
- **[L64 · Data Prep](https://ramshankar11.github.io/ml-learner/?lesson=64)** · Add a step — Bring a short version next to L41. Work one training row and one future row through the same frozen median and min/max. Add a constant feature so the zero denominator is explicit.

### 10. Classical ML & Learning Paradigms

- **[L65 · Learning Types](https://ramshankar11.github.io/ml-learner/?lesson=65)** · Add a step — Use this as a recap. A learner first meeting K-means at L50 already needs a distinction between labeled and unlabeled data. Introduce that before L41 with two versions of the same table.
- **[L66 · Trees & Forests](https://ramshankar11.github.io/ml-learner/?lesson=66)** · Practise — Keep the pure split and forest average. Compare two candidate splits of the same parent. Show which examples and features differ between two trees.
- **[L67 · Boosting](https://ramshankar11.github.io/ml-learner/?lesson=67)** · Add a step — Name a stump as a tree with one split. Differentiate half the squared error with respect to the prediction. This explains why the new learner fits actual minus predicted.
- **[L68 · SVM & Kernels](https://ramshankar11.github.io/ml-learner/?lesson=68)** · Add a step — Calculate the distances to the two margin lines in one dimension. Explain that a valid kernel acts like dot products in a feature space. Mark the positive-semidefinite condition as an advanced check or define it.
- **[L69 · Clusters & Outliers](https://ramshankar11.github.io/ml-learner/?lesson=69)** · Practise — The nearby points example is useful. State explicitly when the query counts as its own neighbor and try a border point that is close to a core point but lacks enough neighbors itself.
- **[L70 · Honest Evaluation](https://ramshankar11.github.io/ml-learner/?lesson=70)** · Add a step — Separate cross-validation, calibration and class weighting. Trace one fold, compare a group of 70% predictions with its success fraction and work one weighted log-loss term.

### 11. Neural Network Architectures

- **[L71 · CNN](https://ramshankar11.github.io/ml-learner/?lesson=71)** · Add a step — Give a numeric padding and stride example before the floor notation. Explain that floor counts complete placements only. Keep the first patch multiplication.
- **[L72 · Pooling](https://ramshankar11.github.io/ml-learner/?lesson=72)** · Add a step — Define the initial receptive field and jump as one input pixel each. Draw two adjacent windows before updating the recurrence.
- **[L73 · RNN](https://ramshankar11.github.io/ml-learner/?lesson=73)** · Practise — Keep the scalar recurrence. Ask which weight is shared at all three steps and how a small change at the first time step reaches the third.
- **[L74 · LSTM](https://ramshankar11.github.io/ml-learner/?lesson=74)** · Add a step — Define tanh before evaluating tanh(1.9). Use tanh(x)=(e²ˣ−1)/(e²ˣ+1), so tanh(1.9)≈.956 and half is .478. Compute a candidate and output gate from weights once instead of only supplying their values.
- **[L75 · GRU](https://ramshankar11.github.io/ml-learner/?lesson=75)** · Add a step — Show a reset-gate computation as well as the final interpolation. Label which convention makes z=1 select the new candidate. Compare it with L74’s separate cell state.
- **[L76 · Residuals](https://ramshankar11.github.io/ml-learner/?lesson=76)** · Add a step — Add L57. Explain the derivative of the identity path and use a 2×2 example of I+J before applying its transpose. A residual path can improve gradient flow without guaranteeing it.
- **[L77 · Seq2Seq](https://ramshankar11.github.io/ml-learner/?lesson=77)** · Add a step — Define token, end marker and prefix before the product. Break P(a,b|x) into P(a|x)P(b|a,x) from L32. The general probability chain rule comes later at L88.
- **[L78 · Graph Networks](https://ramshankar11.github.io/ml-learner/?lesson=78)** · Practise — Retain the neighbor-order check. Show how a node with zero neighbors is handled and why each neighbor uses the same transformation.

### 12. Transformers from First Principles

- **[L79 · Tokens](https://ramshankar11.github.io/ml-learner/?lesson=79)** · Practise — The repeated pair and tie are concrete. Show the resulting token IDs and the L52 embedding rows. Distinguish learning merge rules from applying a fixed vocabulary.
- **[L80 · Position & RoPE](https://ramshankar11.github.io/ml-learner/?lesson=80)** · Add a step — Define queries and keys before rotating them. Teach the L81 projections first, or limit L80 to absolute positions and return to rotary positions after L82. Match radians to the lab’s degrees.
- **[L81 · Q K V](https://ramshankar11.github.io/ml-learner/?lesson=81)** · Practise — Keep the projection example. Use two input rows to show that the same matrices generate different queries, keys and values. Label which objects are learned and which depend on the current text.
- **[L82 · Attention](https://ramshankar11.github.io/ml-learner/?lesson=82)** · Clarify or correct — Clarify that only the softmax weights A must have rows summing to one. Score rows S need not. With scores [2,1], the total is 3, while the weights are [.731,.269]. Explain why dividing by √d controls variation.
- **[L83 · Masks](https://ramshankar11.github.io/ml-learner/?lesson=83)** · Practise — Keep the three zero-score rows. Show that a masked score has weight zero because exp(−∞) is interpreted as a limiting zero. Never normalize a fully masked valid row.
- **[L84 · Multi-Head](https://ramshankar11.github.io/ml-learner/?lesson=84)** · Add a step — Trace the two head outputs from different input projections before concatenating them. L84 begins its arithmetic after the heads have already produced their values.
- **[L85 · Transformer Block](https://ramshankar11.github.io/ml-learner/?lesson=85)** · Add a step — Carry the L84 output into one tiny block with consistent dimensions. The example currently starts with an assumed attention result. Show the two residuals and stop once to identify the trainable matrices.
- **[L86 · Architecture Types](https://ramshankar11.github.io/ml-learner/?lesson=86)** · Practise — Compare the same target position in causal self-attention and cross-attention. The source and target lengths make a good independent shape check.
- **[L87 · Model Scale](https://ramshankar11.github.io/ml-learner/?lesson=87)** · Add a step — Define big-O as a growth comparison. At fixed width, doubling the number of positions gives four times as many token pairs. Distinguish parameter count, score count, memory and runtime.

### 13. Generative & Multimodal Learning

- **[L88 · Generation](https://ramshankar11.github.io/ml-learner/?lesson=88)** · Add a step — Move the two-token product example before L77. Multiplying conditionals works even when events depend on one another, unlike multiplying their marginal probabilities.
- **[L89 · Autoencoder](https://ramshankar11.github.io/ml-learner/?lesson=89)** · Practise — Keep the lossy average example. Ask which different inputs map to the same latent value and why exact recovery then becomes impossible.
- **[L90 · VAE](https://ramshankar11.github.io/ml-learner/?lesson=90)** · Add a step — First name prior, posterior and approximate posterior. Use a simple discrete comparison from L38 and L121 before introducing the normal-distribution KL formula. Label the latter as a supplied identity until it is derived.
- **[L91 · GAN](https://ramshankar11.github.io/ml-learner/?lesson=91)** · Add a step — Write the two losses side by side and mark whose weights are fixed during each update. Explain the sign change from maximizing the discriminator’s score to minimizing its negative.
- **[L92 · Forward Diffusion](https://ramshankar11.github.io/ml-learner/?lesson=92)** · Add a step — Derive the accumulated signal from two steps. With β₁=β₂=.2 the retained fraction is .8×.8=.64. Explain why standard deviations use square roots.
- **[L93 · Reverse Diffusion](https://ramshankar11.github.io/ml-learner/?lesson=93)** · Add a step — The clean estimate is worked well. Add one explicit transition from a noisy sample to a less noisy sample with a named sampling rule, so the learner sees how repeated generation differs from one estimate.
- **[L94 · Flow Matching](https://ramshankar11.github.io/ml-learner/?lesson=94)** · Add a step — L92 calls clean data x₀. This example calls noise x₀. Announce that convention change. Derive the Euler step as current position plus velocity times elapsed time.
- **[L95 · Contrastive](https://ramshankar11.github.io/ml-learner/?lesson=95)** · Add a step — Two methods share one example. Give separate checks for matching an image with text and steering denoising with a prompt. Explain which of the two formulas the slider controls.

### 14. Reinforcement Learning & Decision Making

- **[L96 · MDP](https://ramshankar11.github.io/ml-learner/?lesson=96)** · Practise — Keep the immediate-versus-delayed choice. Ask at which discount the two options tie. 5γ=2 gives γ=.4. Separate a finite episode from an infinite sum.
- **[L97 · Bellman](https://ramshankar11.github.io/ml-learner/?lesson=97)** · Add a step — Distinguish evaluating a fixed policy from always choosing the best action. Add an uncertain next state to make the expectation visible, then use the deterministic case as a check.
- **[L98 · Q-Learning](https://ramshankar11.github.io/ml-learner/?lesson=98)** · Practise — Use the same state as L97 and label the old estimate, target, error and updated estimate. Ask what happens at a terminal state when the future contribution vanishes.
- **[L99 · Policy Gradient](https://ramshankar11.github.io/ml-learner/?lesson=99)** · Add a step — Link L34 and L43. Show that for p=sigmoid(z), d ln(p)/dz = p(1−p)/p = 1−p. Compute advantage from a return and baseline before supplying A=2.
- **[L100 · Actor Critic & PPO](https://ramshankar11.github.io/ml-learner/?lesson=100)** · Add a step — Include a negative-advantage calculation. With A=−2, ratio .5 and clipping range [.8,1.2], the minimum of −1 and −1.6 is −1.6. This makes the sign matter.
- **[L101 · Reward Design](https://ramshankar11.github.io/ml-learner/?lesson=101)** · Practise — Pair the click example with a success measure such as resolved tasks. Ask what an agent could optimize while making that success measure worse.
- **[L102 · RL Trace](https://ramshankar11.github.io/ml-learner/?lesson=102)** · Practise — Keep the trajectory. Recalculate with a higher first baseline so the sign reverses and explain which action becomes less attractive.

### 15. Large Language Models: Training to Inference

- **[L103 · Next-Token](https://ramshankar11.github.io/ml-learner/?lesson=103)** · Add a step — Spell out BOS and EOS, then pair every input with the next target. Complete the loss for all three predictions in one example, using one consistent vocabulary.
- **[L104 · Pretraining](https://ramshankar11.github.io/ml-learner/?lesson=104)** · Practise — Keep the two-probability calculation. Explain why exponentiating a mean negative log gives the reciprocal geometric mean of the assigned probabilities.
- **[L105 · SFT](https://ramshankar11.github.io/ml-learner/?lesson=105)** · Practise — Compare an answer-only loss mask to L83’s attention mask. A prompt token can be visible as context while contributing no direct loss term here.
- **[L106 · LoRA](https://ramshankar11.github.io/ml-learner/?lesson=106)** · Clarify or correct — Separate the frozen matrix rank from the update rank. W=I₂ has rank 2. The displayed AB has proportional columns and rank 1. The adapted matrix can still have rank 2.
- **[L107 · Preferences](https://ramshankar11.github.io/ml-learner/?lesson=107)** · Practise — Reverse the two answer scores and show why the preferred probability changes. Add 5 to both rewards to check that only their difference matters.
- **[L108 · RLHF](https://ramshankar11.github.io/ml-learner/?lesson=108)** · Add a step — Start with the two-response example before the expectation notation. Separate reward-model scoring, the fixed reference and the policy whose weights are updated.
- **[L109 · DPO](https://ramshankar11.github.io/ml-learner/?lesson=109)** · Add a step — Rather than supplying both log ratios, calculate them once from two pairs of probabilities. Identify the preferred and rejected answers before subtracting.
- **[L110 · Decoding](https://ramshankar11.github.io/ml-learner/?lesson=110)** · Practise — Retain the top-k and top-p contrast. Have the learner say why the surviving probabilities must be rescaled to sum to one before sampling.
- **[L111 · KV Cache](https://ramshankar11.github.io/ml-learner/?lesson=111)** · Add a step — Draw the new query row beside the earlier cached keys and values. Decode every factor in the byte count and give the 8 bits per byte conversion before L112.
- **[L112 · Quantization](https://ramshankar11.github.io/ml-learner/?lesson=112)** · Practise — Use a value outside the allowed integer range to illustrate clipping separately from rounding. Compare raw weight storage with total memory including L111’s cache.
- **[L113 · LLM Lifecycle](https://ramshankar11.github.io/ml-learner/?lesson=113)** · Practise — Ask which operations change stored weights and which only change context or sampling. A higher probability assigned to one token cannot establish overall model quality.

### 16. AI Systems & Production Foundations

- **[L114 · Vector Search](https://ramshankar11.github.io/ml-learner/?lesson=114)** · Add a step — Define the relevant set and retrieved set before their intersection. Show the false negative when document C is missed. Clarify why a relevant document may score poorly.
- **[L115 · RAG](https://ramshankar11.github.io/ml-learner/?lesson=115)** · Practise — Keep the token budget. Add one question where retrieval missed the answer and one where the model ignored good evidence. These are different failure modes.
- **[L116 · Agents](https://ramshankar11.github.io/ml-learner/?lesson=116)** · Add a step — Use a two-action example with an explicit tool result and stop condition. Multiply simple action and observation probabilities once before the general trajectory expression.
- **[L117 · Multimodal](https://ramshankar11.github.io/ml-learner/?lesson=117)** · Practise — Follow each of the four image patches through projection and concatenate them with five text tokens. Explain why a matching width alone does not establish matching meanings.
- **[L118 · Evaluation](https://ramshankar11.github.io/ml-learner/?lesson=118)** · Add a step — Connect standard error to L30 via binary variance p(1−p). Compare two models on the same questions and show why the totals alone hide which predictions changed.
- **[L119 · Compute & Scaling](https://ramshankar11.github.io/ml-learner/?lesson=119)** · Add a step — Explain the approximate factor 6 by counting a multiply and add in the forward pass and two similar products backward for a dense layer. State which overheads the estimate ignores.
- **[L120 · Production ML](https://ramshankar11.github.io/ml-learner/?lesson=120)** · Practise — Show two examples with different input averages but the same conditional rule. Then change the rule at a fixed input, making the two forms of drift distinguishable.

### 17. Modern Model Variants & Deeper Foundations

- **[L121 · Bayesian Learning](https://ramshankar11.github.io/ml-learner/?lesson=121)** · Add a step — Teach the two-hypothesis example earlier as preparation for L90. Show how the negative log of the Gaussian prior yields a quadratic weight penalty like L45.
- **[L122 · Uncertainty](https://ramshankar11.github.io/ml-learner/?lesson=122)** · Practise — The two-model calculation makes the variance split tangible. Ask what happens when the models agree on the mean but disagree about the noise.
- **[L123 · Distillation](https://ramshankar11.github.io/ml-learner/?lesson=123)** · Add a step — Explain the temperature factor as gradient scaling in a softened-target loss. Give pruning its own check. A zero stored weight does not automatically make execution faster.
- **[L124 · MoE](https://ramshankar11.github.io/ml-learner/?lesson=124)** · Add a step — Derive the three routing probabilities from a score vector once. Explain why routing most tokens to one expert can create a bottleneck even with a low average computation count.
- **[L125 · Efficient Attention](https://ramshankar11.github.io/ml-learner/?lesson=125)** · Add a step — Compute the running weighted value sum alongside the normalizer. For scores [0,1] and scalar values [2,4], the output is (2/e+4)/(1/e+1)≈3.462. Then separately count grouped KV heads.
- **[L126 · State Space](https://ramshankar11.github.io/ml-learner/?lesson=126)** · Practise — The scalar recurrence works. Compare the result with L73 and identify precisely which coefficient now depends on the current input.
- **[L127 · GRPO](https://ramshankar11.github.io/ml-learner/?lesson=127)** · Add a step — Use the L29 population calculation to derive the standardized rewards. Label the clipping term as one contribution. Explain what happens when all answers receive identical rewards.
- **[L128 · Distributed Training](https://ramshankar11.github.io/ml-learner/?lesson=128)** · Practise — Keep the uneven-worker example. Ask why averaging the workers equally changes the answer when they processed different numbers of valid tokens.
- **[L129 · Time Series](https://ramshankar11.github.io/ml-learner/?lesson=129)** · Practise — Test the forecast against a simple last-value baseline. Show the time boundary before creating any feature windows so that future data cannot enter training.
- **[L130 · Causal Reasoning](https://ramshankar11.github.io/ml-learner/?lesson=130)** · Add a step — Explain why one unit cannot reveal both potential outcomes at once. Give a counterexample where a difference between self-selected groups is explained by a third variable.

### 18. End-to-End Mastery

- **[L131 · Training by Hand](https://ramshankar11.github.io/ml-learner/?lesson=131)** · Add a step — Show L=ln(Σeᶻ)−zᵧ before the gradient. Differentiating the first term gives pⱼ and the second gives 1 only for the correct class. Then compute one earlier-layer gradient. The present example freezes h.
- **[L132 · System Design](https://ramshankar11.github.io/ml-learner/?lesson=132)** · Add a step — Separate the 21 review links into paths for forecasting, retrieval and decisions. Require one fresh scenario with a baseline, data split, metric and failure response. The existing FAQ check exercises only one path.

## Verification and limits

Run the type check, tests and production build using the [README](../README.md). The [study path tests](../src/data/firstPrinciples/studyPaths.test.ts) verify coverage, selected numerical results, links, lesson order and numeric input handling. The other suites cover equation rendering, guide structure and model calculations.

Browser checks on the production build covered all lessons at 390 and 1440 CSS pixels, all 132 Skill Tree previews, 11 labs with five tabs each, the comparison table, the Foundations sections, glossary searches, refresh and progress. Each of the 56 quizzes had exactly one accepted option. All 76 worksheet reviews were recorded separately from quiz passes. The 132 stored numeric answers were accepted and revealing them alone recorded zero passes. This tests input and scoring behavior. The browser replay uses the stored answers, so it cannot independently validate the mathematics of every solution.

Four lessons still had an internally scrollable equation area in the narrow layout. No page required horizontal scrolling in the two tested widths. Device fonts and viewport sizes can change wrapping.

A numerical answer alone cannot assess reasoning. Try a new input, explain why the output changes and name a case where the method fails. The original audit identified the Gaussian KL expression in L90 as a missing derivation. The [subsequent lesson walkthroughs](../src/data/depth/walkthroughs.ts) now derive that expression and the evidence lower bound. The [workshops](../src/data/depth/workshops.ts), [longer arguments](../src/data/depth/proofs.ts) and [paper Python exercises](../src/data/depth/traces.ts) support the transition to implementation. See the [current study instructions](../README.md) for how to use them.
