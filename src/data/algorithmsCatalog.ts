export type AlgorithmFamily =
  | 'Predict Numbers'
  | 'Classify'
  | 'Trees & Ensembles'
  | 'Group & Compress'
  | 'Neural & LLM';

export interface TermLink {
  symbolId: string;
  label: string;
}

export interface VersusNote {
  rival: string;
  whenThisWins: string;
  whenRivalWins: string;
}

export interface AlgoStepGuide {
  title: string;
  plain: string;
  tip: string;
}

export interface AlgorithmSpec {
  id:
    | 'linear-reg'
    | 'logistic-reg'
    | 'knn'
    | 'decision-tree'
    | 'boosting'
    | 'svm'
    | 'naive-bayes'
    | 'kmeans'
    | 'pca'
    | 'neural-net'
    | 'transformer';
  name: string;
  shortName: string;
  family: AlgorithmFamily;
  tagline: string;
  linkedLessonId: number;
  linkedLessonLabel: string;
  coreTerms: TermLink[];
  whyFirstPlace: string;
  whyCalledThat: string;
  plainMeaning: string;
  friendAnalogy: string;
  whatItSolves: string[];
  mathSummaryLatex: string;
  mathPlainBreakdown: Array<{ symbol: string; symbolId: string; meaning: string }>;
  steps: AlgoStepGuide[];
  whyNotOthers: VersusNote[];
  aiUsage: string;
  applications: string[];
  compare: {
    task: string;
    howItThinks: string;
    needsScaling: 'Yes' | 'No' | 'Recommended';
    speed: string;
    explainability: 'Very high' | 'High' | 'Medium' | 'Low';
    bestFor: string;
    watchOutFor: string;
  };
}

export const ALGORITHM_FAMILIES: AlgorithmFamily[] = [
  'Predict Numbers',
  'Classify',
  'Trees & Ensembles',
  'Group & Compress',
  'Neural & LLM',
];

