import type { DeepMasterySpec } from './types';

/**
 * First-principles deep mastery guides for Lessons 28–40
 * (Phase 5: Data, Uncertainty & Probability, Phase 6: Information Theory & Decisions).
 * Extra depth on Entropy (L37), Cross-Entropy & KL Divergence (L38), Mutual Info (L39), Softmax (L40).
 */
export const DEEP_MASTERY_P5_P6: Record<number, DeepMasterySpec> = {
  28: {
    lessonId: 28,
    formulaQuestion:
      'Why do we need mean, median, AND mode instead of picking one “average” forever?',
    formulaPieces: [
      {
        symbol: 'μ = (1/N) ∑ xᵢ',
        whyItIsHere:
          'Balances the histogram like a seesaw—it is the exact point where the sum of left distances equals the sum of right distances (and minimizes squared error).',
        ifRemoved:
          'Without the mean you need another reference for centering. A regression residual needs only an observation and its prediction.',
      },
      {
        symbol: 'median (50th %)',
        whyItIsHere:
          'At least half the observations are at or below the median and at least half at or above. This also works with ties.',
        ifRemoved:
          'One billionaire walking into a coffee shop sends average wealth from $40k to $50M while nobody in the room got richer.',
      },
      {
        symbol: 'mode (tallest bin)',
        whyItIsHere:
          'Picks the single most frequent outcome—essential for non-number categories like “cat / dog / bird” where averaging makes no sense.',
        ifRemoved:
          'You cannot summarize categorical predictions or discrete argmax decisions cleanly.',
      },
      {
        symbol: 'bin width',
        whyItIsHere:
          'Groups continuous numbers into buckets so real frequency patterns become visible instead of a flat line of unique 1-count spikes.',
        ifRemoved:
          'Too skinny shows pure noise; too wide hides twin peaks (bimodal distributions) inside one giant lump.',
      },
    ],
    workedExampleTitle: 'Watching one outlier hijack the mean while leaving the median calm',
    workedSteps: [
      'Take 5 junior salaries ($k): [50, 52, 55, 58, 60]. Mean = 275 / 5 = $55k. Median = $55k (perfect match!).',
      'Now swap the $60k person for a CEO earning $1,000k: [50, 52, 55, 58, 1000].',
      'New mean = 1215 / 5 = $243k — higher than 80% of the people in the room!',
      'New median = $55k — did not budge by a single dollar! Whenever data is skewed (income, latency, house prices), check both mean and median.',
    ],
    sayOutLoud:
      'A histogram shows the actual shape of your data, and each “average” answers a different question: mean is the balance point that minimizes squared error, median is the middle person immune to outliers, and mode is the single most common outcome.',
    misconception: {
      myth: 'If the mean is 55, most people sit right around 55.',
      truth:
        'A bimodal dataset like [0, 0, 0, 100, 100, 100] has mean 50 even though literally zero data points are anywhere near 50!',
    },
    modernAIBridge:
      'AI systems track latency with p50/p95/p99 percentiles (not just mean!), impute missing skewed features with the median, and sample tokens from the full output distribution rather than always grabbing the mode (which sounds repetitive).',
  },

  29: {
    lessonId: 29,
    formulaQuestion:
      'Why do we SQUARE deviations (xᵢ − x̄)², and why on earth do samples divide by N − 1 instead of N?',
    formulaPieces: [
      {
        symbol: '(xᵢ − x̄)²',
        whyItIsHere:
          'Squaring makes negative and positive gaps both positive (so they do not cancel to 0!), gives smooth calculus derivatives everywhere, and heavily flags wild outliers.',
        ifRemoved:
          'Without squaring (or |abs|), gaps above the mean cancel gaps below the mean and the average deviation is ALWAYS 0.',
      },
      {
        symbol: '√ (std dev σ)',
        whyItIsHere:
          'Undoes the squaring so your spread number returns to the original readable unit (dollars instead of dollars²).',
        ifRemoved:
          'Variance is in awkward squared units—saying “salary spread is 100,000,000 dollars²” gives zero intuition.',
      },
      {
        symbol: 'N − 1 (Bessel)',
        whyItIsHere:
          'When you estimate the unknown true mean using the sample’s own mean x̄, the points naturally hug x̄ slightly tighter than they hug the true population mean. Dividing by N−1 corrects that slight cheating!',
        ifRemoved:
          'Dividing by N systematically underestimates true population variance—especially badly on small samples like N = 3 or 5.',
      },
      {
        symbol: 'z = (x − μ) / σ',
        whyItIsHere:
          'Re-expresses every feature as “how many standard deviations above or below average?” so age (0–100) and salary (0–1,000,000) play fairly on one scale.',
        ifRemoved:
          'Gradient descent treats huge-unit features as 10,000× more important and turns loss bowls into skinny impossible canyons.',
      },
    ],
    workedExampleTitle: 'Checking why N − 1 rescues an underestimated sample spread',
    workedSteps: [
      'Suppose true population values sit centered at μ = 10, and you grab just 2 points: [12, 14].',
      'True squared gaps from μ = 10: (12−10)² + (14−10)² = 4 + 16 = 20 → average 20/2 = 10.',
      'Pretend you do NOT know μ = 10, so you use sample mean x̄ = 13. Gaps from x̄: (12−13)² + (14−13)² = 1 + 1 = 2 (way smaller!).',
      'Dividing by 2 gives 1. Dividing by 2−1 gives 2. Neither result tells us the unknown population variance exactly. Under independent, identical sampling the second method is correct on average over repeated samples.',
      'Bonus z-score check: if exam mean = 70, std = 10, a score of 90 has z = (90−70)/10 = +2.0 standard deviations above average.',
    ],
    sayOutLoud:
      'Variance squares the distance from the mean so positives and negatives never cancel and derivatives stay smooth; standard deviation takes the square root to get readable units back. We divide samples by N−1 because using the sample’s own average artificially shrinks the apparent spread slightly.',
    misconception: {
      myth: 'Squaring is purely arbitrary—we could just divide by N−1 only when we want a bigger safety margin.',
      truth:
        'Bessel’s N−1 correction makes E[s²] equal the exact true variance σ² algebraically, and the square in variance directly links to Euclidean distance and Gaussian bell curves.',
    },
    modernAIBridge:
      'LayerNorm and RMSNorm inside every Transformer normalize activations using z-scores so hidden numbers stay centered and unit-scale across 100+ layers; dividing attention dot products by √d_k keeps their variance from exploding.',
  },

  30: {
    lessonId: 30,
    formulaQuestion:
      'Why does the bell curve formula have e^(−½·z²), and why does nature produce bell curves everywhere?',
    formulaPieces: [
      {
        symbol: '−½ · z²',
        whyItIsHere:
          'z² makes the curve perfectly symmetric around 0 (left and right mirror equally); the minus sign turns the upward bowl into a peak that drops sharply in both tails.',
        ifRemoved:
          'Drop the minus sign and probabilities explode to infinity at the edges; drop the square and the curve lopsides to one side.',
      },
      {
        symbol: 'e^(...)',
        whyItIsHere:
          'Ensures probability density is strictly positive everywhere and makes multiplying independent Gaussians simply ADD their exponents (clean closed-form math!).',
        ifRemoved:
          'Probabilities could turn negative or drop abruptly to hard zero walls.',
      },
      {
        symbol: '1 / (σ√(2π))',
        whyItIsHere:
          'The normalizing constant whose only job is making the total area under the whole curve equal exactly 1.0.',
        ifRemoved:
          'The shape stays identical, but areas no longer add up to 100% probability.',
      },
      {
        symbol: 'σ / √N (CLT)',
        whyItIsHere:
          'When you average N independent random values, wild ups and downs cancel—shrinking the bell curve’s width by √N (4× more data = 2× tighter!).',
        ifRemoved:
          'Without the √N law, you would wrongly expect 10× more samples to shrink error by 10× instead of √10 ≈ 3.16×.',
      },
    ],
    workedExampleTitle: 'Why averaging just 2 dice already turns a flat line into a triangle/bell',
    workedSteps: [
      'One fair die is totally flat: 1, 2, 3, 4, 5, 6 each occur 1/6 (16.7%) of the time.',
      'Average two dice: only 1 way to get 1.0 (1+1), 2 ways for 1.5, 3 ways for 2.0, ..., 6 ways for 3.5 (middle!), ..., 1 way for 6.0.',
      'Why does the middle pile up? Because there are way more combinations that cancel (high+low) than extreme streaks (all 6s)!',
      'Average 30 dice—or 30 totally skewed coin flips—and the distribution becomes an almost textbook Gaussian bell curve with 68% inside ±1σ and 95% inside ±2σ.',
    ],
    sayOutLoud:
      'The bell curve formula e^(−½z²) drops off symmetrically and super fast away from the center, with a front constant that forces total area to 1. It appears everywhere because of the Central Limit Theorem: whenever you add or average many small independent nudges, extremes cancel and a smooth bell curve emerges automatically.',
    misconception: {
      myth: 'The Central Limit Theorem means the raw data itself becomes a bell curve if you collect enough rows.',
      truth:
        'No! A million dice rolls stay completely flat. It is the distribution of the sample averages that turns into a bell curve.',
    },
    modernAIBridge:
      'Neural network weights are initialized from Gaussians scaled by 1/√fan_in, Variational Autoencoders (VAEs) push latent codes into unit Gaussians, and Diffusion models literally corrupt images into pure Gaussian bell-curve noise and learn to walk backward.',
  },

  31: {
    lessonId: 31,
    formulaQuestion:
      'Why does Pearson correlation divide covariance by σ_x · σ_y, and how can r = 0 still hide a perfect pattern?',
    formulaPieces: [
      {
        symbol: '(xᵢ − x̄)(yᵢ − ȳ)',
        whyItIsHere:
          'When both x and y sit above their averages (+ × + = +) or both below (− × − = +), the product is POSITIVE. When they move opposite (+ × − = −), it is NEGATIVE.',
        ifRemoved:
          'Without centering by x̄ and ȳ, two unrelated positive columns would always multiply to a huge misleading positive number.',
      },
      {
        symbol: '÷ (σ_x · σ_y)',
        whyItIsHere:
          'Strips out raw units (inches vs miles, cents vs dollars) so correlation always lands cleanly between −1 (perfect line down) and +1 (perfect line up).',
        ifRemoved:
          'Measuring height in millimeters instead of meters would inflate covariance by 1,000× even though the relationship never changed!',
      },
      {
        symbol: 'cosine angle view',
        whyItIsHere:
          'Pearson correlation is literally the cosine similarity between the centered x vector and the centered y vector!',
        ifRemoved:
          'You miss the clean geometric truth that r = +1 means 0°, r = 0 means 90°, and r = −1 means 180°.',
      },
      {
        symbol: 'linear-only catch',
        whyItIsHere:
          'It ONLY measures straight-line tilt—positive on one side and negative on the other can cancel straight to zero.',
        ifRemoved:
          'Checking only r = 0 can trick you into deleting a feature with a crystal-clear curved relationship.',
      },
    ],
    workedExampleTitle: 'How y = x² scores r = 0.00 correlation despite being 100% deterministic',
    workedSteps: [
      'Take 5 symmetric points on the exact parabola y = x²: (−2, 4), (−1, 1), (0, 0), (1, 1), (2, 4).',
      'Mean of x = 0. Mean of y = (4+1+0+1+4)/5 = 2.0.',
      'Products (x − 0)(y − 2): (−2)(+2)=−4, (−1)(−1)=+1, (0)(−2)=0, (+1)(−1)=−1, (+2)(+2)=+4.',
      'Sum = −4 + 1 + 0 − 1 + 4 = 0 → Pearson r = 0.00! Yet knowing x predicts y with 100.0% perfection!',
      'Lesson: always plot your data (or check mutual information) and remember ice-cream sales correlate with drownings only because summer drives both.',
    ],
    sayOutLoud:
      'Covariance checks if two columns rise and fall together by multiplying their centered gaps; correlation divides by both standard deviations so units cancel and the score sits neatly between −1 and +1. It only detects straight-line relationships—and never proves which variable caused the other.',
    misconception: {
      myth: 'Correlation r = 0 means the two variables are completely independent.',
      truth:
        'A perfect U-shaped curve like y = x² has r = 0! Independence guarantees r = 0, but r = 0 never guarantees independence.',
    },
    modernAIBridge:
      'Linear correlation only captures pairwise straight lines, which is why modern AI uses Mutual Information for feature selection, nonlinear attention scores for context, and causal inference (do-calculus / A/B tests) when decisions change the world.',
  },

  32: {
    lessonId: 32,
    formulaQuestion:
      'Why does Bayes’ Theorem divide by P(evidence), and why do smart people constantly fall for the base-rate trap?',
    formulaPieces: [
      {
        symbol: 'P(A) (prior)',
        whyItIsHere:
          'Your honest starting belief BEFORE seeing the new clue (e.g., only 1 in 1,000 people actually have a rare disease).',
        ifRemoved:
          'Ignoring the base rate causes catastrophic false alarms whenever a rare event triggers an imperfect test.',
      },
      {
        symbol: 'P(E | A) (likelihood)',
        whyItIsHere:
          'Asks: “IF hypothesis A were true, how likely would it be to produce the clue E we actually saw?”',
        ifRemoved:
          'You never update your belief when strong evidence walks through the door.',
      },
      {
        symbol: '÷ P(E) (evidence)',
        whyItIsHere:
          'Shrinks the universe down to ONLY the cases where clue E actually happened—both true alarms AND false alarms combined.',
        ifRemoved:
          'The numerator alone is just the joint chance P(A and E), not the updated probability given E (and outputs won’t sum to 1!).',
      },
      {
        symbol: 'P(A | E) ≠ P(E | A)',
        whyItIsHere:
          'Flips the question: “chance of wet ground given rain” is NOT the same as “chance of rain given wet ground (maybe a sprinkler ran!).”',
        ifRemoved:
          'Confusing the two directions is the single biggest error in medical testing, spam filtering, and legal reasoning.',
      },
    ],
    workedExampleTitle: 'Why a 99%-accurate rare disease test still gives only a ~9% chance you’re sick',
    workedSteps: [
      'Imagine 1,000 people. Disease rate (prior) = 1 in 1,000 → 1 sick person, 999 healthy people.',
      'The test is 99% accurate: catches the 1 sick person (1 true positive). False alarm rate = 1% on 999 healthy people ≈ 10 false positives!',
      'Total positive tests P(E) scaled to 1,000 people = 1 + 10 = 11 people testing positive.',
      'Shrink your universe to ONLY those 11 positive tests: how many are truly sick? 1 / 11 ≈ 9.1%!',
      'Check the formula: P(sick|+) = (0.001 × 0.99) / (0.001 × 0.99 + 0.999 × 0.01) = 0.00099 / 0.01098 ≈ 9.0%!',
    ],
    sayOutLoud:
      'Bayes’ Rule shrinks your sample universe down to only the cases matching the new clue, then asks what slice of that matching pool actually fits your hypothesis. It multiplies your starting base rate by how well the hypothesis explains the clue, then divides by all ways the clue could have happened.',
    misconception: {
      myth: 'A 99% accurate test returning positive means a 99% chance you have the disease.',
      truth:
        'When a condition is rare, the tiny 1% false-positive rate applied to a huge healthy crowd can easily outnumber the real sick cases ten to one.',
    },
    modernAIBridge:
      'Naive Bayes spam filters run Bayes’ Rule across words; Bayesian optimization tunes hyperparameters cleanly; and RLHF/DPO post-training updates a base LLM (the prior) using human preference signals (the likelihood).',
  },

  33: {
    lessonId: 33,
    formulaQuestion:
      'Why does expected value multiply each outcome by its probability instead of just averaging the outcomes?',
    formulaPieces: [
      {
        symbol: 'xᵢ (outcome)',
        whyItIsHere:
          'The actual payoff, score, or error size of event i (e.g., winning $100, losing $1, or paying 0.8 loss).',
        ifRemoved:
          'You only have probabilities adding to 1, with no measure of stakes or value.',
      },
      {
        symbol: 'p(xᵢ) (weight)',
        whyItIsHere:
          'Weights each outcome by how often it truly occurs in the long run—rare jackpots get tiny weight, common outcomes dominate.',
        ifRemoved:
          'Treating a 1-in-a-million $1M lottery ticket the same as $0 makes every long-shot gamble look insanely profitable.',
      },
      {
        symbol: '∑ xᵢ · p(xᵢ)',
        whyItIsHere:
          'Produces the exact center-of-mass average you will converge to after playing the game thousands of times (Law of Large Numbers).',
        ifRemoved:
          'Note that the expected value does NOT have to be a possible single outcome (a fair die averages 3.5 even though you can never roll 3.5!).',
      },
      {
        symbol: 'linearity E[A+B]=E[A]+E[B]',
        whyItIsHere:
          'Even when A and B are messy or dependent, the expected sum ALWAYS equals the sum of expectations—a huge shortcut in ML proofs!',
        ifRemoved:
          'Computing mini-batch loss gradients would be impossible without splitting expectations across individual examples.',
      },
    ],
    workedExampleTitle: 'Checking a carnival game and watching a mini-batch average steady out',
    workedSteps: [
      'A raffle ticket costs $5. Payoffs: 1% chance to win $200, 9% chance to win $20, 90% chance to win $0.',
      'Expected payout = (0.01 × 200) + (0.09 × 20) + (0.90 × 0) = $2.00 + $1.80 + $0 = $3.80.',
      'Since you pay $5.00, your expected profit per ticket is $3.80 − $5.00 = −$1.20 (you lose $1.20 per play on average over many plays).',
      'Same idea in AI training: when SGD computes the average gradient on a random mini-batch of 32 examples, E[mini-batch gradient] = the exact true full-dataset gradient!',
    ],
    sayOutLoud:
      'Expected value is a probability-weighted average: multiply every possible outcome by how likely it is and add them up. Thanks to the Law of Large Numbers, the average of real trials settles smoothly toward this number—even when one single trial is wildly unpredictable.',
    misconception: {
      myth: 'Expected value tells you the single most likely outcome of the next trial.',
      truth:
        'In the raffle above, the expected payout is $3.80, yet the single most likely outcome (90%!) is $0. Expected value predicts the long-run average, not one draw.',
    },
    modernAIBridge:
      'Reinforcement learning (PPO, GRPO) literally trains AI policies to maximize expected cumulative reward E[∑ r_t], and Entropy itself is just the expected value of surprise: E[−log p(x)].',
  },

  34: {
    lessonId: 34,
    formulaQuestion:
      'Why convert clean probabilities (0 to 1) into ugly log-odds (−∞ to +∞)—and how is likelihood different from probability?',
    formulaPieces: [
      {
        symbol: 'p / (1 − p) (odds)',
        whyItIsHere:
          'Compares “chance it happens” directly against “chance it doesn’t” (e.g., 75% vs 25% is 3-to-1 odds), stretching the top end 0.5→1 all the way to 1→+∞.',
        ifRemoved:
          'Raw probability gets jammed against hard walls at 0 and 1, so a straight line w·x + b illegally predicts −40% or +180%.',
      },
      {
        symbol: 'ln(p / (1−p)) (logit)',
        whyItIsHere:
          'Takes the log so odds become perfectly symmetric around 0: 3-to-1 (+1.10) and 1-to-3 (−1.10) sit at exact mirror distances!',
        ifRemoved:
          'Plain odds remain lopsided: winning odds stretch 1→∞ while losing odds stay squished inside 0→1.',
      },
      {
        symbol: 'σ(z) = 1 / (1 + e⁻ᶻ)',
        whyItIsHere:
          'The exact reverse undo button of log-odds! It smoothly bends any raw neural score (−∞ to +∞) right back into a valid probability (0 to 1).',
        ifRemoved:
          'You could compute log-odds scores (logits) but never convert them back into readable probabilities.',
      },
      {
        symbol: 'P(data | θ) vs L(θ | data)',
        whyItIsHere:
          'Probability freezes the model knobs θ and predicts future data. Likelihood freezes the observed data and grades which knob θ explains it best!',
        ifRemoved:
          'Mixing them up causes confusion about why likelihood curves do not have to add up to 1.',
      },
    ],
    workedExampleTitle: 'Translating probability ↔ odds ↔ log-odds (logit) by hand',
    workedSteps: [
      'p = 0.50 (coin flip): odds = 0.5/0.5 = 1.0 → log-odds ln(1) = 0.00 (dead center!).',
      'p = 0.80 (4-to-1 for): odds = 0.8/0.2 = 4.0 → log-odds ln(4) = +1.39.',
      'p = 0.20 (1-to-4 against): odds = 0.2/0.8 = 0.25 → log-odds ln(0.25) = −1.39 (exact mirror!).',
      'Reverse it with sigmoid at z = +1.39: 1 / (1 + e⁻¹·³⁹) = 1 / (1 + 0.25) = 0.80! Now adding evidence simply ADDS to the logit score!',
    ],
    sayOutLoud:
      'Log-odds (logits) stretch cramped 0-to-1 probabilities onto an infinite, balanced line centered at zero where independent clues simply add up. Sigmoid is the exact inverse that folds any logit back into a valid percentage, and likelihood simply holds the real data fixed while asking which model knob fits it best.',
    misconception: {
      myth: 'Likelihood is just a fancy synonym for probability.',
      truth:
        'Probability predicts data given a known model; likelihood scores competing models given data you already observed (and does NOT need to sum to 1 across models!).',
    },
    modernAIBridge:
      'Every classification head and LLM final linear layer outputs unnormalized logits (log-odds space!) precisely because neural layers do linear additions w·x + b—and adding linear steps in logit space corresponds to cleanly multiplying Bayesian odds.',
  },

  35: {
    lessonId: 35,
    formulaQuestion:
      'Why does “maximize likelihood” secretly turn into “minimize negative log-likelihood” (which IS cross-entropy!)?',
    formulaPieces: [
      {
        symbol: '∏ p(xᵢ | θ)',
        whyItIsHere:
          'For independent examples, the joint chance of seeing your ENTIRE dataset equals the product of each example’s probability.',
        ifRemoved:
          'Looking at only one example overfits wildly instead of finding parameters θ that explain all N examples together.',
      },
      {
        symbol: 'ln(...) (log)',
        whyItIsHere:
          'Turns the fragile product of 10,000 tiny numbers (which underflows straight to 0.000!) into a rock-solid SUM—without moving the location of the maximum peak!',
        ifRemoved:
          'Multiplying 0.5 just 1,100 times gives exact floating-point zero (0.0), destroying all gradient information.',
      },
      {
        symbol: '− (minus sign)',
        whyItIsHere:
          'Optimizers like gradient descent walk DOWNHILL to minimize loss, so flipping +log-likelihood into −log-likelihood turns “climb the peak” into “roll into the valley.”',
        ifRemoved:
          'Running gradient descent on positive log-likelihood pushes probabilities toward 0% (worst possible fit!).',
      },
      {
        symbol: 'argmax_θ',
        whyItIsHere:
          'Asks for the knob setting θ (e.g., coin bias, bell curve mean, neural weights) sitting directly under the highest peak—not the peak height itself.',
        ifRemoved:
          'You would get a likelihood number like 0.0004 instead of the trained model parameters you actually need.',
      },
    ],
    workedExampleTitle: 'Fitting a mystery coin after seeing 3 Heads and 1 Tail (H, H, H, T)',
    workedSteps: [
      'Likelihood for any trial coin bias p is L(p) = p · p · p · (1−p) = p³(1−p).',
      'Test p = 0.50: L(0.5) = 0.125 × 0.5 = 0.0625. Negative log-likelihood = −ln(0.0625) = 2.77.',
      'Test p = 0.75: L(0.75) = 0.422 × 0.25 = 0.1055 (MUCH higher!). NLL = −ln(0.1055) = 2.25 (lower loss!).',
      'Test p = 0.90: L(0.90) = 0.729 × 0.10 = 0.0729 (drops again because that 1 Tail looks too shocking!). NLL = 2.62.',
      'Take derivative of −[3 ln(p) + ln(1−p)] = 0 → −3/p + 1/(1−p) = 0 → p = 3/4 = 0.75! Calculus confirms pure common sense!',
    ],
    sayOutLoud:
      'Maximum Likelihood slides your model’s knobs until the real data you already collected looks as unsurprising and probable as possible. We wrap it in −log so multiplying thousands of tiny probabilities turns into a safe, smooth sum we can minimize with gradient descent.',
    misconception: {
      myth: 'Training neural nets with MSE (squared error) or Cross-Entropy is an arbitrary engineering habit.',
      truth:
        'Minimizing MSE literally IS MLE under Gaussian noise assumptions, and minimizing Cross-Entropy literally IS MLE under categorical probability assumptions!',
    },
    modernAIBridge:
      'Pre-training GPT/Claude/Llama on trillions of web tokens is pure Maximum Likelihood Estimation: adjust the network weights θ to maximize the log-probability of predicting every real next token in human text.',
  },

  36: {
    lessonId: 36,
    formulaQuestion:
      'Why does a p-value of 0.03 NOT mean “there is a 97% chance my idea is true”?',
    formulaPieces: [
      {
        symbol: 'H₀ (null world)',
        whyItIsHere:
          'Creates a skeptical baseline pretending your new feature or drug does NOTHING at all—any difference is pure random luck.',
        ifRemoved:
          'Without a baseline chance model, you have no way to judge whether a 52-vs-48 coin split is real or boring noise.',
      },
      {
        symbol: 'p = P(data ≥ ours | H₀)',
        whyItIsHere:
          'Literally asks: “IF the null world were true, how often would pure luck produce a result this extreme or even wilder?”',
        ifRemoved:
          'Reversing it to P(H₀ is true | data) completely ignores the base rate and creates fake breakthroughs.',
      },
      {
        symbol: 'bootstrap (resample)',
        whyItIsHere:
          'Draws thousands of pretend datasets from your own data with replacement to measure uncertainty directly—no bell-curve formula needed!',
        ifRemoved:
          'If your data is tiny or wildly skewed, textbook formulas can mislead you about confidence intervals.',
      },
      {
        symbol: 'effect size',
        whyItIsHere:
          'Measures whether the difference is actually big enough to matter in real life, separate from sample-size luck.',
        ifRemoved:
          'With 10 million users, a meaningless 0.01% click change easily hits p < 0.0001!',
      },
    ],
    workedExampleTitle: 'Testing whether a new button beating old (55% vs 50%) is luck or real',
    workedSteps: [
      'Run 20 users: 11 clicks vs 10 clicks. In a null world (true rate 50%), flipping 20 coins hits 11+ heads ~41% of the time → p = 0.41 (totally normal luck!).',
      'Run 2,000 users: 1,100 clicks vs 1,000 clicks. Same 5% gap, yet hitting 1,100+ out of 2,000 fair flips happens less than 0.001% of the time → p < 0.00001!',
      'Watch the multiple-testing trap: if you test 20 completely useless colors at threshold p < 0.05, you are EXPECTED to get 20 × 0.05 = 1 “statistically significant” winner by pure chance alone!',
      'Bootstrap sanity check: resample your 2,000 users 1,000 times with replacement; if the 2.5th to 97.5th percentile lift stays cleanly above 0 (say +2.8% to +7.2%), the effect is solid.',
    ],
    sayOutLoud:
      'A p-value assumes your idea does nothing and asks how surprised you should be to see data this extreme from pure luck alone. It never tells you the chance your theory is true—and you always pair it with effect size and holdout testing so you never get fooled by cherry-picking.',
    misconception: {
      myth: 'p = 0.04 proves your hypothesis has a 96% chance of being true and is practically important.',
      truth:
        'A tiny effect with a huge sample gives a microscopic p-value, and testing 20 random guesses guarantees fake p < 0.05 “discoveries.”',
    },
    modernAIBridge:
      'Modern LLM benchmark leaderboards use paired bootstrap confidence intervals (and Elo ratings on Arena battles) because a 0.8% score gap on 500 questions is often indistinguishable from random noise.',
  },

  37: {
    lessonId: 37,
    formulaQuestion:
      'Why is surprise defined as −log₂(p), and why is Entropy literally H(p) = −∑ pᵢ · log₂(pᵢ)?',
    formulaPieces: [
      {
        symbol: '1 / p (inside log)',
        whyItIsHere:
          'Rare events are shocking, common events are boring! When probability p = 1 (guaranteed sunrise), 1/p = 1 (zero shock). When p = 1/1024 (wild jackpot), 1/p = 1024 (huge shock).',
        ifRemoved:
          'Using p directly would give guaranteed events score 1 and shocking events score 0—completely backwards!',
      },
      {
        symbol: '−log₂(p) = log₂(1/p)',
        whyItIsHere:
          'Turns the multiplicative inverse 1/p into clean additive yes/no questions (bits). Knowing two independent rare clues adds their surprise instead of multiplying! And log₂(1) = 0, so zero shock for certainties. (Note: the minus sign ONLY flips negative log₂(p) values like −3 back into positive +3 bits!)',
        ifRemoved:
          'Without the log, surprise multiplies wildly and cannot measure message length in bits; without the minus sign, every entropy value is negative since p ≤ 1 makes log(p) ≤ 0.',
      },
      {
        symbol: 'pᵢ (outside weight)',
        whyItIsHere:
          'Because we want the average surprise per outcome across the long run! A super rare outcome carries giant surprise (−log₂ pᵢ), yet only happens fraction pᵢ of the time.',
        ifRemoved:
          'Summing −log₂(pᵢ) without weighting by pᵢ treats a 0.0001% meteor strike as equally frequent as a 99% sunny day!',
      },
      {
        symbol: '∑ (sum all outcomes)',
        whyItIsHere:
          'Adds each outcome’s weighted share of surprise: H(p) = E[surprise] = the minimum average number of yes/no bits needed to name what happened.',
        ifRemoved:
          'You would only measure the surprise of one single event instead of the total unpredictability of the whole probability distribution.',
      },
    ],
    workedExampleTitle: 'Exact bits of surprise: loaded coin vs fair coin vs 4-sided die',
    workedSteps: [
      'A rigged coin lands Heads 100% (p=1), Tails 0% (p=0). Surprise of Heads = −log₂(1) = 0 bits. Entropy H = 1·0 + 0 = 0.00 bits (zero uncertainty—you never need to ask a yes/no question!).',
      'A fair coin lands H 50%, T 50%. Each surprise = −log₂(0.5) = +1 bit. Entropy H = 0.5·(1) + 0.5·(1) = 1.00 bit (exactly 1 yes/no question: “Heads?”).',
      'A loaded coin lands H 90%, T 10%. H surprise = −log₂(0.9) = 0.15 bits (boring!). T surprise = −log₂(0.1) = 3.32 bits (shocking!). Average H = 0.9·(0.15) + 0.1·(3.32) = 0.14 + 0.33 = 0.47 bits (more predictable than a fair coin!).',
      'A fair 4-way spinner (A,B,C,D at 25% each). Each surprise = −log₂(0.25) = 2 bits. Entropy H = 4 × 0.25 × 2 = 2.00 bits (Question 1: “A or B?”, Question 2: narrows to the exact letter!).',
    ],
    sayOutLoud:
      'Surprise is −log₂(p), which measures how many yes/no bits it takes to tell you an event happened—0 bits if it was guaranteed, more bits if it was shocking. Entropy simply averages that surprise across all outcomes weighted by how often each happens: −∑ p·log₂(p). It tells you the exact uncertainty of a system—and the unbeatable compression limit for encoding it.',
    misconception: {
      myth: 'The minus sign in −∑ p·log(p) means entropy subtracts something, and p·log(p) is just an arbitrary curve.',
      truth:
        'Since every probability p sits between 0 and 1, log(p) is always negative (or 0)—the minus sign simply makes surprise positive! And p·log(1/p) is the unique formula satisfying additivity: two independent fair coins must have exactly double the entropy of one.',
    },
    modernAIBridge:
      'Decision trees choose splits that shrink Entropy the most (Information Gain); RL algorithms like PPO and SAC add an “entropy bonus” so agents keep exploring instead of locking prematurely onto one action; and LLMs measure token uncertainty directly via entropy (high entropy = creative branching, low entropy = obvious next word).',
  },

  38: {
    lessonId: 38,
    formulaQuestion:
      'Why is Cross-Entropy written −∑ pᵢ · log(qᵢ) with p OUTSIDE and q INSIDE—and what does KL Divergence subtract?',
    formulaPieces: [
      {
        symbol: 'pᵢ (OUTSIDE, reality)',
        whyItIsHere:
          'Sets how often each outcome ACTUALLY occurs in the real world! When nature really produces event i (pᵢ), we must pay the surprise penalty for how often event i truly shows up.',
        ifRemoved:
          'If you swapped p inside and q outside (−∑ q·log p), your model would grade itself by its OWN hallucinated frequency instead of real-world truth—and when truth is a one-hot label [0, 1, 0], q outside would collapse into the wrong loss!',
      },
      {
        symbol: '−log(qᵢ) (INSIDE, model)',
        whyItIsHere:
          'Measures the surprise penalty (in bits or nats) of your model’s guess qᵢ when event i really happens! If your model was confident and RIGHT (q=0.99), penalty = −log(0.99) ≈ 0.01 (tiny!). If it was confident and WRONG (q=0.01), penalty = −log(0.01) ≈ 6.64 bits (huge slap!).',
        ifRemoved:
          'Without the log, giving q = 0.0001 vs q = 0.01 feels almost identical; with −log(q), being arrogantly wrong blows up toward +∞, forcing the model to calibrate honestly.',
      },
      {
        symbol: '∑ (weighted average)',
        whyItIsHere:
          'Computes the true long-run average penalty you suffer by using model code q to communicate events drawn from real world p.',
        ifRemoved:
          'You would score only one outcome instead of checking how well your whole probability distribution matches reality.',
      },
      {
        symbol: 'D_KL(p ‖ q) = H(p,q) − H(p)',
        whyItIsHere:
          'Cross-entropy H(p, q) bundles two parts: nature’s unavoidable baseline entropy H(p) + your model’s extra wasted bits D_KL(p‖q). Subtracting H(p) isolates pure preventable mistake—always ≥ 0, hitting 0 ONLY when q = p!',
        ifRemoved:
          'Because nature’s H(p) is constant while training your model, minimizing Cross-Entropy H(p, q) automatically minimizes KL Divergence D_KL(p ‖ q) too! Note: KL is asymmetric—D_KL(p‖q) ≠ D_KL(q‖p)!',
      },
    ],
    workedExampleTitle: 'Weather prediction by hand: why a sloppy forecast wastes exactly +0.74 bits',
    workedSteps: [
      'Reality p (true weather): 50% Sunny (0.50), 50% Rain (0.50). True Entropy H(p) = −[0.5·log₂(0.5) + 0.5·log₂(0.5)] = 0.5·(1) + 0.5·(1) = 1.00 bit (unavoidable minimum!).',
      'Bad weather app q predicts: 90% Sunny (0.90), 10% Rain (0.10). What surprise penalty do we pay under app q?',
      'On the 50% of days that are REALLY Sunny: −log₂(0.90) = 0.15 bits. On the 50% of days that are REALLY Rain: −log₂(0.10) = 3.32 bits.',
      'Cross-Entropy H(p, q) = 0.50 × (0.15) + 0.50 × (3.32) = 0.08 + 1.66 = 1.74 bits! Notice REALITY p (0.50, 0.50) weights how often each penalty hits!',
      'KL Divergence D_KL(p ‖ q) = Cross-Entropy (1.74) − True Entropy (1.00) = +0.74 wasted bits! Even better: for one-hot LLM training labels where reality p = [0, 1, 0], the 0s erase every wrong term and −∑ p·log(q) collapses to just −log(q_correct_word)!',
    ],
    sayOutLoud:
      'Cross-entropy −∑ p·log(q) asks: “if reality happens according to p, how surprised will my model q be on average?” Reality p sits outside because it controls how often each event truly occurs; your model’s guess q sits inside −log because −log(q) is the surprise penalty your model pays when that event occurs. KL divergence is simply Cross-Entropy minus nature’s unavoidable entropy H(p)—the exact number of extra bits your model wastes because it is wrong.',
    misconception: {
      myth: 'Cross-entropy and KL divergence are symmetric distance measures like ruler distance, so swapping p and q gives the same number.',
      truth:
        'They are strongly asymmetric! D_KL(p ‖ q) explodes to +∞ if p > 0 where your model says q = 0 (missing a real possibility is unforgivable!), whereas D_KL(q ‖ p) tries to squeeze q inside one safe peak of p.',
    },
    modernAIBridge:
      'Every frontier LLM (GPT, Claude, Gemini, Llama) is trained primarily with Cross-Entropy loss (−log q of the true next token), whose exponent e^H is called Perplexity. And RLHF / DPO / GRPO post-training literally add a KL Divergence penalty β·D_KL(π ‖ π_ref) so reward optimization never drifts into gibberish away from the base model!',
  },

  39: {
    lessonId: 39,
    formulaQuestion:
      'Why does Mutual Information measure I(X; Y) = H(Y) − H(Y | X) instead of just computing correlation?',
    formulaPieces: [
      {
        symbol: 'H(Y)',
        whyItIsHere:
          'Your total confusion (in bits) about target Y BEFORE you peek at clue X.',
        ifRemoved:
          'Without knowing your starting confusion, you cannot measure how much clarity clue X actually brought.',
      },
      {
        symbol: '− H(Y | X)',
        whyItIsHere:
          'Subtracts the leftover confusion about Y AFTER you learn the value of X.',
        ifRemoved:
          'You would only measure how random Y is, not how strongly X and Y are connected.',
      },
      {
        symbol: 'I(X; Y) = D_KL(P(x,y) ‖ P(x)P(y))',
        whyItIsHere:
          'Equivalently measures how far the real joint behavior P(x,y) sits from fake independence P(x)P(y)—always ≥ 0, hitting 0 ONLY when truly independent!',
        ifRemoved:
          'You would miss that Mutual Information catches curvy, U-shaped, periodic, and categorical patterns where linear correlation scores 0.',
      },
      {
        symbol: 'symmetry I(X;Y) = I(Y;X)',
        whyItIsHere:
          'Knowing X shrinks your confusion about Y by the exact same number of bits that knowing Y shrinks your confusion about X.',
        ifRemoved:
          'Unlike asymmetric KL divergence, shared information is strictly mutual—one number shared equally by both variables.',
      },
    ],
    workedExampleTitle: 'Checking how many bits of clue a weather sky gives about umbrellas',
    workedSteps: [
      'Say rain happens 50% of days (so before looking outside, H(Rain) = 1.00 bit of uncertainty).',
      'Now peek at the sky (clue X): if X = “dark clouds”, rain is 100% certain (0 bits left!). If X = “clear blue”, rain is 0% certain (0 bits left!).',
      'Leftover conditional entropy H(Rain | Sky) = 0.00 bits. Mutual Info I = 1.00 − 0.00 = 1.00 full bit (clue X solved 100% of the mystery!).',
      'Now check our earlier parabola y = x² where Pearson correlation failed at r = 0.00: once you know x, y is 100% fixed (0 leftover bits), so Mutual Info I(X; Y) = H(Y) > 0 — it catches the hidden link instantly!',
    ],
    sayOutLoud:
      'Mutual information simply counts how many bits of uncertainty about Y disappear the moment you learn X: H(Y) − H(Y|X). Unlike correlation, it detects any relationship—curved, categorical, or chaotic—and equals zero if and only if the two variables share literally no clues at all.',
    misconception: {
      myth: 'Mutual information can be negative when two variables move in opposite directions.',
      truth:
        'Knowing an opposite variable still removes uncertainty! If X is always the opposite of coin Y, learning X completely reveals Y—so I(X; Y) = +1.00 bit (never negative!).',
    },
    modernAIBridge:
      'Contrastive learning (CLIP pairing images & text, InfoNCE loss) maximizes a lower bound on Mutual Information between matching embeddings, and feature-selection pipelines use Mutual Information to catch nonlinear predictors correlation misses.',
  },

  40: {
    lessonId: 40,
    formulaQuestion:
      'Why does Softmax wrap scores in e^(zᵢ / T), and why does subtracting max(z) leave the output 100% unchanged?',
    formulaPieces: [
      {
        symbol: 'e^(zᵢ)',
        whyItIsHere:
          'Forces every raw score (even −100!) to become strictly positive AND smoothly rewards bigger leads (unlike naive dividing, which crashes on negatives or zeros).',
        ifRemoved:
          'Raw logits like [−2, +3, −1] sum to 0—dividing by their sum blows up to Infinity or outputs nonsensical negative percentages!',
      },
      {
        symbol: '÷ ∑ e^(zⱼ)',
        whyItIsHere:
          'Rescales every positive bar so all percentages add up to exactly 100% (1.0), forming a valid probability distribution.',
        ifRemoved:
          'Outputs can range from 0.0001 to 10⁹⁰ instead of readable probabilities you can sample or feed into Cross-Entropy.',
      },
      {
        symbol: '÷ T (temperature)',
        whyItIsHere:
          'Acts as a sharpness dial! Low T (e.g., 0.2) exaggerates score gaps so the top choice gets ~99% (approaching hard ArgMax). High T (e.g., 2.0) flattens gaps so underdogs get sampled more creatively.',
        ifRemoved:
          'You are stuck at fixed T = 1.0 with no way to control confident greedy answers vs creative exploration.',
      },
      {
        symbol: 'zᵢ − max(z) (Log-Sum-Exp)',
        whyItIsHere:
          'Because e^(zᵢ − c) = e^(zᵢ) / e^c, subtracting the same constant c = max(z) cancels top and bottom identically—while guaranteeing the biggest exponent is e⁰ = 1 (zero Infinity overflow!).',
        ifRemoved:
          'A single logit like z = 1000 gives e¹⁰⁰⁰ = Infinity, turning Softmax into Infinity / Infinity = NaN and crashing an entire GPU training run!',
      },
    ],
    workedExampleTitle: 'Safe Softmax by hand on logits [1000, 1001, 1002] at T = 1 vs T = 0.5',
    workedSteps: [
      'Naive attempt: e¹⁰⁰⁰ = Infinity → NaN crash! Game over.',
      'Subtract max(z) = 1002 first: shifted logits become [−2, −1, 0]. Notice the gaps between scores stayed 100% identical!',
      'At T = 1: exponentials are e⁻² ≈ 0.135, e⁻¹ ≈ 0.368, e⁰ = 1.000. Sum = 1.503. Probabilities = [9%, 24%, 67%].',
      'At sharper T = 0.5: divide shifted logits by 0.5 → [−4, −2, 0]. Exponentials = [0.018, 0.135, 1.000], Sum = 1.153 → [1.6%, 11.7%, 86.7%] (almost winner-take-all!).',
      'At softer T = 2.0: divide shifted logits by 2.0 → [−1, −0.5, 0]. Exponentials = [0.368, 0.607, 1.000], Sum = 1.975 → [18.6%, 30.7%, 50.6%] (much flatter!).',
    ],
    sayOutLoud:
      'Softmax turns any messy vector of raw scores (logits) into clean positive percentages adding to 100% by exponentiating each score and dividing by the total. It is literally a smooth, differentiable version of ArgMax, with temperature T dialing sharpness—and subtracting max(z) prevents e¹⁰⁰⁰ from overflowing computers without changing a single decimal of the answer.',
    misconception: {
      myth: 'Softmax probabilities are honest real-world confidence estimates (90% softmax always means right 90% of the time).',
      truth:
        'Big neural networks are often wildly overconfident! Softmax reacts exponentially to score gaps, so pushing logits bigger drives confidence toward 99.9% even on nonsense inputs—unless calibrated with temperature scaling.',
    },
    modernAIBridge:
      'Softmax runs twice inside every Transformer block: across token keys inside Attention (deciding where each word looks) and across the entire 50k–200k vocabulary at the output (picking the next word). FlashAttention uses an online version of the max-subtraction trick to fit huge contexts into fast GPU SRAM!',
  },
};
