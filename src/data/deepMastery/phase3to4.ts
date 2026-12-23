import type { DeepMasterySpec } from './types';

/**
 * First-principles deep mastery guides for Lessons 15–27
 * (Phase 3: Deeper Matrix Geometry, Phase 4: Change, Slopes & Multivariable Calculus).
 */
export const DEEP_MASTERY_P3_P4: Record<number, DeepMasterySpec> = {
  15: {
    lessonId: 15,
    formulaQuestion:
      'Why do deep learning papers talk about shape (B, T, D) instead of just saying “a big list of numbers”?',
    formulaPieces: [
      {
        symbol: 'B (batch)',
        whyItIsHere:
          'Groups multiple independent examples (e.g., 32 sentences or 64 photos) so the GPU crunches them all in one parallel matrix multiply instead of waiting one by one.',
        ifRemoved:
          'You process one example at a time, wasting 95% of your GPU cores and getting much noisier gradient updates.',
      },
      {
        symbol: 'T (sequence / height×width)',
        whyItIsHere:
          'Tracks position within each example—token 1, token 2, ..., token T—so the model knows which word came before which.',
        ifRemoved:
          'You collapse the whole sentence into one pile and lose word order completely (“dog bites man” becomes identical to “man bites dog”).',
      },
      {
        symbol: 'D (feature / channel)',
        whyItIsHere:
          'Holds the rich meaning vector for each single item (for a pixel: R, G, B; for a word: 4,096 learned coordinates).',
        ifRemoved:
          'Every item shrinks to a single scalar, leaving no space to store distinct properties like color, syntax, tone, and topic side by side.',
      },
      {
        symbol: 'axis = −1',
        whyItIsHere:
          'Tells operations like Softmax or LayerNorm to act across the feature dimension (the last axis) independently for every batch item and position.',
        ifRemoved:
          'Normalizing across the wrong axis blends unrelated sentences in the batch together or leaks future tokens into past ones.',
      },
    ],
    workedExampleTitle: 'Tracing a mini-batch of 2 short sentences through a shape check',
    workedSteps: [
      'Sentence 1 has 4 words; Sentence 2 has 4 words. We encode each word as 3 numbers (say: animal-ness, action-ness, size).',
      'One word vector has shape (3,). One sentence of 4 words stacks 4 vectors into a table of shape (4, 3) — 12 numbers total.',
      'Stack both sentences together into a 3D tensor of shape (B=2, T=4, D=3) — 2 × 4 × 3 = 24 numbers total.',
      'To project every word from 3 features to 8 features, multiply by weight matrix W of shape (3, 8). The inner 3s cancel, leaving (2, 4, 8).',
      'Mental check: if you ask “what is the value at [1, 2, 0]?”, that means sentence #2 (index 1), word #3 (index 2), feature #1 (index 0).',
    ],
    sayOutLoud:
      'A tensor is just a nested box of numbers with labeled axes so you never confuse which dimension is examples, which is time or space, and which is features. Reading shapes like (B, T, D) lets you debug almost every neural network bug before you even run the code.',
    misconception: {
      myth: 'A 3D tensor has to be visualized as a physical cube in 3D space, so a 4D tensor is impossible to think about.',
      truth:
        'Tensors are bookkeeping cabinets, not geometry! A 4D image batch (B, C, H, W) is simply B folders, each holding C grayscale sheets of size H × W.',
    },
    modernAIBridge:
      'Every Transformer uses (B, T, D) tensors, and multi-head attention reshapes the last axis into (B, H, T, d_head) so H heads run in parallel inside one batched matrix multiply on Tensor Cores.',
  },

  16: {
    lessonId: 16,
    formulaQuestion:
      'Why is the 2×2 determinant written a·d − b·c with a minus sign, and why does 0 mean total disaster?',
    formulaPieces: [
      {
        symbol: 'a·d',
        whyItIsHere:
          'Measures the area of the main rectangle formed by stretching the x-axis by a and the y-axis by d.',
        ifRemoved:
          'You lose the core scaling magnitude; a pure horizontal/vertical stretch [[a,0],[0,d]] literally scales area by a·d.',
      },
      {
        symbol: '− b·c',
        whyItIsHere:
          'Subtracts the overlapping corner/tilt region introduced when the two basis arrows lean toward each other (shear or twist).',
        ifRemoved:
          'Two identical arrows like [[1,1],[1,1]] would falsely claim area 1 instead of 0, even though they squished the entire plane onto a single flat line.',
      },
      {
        symbol: 'sign (+ or −)',
        whyItIsHere:
          'Tells you whether space kept its handedness (+: grid still reads counter-clockwise) or got flipped like looking in a mirror (−).',
        ifRemoved:
          'You could scale area by 2 via a reflection and confuse a mirror flip with a clean stretch.',
      },
      {
        symbol: 'det = 0',
        whyItIsHere:
          'Flags that the columns are linearly dependent—at least one whole dimension got crushed to zero thickness.',
        ifRemoved:
          'Without checking for 0, you divide by zero when trying to invert the matrix or compute log-determinants.',
      },
    ],
    workedExampleTitle: 'Comparing a stretch, a shear, and a flat squish on the unit square',
    workedSteps: [
      'Start with the unit square: corners at (0,0), (1,0), (1,1), (0,1). Its area is 1.',
      'Stretch matrix [[3, 0], [0, 2]] sends (1,0)→(3,0) and (0,1)→(0,2). det = 3·2 − 0·0 = 6. New rectangle has area 6.',
      'Shear matrix [[1, 1], [0, 1]] tilts the square into a leaning parallelogram of base 1 and height 1. det = 1·1 − 1·0 = 1. Area is unchanged!',
      'Flip matrix [[−1, 0], [0, 1]] mirrors left/right. det = (−1)·1 − 0 = −1. Same area 1, reversed orientation.',
      'Squish matrix [[2, 4], [1, 2]]: column 2 is just 2× column 1. det = 2·2 − 4·1 = 0. The entire 2D plane collapses onto one line—area is 0.',
    ],
    sayOutLoud:
      'The determinant is the single number telling you how much a matrix scales areas or volumes, with a minus sign if it flips space inside out. Whenever the determinant hits zero, the transformation flattened at least one dimension, so distinct inputs collided onto the same output and can never be separated again.',
    misconception: {
      myth: 'The determinant measures how “big” the entries of a matrix are.',
      truth:
        'A matrix with huge numbers like [[1000, 2000], [500, 1000]] has determinant 0 because its columns point along the exact same line.',
    },
    modernAIBridge:
      'Normalizing Flow generative models and Gaussian covariance formulas compute log|det(J)| to track how probability density stretches or concentrates when a neural network warps latent noise into real data.',
  },

  17: {
    lessonId: 17,
    formulaQuestion:
      'Why does A⁻¹ only exist when det(A) ≠ 0, and why do neural networks avoid inverting huge matrices directly?',
    formulaPieces: [
      {
        symbol: 'A⁻¹ · A = I',
        whyItIsHere:
          'Defines the inverse as the exact “undo button” matrix that sends every warped point right back where it started (the identity matrix I).',
        ifRemoved:
          'Applying A⁻¹ would leave space distorted instead of restoring original coordinates x from outputs b.',
      },
      {
        symbol: '1 / det(A)',
        whyItIsHere:
          'Because A multiplied area/volume by det(A), undoing it must shrink area back by 1/det(A).',
        ifRemoved:
          'The undo map would recover the right direction but leave every vector scaled by the wrong factor.',
      },
      {
        symbol: 'rank(A)',
        whyItIsHere:
          'Counts how many genuinely independent directions actually survive the transformation (dimension of the column space).',
        ifRemoved:
          'You would think a 100×100 matrix holds 100 independent features when it might really live inside a flat 3D sheet (rank 3).',
      },
      {
        symbol: 'null space (Ax = 0)',
        whyItIsHere:
          'Names the exact set of nonzero inputs that get squished to zero—the information permanently erased by A.',
        ifRemoved:
          'You could miss that adding any null-space vector to x produces the exact same output b, making the solution non-unique.',
      },
    ],
    workedExampleTitle: 'Why a full-rank 2×2 matrix unscrambles x while a rank-1 matrix loses it forever',
    workedSteps: [
      'Take A = [[2, 0], [0, 5]]. It stretches x by 2 and y by 5, so det = 10 ≠ 0 and rank = 2.',
      'Suppose output b = (6, 20). The undo button A⁻¹ = [[1/2, 0], [0, 1/5]] gives x = (3, 4). Check: [[2,0],[0,5]]·(3,4) = (6, 20).',
      'Now take B = [[1, 1], [2, 2]]. det = 2 − 2 = 0 and rank = 1 because row 2 is just 2× row 1.',
      'Both x₁ = (3, 0) and x₂ = (1, 2) map to the exact same output b = (3, 6). No function on Earth can look at (3, 6) and know whether you started at (3, 0) or (1, 2)!',
      'In machine learning, adding a tiny ridge term λI to XᵀX lifts zero eigenvalues slightly above zero so the system becomes safely invertible.',
    ],
    sayOutLoud:
      'Inverting a matrix means playing a linear transformation backward to recover the input. You can only do that if no dimensions were flattened to zero (full rank, nonzero determinant)—otherwise multiple inputs land on the same spot and the lost clue is gone for good.',
    misconception: {
      myth: 'If a matrix is invertible on paper, computing A⁻¹ directly on a computer gives the best solution to Ax = b.',
      truth:
        'Directly forming A⁻¹ is slow and numerically fragile when det(A) is near zero; solvers use QR/Cholesky decomposition or iterative gradient descent instead.',
    },
    modernAIBridge:
      'LoRA (Low-Rank Adaptation) fine-tunes giant LLMs by freezing huge weight matrices W and adding a tiny rank-8 update B·A—exploiting the fact that task adaptations live in a very low-rank subspace.',
  },

  18: {
    lessonId: 18,
    formulaQuestion:
      'Why does the change-of-basis formula look like a sandwich P⁻¹ · A · P instead of just multiplying by P once?',
    formulaPieces: [
      {
        symbol: 'P (right side)',
        whyItIsHere:
          'First translates a vector written in the friend’s tilted grid coordinates back into our standard grid coordinates.',
        ifRemoved:
          'You apply matrix A directly to coordinates expressed in the wrong ruler, mixing two incompatible grids.',
      },
      {
        symbol: 'A (middle)',
        whyItIsHere:
          'Performs the actual geometric action (rotate, stretch, project) in standard coordinates where we already know its formula.',
        ifRemoved:
          'P⁻¹·P just collapses to the identity—you translated there and right back without doing any transformation.',
      },
      {
        symbol: 'P⁻¹ (left side)',
        whyItIsHere:
          'Translates the resulting transformed vector back out of standard coordinates into the friend’s tilted grid language.',
        ifRemoved:
          'Your answer ends up in the wrong coordinate system even though the input started in the friend’s system.',
      },
      {
        symbol: 'order (right→left)',
        whyItIsHere:
          'Functions compose right-to-left: P acts first on v, then A acts on P·v, then P⁻¹ acts on A·P·v.',
        ifRemoved:
          'Swapping P and P⁻¹ translates in the backward direction and scrambles every single coordinate.',
      },
    ],
    workedExampleTitle: 'Describing a horizontal stretch in a 45°-tilted coordinate system',
    workedSteps: [
      'Say P has tilted basis columns: b₁ = (1, 1) and b₂ = (1, −1). So vector [1, 0]_tilted means 1·(1,1) + 0·(1,−1) = (1, 1) in standard grid.',
      'Step 1 (translate in): multiply [1, 0]_tilted by P → (1, 1)_std.',
      'Step 2 (apply A): suppose A flips y sign: A = [[1, 0], [0, −1]]. It sends (1, 1)_std → (1, −1)_std.',
      'Step 3 (translate out): what is (1, −1)_std in the tilted grid? It is literally b₂, so P⁻¹·(1, −1)_std = [0, 1]_tilted!',
      'Notice the whole matrix P⁻¹AP simply swaps b₁ and b₂: [[0, 1], [1, 0]]—same physical flip, just spoken in tilted coordinates.',
    ],
    sayOutLoud:
      'Change of basis is the translate-in, do-the-work, translate-out sandwich: P⁻¹·A·P. The physical arrow and warp never change—only the grid numbers used to describe them—and choosing the right grid turns messy coupled matrices into simple diagonal ones.',
    misconception: {
      myth: 'P⁻¹AP creates a brand-new transformation with different geometry than A.',
      truth:
        'A and P⁻¹AP are the exact same transformation viewed from two different coordinate rulers; they even share the exact same determinant and eigenvalues.',
    },
    modernAIBridge:
      'Transformer embeddings constantly switch basis via learned Q/K/V projections, and Rotary Position Embeddings (RoPE) rotate pairs of coordinates into a 2D relative-angle basis where distance between tokens becomes a simple dot product.',
  },

  19: {
    lessonId: 19,
    formulaQuestion:
      'Why does A·v = λ·v matter so much when it looks like a weird special case?',
    formulaPieces: [
      {
        symbol: 'v (eigenvector)',
        whyItIsHere:
          'A nonzero direction that stays on its exact same line after matrix A warps space—it refuses to twist off-axis.',
        ifRemoved:
          'Almost every vector spins to a new angle, making repeated multiplication A¹⁰⁰·x impossible to predict mentally.',
      },
      {
        symbol: 'λ (eigenvalue)',
        whyItIsHere:
          'The simple scalar stretch factor telling you whether direction v grows (|λ|>1), shrinks (|λ|<1), flips (λ<0), or dies (λ=0).',
        ifRemoved:
          'You know which axes stay put, but not which ones dominate versus vanish after many steps.',
      },
      {
        symbol: 'A·v = λ·v',
        whyItIsHere:
          'Turns a complicated full matrix multiplication into multiplying a single number λ, so applying A ten times just becomes λ¹⁰·v.',
        ifRemoved:
          'You cannot decouple the system into independent axes for PCA, Markov chains, or stability analysis.',
      },
      {
        symbol: 'det(A − λI) = 0',
        whyItIsHere:
          'Rewrites A·v = λ·v as (A − λI)·v = 0; a nonzero solution v exists only when A − λI squishes space flat (determinant zero).',
        ifRemoved:
          'The only solution would be the useless zero vector v = 0.',
      },
    ],
    workedExampleTitle: 'Finding what survives after multiplying by A ten times in a row',
    workedSteps: [
      'Take A = [[3, 0], [0, 0.5]]. Notice it stretches x by 3 and halves y.',
      'Test v₁ = (1, 0): A·(1, 0) = (3, 0) = 3·(1, 0). Same direction! Eigenvalue λ₁ = 3.',
      'Test v₂ = (0, 1): A·(0, 1) = (0, 0.5) = 0.5·(0, 1). Same direction! Eigenvalue λ₂ = 0.5.',
      'Start at x₀ = (1, 1) = v₁ + v₂. After 10 steps: A¹⁰·x₀ = 3¹⁰·(1,0) + 0.5¹⁰·(0,1) = (59049, 0.00098).',
      'Almost 100% of the vector now points along the largest-eigenvalue direction—that is literally why exploding/vanishing gradients happen in deep nets!',
    ],
    sayOutLoud:
      'Eigenvectors are the stubborn directions that only stretch or shrink when a matrix warps space, and their eigenvalues are the stretch factors. Because applying a matrix repeatedly just raises each eigenvalue to a power, the biggest eigenvalue completely takes over in PCA, PageRank, and deep network stability.',
    misconception: {
      myth: 'Every square matrix has nice real perpendicular eigenvectors.',
      truth:
        'A pure 90° rotation spins every real vector off its line (no real eigenvectors!). Symmetric matrices like covariance matrices are the lucky ones guaranteed to have real, perpendicular eigenvectors.',
    },
    modernAIBridge:
      'PCA finds the top eigenvectors of data covariance, spectral normalization bounds layer weights by their largest singular value (from SVD, the cousin of eigenvectors), and Hessian eigenvalues reveal sharp vs flat minima that determine whether an LLM generalizes.',
  },

  20: {
    lessonId: 20,
    formulaQuestion:
      'Why do we write lim (h → 0) [f(x+h) − f(x)] / h instead of just plugging in h = 0 right away?',
    formulaPieces: [
      {
        symbol: 'f(x + h) − f(x)',
        whyItIsHere:
          'Measures the tiny vertical change (“rise”) in output when you nudge the input sideways by a tiny step h.',
        ifRemoved:
          'You only know the height f(x), not whether the function is climbing, falling, or flat at that spot.',
      },
      {
        symbol: '/ h',
        whyItIsHere:
          'Divides the vertical change by the horizontal nudge (“run”) so you get steepness per unit input—a rate of change.',
        ifRemoved:
          'Making h smaller would always make the change approach 0, telling you nothing about steepness.',
      },
      {
        symbol: 'lim (h → 0)',
        whyItIsHere:
          'Lets you zoom in forever so any smooth curve flattens into a straight line without ever committing the illegal crime of dividing by 0/0.',
        ifRemoved:
          'Plugging in h = 0 directly produces 0 / 0, which is undefined garbage.',
      },
      {
        symbol: 'sign & size of f′(x)',
        whyItIsHere:
          'Positive means nudging x right pushes f up; negative means f drops; larger magnitude means steeper sensitivity.',
        ifRemoved:
          'In training, you would not know which direction to move a weight—or how urgently it needs to move.',
      },
    ],
    workedExampleTitle: 'Zooming in on f(x) = x² at x = 3 to watch the secant lock onto 6',
    workedSteps: [
      'At x = 3, f(3) = 9. Try a chunky step h = 1: [f(4) − f(3)] / 1 = (16 − 9) / 1 = 7.',
      'Shrink to h = 0.1: [f(3.1) − f(3)] / 0.1 = (9.61 − 9) / 0.1 = 6.1.',
      'Shrink to h = 0.01: [f(3.01) − f(3)] / 0.01 = (9.0601 − 9) / 0.01 = 6.01.',
      'Algebraically, [(x+h)² − x²] / h = (2xh + h²) / h = 2x + h. Once h cancels, setting h → 0 cleanly gives 2x = 6!',
      'Meaning: right near x = 3, if you nudge x by +0.001, output x² jumps by about 6 × 0.001 = +0.006.',
    ],
    sayOutLoud:
      'A derivative is the local sensitivity multiplier: if you wiggle the input by a tiny hair, how many hairs does the output wiggle? You take the limit as the step shrinks toward zero so curves look straight without ever dividing zero by zero.',
    misconception: {
      myth: 'A derivative is just a formula trick like “bring the exponent down” detached from real numbers.',
      truth:
        'You can always test any derivative numerically in one line: [f(x + 0.0001) − f(x − 0.0001)] / 0.0002. That is called gradient checking, and ML engineers use it to catch buggy backprop code!',
    },
    modernAIBridge:
      'Every parameter update in PyTorch/JAX rests on derivatives telling the optimizer how much the loss shifts per microscopic nudge of each weight—computed analytically by autograd instead of slow finite differences.',
  },

  21: {
    lessonId: 21,
    formulaQuestion:
      'Why is the slope of eˣ itself (eˣ) and the slope of ln(x) specifically 1/x?',
    formulaPieces: [
      {
        symbol: 'd/dx (xⁿ) = n·xⁿ⁻¹',
        whyItIsHere:
          'Nudging an n-dimensional cube of side x adds n flat faces of area xⁿ⁻¹ (plus tiny corners that vanish when dx → 0).',
        ifRemoved:
          'You miss the factor n, which captures how all n sides grow simultaneously.',
      },
      {
        symbol: 'd/dx (eˣ) = eˣ',
        whyItIsHere:
          'Base e ≈ 2.71828 is the unique number engineered so the curve’s steepness at every point equals its exact current height.',
        ifRemoved:
          'Any other base like 2ˣ drags an annoying extra constant ln(2) ≈ 0.693 into every single derivative.',
      },
      {
        symbol: 'd/dx (ln x) = 1/x',
        whyItIsHere:
          'Since ln(x) reverses eˣ, its slope flips eˣ’s slope upside down: when x = eʸ grows fast, ln(x) flattens proportionally to 1/x.',
        ifRemoved:
          'You lose the magical cancellation that makes cross-entropy gradients simplify to clean (prediction − target)!',
      },
      {
        symbol: 'd/dx (sin x) = cos x',
        whyItIsHere:
          'As a point spins around the unit circle, its vertical velocity at angle x matches its horizontal coordinate cos(x).',
        ifRemoved:
          'Oscillating signals and Fourier/wave models could not track phase shifts properly.',
      },
    ],
    workedExampleTitle: 'Checking three classic slope rules with a real nudge dx = 0.001',
    workedSteps: [
      'Square area x² at x = 5: bumping side from 5 to 5.001 adds two thin strips of area 5 × 0.001 each = 0.010, plus a tiny corner 0.000001. Ratio ≈ 10 = 2·5.',
      'Exponential eˣ at x = 1: e¹ ≈ 2.71828 and e¹·⁰⁰¹ ≈ 2.72100. Difference / 0.001 ≈ 2.72 ≈ e¹ itself!',
      'Natural log ln(x) at x = 10: ln(10) ≈ 2.30259 and ln(10.01) ≈ 2.30358. Difference / 0.01 ≈ 0.10 = 1/10!',
      'Notice the intuition for ln(x): going from $10 to $11 is a 10% raise (slope 1/10); going from $100 to $101 is only a 1% raise (slope 1/100).',
    ],
    sayOutLoud:
      'Power rule comes from adding thin faces to a growing square or cube; eˣ was deliberately chosen so its slope equals its height; and ln(x) has slope 1/x because going from 10 to 11 feels ten times bigger proportionally than going from 100 to 101.',
    misconception: {
      myth: 'The constant e appears in calculus by weird coincidence.',
      truth:
        'e is defined to be the base where d/dx (bˣ) = 1 · bˣ. That makes calculus, probability Gaussians, softmax, and cross-entropy gradients maximally clean with no extra scaling constants.',
    },
    modernAIBridge:
      'When softmax (using eˣ) meets cross-entropy loss (using ln), the 1/x derivative from ln cancels the eˣ denominator cleanly, giving LLMs the rock-solid gradient (p_predicted − p_true).',
  },

  22: {
    lessonId: 22,
    formulaQuestion:
      'Why does the Chain Rule multiply local slopes together instead of adding them?',
    formulaPieces: [
      {
        symbol: 'df/dg',
        whyItIsHere:
          'Answers: “how much does the final output wiggle when the middle number g wiggles by 1 unit?”',
        ifRemoved:
          'You only know how the input changed the middle number, with no idea whether the final layer amplified or ignored it.',
      },
      {
        symbol: 'dg/dx',
        whyItIsHere:
          'Answers: “how much does the middle number g wiggle when your input/weight x wiggles by 1 unit?”',
        ifRemoved:
          'You stop halfway back and never assign blame to the earlier layer’s knob x.',
      },
      {
        symbol: '× (multiply)',
        whyItIsHere:
          'Sensitivities compound like gear ratios: if gear A turns 3× faster than the pedal and gear B turns 5× faster than gear A, gear B turns 3 × 5 = 15× faster.',
        ifRemoved:
          'Adding (3 + 5 = 8) completely breaks the real ratio (and predicts nonzero motion even when one gear is frozen at 0!).',
      },
      {
        symbol: 'Product Rule (fg)′ = f′g + fg′',
        whyItIsHere:
          'When two moving things multiply (a rectangle of width f and height g), nudging both adds a right strip f′·g AND a top strip f·g′.',
        ifRemoved:
          'You forget to pass gradient through one of the two factors—breaking attention Q·K products and residual gates.',
      },
    ],
    workedExampleTitle: 'Chaining three simple machines and watching a nudge multiply',
    workedSteps: [
      'Suppose input x = 2 goes into g(x) = 3x (so g = 6), then into h(g) = g² (so h = 36).',
      'Local slopes: dg/dx = 3 (middle moves 3× as fast as x), and dh/dg = 2g = 12 (output moves 12× as fast as g).',
      'Chain Rule prediction: dh/dx = 12 × 3 = 36.',
      'Check directly with a tiny nudge x = 2.001: g = 6.003, h = 6.003² = 36.036009. Change in h is 0.036009 ≈ 36 × 0.001!',
      'Notice what happens if g is a ReLU stuck at 0: local slope is 0, so 12 × 0 = 0—multiplying kills the entire chain of blame downstream.',
    ],
    sayOutLoud:
      'The Chain Rule works just like linked gears or currency exchange rates: to turn dollars into yen through euros, you multiply the exchange rates together. Backpropagation is literally the Chain Rule run backward from the final loss through every layer, multiplying each node’s local slope along the path.',
    misconception: {
      myth: 'Backpropagation is some exotic separate algorithm invented for neural networks.',
      truth:
        'Backpropagation is just the Chain Rule applied efficiently from right to left (output to input) so you reuse intermediate numbers instead of recomputing them a million times.',
    },
    modernAIBridge:
      'Autograd engines in PyTorch, JAX, and TensorFlow build a live tape of every operation during the forward pass and walk it backward multiplying local Chain Rule slopes to update billions of LLM weights in a single pass.',
  },

  23: {
    lessonId: 23,
    formulaQuestion:
      'Why does adding up thin rectangle areas under a curve magically undo taking a derivative?',
    formulaPieces: [
      {
        symbol: '∫ (stretched S)',
        whyItIsHere:
          'Literally stands for “Sum”—adding up infinitely many skinny vertical strips across an interval from a to b.',
        ifRemoved:
          'You only get one snapshot value f(x) instead of the accumulated total over time or probability space.',
      },
      {
        symbol: 'f(x)',
        whyItIsHere:
          'Sets the height of each thin strip (e.g., speed at time t, or probability density at value x).',
        ifRemoved:
          'Every strip would have height 1, measuring only width (b − a) instead of the accumulated quantity.',
      },
      {
        symbol: 'dx',
        whyItIsHere:
          'Sets the infinitesimally thin width of each strip; multiplying height × width = tiny chunk of area (e.g., speed × tiny time = tiny distance).',
        ifRemoved:
          'Adding heights alone without multiplying by width gives infinity as you slice more finely!',
      },
      {
        symbol: 'a to b (bounds)',
        whyItIsHere:
          'Pins down where accumulation starts and stops—for probability density curves, integrating a to b gives the exact chance of landing inside [a, b].',
        ifRemoved:
          'You only get a family of curves shifted by an unknown constant “+ C” instead of a concrete number.',
      },
    ],
    workedExampleTitle: 'From car speed to distance traveled, and why total probability equals 1',
    workedSteps: [
      'Suppose a car drives at a steady 60 mph for 2 hours. On a speed-vs-time graph, the rectangle has height 60, width 2, area 120 miles.',
      'Now suppose speed ramps steadily from 0 to 60 mph over 2 hours (triangle). Area = 0.5 × base 2 × height 60 = 60 miles.',
      'Reverse it: the derivative of distance d(t) = 15t² is speed v(t) = 30t. Evaluating d(2) − d(0) = 60 − 0 gives the exact same triangle area!',
      'In statistics, a continuous bell curve can have height 0.4 at its peak—probability is NEVER the height at one exact point (width 0 → area 0); it is the area between two bounds a and b.',
    ],
    sayOutLoud:
      'Integration is adding up tiny slices of height times width to turn a rate back into a total—like turning speed into distance, or probability density into actual odds between two numbers. It undoes derivatives because the total accumulated change equals the sum of all tiny changes along the way.',
    misconception: {
      myth: 'For a continuous bell curve, f(x) = 0.4 means a 40% chance of getting that exact number.',
      truth:
        'Probability is area, not height! A probability density can even exceed 1.0 as long as its thin width keeps the total area under the whole curve equal to exactly 1.',
    },
    modernAIBridge:
      'Diffusion models and Flow Matching train neural networks to reverse an integral—turning random Gaussian noise into a clean image by integrating tiny learned denoising velocity steps (an ODE/SDE) from t = 1 down to t = 0.',
  },

  24: {
    lessonId: 24,
    formulaQuestion:
      'Why isn’t the first derivative (slope = 0) enough to know whether you’re at a bottom, a top, or a ledge?',
    formulaPieces: [
      {
        symbol: 'f″(x) > 0',
        whyItIsHere:
          'Means the slope itself is increasing from negative → zero → positive, forming an upward bowl (local minimum you want in loss!).',
        ifRemoved:
          'You know the ground is flat right here, but you could be balancing on a sharp hilltop instead of sitting safely in a valley.',
      },
      {
        symbol: 'f″(x) < 0',
        whyItIsHere:
          'Means the slope is turning downward like an upside-down bowl (hilltop / local maximum).',
        ifRemoved:
          'A naive solver stops happily at the highest loss peak just because the slope hit zero.',
      },
      {
        symbol: '½ f″(a)(x−a)²',
        whyItIsHere:
          'The Taylor expansion’s quadratic bowl term captures how fast the real curve bends away from its straight tangent line.',
        ifRemoved:
          'You assume the curve stays flat forever, causing huge overshoots when taking optimization steps.',
      },
      {
        symbol: '1 / 2! (the ½)',
        whyItIsHere:
          'Cancels the factor of 2 that drops down when you differentiate (x−a)² twice, so the parabola’s 2nd derivative matches f″(a) exactly.',
        ifRemoved:
          'Your approximating bowl would bend twice as sharply as the actual function.',
      },
    ],
    workedExampleTitle: 'Diagnosing three flat spots (slope = 0) using curvature',
    workedSteps: [
      'Curve 1: f(x) = x² at x = 0. Slope f′(0) = 0. Curvature f″(0) = +2 (positive → upward bowl → minimum!).',
      'Curve 2: f(x) = −x² at x = 0. Slope f′(0) = 0. Curvature f″(0) = −2 (negative → upside-down hill → maximum!).',
      'Curve 3: f(x) = x³ at x = 0. Slope f′(0) = 0. Curvature f″(0) = 0 (flat shelf going up left-to-right → saddle/inflection point!).',
      'Bonus optimization intuition: in a super narrow canyon (huge f″), a learning rate too big bounces wildly from wall to wall; Newton’s method divides the step by f″ to land straight in the middle!',
    ],
    sayOutLoud:
      'The first derivative tells you which way the road tilts right now; the second derivative tells you how sharply the road bends like a bowl or a hill. Knowing curvature helps you tell true valleys from hilltops and explains why steep narrow ravines make gradient descent zigzag.',
    misconception: {
      myth: 'If a curve has huge curvature, it is also very steep.',
      truth:
        'At the very bottom of a sharp U-shaped canyon (like y = 100x² at x = 0), slope is exactly zero while curvature is huge (200).',
    },
    modernAIBridge:
      'Second-order optimizers like Newton, L-BFGS, K-FAC, and Shampoo approximate the curvature matrix (Hessian) to take smarter steps across ill-conditioned valleys, while Sharpness-Aware Minimization (SAM) seeks wide, flat bowls for better generalization.',
  },

  25: {
    lessonId: 25,
    formulaQuestion:
      'Why does the curly ∂ symbol exist when we already have the regular derivative d?',
    formulaPieces: [
      {
        symbol: '∂ (curly d)',
        whyItIsHere:
          'Signals a promise: “I am nudging ONLY this one knob while freezing every other input variable completely still.”',
        ifRemoved:
          'Writing dL/dw when L depends on millions of weights could mislead you into wondering if other weights also shifted simultaneously.',
      },
      {
        symbol: '∂L / ∂w₁',
        whyItIsHere:
          'Measures the slice-slope of loss L if you walk strictly east/west along weight w₁ without moving north/south along w₂.',
        ifRemoved:
          'You cannot update weight w₁ individually because you do not know its personal share of the slope.',
      },
      {
        symbol: 'fixed others',
        whyItIsHere:
          'Turns a scary million-dimensional landscape into a million simple 1D curves—every other variable is treated as a boring constant.',
        ifRemoved:
          'Trying to differentiate all million dimensions interactively at once becomes intractable.',
      },
      {
        symbol: 'slice view',
        whyItIsHere:
          'Geometrically slices a 3D mountain with a flat sheet of glass parallel to one axis and reads the slope of the cut edge.',
        ifRemoved:
          'You lose the visual link between partial derivatives and simple 2D hill slopes.',
      },
    ],
    workedExampleTitle: 'Slicing the bowl L(w₁, w₂) = w₁² + 3·w₁·w₂ + 2·w₂² at (1, 2)',
    workedSteps: [
      'Hold w₂ frozen at 2 like a plain constant number. The formula becomes w₁² + 6·w₁ + 8.',
      'Differentiate w₁ normally: ∂L/∂w₁ = 2w₁ + 6. At w₁ = 1, the east-west slope is +8.',
      'Now hold w₁ frozen at 1. The formula becomes 1 + 3·w₂ + 2·w₂².',
      'Differentiate w₂ normally: ∂L/∂w₂ = 3 + 4w₂. At w₂ = 2, the north-south slope is +11.',
      'Notice the rule: whenever w₂ is frozen, the derivative of w₂² is 0 just like the derivative of the number 5 is 0!',
    ],
    sayOutLoud:
      'A partial derivative is just a normal 1D derivative where you temporarily pretend every other input is a frozen constant number. It lets you test each dial in a giant model one by one: “if I nudge only this dial, does my error go up or down?”',
    misconception: {
      myth: 'If ∂L/∂w₁ is positive, changing w₁ and w₂ together will also increase L.',
      truth:
        'Each partial slope only describes moving along that single axis alone—if you step down steeply enough along w₂ at the same time, total loss can easily drop.',
    },
    modernAIBridge:
      'Training a 70-billion-parameter LLM simply computes 70 billion partial derivatives (∂L/∂θᵢ) in one backward pass—one number for every single weight in the network.',
  },

  26: {
    lessonId: 26,
    formulaQuestion:
      'Why does packing partial slopes into one vector ∇f always point straight UPHILL—and cross contour rings at 90°?',
    formulaPieces: [
      {
        symbol: '∇ (nabla / del)',
        whyItIsHere:
          'Shorthand operator that collects every partial derivative into one single arrow: ∇f = [∂f/∂x₁, ∂f/∂x₂, ..., ∂f/∂xₙ].',
        ifRemoved:
          'You have a scattered pile of separate slopes instead of one geometric direction vector in parameter space.',
      },
      {
        symbol: '−∇L (minus sign)',
        whyItIsHere:
          'Because ∇L points straight toward the steepest INCREASE in height, slapping a minus sign flips it straight toward steepest DECREASE in loss.',
        ifRemoved:
          'Without the minus sign, gradient “ascent” happily climbs up the error mountain until loss hits infinity!',
      },
      {
        symbol: '∇f · u (dot product)',
        whyItIsHere:
          'To measure steepness walking in any unit direction u, just take the dot product—which maxes out when u aligns 100% with ∇f.',
        ifRemoved:
          'You cannot prove why following ∇f (and no diagonal compromise) gives the fastest possible climb or drop.',
      },
      {
        symbol: '⊥ contour lines',
        whyItIsHere:
          'Walking along a flat level ring changes height by 0, so ∇f · tangent = 0—meaning the gradient always meets contour lines at 90°.',
        ifRemoved:
          'You might wander sideways along a ridge instead of cutting straight across toward the valley bottom.',
      },
    ],
    workedExampleTitle: 'Finding the steepest escape arrow on a tilted loss bowl',
    workedSteps: [
      'Take L(x, y) = x² + 4y² at point (2, 1). Current loss = 4 + 4 = 8.',
      'Compute partial slopes: ∂L/∂x = 2x = 4, and ∂L/∂y = 8y = 8. So gradient ∇L = (4, 8).',
      'Walking uphill? Move along (4, 8). Walking downhill? Flip it: −∇L = (−4, −8).',
      'Take a tiny step with learning rate η = 0.1: new point = (2, 1) + 0.1·(−4, −8) = (1.6, 0.2).',
      'Check new loss: 1.6² + 4·0.2² = 2.56 + 0.16 = 2.72! One single step slashed error from 8.00 down to 2.72.',
    ],
    sayOutLoud:
      'The gradient is simply all the individual partial slopes stacked into one compass arrow. It always points straight uphill perpendicular to elevation rings, so walking in the opposite direction (−∇L) is the single fastest immediate step downhill.',
    misconception: {
      myth: 'The steepest downhill arrow always points straight toward the bottom of the valley.',
      truth:
        'In a skinny stretched ellipse (like x² + 100y²), the gradient points mostly sideways at the steep walls instead of down the flat canyon floor toward (0,0)—that is why momentum and Adam exist!',
    },
    modernAIBridge:
      'Modern optimizers (AdamW, Muon, Adafactor) rescale each coordinate of −∇L using running averages of gradient size so the effective step actually points toward the valley bottom instead of ricocheting off steep canyon walls.',
  },

  27: {
    lessonId: 27,
    formulaQuestion:
      'In a billion-dimensional loss landscape, aren’t we doomed to get stuck in terrible local minima?',
    formulaPieces: [
      {
        symbol: '∇L = 0 (critical point)',
        whyItIsHere:
          'Flags every completely flat spot where slope is zero in all directions—could be a valley bottom, hilltop, OR horse saddle.',
        ifRemoved:
          'Gradient descent does not stop there; it keeps rolling wherever slope is nonzero.',
      },
      {
        symbol: 'saddle point',
        whyItIsHere:
          'A flat spot that curves UP along some directions and DOWN along others (like the middle of a Pringle chip or horse saddle).',
        ifRemoved:
          'You wrongly assume every flat spot where training pauses is a permanent local minimum trap.',
      },
      {
        symbol: 'all λ > 0 (convex)',
        whyItIsHere:
          'If every direction curves upward (like a single clean salad bowl), ANY flat spot is guaranteed to be the single global best answer.',
        ifRemoved:
          'Non-convex problems can have multiple valleys and flat plateaus where starting position and noise matter.',
      },
      {
        symbol: 'noise / momentum',
        whyItIsHere:
          'Helps kick parameters off flat saddle plateaus so they find a downward escape direction and keep improving.',
        ifRemoved:
          'Pure full-batch gradient descent can crawl painfully slowly right near a saddle point where slopes are near zero.',
      },
    ],
    workedExampleTitle: 'Why high-dimensional flat spots are almost always saddles, not traps',
    workedSteps: [
      'Imagine a flat spot in 1 dimension: toss a coin — 50% chance it curves UP (minimum), 50% chance it curves DOWN (maximum).',
      'Now try 2 independent dimensions: chance BOTH curve UP is (½)² = 25%. Chance it is a mixed saddle is 50%.',
      'Now try just 10 dimensions: chance ALL 10 curve UP is (½)¹⁰ = 1 in 1,024 (0.1%)!',
      'At 1,000,000 dimensions (tiny neural net), the chance a random flat spot is a true local trap is essentially ZERO—there is almost always a downhill escape direction!',
      'Classic saddle formula: L(x, y) = x² − y² at (0,0). Both slopes are 0, yet moving along y immediately drops loss below zero.',
    ],
    sayOutLoud:
      'In low dimensions you worry about getting stuck in small local bowls, but in deep learning’s millions of dimensions, almost every flat spot is a saddle point—curving up in some ways and down in others. Mini-batch noise and momentum nudge the network off the saddle and down into wide, good valleys.',
    misconception: {
      myth: 'Neural networks fail because they get permanently trapped in bad local minima.',
      truth:
        'In very high dimensions, bad local minima are astronomically rare; slowdowns usually come from narrow canyons, vanishing gradients, or long saddle plateaus.',
    },
    modernAIBridge:
      'Linear regression and logistic regression are convex (guaranteed single best bowl), whereas deep Transformers are wildly non-convex—yet overparameterization, residual connections, LayerNorm, and SGD noise make almost every valley they reach generalize remarkably well.',
  },
};