export const ALGORITHMS_CATALOG: AlgorithmSpec[] = [
  {
    id: 'linear-reg',
    name: 'Linear Regression',
    shortName: 'Linear Reg',
    family: 'Predict Numbers',
    tagline: 'Draw the single straight line that misses every point by as little as possible.',
    linkedLessonId: 42,
    linkedLessonLabel: 'Lesson 42: Linear Regression',
    coreTerms: [
      { symbolId: 'slope', label: 'slope (m)' },
      { symbolId: 'intercept', label: 'intercept (b)' },
      { symbolId: 'residualTree', label: 'residual' },
      { symbolId: 'gradientDescent', label: 'gradient descent' },
    ],
    whyFirstPlace:
      'Before guessing curves or stacking millions of neurons, scientists needed the simplest possible way to turn a trend in measurements into a reliable number forecast—and see instantly how much each input actually matters.',
    whyCalledThat:
      '"Linear" means the rule draws a straight line (no bends). "Regression" is a historic statistics word meaning predicting a continuous average trend value from input clues.',
    plainMeaning:
      'You guess a straight line using just two knobs: tilt (slope m) and starting height (intercept b). Every vertical gap between your line and a real dot is an error (residual). The algorithm nudges both knobs downhill until the average squared gap hits its lowest possible bottom.',
    friendAnalogy:
      'Stretching a straight metal rod across scattered thumbtacks on a corkboard attached with rubber bands—the rod naturally settles where the total rubber-band tension is smallest.',
    whatItSolves: [
      'Forecasting continuous numbers like house prices, delivery times, or monthly sales.',
      'Measuring the exact strength of each input ("each extra room adds roughly +$42k").',
      'Serving as a fast, honest baseline before investing time in complex neural nets.',
    ],
    mathSummaryLatex: '\\hat{y} = m\\,x + b, \\qquad \\text{MSE} = \\frac{1}{n}\\sum_{i=1}^{n}(\\hat{y}_i - y_i)^2',
    mathPlainBreakdown: [
      { symbol: 'm, b', symbolId: 'slope', meaning: 'Two learned knobs controlling steepness and starting height.' },
      { symbol: 'ŷ − y', symbolId: 'residualTree', meaning: 'Vertical miss for each point; squaring penalizes big misses heavily.' },
      { symbol: '∂MSE/∂m', symbolId: 'gradientDescent', meaning: 'Slope telling us whether to tilt the line up or down.' },
    ],
    steps: [
      {
        title: 'Start with a flat, clumsy guess',
        plain: 'Begin with arbitrary starting knobs (say m = −0.2, b = 0.8). The red error lines show how badly this first line misses the data.',
        tip: 'Notice MSE starts high because the vertical gaps are large.',
      },
      {
        title: 'Measure every vertical miss (residual)',
        plain: 'Subtract real height from guessed height at every dot. Square those gaps so negative and positive errors never cancel out.',
        tip: 'A single faraway outlier pulls strongly because squaring multiplies big misses.',
      },
      {
        title: 'Follow the downhill slope',
        plain: 'Calculus gives the exact direction to nudge m and b so the squared error shrinks on the very next step.',
        tip: 'Drag the learning rate slider to feel cautious tiny steps vs. fast leaps.',
      },
      {
        title: 'Settle at the lowest bowl bottom',
        plain: 'When gradients approach zero, no small nudge improves the fit—you have found the best straight line.',
        tip: 'Click anywhere on the plot to drop new points or an outlier and watch the line adapt!',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Decision Tree / Boosting',
        whenThisWins: 'Smooth straight-line trends, tiny datasets, and when you need exact formulas you can explain to non-engineers or extrapolate past training range.',
        whenRivalWins: 'Curved, stepped, or threshold-based patterns across messy spreadsheet columns.',
      },
      {
        rival: 'Neural Network',
        whenThisWins: 'Fast to train in milliseconds, impossible to get lost in bad local minima, and works nicely with just 30 rows.',
        whenRivalWins: 'Images, audio, text, or deeply tangled nonlinear interactions with abundant data.',
      },
    ],
    aiUsage:
      'Every single layer inside a modern neural network computes the exact same weighted sum (W·x + b) before applying a bend—and the very first step of LoRA/linear probes on LLMs is literally linear regression on embeddings.',
    applications: [
      'Real-estate price and rent estimation baselines',
      'Demand, inventory, and revenue trend forecasting',
      'A/B test lift measurement and scientific dose-response curves',
      'Linear probes testing what concepts an LLM layer already knows',
    ],
    compare: {
      task: 'Predict numbers',
      howItThinks: 'Best-fit straight line minimizing squared vertical gaps',
      needsScaling: 'Recommended',
      speed: 'Instant',
      explainability: 'Very high',
      bestFor: 'Smooth trends & fast explainable baselines',
      watchOutFor: 'Struggles with curves and gets pulled by big outliers',
    },
  },
  {
    id: 'logistic-reg',
    name: 'Logistic Regression',
    shortName: 'Logistic Reg',
    family: 'Classify',
    tagline: 'Draw a straight dividing line—and turn distance from it into a calibrated yes/no probability.',
    linkedLessonId: 43,
    linkedLessonLabel: 'Lesson 43: Logistic Regression',
    coreTerms: [
      { symbolId: 'logisticReg', label: 'sigmoid' },
      { symbolId: 'decisionBoundary', label: 'decision boundary' },
      { symbolId: 'crossEntropy', label: 'log-loss' },
      { symbolId: 'logOdds', label: 'log-odds' },
    ],
    whyFirstPlace:
      'If you feed a yes/no problem (spam = 1, normal = 0) into plain Linear Regression, it happily predicts impossible probabilities like −0.4 or +1.8. Logistic Regression solves this cleanly by squashing any line score smoothly between 0% and 100%.',
    whyCalledThat:
      'Despite having "Regression" in its name, it is a classifier! "Logistic" refers to the S-shaped logistic (sigmoid) curve that bends raw scores into valid probabilities.',
    plainMeaning:
      'First compute a weighted score z = w₁x₁ + w₂x₂ + b—just like a linear line. Then pass z through the S-shaped sigmoid gate so far-right points score near 100%, far-left points score near 0%, and points right on the dividing fence score exactly 50%.',
    friendAnalogy:
      'A dimmer switch tied to a fence: standing far inside Team Amber shines near 100% confident, standing right on the chalk line is a 50/50 toss-up.',
    whatItSolves: [
      'Binary decisions where calibrated confidence matters (e.g., 12% vs. 94% risk).',
      'Interpretable odds ratios in medicine, credit risk, and click prediction.',
      'Fast, low-overfitting classification on high-dimensional sparse text clues.',
    ],
    mathSummaryLatex: 'P(y=1\\mid x) = \\sigma(w_1 x_1 + w_2 x_2 + b) = \\frac{1}{1 + e^{-z}}',
    mathPlainBreakdown: [
      { symbol: 'σ(z)', symbolId: 'logisticReg', meaning: 'S-curve squeezing any score from (−∞, +∞) safely into (0, 1).' },
      { symbol: 'z = 0', symbolId: 'decisionBoundary', meaning: 'The exact line where probability crosses 0.50 (50%).' },
      { symbol: 'log-loss', symbolId: 'crossEntropy', meaning: 'Punishes confident wrong guesses steeply instead of flat squared error.' },
    ],
    steps: [
      {
        title: 'Place a rough starting boundary',
        plain: 'Begin with tiny weights w₁, w₂, b. The chalk line sits awkwardly and confidence colors stay lukewarm near 50%.',
        tip: 'Points labeled A (circle) target 0; points labeled B (square) target 1.',
      },
      {
        title: 'Score probability & cross-entropy loss',
        plain: 'Each point gets a probability between 0 and 1. Being 98% sure on the wrong side triggers a huge penalty.',
        tip: 'Watch log-loss plummet as the line swings cleanly between the two groups.',
      },
      {
        title: 'Push wrong points across, sharpen confidence',
        plain: 'Every gradient step rotates and shifts the line so Team A sits deep in blue and Team B sits deep in amber.',
        tip: 'Click to drop a point on the wrong side and notice the accuracy & loss react immediately.',
      },
      {
        title: 'Read calibrated probabilities',
        plain: 'Unlike a hard yes/no stamp, you can set your own risk cutoff—say flag fraud whenever P > 0.20 instead of 0.50.',
        tip: 'The shaded color bands visualize soft confidence bands radiating from the fence.',
      },
    ],
    whyNotOthers: [
      {
        rival: 'SVM',
        whenThisWins: 'You need true, calibrated probabilities ("18% chance of churn") rather than just a side-of-the-line label.',
        whenRivalWins: 'Small clean datasets with crisp margins or curved shapes handled via kernels.',
      },
      {
        rival: 'k-NN',
        whenThisWins: 'Millions of predictions per second using just 3 numbers instead of storing the whole dataset.',
        whenRivalWins: 'Twisted circular islands where no single straight fence separates the classes.',
      },
    ],
    aiUsage:
      'Logistic regression is literally a single artificial neuron with a sigmoid activation! Its multi-class generalization (Softmax + Cross-Entropy) sits at the final output tip of almost every LLM predicting the next word.',
    applications: [
      'Email spam and phishing probability filters',
      'Medical risk scoring and clinical trial calculators',
      'Ad click-through-rate (CTR) and credit default probability',
      'Reward-model scoring heads in modern LLM alignment pipelines',
    ],
    compare: {
      task: 'Binary classify',
      howItThinks: 'Straight boundary passed through an S-curve for calibrated odds',
      needsScaling: 'Recommended',
      speed: 'Very fast',
      explainability: 'Very high',
      bestFor: 'Calibrated yes/no probabilities & fast text classifiers',
      watchOutFor: 'Cannot bend around rings or XOR islands without extra features',
    },
  },
  {
    id: 'knn',
    name: 'k-Nearest Neighbors',
    shortName: 'k-NN',
    family: 'Classify',
    tagline: 'Do zero math training—simply look up the k closest known examples and take a vote.',
    linkedLessonId: 50,
    linkedLessonLabel: 'Lesson 50: Classic Models',
    coreTerms: [
      { symbolId: 'featureScaling', label: 'feature scaling' },
      { symbolId: 'hyperparameter', label: 'k (hyperparameter)' },
      { symbolId: 'decisionBoundary', label: 'decision boundary' },
      { symbolId: 'cosine', label: 'distance / similarity' },
    ],
    whyFirstPlace:
      'Not every problem fits a straight formula or clean equation. k-NN captures the oldest human intuition of all: "Show me the most similar cases we have seen before, and follow the majority."',
    whyCalledThat:
      'Literally its entire recipe: pick a count k (like 3 or 5), find the k nearest neighbors on the map, and let them vote on the answer.',
    plainMeaning:
      'During "training", k-NN just memorizes all labeled dots. When a brand-new mystery point arrives, it expands a circle outward until exactly k known dots fall inside, then assigns whichever label wins the majority vote.',
    friendAnalogy:
      'Moving to a new city and guessing what kind of neighborhood you landed in by asking the 5 closest houses on your street.',
    whatItSolves: [
      'Wildly curved, island-shaped groups that straight lines miss completely.',
      'Instant similarity lookup where new examples arrive continuously without retraining.',
      'Semantic retrieval ("find the 5 stored docs closest to this question").',
    ],
    mathSummaryLatex: 'd(x, x_i) = \\sqrt{\\sum_j (x_j - x_{i,j})^2}, \\qquad \\hat{y} = \\text{majority}(N_k(x))',
    mathPlainBreakdown: [
      { symbol: 'd(x, xᵢ)', symbolId: 'l1l2', meaning: 'Straight-line ruler distance between the mystery point and each stored dot.' },
      { symbol: 'k', symbolId: 'hyperparameter', meaning: 'How many neighbors get to vote—small k is jumpy, large k is smoother.' },
      { symbol: 'scale', symbolId: 'featureScaling', meaning: 'Without scaling, big-unit columns (salary) overpower small ones (age).' },
    ],
    steps: [
      {
        title: 'Store every known dot on the map',
        plain: 'There is no training loop at all! Every labeled example simply waits in memory with its coordinates.',
        tip: 'That makes setup instant—yet prediction gets slow if you store millions of rows.',
      },
      {
        title: 'Drop a mystery query point',
        plain: 'Click anywhere on the canvas to move the green star mystery point around the map.',
        tip: 'Watch the dashed circle shrink or expand depending on how crowded that spot is.',
      },
      {
        title: 'Measure distances & keep the closest k',
        plain: 'Connect lines to the k nearest neighbors. Slide k from 1 to 9 to watch the boundary smooth out.',
        tip: 'At k = 1, a single noisy dot flips the whole region around it (overfitting!).',
      },
      {
        title: 'Count votes & report confidence',
        plain: 'Whichever group holds more dots inside the circle wins; 4 out of 5 votes means 80% confidence.',
        tip: 'Use odd k values for 2 classes so ties never happen!',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Logistic Regression',
        whenThisWins: 'Highly curved pockets and islands where a straight line utterly fails.',
        whenRivalWins: 'Huge datasets where comparing every new query to millions of stored points is way too slow.',
      },
      {
        rival: 'Decision Tree',
        whenThisWins: 'Natural continuous similarity where diagonal proximity matters.',
        whenRivalWins: 'High-dimensional data (50+ columns) where "distance" stops separating near from far well.',
      },
    ],
    aiUsage:
      'Modern RAG (Retrieval-Augmented Generation) and vector search databases are literally fast, scaled-up k-NN searching billions of dense embeddings to hand the k most relevant facts to an LLM!',
    applications: [
      'Vector search & RAG document retrieval for LLMs',
      'Music/video "more like this" recommendation engines',
      'Anomaly detection (far from every normal neighbor)',
      'Missing-value imputation filling gaps using similar rows',
    ],
    compare: {
      task: 'Classify / Retrieve',
      howItThinks: 'Closest k stored neighbors vote (zero learned weights)',
      needsScaling: 'Yes',
      speed: 'Instant fit / Slow query',
      explainability: 'High',
      bestFor: 'Curved local patterns & similarity retrieval (RAG)',
      watchOutFor: 'Slow on huge datasets & breaks down with too many columns',
    },
  },
  {
    id: 'decision-tree',
    name: 'Decision Tree',
    shortName: 'Decision Tree',
    family: 'Trees & Ensembles',
    tagline: 'Play a smart game of 20 Questions by cutting the map into pure, easy-to-read rectangles.',
    linkedLessonId: 50,
    linkedLessonLabel: 'Lesson 50: Classic Models',
    coreTerms: [
      { symbolId: 'gini', label: 'Gini impurity' },
      { symbolId: 'entropy', label: 'entropy' },
      { symbolId: 'biasVariance', label: 'overfitting' },
      { symbolId: 'hyperparameter', label: 'max depth' },
    ],
    whyFirstPlace:
      'Doctors, banks, and loan officers often reject black-box equations—they need a readable checklist of simple yes/no questions ("Is temperature > 38.5? Yes → check heart rate"). Decision Trees discover that exact flowchart automatically from data.',
    whyCalledThat:
      'Drawn upside-down, the root question at the top branches out into smaller follow-up questions until reaching final answer "leaves".',
    plainMeaning:
      'At each step, the tree tests horizontal and vertical straight cuts across every feature, measuring how "pure" (unmixed) the two halves become using Gini impurity. It greedily picks the sharpest cut, then repeats inside each half until stopping.',
    friendAnalogy:
      'Sorting a bucket of mixed red and blue marbles with one straight sliding divider—trying every spot until each side is almost entirely one color.',
    whatItSolves: [
      'Non-linear threshold rules ("safe only if age ≥ 21 AND score > 680").',
      'Zero need to rescale units (splitting "$100k salary" works identically to "0.1M salary").',
      'Crystal-clear human-auditable rules you can print on a single slide.',
    ],
    mathSummaryLatex: '\\text{Gini} = 1 - \\sum_c p_c^2, \\qquad \\text{Gain} = \\text{Gini}_{\\text{parent}} - \\sum \\frac{n_s}{n}\\text{Gini}_s',
    mathPlainBreakdown: [
      { symbol: 'Gini = 0', symbolId: 'gini', meaning: '100% pure group (all one label). 0.50 means a 50/50 coin-flip mix.' },
      { symbol: 'Gain', symbolId: 'entropy', meaning: 'How much messiness vanished after making that one yes/no cut.' },
      { symbol: 'depth', symbolId: 'hyperparameter', meaning: 'Too deep memorizes every speck of noise as its own tiny box.' },
    ],
    steps: [
      {
        title: 'Measure how mixed the whole jar is',
        plain: 'Start with every dot in one big box and calculate the parent Gini impurity (0 = pure, 0.5 = totally mixed).',
        tip: 'Switch between X-axis and Y-axis cut buttons right above the chart.',
      },
      {
        title: 'Slide a candidate cut across the map',
        plain: 'Drag the split threshold slider! Notice how Gini impurity drops whenever blue circles gather cleanly on one side and amber squares on the other.',
        tip: 'Every tree split is literally testing hundreds of candidate thresholds like this.',
      },
      {
        title: 'Lock in the greedy best cut',
        plain: 'Click "Snap to Best Split" to let the algorithm scan every X and Y cut and pick the single sharpest impurity drop.',
        tip: 'Notice it never needs feature scaling—only the rank ordering of points matters.',
      },
      {
        title: 'Recurse & stop before memorizing noise',
        plain: 'In full trees, each half splits again—until a depth limit stops tiny single-point boxes from overfitting.',
        tip: 'One deep tree is fragile; combining hundreds fixes that (see Random Forest & Boosting next!).',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Linear / Logistic Reg',
        whenThisWins: 'Sharp thresholds, mixed units, and non-linear combinations without manual feature engineering.',
        whenRivalWins: 'Smooth diagonal trends—a tree has to draw clunky stair-steps to approximate a tilted line.',
      },
      {
        rival: 'Random Forest / Boosting',
        whenThisWins: 'Strict regulatory rules where one printable flowchart matters more than peak accuracy.',
        whenRivalWins: 'Almost every real-world accuracy benchmark—ensembles crush single fragile trees.',
      },
    ],
    aiUsage:
      'Single trees are the building bricks inside Random Forests, XGBoost, LightGBM, and CatBoost—which still power the vast majority of real-world fraud, credit, and structured tabular AI systems.',
    applications: [
      'Medical triage checklists and transparent risk screening',
      'Loan approval and underwriting rule discovery',
      'Rule extraction & customer-support decision flowcharts',
      'Building block inside every gradient-boosted tabular model',
    ],
    compare: {
      task: 'Classify / Regress',
      howItThinks: 'Greedy yes/no axis cuts maximizing group purity',
      needsScaling: 'No',
      speed: 'Very fast',
      explainability: 'Very high',
      bestFor: 'Human-readable rules & unscaled mixed features',
      watchOutFor: 'Single trees easily overfit and wobble when data shifts slightly',
    },
  },
  {
    id: 'boosting',
    name: 'Random Forest & Gradient Boosting',
    shortName: 'Boosting',
    family: 'Trees & Ensembles',
    tagline: 'Combine a team of weak little trees—either voting in parallel or fixing each other’s leftover mistakes.',
    linkedLessonId: 44,
    linkedLessonLabel: 'Lesson 44: Bias & Variance',
    coreTerms: [
      { symbolId: 'ensemble', label: 'ensemble' },
      { symbolId: 'boosting', label: 'gradient boosting' },
      { symbolId: 'residualTree', label: 'residual' },
      { symbolId: 'learningRate', label: 'shrinkage (η)' },
    ],
    whyFirstPlace:
      'One shallow tree misses complex curves (high bias); one deep tree memorizes random noise (high variance). Ensembles fix that exact dilemma by uniting many simple trees so their mistakes cancel out.',
    whyCalledThat:
      '"Random Forest" grows many diverse trees on random data slices and averages their votes. "Gradient Boosting" boosts accuracy step by step—each new tree trains strictly on the leftover errors (residuals) of the previous team.',
    plainMeaning:
      'Watch the lab! Round 0 guesses one flat average line. Every new tiny tree stump peeks strictly at the coral residual errors left behind and adds a small damped nudge (controlled by learning rate η). Stack 6 tiny stumps and a flexible staircase hugs the true curve smoothly!',
    friendAnalogy:
      'Random Forest is a panel of 100 independent doctors voting simultaneously. Gradient Boosting is a relay team of sculptors where each artist only chisels away the bumps the previous artist missed.',
    whatItSolves: [
      'Dominating messy real-world spreadsheet/tabular data (often beating deep neural nets!).',
      'Handling missing values, outliers, and mixed units effortlessly.',
      'Automatically capturing complex feature interactions without manual math.',
    ],
    mathSummaryLatex: 'F_t(x) = F_{t-1}(x) + \\eta \\cdot h_t\\big(\\underbrace{y - F_{t-1}(x)}_{\\text{residual}}\\big)',
    mathPlainBreakdown: [
      { symbol: 'Fₜ₋₁(x)', symbolId: 'ensemble', meaning: 'Combined prediction of all trees added in previous rounds.' },
      { symbol: 'y − Fₜ₋₁', symbolId: 'residualTree', meaning: 'Leftover coral mistakes the brand-new stump tries to fix.' },
      { symbol: 'η', symbolId: 'learningRate', meaning: 'Small shrinkage step (e.g., 0.1–0.5) so no single stump overcorrects.' },
    ],
    steps: [
      {
        title: 'Round 0: start with the plain average',
        plain: 'Every x value gets the same flat baseline guess. The coral vertical bars are the huge initial residuals.',
        tip: 'Compare Round 0 MSE against Round 6 MSE below the chart!',
      },
      {
        title: 'Fit one tiny stump onto the leftover mistakes',
        plain: 'Click Step Forward! Tree #1 ignores the raw curve and strictly tries to predict which side has positive vs. negative residuals.',
        tip: 'Notice each weak stump only gets 1 single split—so it cannot memorize noise on its own.',
      },
      {
        title: 'Add a scaled nudge (shrinkage η)',
        plain: 'Multiply the stump’s fix by η (say 0.5) and add it to the amber stepped prediction curve.',
        tip: 'Lower η learns cautiously and resists overfitting when adding many rounds.',
      },
      {
        title: 'Repeat until residuals shrink to quiet noise',
        plain: 'By Round 6, the stepped ensemble hugs the steep jump AND the drop smoothly with dramatically lower MSE.',
        tip: 'Click Play Rounds to watch the staircase sculpt itself live!',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Single Decision Tree',
        whenThisWins: 'Far higher accuracy and rock-solid stability across unseen test data.',
        whenRivalWins: 'Only when you legally require a single tiny diagram a human can trace by eye.',
      },
      {
        rival: 'Deep Neural Networks',
        whenThisWins: 'Tabular spreadsheets (banking, healthcare, sales, pricing) with far less tuning and much faster training.',
        whenRivalWins: 'Raw pixels, speech waveforms, video, and language text where neurons learn rich continuous representations.',
      },
    ],
    aiUsage:
      'XGBoost, LightGBM, and CatBoost (all Gradient Boosting engines) dominate Kaggle tabular competitions, fraud engines, search ranking, and recommender candidate scoring alongside LLMs.',
    applications: [
      'Real-time credit card fraud and risk scoring',
      'Web search ranking and e-commerce product scoring',
      'Energy grid demand, logistics ETA, and churn prediction',
      'Medical diagnostic scoring on structured lab tables',
    ],
    compare: {
      task: 'Tabular gold standard',
      howItThinks: 'Many small trees voting (Forest) or fixing leftover errors (Boosting)',
      needsScaling: 'No',
      speed: 'Fast',
      explainability: 'Medium',
      bestFor: 'Real-world spreadsheets, ranking, & fraud/risk tables',
      watchOutFor: 'Not ideal for raw images/text; boosting can overfit noisy labels',
    },
  },
  {
    id: 'svm',
    name: 'Support Vector Machine',
    shortName: 'SVM',
    family: 'Classify',
    tagline: 'Do not settle for any dividing line—pick the fence with the widest possible safety street on both sides.',
    linkedLessonId: 10,
    linkedLessonLabel: 'Lesson 10: Dot Product',
    coreTerms: [
      { symbolId: 'hyperplane', label: 'hyperplane' },
      { symbolId: 'margin', label: 'margin' },
      { symbolId: 'supportVector', label: 'support vectors' },
      { symbolId: 'kernelTrick', label: 'kernel trick' },
    ],
    whyFirstPlace:
      'Dozens of straight lines can separate two clean groups—yet a line that grazes one point barely will misclassify the very next slightly noisy test point. SVM asks for the safest, widest-margin street between the two groups.',
    whyCalledThat:
      'Only the closest edge points "support" (prop up) the margin boundaries like fence posts—deleting every distant point leaves the line completely unchanged.',
    plainMeaning:
      'Drag the weight vector (w₁, w₂) and offset (b) in the lab! The solid amber line is the center boundary; the two dashed lines mark the edge of the empty street (width = 2 / ‖w‖). Points touching or inside the street get highlighted as support vectors.',
    friendAnalogy:
      'Painting a bike lane down the middle of an alley so you stay as far away as humanly possible from both brick walls simultaneously.',
    whatItSolves: [
      'Small-to-medium clean datasets where avoiding over-sensitive lines matters hugely.',
      'High-dimensional spaces (many features, fewer rows—like genomics or classic text).',
      'Curved boundaries via the Kernel Trick without explicitly building huge extra features.',
    ],
    mathSummaryLatex: '\\text{Margin} = \\frac{2}{\\|w\\|}, \\qquad \\text{Hinge Loss} = \\max(0,\\; 1 - y_i(w\\cdot x_i + b))',
    mathPlainBreakdown: [
      { symbol: 'w·x + b = 0', symbolId: 'hyperplane', meaning: 'Flat divider; w sets angle and tightness, b slides it sideways.' },
      { symbol: '2 / ‖w‖', symbolId: 'margin', meaning: 'Exact empty street width—smaller weight norm means a wider street.' },
      { symbol: 'SV', symbolId: 'supportVector', meaning: 'Edge points inside/on the dashed gutters that anchor the solution.' },
    ],
    steps: [
      {
        title: 'Draw a flat candidate divider',
        plain: 'The center line separates points into positive vs. negative sides using the dot product sign.',
        tip: 'Adjust Slope Tilt (w₁) and Offset (b) to see the dividing line sweep across the chart.',
      },
      {
        title: 'Expand two parallel gutter lines',
        plain: 'The dashed lines at ±1 show the safety buffer around your fence. Watch the margin readout shrink when w grows large.',
        tip: 'Smaller ‖w‖ creates a wider safety cushion—yet too wide lets points sneak inside.',
      },
      {
        title: 'Identify the support vectors',
        plain: 'Only ringed dots touching or inside the dashed gutters contribute to hinge loss—distant points have exact 0 loss!',
        tip: 'That sparsity makes SVMs surprisingly resistant to faraway points.',
      },
      {
        title: 'Bend flat lines using the Kernel Trick',
        plain: 'When straight fences cannot split concentric rings, kernels score similarity as if lifting points into 3D space.',
        tip: 'Same intuition: measuring pairwise dot-product similarity powers modern attention too.',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Logistic Regression',
        whenThisWins: 'Crisp high-dimensional margins where only the borderline cases matter.',
        whenRivalWins: 'You need direct calibrated probabilities or blazing-fast streaming updates on huge data.',
      },
      {
        rival: 'Gradient Boosting',
        whenThisWins: 'Continuous smooth high-dimensional vectors (e.g., dense embeddings or bio-signals) with modest row counts.',
        whenRivalWins: 'Messy tables with missing entries, mixed scales, and millions of rows.',
      },
    ],
    aiUsage:
      'While deep nets replaced kernel SVMs on raw images, large-margin thinking lives on in contrastive embedding training (triplet/margin losses) and lightweight SVM probes on top of frozen foundation embeddings.',
    applications: [
      'Bioinformatics & gene-expression classification (thousands of genes, few patients)',
      'Classic spam, sentiment, and document categorization',
      'Handwriting and industrial defect screening on small clean sets',
      'Contrastive margin objectives separating matching vs. mismatched pairs',
    ],
    compare: {
      task: 'Classify / Margin',
      howItThinks: 'Widest safety street anchored only by borderline support vectors',
      needsScaling: 'Yes',
      speed: 'Fast (small) / Slow (huge)',
      explainability: 'Medium',
      bestFor: 'Clean high-dimensional data with limited rows',
      watchOutFor: 'Slow on very large datasets & needs careful scaling/C tuning',
    },
  },
  {
    id: 'naive-bayes',
    name: 'Naive Bayes',
    shortName: 'Naive Bayes',
    family: 'Classify',
    tagline: 'Multiply simple per-clue probabilities using Bayes’ rule—fast enough to filter billions of messages.',
    linkedLessonId: 32,
    linkedLessonLabel: 'Lesson 32: Bayes’ Theorem',
    coreTerms: [
      { symbolId: 'bayes', label: 'Bayes’ rule' },
      { symbolId: 'prior', label: 'prior' },
      { symbolId: 'likelihood', label: 'likelihood' },
      { symbolId: 'logOdds', label: 'log-sum stability' },
    ],
    whyFirstPlace:
      'When you want to classify text across 50,000 possible vocabulary words instantly—without iterative training or heavy matrix math—tracking every possible word-pair combo explodes exponentially. Naive Bayes makes a bold shortcut so counting alone solves it.',
    whyCalledThat:
      '"Bayes" comes from Bayes’ theorem updating beliefs with evidence. "Naive" cheerfully admits its wild simplification: it pretends every clue (word or coordinate) is totally independent of every other clue!',
    plainMeaning:
      'For each group, Naive Bayes draws a smooth bell curve along X and another along Y—ignoring diagonal tilt. When you drop a mystery star, it multiplies starting group odds (prior) by how tall each class’s bell curve sits at your star’s spot, then normalizes to 100%.',
    friendAnalogy:
      'Spotting spam by checking "contains JACKPOT" and "contains URGENT" as two separate independent scorecards and simply multiplying the odds together.',
    whatItSolves: [
      'Blazing-fast baseline classification on text, emails, and support tickets.',
      'Working surprisingly well even with tiny datasets because it just counts averages and spreads.',
      'Real-time updates as new labeled emails arrive—no full retraining needed.',
    ],
    mathSummaryLatex: 'P(c \\mid x) \\propto \\underbrace{P(c)}_{\\text{prior}} \\prod_{j=1}^{d} \\underbrace{P(x_j \\mid c)}_{\\text{likelihood}}',
    mathPlainBreakdown: [
      { symbol: 'P(c)', symbolId: 'prior', meaning: 'Baseline frequency of each group before inspecting clues.' },
      { symbol: 'P(xⱼ|c)', symbolId: 'likelihood', meaning: 'How typical each individual measurement looks inside class c.' },
      { symbol: 'Σ log', symbolId: 'logOdds', meaning: 'In real code, multiplying many tiny odds becomes adding logs to stop underflow.' },
    ],
    steps: [
      {
        title: 'Count baseline group shares (priors)',
        plain: 'Measure what fraction of all points belong to Class A vs. Class B before looking at position.',
        tip: 'Notice balanced datasets give 50% / 50% priors.',
      },
      {
        title: 'Fit one simple bell curve per feature & class',
        plain: 'Compute the average center and spread (variance) for X and Y separately—shown as soft dashed ellipses.',
        tip: 'Because it assumes independence, ellipses stay horizontal/vertical, never tilted!',
      },
      {
        title: 'Drop a mystery point & multiply likelihoods',
        plain: 'Click anywhere on the canvas to move the green star and watch both likelihood bars update live.',
        tip: 'Even though the "independent" assumption is technically false, the winner is often spot-on!',
      },
      {
        title: 'Normalize into final posterior odds',
        plain: 'Divide each raw score by their sum so Class A + Class B probabilities add up to exact 100%.',
        tip: 'Far outside both clusters, watch how one slightly wider bell wins cleanly.',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Logistic Regression',
        whenThisWins: 'Microscopic training sets, instant streaming counting, and lightning-fast prototyping.',
        whenRivalWins: 'Strongly correlated clues (like "San" + "Francisco") where Naive Bayes double-counts evidence and gets overconfident.',
      },
      {
        rival: 'Transformers / LLMs',
        whenThisWins: 'Running on a $2 microcontroller in microseconds with zero GPU memory.',
        whenRivalWins: 'Understanding sarcasm, negation ("not bad"), and long-range word context.',
      },
    ],
    aiUsage:
      'Naive Bayes is the direct probabilistic ancestor of generative classification and log-likelihood scoring—and summing log probabilities (instead of multiplying tiny odds) is used in every LLM decoding loop.',
    applications: [
      'Classic spam, malware, and phishing filters',
      'Instant topic tagging and language detection',
      'Sentiment triage baselines for customer tickets',
      'Lightweight edge/embedded real-time sensors',
    ],
    compare: {
      task: 'Fast probability classify',
      howItThinks: 'Multiplies prior odds by independent per-feature bell curves',
      needsScaling: 'No',
      speed: 'Instant',
      explainability: 'High',
      bestFor: 'Instant text baselines & tiny datasets',
      watchOutFor: 'Assumes clues are independent—can be overconfident on correlated inputs',
    },
  },
  {
    id: 'kmeans',
    name: 'K-Means Clustering',
    shortName: 'K-Means',
    family: 'Group & Compress',
    tagline: 'Discover natural neighborhoods inside completely unlabeled dots by letting K center pins dance to equilibrium.',
    linkedLessonId: 50,
    linkedLessonLabel: 'Lesson 50: Classic Models',
    coreTerms: [
      { symbolId: 'centroid', label: 'centroid' },
      { symbolId: 'inertia', label: 'inertia (WCSS)' },
      { symbolId: 'hyperparameter', label: 'K clusters' },
      { symbolId: 'featureScaling', label: 'feature scaling' },
    ],
    whyFirstPlace:
      'Most real-world data arrives with ZERO labels attached—just millions of customer logs, photos, or documents. K-Means lets you discover meaningful hidden groupings automatically without paying humans to label a single row.',
    whyCalledThat:
      'You pick the number K (how many groups to search for). Each group center is literally the arithmetic "mean" (average position) of its members.',
    plainMeaning:
      'Drop K starting pins (centroids) onto the scatter plot. Then repeat two baby steps until nothing moves: (1) every dot joins its nearest pin; (2) every pin slides to the exact center of gravity of its dots.',
    friendAnalogy:
      'Placing 3 pizza shops across a neighborhood so every house walks the shortest distance possible—then sliding each shop to the middle of its regular customers.',
    whatItSolves: [
      'Customer segmentation and user-behavior discovery with zero labels.',
      'Compressing color palettes or quantizing millions of embedding vectors.',
      'Finding typical "prototype" items inside massive unstructured archives.',
    ],
    mathSummaryLatex: '\\text{Inertia} = \\sum_{k=1}^{K}\\sum_{x_i \\in C_k} \\|x_i - \\mu_k\\|^2',
    mathPlainBreakdown: [
      { symbol: 'μₖ', symbolId: 'centroid', meaning: 'Average center coordinate of cluster k (marked as a diamond).' },
      { symbol: 'Inertia', symbolId: 'inertia', meaning: 'Total squared rubber-band length; drops strictly at every step.' },
      { symbol: 'K', symbolId: 'hyperparameter', meaning: 'You choose K beforehand—usually by inspecting the elbow curve.' },
    ],
    steps: [
      {
        title: 'Drop K starting centroids',
        plain: 'Begin with 3 awkward starting diamonds scattered on the canvas. No dot belongs cleanly yet.',
        tip: 'Click Shuffle Seeds to watch how bad vs. good starting spots affect convergence!',
      },
      {
        title: 'Assign every dot to its nearest centroid',
        plain: 'Each point draws a tether to the closest diamond and takes that group’s color and shape.',
        tip: 'Distance matters equally on both axes—so always scale features first!',
      },
      {
        title: 'Slide each centroid to its group mean',
        plain: 'Every diamond moves straight to the center of gravity of its assigned dots, shrinking inertia immediately.',
        tip: 'Watch the Inertia readout fall sharply between early rounds.',
      },
      {
        title: 'Repeat until no dot switches teams',
        plain: 'Once assignments freeze, the algorithm has converged on a local tidy partition.',
        tip: 'Notice it works great on round blobs, yet struggles with curved moons or stretched strips.',
      },
    ],
    whyNotOthers: [
      {
        rival: 'k-NN',
        whenThisWins: 'Zero labels exist! k-NN is supervised (needs known answers); K-Means discovers groups from scratch.',
        whenRivalWins: 'You already have labeled examples and want to classify new items accurately.',
      },
      {
        rival: 'PCA',
        whenThisWins: 'You want discrete bucket IDs ("Segment A / B / C").',
        whenRivalWins: 'You want smooth continuous axes to compress 1,000 columns down to 20 without cutting groups.',
      },
    ],
    aiUsage:
      'Vector quantization (clustering giant embedding spaces into K buckets) lets modern vector search engines index billions of LLM embeddings in milliseconds—and K-Means initializes tokenizer & vision codebooks.',
    applications: [
      'Customer, product, and content cohort discovery',
      'Image color compression & visual codebook creation',
      'Clustering LLM embeddings to spot themes across millions of reviews',
      'Approximate nearest-neighbor indexing (IVF vector databases)',
    ],
    compare: {
      task: 'Unsupervised group',
      howItThinks: 'Alternates nearest-pin assignment and centroid averaging',
      needsScaling: 'Yes',
      speed: 'Fast',
      explainability: 'High',
      bestFor: 'Round unlabeled clusters & embedding quantization',
      watchOutFor: 'Must choose K upfront; sensitive to starting seeds & outliers',
    },
  },
  {
    id: 'pca',
    name: 'PCA (Principal Component Analysis)',
    shortName: 'PCA',
    family: 'Group & Compress',
    tagline: 'Tilt a camera angle until a messy cloud spreads widest—keeping maximum information in fewer dimensions.',
    linkedLessonId: 49,
    linkedLessonLabel: 'Lesson 49: PCA',
    coreTerms: [
      { symbolId: 'pca', label: 'PCA' },
      { symbolId: 'eigen', label: 'eigenvector' },
      { symbolId: 'varianceStd', label: 'variance' },
      { symbolId: 'featureScaling', label: 'feature scaling' },
    ],
    whyFirstPlace:
      'Humans can only picture 2D or 3D, yet real AI vectors carry hundreds or thousands of redundant columns (height in cm and height in inches repeat the same story!). PCA compresses data down to its boldest independent axes without dropping much truth.',
    whyCalledThat:
      'The "Principal Component" is the single best direction (axis) along which the data spreads out the most—preserving the maximum possible variety (variance) in 1 compressed number.',
    plainMeaning:
      'Drag the angle slider to spin a flat line through the center of the cloud. Every dot drops a perpendicular coral shadow onto that line. The best angle makes those shadows spread as wide apart as possible—and shrinks the dropped coral error lengths to their absolute minimum!',
    friendAnalogy:
      'Taking a 2D photograph of a 3D bicycle: shoot straight from the front and it collapses to a boring stick; shoot from the side and every detail stays unmistakable.',
    whatItSolves: [
      'Compressing huge redundant tables into a handful of crisp uncorrelated features.',
      'Visualizing 512-dimensional embeddings on a flat 2D screen so clusters jump out.',
      'Stripping tiny random measurement noise before feeding another ML model.',
    ],
    mathSummaryLatex: '\\Sigma v = \\lambda v, \\qquad \\text{Kept Variance} = \\frac{\\text{Var}(\\text{proj})}{\\text{Var}_{\\text{total}}}',
    mathPlainBreakdown: [
      { symbol: 'v', symbolId: 'eigen', meaning: 'Direction arrow (eigenvector) of maximum shadow spread.' },
      { symbol: 'λ', symbolId: 'varianceStd', meaning: 'Amount of spread (eigenvalue) captured along that arrow.' },
      { symbol: 'scale', symbolId: 'featureScaling', meaning: 'Always center & z-score first so huge units do not hijack the angle.' },
    ],
    steps: [
      {
        title: 'Center the cloud at its average point',
        plain: 'Subtract the mean X and mean Y so our projection axis spins cleanly around the cloud’s heart.',
        tip: 'The yellow dot in the center is the exact mean anchor.',
      },
      {
        title: 'Spin a candidate line & project shadows',
        plain: 'Drag the angle slider slowly from 0° to 180°. Each coral whisker shows the exact information thrown away!',
        tip: 'Notice minimizing lost coral lengths equals maximizing kept emerald shadow spread.',
      },
      {
        title: 'Lock onto the maximum-variance angle',
        plain: 'Click "Snap to Optimal PCA" to jump right to the first principal eigenvector (usually >85% kept!).',
        tip: 'Compare that against 90° away—where the cloud collapses to a nearly useless blur.',
      },
      {
        title: 'Keep top components, drop tiny tails',
        plain: 'In 1,000D data, keeping the top 50 directions often preserves >95% of the real signal in 5% of the storage.',
        tip: 'Pure linear algebra (Lessons 19 & 49) powering modern dimensionality reduction!',
      },
    ],
    whyNotOthers: [
      {
        rival: 'K-Means',
        whenThisWins: 'Compressing coordinates into smaller dense lists while keeping smooth numeric positions.',
        whenRivalWins: 'Assigning each item to a discrete group bucket ("Cluster 1 / 2 / 3").',
      },
      {
        rival: 'Neural Autoencoders',
        whenThisWins: 'Exact, deterministic, instant math with zero tuning and mathematically guaranteed optimal straight projection.',
        whenRivalWins: 'Twisted curved manifolds (like faces or folded images) where flat axes bend poorly.',
      },
    ],
    aiUsage:
      'Used to visualize giant LLM embedding spaces, speed up classical pipelines, inspect internal activation directions (steering vectors!), and understand low-rank matrix factorization (the exact heart of LoRA fine-tuning!).',
    applications: [
      '2D/3D exploration of high-dimensional embeddings and customer vectors',
      'Image/signal compression and noise reduction',
      'Removing redundant correlated columns before regression/clustering',
      'Inspecting dominant semantic directions in deep network activations',
    ],
    compare: {
      task: 'Compress / Visualize',
      howItThinks: 'Rotates axes to keep maximum variance in fewest dimensions',
      needsScaling: 'Yes',
      speed: 'Fast',
      explainability: 'Medium',
      bestFor: 'Shrinking redundant features & spotting dominant axes',
      watchOutFor: 'Linear only—cannot unroll curved spirals; axes can be hard to name',
    },
  },
  {
    id: 'neural-net',
    name: 'Neural Network & Backpropagation',
    shortName: 'Neural Net',
    family: 'Neural & LLM',
    tagline: 'Stack tiny bent neurons into layers, measure the mistake, and walk blame arrows backward to tune every knob.',
    linkedLessonId: 54,
    linkedLessonLabel: 'Lesson 54: Backpropagation',
    coreTerms: [
      { symbolId: 'relu', label: 'ReLU neuron' },
      { symbolId: 'backprop', label: 'backpropagation' },
      { symbolId: 'chainRule', label: 'chain rule' },
      { symbolId: 'learningRate', label: 'learning rate' },
    ],
    whyFirstPlace:
      'Straight lines miss curves, k-NN chokes on huge raw pixels, and manual feature engineering hits a brick wall on audio, video, and human language. Neural networks automatically learn their own intermediate features directly from raw data.',
    whyCalledThat:
      'Loosely inspired by brain neurons firing together when inputs cross a threshold. "Backpropagation" literally propagates the final error backward through the network multiplying local slopes along every link.',
    plainMeaning:
      'This lab runs a real 1 → 2 ReLU → 1 neural network! Click Forward to push x through two hidden ReLU neurons to produce a guess ŷ and loss. Click Backprop Step to compute every exact gradient via the Chain Rule and nudge every weight slightly closer to the target.',
    friendAnalogy:
      'A restaurant kitchen where a finished soup tastes too salty: blame travels backward from the taster to the ladle, the spice station, and the prep cook—telling each station exactly how much to dial back.',
    whatItSolves: [
      'Sculpting arbitrarily curvy patterns by snapping together lots of simple ReLU hinges.',
      'Learning end-to-end directly from raw pixels, waveforms, or text tokens.',
      'Scaling gracefully as both compute and training datasets grow massive.',
    ],
    mathSummaryLatex: '\\hat{y} = v_1\\,\\text{ReLU}(w_1 x + b_1) + v_2\\,\\text{ReLU}(w_2 x + b_2) + b_{\\text{out}}',
    mathPlainBreakdown: [
      { symbol: 'ReLU', symbolId: 'relu', meaning: 'Turns negatives to 0 so stacked layers bend instead of collapsing flat.' },
      { symbol: '∂L/∂w', symbolId: 'backprop', meaning: 'Exact share of blame computed right-to-left in one single pass.' },
      { symbol: 'chain', symbolId: 'chainRule', meaning: 'Multiplies each node’s local slope backward through every hidden link.' },
    ],
    steps: [
      {
        title: 'Forward pass: push x left to right',
        plain: 'Compute hidden neuron sums z₁, z₂, clip negatives to 0 with ReLU, then combine them using v₁, v₂ into the guess ŷ.',
        tip: 'Notice if a neuron’s sum z < 0, ReLU outputs 0 AND shuts its backward blame gate off!',
      },
      {
        title: 'Measure the mistake (Loss)',
        plain: 'Compare guess ŷ against the true target y using ½(ŷ − y)². Zero loss means a dead-on prediction.',
        tip: 'Drag Target y to watch the error signal switch direction (positive vs. negative).',
      },
      {
        title: 'Backward pass: multiply local slopes',
        plain: 'Coral blame arrows flow right-to-left: each weight learns ∂L/∂w by multiplying the incoming error by its own local slope.',
        tip: 'One single sweep computes exact gradients for ALL 7 weights at the same time!',
      },
      {
        title: 'Update weights & repeat',
        plain: 'Click "Take 1 Training Step" multiple times and watch the guess ŷ glide right onto the target while loss drops toward 0!',
        tip: 'Modern LLMs do this exact same forward → loss → backward → nudge loop billions of times.',
      },
    ],
    whyNotOthers: [
      {
        rival: 'Gradient Boosting',
        whenThisWins: 'Unstructured data (images, voice, text, video), multi-task learning, and massive scale.',
        whenRivalWins: 'Small-to-medium clean spreadsheets where XGBoost is faster, easier to tune, and often more accurate.',
      },
      {
        rival: 'Linear / Logistic Reg',
        whenThisWins: 'Deep tangled patterns where no human could ever hand-craft the right features.',
        whenRivalWins: 'Tiny datasets, strict interpretability, and instant zero-GPU deployment.',
      },
    ],
    aiUsage:
      'Literally the engine behind all modern deep learning—CNNs, Transformers, Diffusion models, and frontier LLMs all stack dense layers, activations, normalization, and backpropagation!',
    applications: [
      'Large language models (LLMs), translation, and code generation',
      'Image/video recognition, medical scans, and robotics vision',
      'Speech-to-text, voice synthesis, and audio separation',
      'AlphaFold-style scientific discovery and protein folding',
    ],
    compare: {
      task: 'Universal learner',
      howItThinks: 'Layered nonlinear features tuned end-to-end via backpropagation',
      needsScaling: 'Yes',
      speed: 'Slow fit / Fast query (GPU)',
      explainability: 'Low',
      bestFor: 'Text, images, audio, & massive curved multi-modal tasks',
      watchOutFor: 'Data-hungry, easy to overfit if small, hard to inspect directly',
    },
  },
  {
    id: 'transformer',
    name: 'Transformer Architecture',
    shortName: 'Transformer',
    family: 'Neural & LLM',
    tagline: 'Let every word look at every other word in parallel, blend context through attention, refine through an MLP, and predict the next token.',
    linkedLessonId: 56,
    linkedLessonLabel: 'Lesson 56: Modern AI Foundations',
    coreTerms: [
      { symbolId: 'selfAttention', label: 'self-attention' },
      { symbolId: 'qkv', label: 'Q, K, V vectors' },
      { symbolId: 'causalMask', label: 'causal mask' },
      { symbolId: 'positionalEncoding', label: 'positional encoding' },
      { symbolId: 'layerNorm', label: 'LayerNorm' },
    ],
    whyFirstPlace:
      'Older RNNs read text one word at a time like reading through a drinking straw—slow on GPUs and forgetful across long paragraphs. Transformers unlocked reading the entire sentence simultaneously while letting distant words connect in a single jump.',
    whyCalledThat:
      'Each block transforms every token’s raw vector representation into a richer, context-aware vector ("cat" shifts slightly to know it is the one sitting; "it" links back to what came before) without looping word by word.',
    plainMeaning:
      'This lab runs a real tiny Transformer (d=4, 2 attention heads, 8-unit GELU FFN, live output logits). Click through all 8 stages—from Token IDs and sine/cosine Positional Encoding, to live Q/K/V matrices, Causal Mask (−∞), Multi-Head mixing, Residual + LayerNorm, FFN, and real 1-step Cross-Entropy training!',
    friendAnalogy:
      'Imagine 5 detectives sitting around a table reading one word each on a note card. First they label their seat numbers (Positional Encoding). Next they flash cards asking who has clues relevant to their word (Q·Kᵀ Attention), mix the best clues together (Multi-Head + Residual), think privately at their desks (FFN), and vote on the next word in the story (Logits + Softmax).',
    whatItSolves: [
      'Parallel training on massive GPU clusters across trillions of tokens.',
      'Direct long-range context links (zero fading across 50-word gaps).',
      'One unified blueprint powering language, vision (ViT), audio, code, and protein folding.',
    ],
    mathSummaryLatex: '\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}} + M\\right)V',
    mathPlainBreakdown: [
      { symbol: 'Q, K, V', symbolId: 'qkv', meaning: 'Three projections: what a token seeks (Q), advertises (K), and sends (V).' },
      { symbol: 'QKᵀ/√dₖ', symbolId: 'scaledDotProduct', meaning: 'Scaled similarity preventing giant dot products from flattening softmax.' },
      { symbol: 'M (−∞)', symbolId: 'causalMask', meaning: 'Forces future word weights to exact 0.00 so decoders cannot peek ahead.' },
      { symbol: 'LN(x+F)', symbolId: 'layerNorm', meaning: 'Residual skip highway plus per-token mean-0, std-1 stabilization.' },
    ],
    steps: [
      {
        title: 'Tokenize & add positional waves',
        plain: 'Turn words into IDs, fetch 4D embeddings, and add unique sine/cosine position stamps so word order survives parallel reading.',
        tip: 'Switch sentences above to watch each word’s ID and positional wave change.',
      },
      {
        title: 'Project Q, K, V & score attention',
        plain: 'Compute Q = XW_Q, K = XW_K, V = XW_V. Multiply QKᵀ and divide by √dₖ = √2 so softmax receives well-scaled numbers.',
        tip: 'Click any word inside the Attention stage to inspect its exact dot-product row.',
      },
      {
        title: 'Mask future words & mix heads',
        plain: 'Toggle Causal Mask ON to freeze upper-right future cells at −∞ (0.00 weight), then combine Head 1 (syntax) and Head 2 (meaning) via W_O.',
        tip: 'Watch what happens to word #1 ("The") when Causal Mask turns OFF vs ON.',
      },
      {
        title: 'Residual + Norm → FFN → Next word',
        plain: 'Add & LayerNorm stabilizes the residual stream, the GELU FFN refines each token, and output logits predict the next word with live loss!',
        tip: 'Click "Take 1 Training Step" in Stage 8 to lower cross-entropy loss live.',
      },
    ],
    whyNotOthers: [
      {
        rival: 'RNN / LSTM',
        whenThisWins: 'Parallel GPU speed, huge context windows, and direct connections between distant words.',
        whenRivalWins: 'Tiny streaming edge devices with strict constant O(1) memory per token.',
      },
      {
        rival: 'CNN (Convolutions)',
        whenThisWins: 'Global dynamic relationships where distant tokens directly inform each other.',
        whenRivalWins: 'Small image datasets where local translation-invariant edge filters learn efficiently.',
      },
    ],
    aiUsage:
      'The single foundational architecture behind modern LLMs (Gemini, GPT, Claude, Llama), multimodal vision-language models, diffusion transformers (video/image generation), speech models (Whisper), and AlphaFold3.',
    applications: [
      'Frontier chatbots, reasoning models, and autonomous coding agents',
      'Machine translation, summarization, and semantic document retrieval',
      'Multimodal image/video understanding and generation (ViT / DiT)',
      'DNA, protein structure prediction, and scientific sequence modeling',
    ],
    compare: {
      task: 'Sequence / Multimodal AI',
      howItThinks: 'Parallel scaled dot-product attention + residual FFN stacks',
      needsScaling: 'Yes',
      speed: 'Fast parallel train (GPU)',
      explainability: 'Low',
      bestFor: 'Language, code, reasoning, vision, audio, & foundation models',
      watchOutFor: 'Quadratic T×T attention cost, large data/GPU needs, KV-cache VRAM',
    },
  },
];

export function getAlgorithmById(id: string): AlgorithmSpec | undefined {
  return ALGORITHMS_CATALOG.find((a) => a.id === id);
}
