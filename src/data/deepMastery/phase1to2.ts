import type { DeepMasterySpec } from './types';

export const DEEP_MASTERY_P1_P2: Record<number, DeepMasterySpec> = {
  1: {
    lessonId: 1,
    formulaQuestion: 'Why write f(g(x)) instead of just one giant formula?',
    formulaPieces: [
      {
        symbol: 'x (input slot)',
        whyItIsHere: 'Holds whatever number or vector arrives right now, keeping the rule reusable for any data.',
        ifRemoved: 'You would have to rewrite a brand-new calculation for every single house, photo, or word.',
      },
      {
        symbol: 'g(x) (inner step)',
        whyItIsHere: 'Runs first and transforms the raw input into a cleaner intermediate clue.',
        ifRemoved: 'Complex patterns cannot be built gradually—you lose layered feature extraction.',
      },
      {
        symbol: 'f( ... ) (outer step)',
        whyItIsHere: 'Takes g’s output (never raw x!) as its own input and finishes the prediction.',
        ifRemoved: 'The steps sit disconnected instead of forming a trainable end-to-end pipeline.',
      },
    ],
    workedExampleTitle: 'Chaining Celsius → Fahrenheit → Coat Advice',
    workedSteps: [
      'Start with raw input x = 10 (°C).',
      'Inner function g(x) = 1.8x + 32 gives g(10) = 50 (°F).',
      'Outer function f(temp) = 100 − temp gives f(50) = 50 (chill score).',
      'Swapping order changes the answer: g(f(10)) = g(90) = 194 — order strictly matters!',
    ],
    sayOutLoud:
      'A function is a deterministic rule machine: same input always gives the same output. Composing f(g(x)) snaps machines into an assembly line—which is literally how deep neural networks build complex intelligence from simple layers.',
    misconception: {
      myth: 'f(g(x)) means multiplying f times g times x.',
      truth: 'Parentheses mean "plug g(x) into f," NEVER multiplication.',
    },
    modernAIBridge:
      'A 96-layer Transformer like GPT is literally f₉₆(f₉₅(…f₁(tokens)…)): one huge chain of small reusable functions you can differentiate backwards layer by layer.',
  },
  2: {
    lessonId: 2,
    formulaQuestion: 'Why does y = w·x + b have BOTH w (slope) and b (intercept)?',
    formulaPieces: [
      {
        symbol: 'w (slope / weight)',
        whyItIsHere: 'Controls sensitivity: how much y jumps when x increases by 1 unit.',
        ifRemoved: 'The line stays flat (y = b) and completely ignores the input feature x.',
      },
      {
        symbol: 'x (input feature)',
        whyItIsHere: 'The measurable clue you actually observe (size, hours studied, pixel brightness).',
        ifRemoved: 'No data enters the model—it guesses the exact same answer for everyone.',
      },
      {
        symbol: '+ b (bias / intercept)',
        whyItIsHere: 'Lets the line shift vertically so it does not have to pass through (0, 0).',
        ifRemoved: 'Every line gets pinned to the origin (0, 0), breaking rules like taxi base fees or baseline prices.',
      },
    ],
    workedExampleTitle: 'Predicting a Taxi Fare from Miles',
    workedSteps: [
      'Rule: base pickup fee b = $3, rate w = $2 per mile.',
      'For x = 0 miles: y = 2(0) + 3 = $3 (that is why b is the starting height).',
      'For x = 5 miles: y = 2(5) + 3 = $13.',
      'Going from 5 to 6 miles raises price by exactly w = +$2.',
    ],
    sayOutLoud:
      'In y = wx + b, w is the rate of change (how strongly the input matters) and b is the starting offset when input is zero. Every single neuron inside a modern neural network starts with this exact weighted-sum-plus-bias line.',
    misconception: {
      myth: 'If x doubles, y always doubles.',
      truth: 'That only happens when b = 0. Whenever there is a nonzero base fee b, y shifts before scaling.',
    },
    modernAIBridge:
      'Linear layers (nn.Linear) inside LLMs, image classifiers, and LoRA adapters are literally millions of wx + b equations run in parallel inside matrix multiplications.',
  },
  3: {
    lessonId: 3,
    formulaQuestion: 'Why does AI obsess over e (≈ 2.718) instead of 2 or 10 in eˣ?',
    formulaPieces: [
      {
        symbol: 'e (≈ 2.71828)',
        whyItIsHere: 'It is the unique base where the curve’s height EQUALS its exact slope everywhere (d/dx eˣ = eˣ).',
        ifRemoved: 'Using 2ˣ or 10ˣ adds ugly extra multiplier constants (ln 2, ln 10) inside every calculus gradient.',
      },
      {
        symbol: 'x (exponent)',
        whyItIsHere: 'Counts how many continuous compounding growth steps happen; works for negative and fractional x too.',
        ifRemoved: 'You lose smooth control across (−∞, +∞).',
      },
      {
        symbol: 'Strictly > 0 output',
        whyItIsHere: 'Even for x = −100, e⁻¹⁰⁰ is tiny and positive—NEVER zero or negative.',
        ifRemoved: 'Negative raw scores could produce nonsensical negative probabilities in Softmax.',
      },
    ],
    workedExampleTitle: 'Why eˣ Guarantees Positive Probability Weights',
    workedSteps: [
      'Raw model scores (logits) might be [−2, 0, +2]. Notice you cannot divide negative numbers into percentages!',
      'Apply eˣ: e⁻² ≈ 0.14, e⁰ = 1.00, e² ≈ 7.39.',
      'All outputs are now strictly positive, and gaps get amplified cleanly (+2 beats 0 by 7.4×).',
      'Divide by sum (8.53): [1.6%, 11.7%, 86.6%] — valid probabilities summing to 100%!',
    ],
    sayOutLoud:
      'Exponentials turn addition into multiplication and guarantee strictly positive outputs for any real input. Base e is chosen simply because its slope equals its own value, making calculus and backpropagation maximally clean.',
    misconception: {
      myth: 'e is a mysterious random number chosen for no reason.',
      truth: 'e emerges naturally from compounding 100% growth continuously: lim (1 + 1/n)ⁿ ≈ 2.71828.',
    },
    modernAIBridge:
      'Softmax in every LLM token prediction, sigmoid gates in LSTMs/GRUs, Gaussian bell curves, and exponential learning-rate/weight decay all rely directly on eˣ.',
  },
  4: {
    lessonId: 4,
    formulaQuestion: 'Why does log appear EVERYWHERE in AI (Entropy, Log-Loss, MLE, Log-Odds, Log-Sum-Exp)?',
    formulaPieces: [
      {
        symbol: 'log_b(x) (inverse of bˣ)',
        whyItIsHere: 'Asks: "What exponent do I need on base b to hit x?" — turning multiplication into addition: log(a·b) = log(a) + log(b).',
        ifRemoved: 'Multiplying 1,000 tiny word probabilities (0.1¹⁰⁰⁰) underflows to exact 0.0 inside computers and kills gradients.',
      },
      {
        symbol: '− (minus sign in AI loss)',
        whyItIsHere: 'For any probability 0 < p < 1, log(p) is NEGATIVE. Adding − flips it into a positive penalty/surprise.',
        ifRemoved: 'You would minimize a negative score instead of driving loss down cleanly to 0.',
      },
      {
        symbol: 'Steep cliff as p → 0',
        whyItIsHere: 'log(0.9) ≈ −0.11, log(0.5) ≈ −0.69, log(0.01) ≈ −4.61 — it punishes confident wrong answers viciously!',
        ifRemoved: 'Using flat error (1 − p) barely cares if an AI says 1% vs 10% on the true answer.',
      },
    ],
    workedExampleTitle: 'Why Computers MUST Use Logs for Probabilities',
    workedSteps: [
      'Suppose a sentence has 3 words, each predicted with probability 0.2, 0.5, 0.1.',
      'Raw multiplication: 0.2 × 0.5 × 0.1 = 0.01 (imagine doing that for 10,000 words — it becomes 0.000…000 in float32!).',
      'In natural log space: ln(0.2) + ln(0.5) + ln(0.1) = −1.61 + (−0.69) + (−2.30) = −4.60.',
      'Flip the sign (−) to get total surprise loss: +4.60. No rounding collapse, and every word’s gradient is clean!',
    ],
    sayOutLoud:
      'Log is the exact undo button for exponents, and it is the ONLY smooth function that turns multiplication into addition. AI uses log everywhere for three reasons: it prevents multiplying probabilities from crashing to zero, it makes derivatives clean sums instead of nasty products, and −log(p) hits overconfident wrong guesses with a massive penalty.',
    misconception: {
      myth: 'log(a + b) equals log(a) + log(b).',
      truth: 'NO! log turns MULTIPLICATION into addition: log(a × b) = log(a) + log(b).',
    },
    modernAIBridge:
      'LLM perplexity is literally exp(average −ln p), cross-entropy loss is −ln(q_true), DPO/RLHF optimizes log-probability ratios, and FlashAttention relies on log-sum-exp online normalization.',
  },
  5: {
    lessonId: 5,
    formulaQuestion: 'Why use scary symbols Σ, Π, max, and argmax instead of writing loops?',
    formulaPieces: [
      {
        symbol: 'Σ (Sigma = Sum)',
        whyItIsHere: 'Compresses a for-loop adding N items (loss across a batch, dot products, expected value).',
        ifRemoved: 'Formulas for 1,000 data rows would stretch across 20 lines of "+ … +".',
      },
      {
        symbol: 'Π (Pi = Product)',
        whyItIsHere: 'Multiplies N independent probabilities together — and taking log(Π) immediately turns it into Σ log!',
        ifRemoved: 'Joint probability of sequences cannot be written compactly.',
      },
      {
        symbol: 'argmax vs max',
        whyItIsHere: 'max returns HOW BIG the winning score is (e.g. 0.87); argmax returns WHICH slot won (e.g. "Cat").',
        ifRemoved: 'Confusing the winning word index with its confidence score breaks every classifier.',
      },
    ],
    workedExampleTitle: 'Reading One Formula on [Cat: 0.12, Dog: 0.78, Bird: 0.10]',
    workedSteps: [
      'Σ pᵢ = 0.12 + 0.78 + 0.10 = 1.00 (sanity check: valid probabilities).',
      'max(p) = 0.78 (the highest confidence score).',
      'argmax(p) = index 1 → "Dog" (the actual predicted label!).',
      'Notice argmax jumps abruptly from Dog to Cat if scores cross 50%, which is why training uses smooth Softmax instead.',
    ],
    sayOutLoud:
      'Think of Σ as a Python sum() loop, Π as multiplying everything in a list, max as the winning score, and argmax as the winning player’s name. Once you decode those four symbols, almost every AI paper becomes readable.',
    misconception: {
      myth: 'argmax gives the highest probability number.',
      truth: 'argmax gives the POSITION/INDEX of the highest number — max gives the number itself.',
    },
    modernAIBridge:
      'Greedy LLM decoding picks next_token = argmax(Softmax(logits)). Temperature sampling replaces argmax with drawing randomly from the Softmax probabilities.',
  },
  6: {
    lessonId: 6,
    formulaQuestion: 'Why write log(Σ exp(zᵢ − max(z))) + max(z) instead of just log(Σ exp(zᵢ))?',
    formulaPieces: [
      {
        symbol: '− max(z) inside exp()',
        whyItIsHere: 'Shifts every score down so the biggest exponent is exactly 0 (e⁰ = 1), making overflow mathematically IMPOSSIBLE.',
        ifRemoved: 'A single score like z = 1,000 produces e¹⁰⁰⁰ = Infinity → NaN wipes out your entire training run!',
      },
      {
        symbol: '+ max(z) outside log()',
        whyItIsHere: 'Adds back the exact shift we factored out (since log(c·Σ) = log(c) + log(Σ)), keeping the result 100% identical!',
        ifRemoved: 'The value would be shifted down by max(z) instead of equaling true log-sum-exp.',
      },
      {
        symbol: 'Working in log space',
        whyItIsHere: 'Prevents float16/bf16 underflow when multiplying long token probability chains.',
        ifRemoved: 'Small probabilities silently round to exact 0.0 and log(0) crashes with −∞.',
      },
    ],
    workedExampleTitle: 'Saving [1000, 1001, 1002] from Instant Crash',
    workedSteps: [
      'Naive: exp(1002) overflows 64-bit floats into Infinity → Infinity / Infinity = NaN!',
      'Find max(z) = 1002. Subtract from every score: [−2, −1, 0].',
      'Now exp gives safe tiny numbers: [0.135, 0.368, 1.000]. Sum = 1.503.',
      'True LSE = 1002 + ln(1.503) = 1002.41 — exact mathematical truth with ZERO overflow!',
    ],
    sayOutLoud:
      'Computer floats can neither store gigantic numbers like e¹⁰⁰⁰ nor microscopically tiny ones like 0.1⁵⁰⁰. The Log-Sum-Exp trick factors out the largest score so every exponent is ≤ 0—giving the exact same answer with zero NaN crashes.',
    misconception: {
      myth: 'Subtracting max(z) changes Softmax probabilities.',
      truth: 'NO — multiplying numerator and denominator by e^(−max) cancels completely, so probabilities stay 100% mathematically identical!',
    },
    modernAIBridge:
      'FlashAttention (the algorithm powering fast long-context LLMs) literally streams Attention tiles by updating a running max and log-sum-exp denominator online without storing the giant N×N matrix.',
  },
  7: {
    lessonId: 7,
    formulaQuestion: 'Why bundle numbers into vectors [x₁, x₂, …] instead of separate loose variables?',
    formulaPieces: [
      {
        symbol: 'Ordered slots [x₁, x₂, …]',
        whyItIsHere: 'Slot position encodes meaning (slot 1 is always bedrooms, slot 2 is always sq ft).',
        ifRemoved: 'Swapping numbers silently mixes up features—geometry and dot products break.',
      },
      {
        symbol: 'Geometric arrow view',
        whyItIsHere: 'Lets you visualize "similar objects point in similar directions" in 2D/3D intuition.',
        ifRemoved: 'Word embeddings and cosine similarity feel like abstract meaningless lists.',
      },
      {
        symbol: 'Dimension d',
        whyItIsHere: 'Counts how many independent traits describe one object (e.g. d = 4,096 in a modern LLM).',
        ifRemoved: 'You cannot match matrix shapes when wiring neural layers together.',
      },
    ],
    workedExampleTitle: 'One House Profile = One Arrow',
    workedSteps: [
      'House A = [3 bedrooms, 1,800 sq ft] · House B = [3 bedrooms, 1,900 sq ft].',
      'Subtract B − A = [0, +100] — tiny difference vector, so these houses sit right next to each other!',
      'Same trick works for words: vec("king") − vec("man") + vec("woman") lands right beside vec("queen").',
    ],
    sayOutLoud:
      'A vector is simultaneously a tidy data row of measurements and an arrow in space. Treating objects as arrows lets AI measure closeness, blend meanings, and transform thousands of features with one clean operation.',
    misconception: {
      myth: 'Vectors only exist in 2D or 3D physics arrows.',
      truth: 'A 10,000-number word embedding obeys the exact same addition, dot-product, and distance rules as a 2D arrow.',
    },
    modernAIBridge:
      'Every token in ChatGPT/Gemini, every image patch in ViT, and every document in a RAG vector database is stored and retrieved as a high-dimensional vector.',
  },
  8: {
    lessonId: 8,
    formulaQuestion: 'What does linear combination c₁v₁ + c₂v₂ really mean for AI features?',
    formulaPieces: [
      {
        symbol: 'Basis vectors v₁, v₂',
        whyItIsHere: 'Your non-redundant starter directions—like East and North—that can build any target point.',
        ifRemoved: 'Without independent axes, two inputs secretly copy the same information.',
      },
      {
        symbol: 'Scalar weights c₁, c₂',
        whyItIsHere: 'Recipe amounts telling you how far to step along each basis direction.',
        ifRemoved: 'You could only land on fixed corners instead of smooth space.',
      },
      {
        symbol: 'Span',
        whyItIsHere: 'The full set of points reachable by mixing your vectors—a line if redundant, full plane if independent.',
        ifRemoved: 'You miss why duplicate spreadsheet columns make regression unstable (multicollinearity).',
      },
    ],
    workedExampleTitle: 'Spot Redundant vs Useful Features',
    workedSteps: [
      'Suppose Feature 1 = temperature in °C, Feature 2 = temperature in °F (redundant!).',
      'Feature 2 carries zero new direction—every point still lies trapped on a single 1D line.',
      'Swap Feature 2 for humidity %: now two independent directions span a full 2D plane of weather states!',
    ],
    sayOutLoud:
      'A basis is the smallest set of non-redundant directions that can reach every point in your space by scaling and adding. If one column is just a rescaled copy of another, they collapse your span and waste model capacity.',
    misconception: {
      myth: 'More columns always mean more information.',
      truth: 'Duplicate/linearly-dependent columns add zero new dimensions to the span and destabilize matrix inverses.',
    },
    modernAIBridge:
      'LoRA (Low-Rank Adaptation) fine-tunes massive LLMs cheaply because weight updates actually live in a tiny low-dimensional span (rank 8–64) instead of all 4,096 directions.',
  },
  9: {
    lessonId: 9,
    formulaQuestion: 'Why square inside L2 norm √(Σ xᵢ²) instead of just adding |xᵢ| (L1)?',
    formulaPieces: [
      {
        symbol: 'L2 = √(Σ xᵢ²)',
        whyItIsHere: 'Matches Pythagorean straight-line distance; smooth everywhere and punishes giant single outliers hard.',
        ifRemoved: 'Measuring pure straight-line distance fails when signs cancel or corners kink.',
      },
      {
        symbol: 'L1 = Σ |xᵢ|',
        whyItIsHere: 'Counts city-block steps linearly; sharp corner at 0 pushes weak weights cleanly to exact ZERO (sparsity).',
        ifRemoved: 'You lose the ability to automatically zero out irrelevant features (Lasso).',
      },
      {
        symbol: 'Dividing v / ‖v‖₂',
        whyItIsHere: 'Shrinks or stretches any vector to exact length 1 so only direction matters.',
        ifRemoved: 'Long/loud vectors bully short vectors during comparison.',
      },
    ],
    workedExampleTitle: 'Comparing [3, 4] Under L1 vs L2',
    workedSteps: [
      'L1 ("city block taxi"): |3| + |4| = 7 blocks.',
      'L2 ("straight crow flight"): √(3² + 4²) = √25 = 5 units.',
      'Unit vector v / ‖v‖₂ = [3/5, 4/5] = [0.6, 0.8] — length is now √(0.36 + 0.64) = 1.00!',
    ],
    sayOutLoud:
      'Norms turn an entire vector into one non-negative length. L1 measures taxi blocks and loves setting small weights to exact zero; L2 measures straight-line ruler length and smoothly keeps all weights modest.',
    misconception: {
      myth: 'Squaring and taking the square root cancel out to just adding the numbers.',
      truth: 'NO: √(3² + 4²) = 5, NOT 3 + 4 = 7! Squaring couples coordinates into true straight-line geometry.',
    },
    modernAIBridge:
      'Gradient clipping caps ‖∇L‖₂ so exploding gradients cannot wreck LLM training; RMSNorm normalizes token vectors by root-mean-square L2 scale; L2 weight decay powers AdamW.',
  },
  10: {
    lessonId: 10,
    formulaQuestion: 'Why does multiplying matching pairs and summing (a · b = Σ aᵢbᵢ) measure alignment?',
    formulaPieces: [
      {
        symbol: 'aᵢ · bᵢ (matching pairs)',
        whyItIsHere: 'Same sign (+×+ or −×−) adds positive credit; opposite sign (+×−) subtracts penalty.',
        ifRemoved: 'Mixing wrong slots loses feature-to-weight correspondence.',
      },
      {
        symbol: 'Σ (sum all pairs)',
        whyItIsHere: 'Collapses all trait agreements and disagreements into one single alignment score.',
        ifRemoved: 'You get a list of scores instead of one actionable decision number.',
      },
      {
        symbol: '‖a‖·‖b‖·cos(θ)',
        whyItIsHere: 'The hidden geometry: 0 at 90° (unrelated), maximum positive at 0° (exact match), negative at 180° (opposite).',
        ifRemoved: 'Dot products look like arbitrary arithmetic instead of shadow-length projection.',
      },
    ],
    workedExampleTitle: 'Scoring a Movie Against Your Taste',
    workedSteps: [
      'Your taste vector a = [+2 Action, −1 Romance, +3 Sci-Fi].',
      'Movie X = [+1 Action, +0 Romance, +2 Sci-Fi].',
      'Dot product = (2)(1) + (−1)(0) + (3)(2) = 2 + 0 + 6 = +8 (strong match!).',
      'Rom-com Y = [0, +2, −1] gives 0 + (−2) + (−3) = −5 (hard skip!).',
    ],
    sayOutLoud:
      'The dot product multiplies matching entries and sums them up. It is the core similarity engine of AI: positive means pointing the same way, zero means unrelated at 90°, and negative means pointing opposite ways.',
    misconception: {
      myth: 'A high dot product always means two vectors point in the exact same direction.',
      truth: 'A huge vector can inflate a raw dot product even at a sloppy angle—use cosine similarity (Lesson 11) to remove length!',
    },
    modernAIBridge:
      'Every single Self-Attention score in Transformers is Qᵢ · Kⱼ / √d — literally checking how strongly token i’s query arrow aligns with token j’s key arrow.',
  },
  11: {
    lessonId: 11,
    formulaQuestion: 'Why divide the dot product by ‖a‖·‖b‖ for Cosine Similarity?',
    formulaPieces: [
      {
        symbol: 'a · b (numerator)',
        whyItIsHere: 'Measures raw directional alignment between the two arrows.',
        ifRemoved: 'You cannot tell agreement apart from opposition.',
      },
      {
        symbol: '÷ (‖a‖ · ‖b‖) (denominator)',
        whyItIsHere: 'Strips away both vectors’ lengths so a 1,000-word essay does not beat a 10-word note purely by size.',
        ifRemoved: 'Bigger magnitude automatically wins every search match.',
      },
      {
        symbol: 'Range [−1, +1]',
        whyItIsHere: '+1 = identical direction, 0 = totally unrelated (90°), −1 = exact opposite meaning.',
        ifRemoved: 'Scores vary wildly across datasets with no universal scale.',
      },
    ],
    workedExampleTitle: 'Short Query vs Long Article About Cats',
    workedSteps: [
      'Query = [1 "cat", 0 "dog"], Long doc = [50 "cat", 0 "dog"].',
      'Raw dot = 50 (huge only because the article repeats the word 50 times).',
      'Cosine = 50 / (1 × 50) = +1.00 — exact same topic regardless of length!',
    ],
    sayOutLoud:
      'Cosine similarity is the dot product divided by both lengths, locking the score between −1 and +1. It measures pure pointing direction while ignoring vector size, making it ideal for text search and embeddings.',
    misconception: {
      myth: 'Cosine similarity measures straight-line gap distance between points.',
      truth: 'It measures the angle only: [1, 1] and [100, 100] are far apart in distance yet score 1.00 in cosine similarity.',
    },
    modernAIBridge:
      'RAG pipelines (Retrieval-Augmented Generation) embed your prompt and millions of document chunks, then use cosine similarity to fetch the most relevant context before the LLM answers.',
  },
  12: {
    lessonId: 12,
    formulaQuestion: 'What is a matrix geometrically — beyond just a spreadsheet grid?',
    formulaPieces: [
      {
        symbol: 'Column 1 of W',
        whyItIsHere: 'Literally tells you the new landing spot of the horizontal basis arrow î = [1, 0].',
        ifRemoved: 'Matrix entries feel like random mystery boxes.',
      },
      {
        symbol: 'Column 2 of W',
        whyItIsHere: 'Literally tells you the new landing spot of the vertical basis arrow ĵ = [0, 1].',
        ifRemoved: 'You miss how rotation, stretch, and shear all come from just 2 columns.',
      },
      {
        symbol: 'Shape [out × in]',
        whyItIsHere: 'Reads directly as a machine taking an "in"-sized vector and outputting an "out"-sized vector.',
        ifRemoved: 'Shape mismatches crash PyTorch/NumPy immediately.',
      },
    ],
    workedExampleTitle: 'Watching a Matrix Rotate [2, 1] by 90°',
    workedSteps: [
      'Where should î=[1,0] land? Straight up: [0, 1]. That becomes Column 1!',
      'Where should ĵ=[0,1] land? Straight left: [−1, 0]. That becomes Column 2!',
      'Apply W = [[0, −1], [1, 0]] to [2, 1]: 2·[0,1] + 1·[−1,0] = [−1, 2]. Rotated 90° cleanly!',
    ],
    sayOutLoud:
      'A matrix is a linear space-warping machine. Its columns tell you exactly where the starter grid arrows land—so every data point on the plane smoothly rides along with the warped grid.',
    misconception: {
      myth: 'A matrix is always just a passive table storing static rows.',
      truth: 'In neural nets, data matrices store examples while weight matrices are active geometric transformations.',
    },
    modernAIBridge:
      'Every Q, K, V projection matrix and FFN layer in a Transformer is simply a learned matrix that warps token embeddings into new geometry specialized for syntax, meaning, or facts.',
  },
  13: {
    lessonId: 13,
    formulaQuestion: 'Why does matrix multiply AB multiply rows by columns — and why does AB ≠ BA?',
    formulaPieces: [
      {
        symbol: 'Row r of A · Col c of B',
        whyItIsHere: 'Computes the dot product pairing output neuron r’s weights with input example c’s features.',
        ifRemoved: 'You would not chain linear transformations properly.',
      },
      {
        symbol: 'Inner dims match: (m×k)·(k×n)',
        whyItIsHere: 'k outputs from B feed cleanly into k input slots expected by A, leaving shape (m×n).',
        ifRemoved: 'Impossible to align terms—shape mismatch error!',
      },
      {
        symbol: 'Right-to-left order: A(Bx)',
        whyItIsHere: 'B warps x FIRST, then A warps the result—so rotating then shearing ≠ shearing then rotating.',
        ifRemoved: 'Assuming AB = BA produces completely wrong geometry and gradients.',
      },
    ],
    workedExampleTitle: 'Socks Then Shoes ≠ Shoes Then Socks',
    workedSteps: [
      'Take B = rotate 90°, A = stretch X by 2×.',
      'Start with [1, 0]. Applying B first gives [0, 1]; stretching X by 2 gives [0, 1].',
      'Flip order (A first): stretching X by 2 gives [2, 0]; rotating 90° gives [0, 2]!',
      'Completely different answers — AB ≠ BA!',
    ],
    sayOutLoud:
      'Matrix multiplication composes two space warps back to back and batches hundreds of dot products into one ultra-fast GPU call. Inner dimensions must match because the first machine’s outputs feed straight into the second’s inputs.',
    misconception: {
      myth: 'Multiply matching entries element-by-element (A[0,0] × B[0,0]).',
      truth: 'Element-by-element is Hadamard (A ⊙ B, Lesson 14). True matmul mixes rows with columns via dot products.',
    },
    modernAIBridge:
      'GPUs and TPUs are literally giant matrix-multiply engines: over 95% of LLM training and inference compute is massive batched matmul (GEMM).',
  },
  14: {
    lessonId: 14,
    formulaQuestion: 'When do I use Transpose (Aᵀ), Hadamard (⊙), or Broadcasting?',
    formulaPieces: [
      {
        symbol: 'Aᵀ (Transpose)',
        whyItIsHere: 'Flips shape (m×n) → (n×m) so vectors line up cleanly for dot products like Q·Kᵀ.',
        ifRemoved: 'You get shape mismatch errors when comparing two matrices of identical shape (T×d) and (T×d).',
      },
      {
        symbol: 'A ⊙ B (Hadamard)',
        whyItIsHere: 'Multiplies matching cells pointwise—perfect for masks (0/1 gates) and elementwise scaling.',
        ifRemoved: 'Using matmul mixes neighbors together when you only meant to turn individual cells on or off.',
      },
      {
        symbol: 'Broadcasting (+ b)',
        whyItIsHere: 'Silently stretches one tiny bias row [d] across all [batch × d] examples without wasting RAM.',
        ifRemoved: 'You would have to copy the bias vector millions of times manually.',
      },
    ],
    workedExampleTitle: 'Why Attention MUST Transpose K into Kᵀ',
    workedSteps: [
      'Q has shape [5 tokens × 2 dims]. K also has shape [5 tokens × 2 dims].',
      'Q × K fails immediately (2 ≠ 5)!',
      'Transpose K → Kᵀ has shape [2 × 5]. Now [5×2] × [2×5] = [5×5] attention grid comparing every word with every word!',
    ],
    sayOutLoud:
      'Transpose turns a matrix sideways to match shapes; Hadamard multiplies cell-by-cell for gating and masking; broadcasting stretches one bias or scale across a whole batch without copying memory.',
    misconception: {
      myth: 'Transpose changes the values inside the matrix.',
      truth: 'Not a single number changes—only row/column addresses swap: entry (i, j) moves to (j, i).',
    },
    modernAIBridge:
      'Attention uses Q·Kᵀ (transpose), causal masking & SwiGLU gates use ⊙ (Hadamard), and adding bias / LayerNorm γ, β uses broadcasting on every single layer.',
  },
};
