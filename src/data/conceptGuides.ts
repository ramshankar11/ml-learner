export interface ConceptGuide {
  whyCalled: string;
  meaning: string;
  whatItAchieves: string;
  friendSummary: string;
}

export const CONCEPT_GUIDES: Record<number, ConceptGuide> = {
  // ── Phase 1: Math Survival Kit ──────────────────────────────────────
  1: {
    whyCalled:
      'From Latin "functio" (performing a job). Mathematicians borrowed it because a function literally performs one repeatable job on whatever input you drop in—and "composition" comes from composing (stacking) two jobs into a single assembly line.',
    meaning:
      'A function is a strict rule machine: put one specific input in, follow its recipe, and you always get the exact same output back—no random surprises. Chaining f(g(x)) means running g first, then feeding g’s finished product straight into f.',
    whatItAchieves:
      'It lets you break impossibly huge AI systems into clean, swappable building blocks. Every neural network—even one with billions of weights—is literally a long pipeline of tiny functions stacked end to end.',
    friendSummary:
      'Think of a function as a coffee vending button: press the same code, get the same drink; stack two machines together and the first machine’s output becomes the second machine’s ingredient.',
  },
  2: {
    whyCalled:
      '"Linear" comes from Latin "linea" (a straight thread or string). The "slope" is borrowed from hillsides—how steeply a path climbs—and "intercept" comes from where the line literally intercepts (crosses) the vertical starting pole.',
    meaning:
      'A line is the simplest pattern rule possible: start at a baseline height (intercept b), then add a fixed step (slope w) every time your input grows by 1. Together, y = wx + b describes every nonvertical straight line in the plane.',
    whatItAchieves:
      'It gives AI its simplest trainable model: two knobs (w for sensitivity, b for baseline offset) that can turn raw measurements like house size into price predictions while cleanly measuring each prediction’s error gap.',
    friendSummary:
      'A taxi fare is a linear rule: pay a flat pickup fee (b) plus a steady rate per mile (w).',
  },
  3: {
    whyCalled:
      '"Exponent" means "placing outside/above" (Latin exponere)—you tuck the repeat-count up high as a tiny number. The natural constant e (≈ 2.718, named after Leonhard Euler) is the special growth base whose own height equals its exact climb speed.',
    meaning:
      'Instead of adding a fixed chunk each step (linear growth), exponential growth multiplies your current total by the same factor over and over. So bigger totals automatically gain bigger jumps.',
    whatItAchieves:
      'It models compounding growth, radioactive decay, viral spread, and—crucially in AI—turns negative or tiny raw scores into strictly positive weights that Softmax and probabilities depend on.',
    friendSummary:
      'Adding $10 a day grows steadily; doubling your money every day starts sleepy and suddenly explodes.',
  },
  4: {
    whyCalled:
      'Coined from Greek "logos" (ratio/reason) + "arithmos" (number) by John Napier in 1614—literally a "ratio-counting number." "Natural log" (ln) simply uses Euler’s natural base e instead of 10 or 2.',
    meaning:
      'A logarithm asks the exact opposite question of an exponent: "How many times do I multiply the base together to reach this number?" So log₁₀(1,000) = 3 because 10 × 10 × 10 = 1,000.',
    whatItAchieves:
      'It tames gigantic multiplying chains into calm, easy-to-add numbers (since log(a × b) = log a + log b). That single trick prevents AI computers from crashing on tiny probabilities and creates log-loss / Cross-Entropy.',
    friendSummary:
      'A logarithm counts how many zero-steps or doublings wide a number is, turning scary multiplications into easy addition.',
  },
  5: {
    whyCalled:
      'Σ (uppercase Greek Sigma) was chosen for "Sum." Π (Pi) was chosen for "Product." "ArgMax" literally translates to "the argument (slot/input) that gives the Maximum"—distinguishing which winner won from how big the winning score was.',
    meaning:
      'Math shorthand compresses repetitive loops into single symbols: Σ adds every item in a list, Π multiplies them, max returns the tallest number, and argmax returns the position/label of that tallest number.',
    whatItAchieves:
      'Once you read these four symbols like everyday loop instructions, research papers and AI formulas stop looking like secret alien code and turn directly into simple recipes you can code in one line.',
    friendSummary:
      'Max asks "What was the highest score?" while ArgMax asks "Which player got it?"—and Σ simply means "add them all up."',
  },
  6: {
    whyCalled:
      '"Overflow" means a number spills past the largest slot a computer chip can store (becoming ∞ or NaN, "Not a Number"). "Underflow" means a tiny fraction shrinks so close to zero that the chip rounds it flat to exact 0.0. "Log-Sum-Exp" literally names its three-step order: Log of the Sum of Exponentials.',
    meaning:
      'Real computers only have finite bits per number (like a 64-bit box). Multiplying 500 probabilities like 0.2 gives 0.2⁵⁰⁰ ≈ 0.0, erasing all information, while computing e¹⁰⁰⁰ overflows past ~1.8 × 10³⁰⁸ into Infinity.',
    whatItAchieves:
      'Working in log space turns vanishing multiplications into safer sums. Subtracting the largest finite score before exp() keeps every exponent ≤ 0 and preserves softmax in exact arithmetic.',
    friendSummary:
      'Think of subtracting the tallest friend’s height before measuring differences: the gaps stay identical, yet no number ever spills off your ruler.',
  },

  // ── Phase 2: Vectors, Space & Matrices ──────────────────────────────
  7: {
    whyCalled:
      'From Latin "vector" (a carrier—literally "one who carries"). A vector carries a package of numbers describing either a move (arrow) from here to there, or a tidy list of measurements describing one object.',
    meaning:
      'A vector is simply an ordered list of numbers like [3, 2]. Geometrically it’s an arrow on a grid; in data science it’s a profile row (like [bedrooms, sq ft, age]). Both viewpoints are the exact same object.',
    whatItAchieves:
      'It packs dozens—or thousands—of features, pixels, or word traits into one single math handle so computers can add, stretch, compare, and pass entire concepts through formulas at once.',
    friendSummary:
      'A GPS instruction "3 blocks east, 2 blocks north" and a dating profile "[age, height, coffee-lover score]" are both vectors.',
  },
  8: {
    whyCalled:
      '"Basis" comes from the Greek word for "foundation/pedestal"—the starter building-block arrows everything else stands on. "Span" means the full territory you can stretch out and reach using only those starter steps.',
    meaning:
      'By scaling your starter arrows (î right, ĵ up) and adding them tip-to-tail—a linear combination—you can land on points across a grid. If two arrows point along the same road, they’re redundant and can only reach that 1D line.',
    whatItAchieves:
      'It clarifies which features actually add brand-new information vs. merely repeating another column in disguise—directly explaining redundancy, feature independence, and dimensionality.',
    friendSummary:
      'With "east" and "north" steps you can walk anywhere in a city; with "east" and "west" you’re trapped on a single street forever.',
  },
  9: {
    whyCalled:
      '"Norm" comes from Latin "norma" (a carpenter’s measuring square/rule). L1 and L2 count the power exponent inside the formula: L1 adds absolute steps (1st power), while L2 squares, adds, then takes the square root (2nd power).',
    meaning:
      'A vector norm turns a whole list of numbers into a single non-negative length/size score. L1 ("Manhattan" distance) walks strictly along city blocks; L2 ("Euclidean" distance) measures the straight as-the-crow-flies ruler line.',
    whatItAchieves:
      'It lets AI measure distance between two items, gauge how huge model weights have grown (for regularization penalties), and normalize arrows down to exact length 1 (unit vectors) for fair comparisons.',
    friendSummary:
      'L1 measures how far a taxi drives around city blocks; L2 measures how far a bird flies straight across the rooftops.',
  },
  10: {
    whyCalled:
      'Called the "dot product" purely because mathematicians write a single centered dot (a · b) between the two vectors. It’s also called the "inner product" because you multiply matching inner entries and crush them down to one number.',
    meaning:
      'Multiply matching coordinates of two lists and add the results: (a₁b₁ + a₂b₂ + …). Visually it measures how strongly arrow a casts a shadow along arrow b—positive for same direction, zero for 90° perpendicular, negative for opposite.',
    whatItAchieves:
      'It is the #1 workhorse inside AI: weighted feature scoring, measuring similarity, computing projections, and powering every single neuron layer and attention score match.',
    friendSummary:
      'Imagine two grocery-importance ratings: multiplying matching traits and summing tells you instantly whether two people want the same things.',
  },
  11: {
    whyCalled:
      'Named directly after the trigonometric cosine of the angle θ between two arrows—which equals 1 when θ = 0° (same direction), 0 at 90° (unrelated), and −1 at 180° (exact opposite).',
    meaning:
      'Cosine similarity is simply the dot product divided by both vectors’ lengths (a · b / (‖a‖‖b‖)). Dividing out the lengths strips away volume/size so you judge pure pointing direction only.',
    whatItAchieves:
      'It lets search engines and LLM retrieval compare a 5-word question fairly against a 500-word article without longer documents automatically winning just for having bigger word counts.',
    friendSummary:
      'Two arrows pointing northeast score +1.0 even if one is 1 inch long and the other is 10 miles long—it checks aim, not size.',
  },
  12: {
    whyCalled:
      'From Latin "matrix" (womb/mold—something that holds and shapes contents). In 1850 James Sylvester coined the term for a rectangular grid of numbers that molds and transforms vectors into new shapes.',
    meaning:
      'A matrix is a rectangle of numbers storing either a table of data (rows × columns) or a geometric space warp. Its columns tell you literally where your grid’s starter arrows î and ĵ land after the warp.',
    whatItAchieves:
      'It lets AI rotate, stretch, squash, shear, or project millions of data points in one parallel GPU instruction instead of slowly looping over single numbers one by one.',
    friendSummary:
      'A matrix is a magic stencil for graph paper: bend the grid lines smoothly, and every point painted on the paper glides along with them.',
  },
  13: {
    whyCalled:
      'Called "matrix multiplication" (or "matmul") because it chains two transformations into one single product—and its strict inner-dimension rule ensures the output shape of machine #1 matches the input slot of machine #2.',
    meaning:
      'Each entry (row r, column c) of A × B is the dot product of row r of A with column c of B. Geometrically, A × B means "first apply warp B, then apply warp A"—so order strictly matters (A×B ≠ B×A)!',
    whatItAchieves:
      'It batches hundreds of weighted-score dot products into one ultra-fast operation. Every dense layer of a deep neural network is essentially just a giant matrix multiplication plus a bias.',
    friendSummary:
      'Putting on socks then shoes gives a very different result than shoes then socks—matrix multiply chains machines in exact right-to-left order.',
  },
  14: {
    whyCalled:
      '"Transpose" comes from Latin "transponere" (to place across)—you flip rows across the diagonal into columns. "Hadamard" is named after Jacques Hadamard for element-by-element multiplying (⊙). "Broadcasting" mirrors radio broadcasting: one small row or column is silently stretched across every matching copy.',
    meaning:
      'Transpose (Aᵀ) swaps a table’s rows and columns without altering any values; Hadamard (A ⊙ B) multiplies matching cells pairwise instead of mixing rows and columns; broadcasting repeats a slim vector across a whole grid automatically.',
    whatItAchieves:
      'These three everyday shape tools stop dimension errors dead in their tracks—powering attention dot-product alignment (Q Kᵀ), gating/masking cells (⊙), and adding one bias vector to an entire batch at once.',
    friendSummary:
      'Transpose turns a spreadsheet sideways, Hadamard multiplies matching cells like a calculator overlay, and broadcasting photocopies a header row down every item.',
  },

  // ── Phase 3: Deep Matrix Geometry & Tensors ─────────────────────────
  15: {
    whyCalled:
      'From Latin "tendere" (to stretch—used first in physics to describe forces stretching inside crystals). In AI, "tensor" simply generalized scalars (0D), vectors (1D), and matrices (2D) to any number of stacked axes (3D, 4D, …).',
    meaning:
      'Think of axes like nested containers: a scalar is 1 number, a vector is a list, a matrix is a grid, a 3D tensor is a stack of grids (like a color photo: height × width × RGB channels), and a 4D tensor is a batch of photos.',
    whatItAchieves:
      'It gives modern AI frameworks a single uniform data container that seamlessly carries batches of images, audio clips, or word-embedding sequences across GPUs.',
    friendSummary:
      'One bead = 0D scalar, a string of beads = 1D vector, a sheet = 2D matrix, a book = 3D tensor, and a box of books = 4D tensor.',
  },
  16: {
    whyCalled:
      'From Latin "determinare" (to mark bounds/limit)—it literally *determines* whether a linear system has a unique solution or collapses flat so information gets trapped.',
    meaning:
      'The determinant (det) measures how many times bigger or smaller a matrix scales the area (in 2D) or volume (in 3D) of a unit square. A negative sign means space got flipped like a mirror; zero means space got flattened onto a line or dot.',
    whatItAchieves:
      'It gives an instant X-ray into information loss: whenever det = 0, multiple different inputs land on the exact same output, making the transformation impossible to undo.',
    friendSummary:
      'Draw a 1×1 sticky note on graph paper; after the matrix warps the grid, the sticky note’s new area (negative if flipped) is the determinant.',
  },
  17: {
    whyCalled:
      '"Inverse" means turned back / opposite—just like dividing by 3 undoes multiplying by 3. "Rank" counts the real surviving dimensions (from old French ranking/order)—how many independent directions didn’t get squashed away.',
    meaning:
      'An inverse matrix A⁻¹ plays a linear warp cleanly in reverse so A⁻¹(Ax) brings every point right back home. A "singular" (non-invertible) matrix has det = 0 and rank < full dimensions, meaning it permanently erased data.',
    whatItAchieves:
      'It tells us whether exact math equations have a clean undo button (and why solving regression or linear systems fails when two input columns secretly say the exact same thing).',
    friendSummary:
      'Blurring a photo slightly can sometimes be undone (invertible); smashing a 3D statue completely flat into a shadow loses depth forever (det = 0, singular).',
  },
  18: {
    whyCalled:
      'Literally "changing your basis (reference grid)." Instead of moving points in space, you switch which ruler directions and units you use to write down their coordinates.',
    meaning:
      'A single physical arrow stays frozen in the room, yet two observers using tilted grid axes write completely different coordinate numbers for it. The change-of-basis sandwich (P⁻¹ A P) translates a matrix’s job into a friend’s viewpoint and back.',
    whatItAchieves:
      'It unlocks the superpower of rotating messy data into clean, natural axes where tilted correlations become simple independent sliders—the exact engine behind PCA and diagonalization.',
    friendSummary:
      'Same restaurant location, two descriptions: "3 miles north, 4 miles east" vs. "5 miles straight along the highway."',
  },
  19: {
    whyCalled:
      'From German "eigen" meaning "own / characteristic / true self." An eigenvector is literally a matrix’s *own special direction* that refuses to spin off its line when everything else twists around it.',
    meaning:
      'When a matrix warps space, most arrows knock sideways off their original line. Eigenvectors are the rare directions that stay glued along their exact same line—only stretching or shrinking by a single number called their eigenvalue (λ).',
    whatItAchieves:
      'It exposes the true hidden skeleton of a matrix: finding which directions grow explosively (|λ| > 1), shrink (|λ| < 1), or carry the widest spread of real-world data (PCA).',
    friendSummary:
      'Picture spinning a globe: almost every city swings in a circle, yet the North–South axle stays pointed along its exact same line—that’s the eigenvector.',
  },

  // ── Phase 4: Calculus & Optimization Intuition ──────────────────────
  20: {
    whyCalled:
      'From Latin "derivare" (to draw off from a source)—a derivative is *derived* directly from your original curve by zooming in until it looks flat and reading its local slope.',
    meaning:
      'Instead of measuring your average speed across a whole road trip, the derivative zooms down to an infinitesimal instant (Δx → 0) to measure the exact tilt of the curve right underneath one point.',
    whatItAchieves:
      'It tells an AI model the single most useful fact for learning: "If I nudge this weight slightly higher right now, will my error go up, go down, or stay flat—and how fast?"',
    friendSummary:
      'Your average trip speed might be 50 mph, yet your car’s speedometer at 12:04 PM reads 68 mph—that instant reading is the derivative.',
  },
  21: {
    whyCalled:
      'Named after what each shortcut works on: the "Power Rule" handles powers like xⁿ; the "Product Rule" handles two functions multiplied together; and "Sum Rule" handles functions added together.',
    meaning:
      'Instead of running a tedious zoom-in limit from scratch every time, calculus gives visual geometry shortcuts—like area rectangles splitting a product (f·g) or a tiny thin rim peeling off a cube (x³ → 3x²).',
    whatItAchieves:
      'It lets humans and automatic-differentiation software compute exact slopes instantaneously for complex formulas instead of slowly estimating by nudging numbers twice.',
    friendSummary:
      'Once you notice the pattern of multiplying by a square’s sides, you never have to count individual tiles one by one again.',
  },
  22: {
    whyCalled:
      'Literally named after a linked chain (like bicycle gears or dominoes): when machine A drives machine B which drives machine C, nudges pass down the entire chain by multiplying each link’s local slope.',
    meaning:
      'If turning a pedal 1 click spins a gear 2× faster, and that gear spins a wheel 3× faster, the wheel turns 2 × 3 = 6× faster. The Chain Rule formalizes that exact multiplication: (dz/dy) · (dy/dx).',
    whatItAchieves:
      'It is the entire mathematical engine of Backpropagation—allowing deep neural networks with millions of stacked layers to figure out exactly how much blame every single buried weight deserves for the final mistake.',
    friendSummary:
      'If coffee price pushes baker cost up 2× and baker cost pushes cake price up 3×, coffee nudges cake up 6×.',
  },
  23: {
    whyCalled:
      'From Latin "integrare" (to make whole / unite)—an integral glues infinitely many paper-thin slices back together into one whole accumulated total. The stretched-S symbol (∫) literally stands for "Summa" (sum).',
    meaning:
      'Whereas derivatives slice a journey into instant speeds, integrals do the reverse: they add up thin rectangular slices underneath a speed or density curve (height × tiny width) to measure total accumulated area.',
    whatItAchieves:
      'It converts continuous probability bell curves into real-world percentages (like "what share of adults fall between 5’6 and 6’0?") and measures total work, distance, or expected payoff.',
    friendSummary:
      'Watching your speedometer every second and adding up distance traveled turns speed back into total miles on your odometer.',
  },
  24: {
    whyCalled:
      '"Curvature" describes how sharply a road curves. "Taylor approximation" is named after Brook Taylor (1715), who noticed you can hug any wiggly curve near one point using just height + slope + bend (curvature).',
    meaning:
      'The 1st derivative tells you whether a curve tilts up or down; the 2nd derivative (f″) checks whether the slope itself is bending upward like a smiling bowl (+, minimum) or downward like a frowning hilltop (−, maximum).',
    whatItAchieves:
      'It stops optimizers from confusing a hilltop peak with a valley floor (both have slope 0!), and helps advanced training rules avoid overshooting narrow steep canyons.',
    friendSummary:
      'Drive blindfolded with your eyes shut: you can still tell a valley from a hilltop because a bowl pushes you into your seat while a crest lifts you light.',
  },
  25: {
    whyCalled:
      'Called a "partial" derivative (written ∂ instead of d) because you only turn *part* of the control panel—freezing every other knob completely still while checking the slope along just one chosen axis.',
    meaning:
      'When an error landscape depends on two knobs (say weight w and bias b), slicing straight east–west gives ∂f/∂w (how fast height changes if only w moves), while slicing north–south gives ∂f/∂b.',
    whatItAchieves:
      'Real AI models have millions or billions of knobs at once—partial derivatives break one dizzying mountain down into individual, easy-to-compute knob sensitivities.',
    friendSummary:
      'Standing on a hillside, measure how steep the trail goes east–west ignoring north–south, then measure north–south ignoring east–west.',
  },
  26: {
    whyCalled:
      'From Latin "gradi" (to step/walk) and the inverted triangle ∇ ("nabla," named after an ancient harp). The gradient packs every knob’s partial slope into one compass arrow pointing straight uphill.',
    meaning:
      'Put the east–west slope and north–south slope side by side into a single vector: ∇f = [∂f/∂x, ∂f/∂y]. Its direction aims strictly straight uphill; its length warns how steep the cliff is. Flip it (−∇f) to point straight downhill!',
    whatItAchieves:
      'It converts millions of separate partial slopes into one crystal-clear update step that tells training loops exactly which combination of knob tweaks drops error fastest.',
    friendSummary:
      'If a marble sits on a sculpted clay hill, the negative gradient (−∇f) is the exact direction gravity pulls the marble first.',
  },
  27: {
    whyCalled:
      '"Convex" comes from Latin (rounded like a clean bowl with no hidden traps). "Local minimum" is a small dip lower than its immediate neighbors vs. "global minimum" (lowest point anywhere). "Saddle point" looks literally like a horse saddle.',
    meaning:
      'Mapping every possible weight setting to its error height forms a terrain. Bowls have one guaranteed bottom; bumpy landscapes hide smaller side puddles (local mins), flat plains (plateaus), and tricky saddle points that dip down one way and climb up another.',
    whatItAchieves:
      'Knowing what kind of landscape your model faces explains why simple linear models always find the one true best answer, while deep neural networks need smart step sizes and momentum to dodge flats and saddles.',
    friendSummary:
      'A cereal bowl always rolls a marble to the exact center; a rugged mountain range has side valleys, flat ledges, and horse-saddle ridges.',
  },

  // ── Phase 5: Probability, Statistics & Likelihood ───────────────────
  28: {
    whyCalled:
      '"Distribution" describes how probability or real measurements are literally *distributed* (spread out) across all possible values. "Mean" (average) comes from Latin "medianus" (middle); "median" marks the exact 50% standing halfway mark.',
    meaning:
      'A histogram bins your data into bars so you can see where values clump together and whether rare outliers stretch a long tail. The mean balances the whole see-saw; the median simply picks the person standing dead center in line.',
    whatItAchieves:
      'Glancing at a single summary number can hide lopsided data—distributions reveal bimodal groups, skew, and billionaire-style outliers before they silently bias your model.',
    friendSummary:
      'When a billionaire walks into a coffee shop, the average (mean) salary rockets sky-high while the middle person’s (median) salary barely twitches.',
  },
  29: {
    whyCalled:
      '"Variance" measures how much numbers *vary* around their center (squared so negatives don’t cancel positives); "standard deviation" (σ) takes the square root back into standard original units. The "z-score" counts how many σ units away a point sits (z for standardized normal coordinate).',
    meaning:
      'Variance averages squared distances from the mean (dividing samples by N − 1 so tiny samples don’t underestimate spread). Standardizing (x − μ)/σ converts any raw number into a unit-free ruler centered at 0.',
    whatItAchieves:
      'It puts wildly different columns (like house price in millions vs. bedroom count 1–5) onto the exact same fair scale so large-unit features can’t bully small-unit features inside ML training.',
    friendSummary:
      'Scoring 85 on a brutal test where most got 60 beats scoring 92 on an easy quiz where most got 90—z-score makes both tests directly comparable.',
  },
  30: {
    whyCalled:
      '"Normal" came from the 19th-century idea of a standard "norm" or rule for measurement errors (also called the "Gaussian" curve after Carl Friedrich Gauss). "Central Limit Theorem" says averages naturally tend toward that central bell shape.',
    meaning:
      'Whenever dozens of tiny, independent random nudges add up or average together—even flat unfair dice rolls—their histogram reliably settles into the symmetric bell curve (68% within ±1σ, 95% within ±2σ, 99.7% within ±3σ).',
    whatItAchieves:
      'It explains why bell curves appear everywhere in science and lets engineers build reliable uncertainty margins and smart neural weight initializations without knowing every messy detail underneath.',
    friendSummary:
      'One die roll is completely flat, yet averaging 10 dice together instantly piles up into the exact same bell mountain.',
  },
  31: {
    whyCalled:
      'Co- (together) + relation: how strongly two columns move *together* along a straight line. "Covariance" tracks shared spread in raw units; Pearson’s r divides out both spreads to lock neatly between −1 and +1.',
    meaning:
      'r = +1 means points hug an upward straight line; r = −1 hugs a downward straight line; r = 0 simply means there’s no straight-line tilt—NOT that no pattern exists (a perfect U-curve still scores r = 0!).',
    whatItAchieves:
      'It quickly flags duplicate features and obvious straight-line trends, while warning you not to mistake shared coincidence ("ice cream sales and sunburns") for true cause-and-effect.',
    friendSummary:
      'Correlation only puts on straight-line glasses—it misses U-shapes and never tells you which variable caused which.',
  },
  32: {
    whyCalled:
      'Named after Reverend Thomas Bayes (1701–1761). "Prior" means your belief *prior to* seeing new evidence; "Likelihood" asks how well a cause explains the clue; "Posterior" means your updated belief *after* seeing the clue.',
    meaning:
      'Most people confuse P(disease | positive test) with P(positive test | disease). Bayes’ rule flips the question cleanly by weighing how rare the disease actually was beforehand against how often the test rings false alarms.',
    whatItAchieves:
      'It stops AI and humans from falling for the base-rate trap—building accurate spam filters, medical diagnostic alerts, and any system that updates confidence as new clues stream in.',
    friendSummary:
      'Even a 99%-accurate alarm for a 1-in-1,000 bug mostly fires false alarms simply because healthy days outnumber bug days 999 to 1.',
  },
  33: {
    whyCalled:
      'Called "Expected Value" (written E[X]) not because you expect that exact number on one single spin, but because it’s the long-run average payoff you’d mathematically expect per try across thousands of rounds.',
    meaning:
      'Multiply every possible outcome by its probability and add them up: Σ pᵢ xᵢ. Think of probabilities as weights sliding along a balance beam—E[X] is the exact fulcrum where the beam balances level.',
    whatItAchieves:
      'It gives one crisp rule for weighing uncertain bets, comparing insurance or risk decisions, and directly defines both Entropy (expected surprise) and average AI training loss across batches.',
    friendSummary:
      'A fair die has no side labeled "3.5," yet 3.5 is the exact long-run average you’ll win per roll over 10,000 rolls.',
  },
  34: {
    whyCalled:
      '"Odds" compare wins vs. losses (p / (1−p), like 3-to-1). Taking the natural log creates "log-odds" (shortened to "logit" in 1944 by Joseph Berkson). "Sigmoid" comes from the Greek letter sigma / S-shape.',
    meaning:
      'Raw probabilities are trapped between 0 and 1, making addition awkward (0.7 + 0.6 = 130% makes no sense!). Log-odds stretch [0, 1] symmetrically onto (−∞, +∞), centered at 0 for 50/50—and sigmoid smoothly folds them right back.',
    whatItAchieves:
      'It allows linear models and neural networks to add up clues freely across any range from −∞ to +∞, then safely squeeze the finished score back into a clean 0%–100% probability.',
    friendSummary:
      'Log-odds turn cramped percentages into an open elevator shaft centered at floor 0; sigmoid smoothly maps every floor back to a valid 0%–100% dial.',
  },
  35: {
    whyCalled:
      '"Likelihood" asks "how plausible is the data we actually saw if we assume this knob value?" Adding "Maximum" means sliding the knob to the very peak of that plausibility hill. (Maximizing log-likelihood is literally minimizing negative log-likelihood / NLL.)',
    meaning:
      'Instead of guessing knob parameters blindly, MLE tests every candidate value (e.g., coin fairness p) and scores how unsurprising your actual observed results look under each guess—picking the winner at the peak.',
    whatItAchieves:
      'It proves a deep unifying secret of ML: both squared error (for continuous bell-curve data) and Cross-Entropy loss (for yes/no or multi-class labels) are literally Maximum Likelihood in disguise!',
    friendSummary:
      'If your friend flips 8 heads out of 10, guessing "it’s an 80%-heads coin" makes what you just witnessed as unsurprising as possible.',
  },
  36: {
    whyCalled:
      '"Hypothesis" is a proposed explanation (the "null" hypothesis says nothing special is happening—pure luck). The "p-value" tracks the probability under pure luck. "Bootstrapping" comes from the phrase "pulling yourself up by your own bootstraps"—reusing your own data to gauge uncertainty.',
    meaning:
      'A p-value checks: "If nothing real changed, how often would lucky randomness look at least this extreme?" Bootstrapping skips textbook formulas by drawing hundreds of fresh same-sized copies out of your own sample (putting items back each draw).',
    whatItAchieves:
      'It protects ML teams from shipping lucky flukes on tiny test sets and shows you how wide your real error bars are for any metric—even complicated models where classic bell-curve shortcuts fail.',
    friendSummary:
      'Put your survey slips in a hat, redraw a fresh batch over and over, and watch how much your average wobbles—that tells you whether a win is real or pure luck.',
  },

  // ── Phase 6: Information Theory & Softmax ───────────────────────────
  37: {
    whyCalled:
      'Claude Shannon borrowed the word "entropy" from thermodynamics (physics’ measure of disorder/uncertainty) in 1948 because his formula matched Boltzmann’s equation. The unit "bit" is short for "binary digit"—the number of optimal yes/no questions needed to reveal an answer.',
    meaning:
      'Rare events pack huge surprise (−log₂ p): a 1-in-8 surprise carries 3 bits (log₂ 8 = 3), while a 100% certain event carries 0 bits. Entropy H(p) simply averages that surprise across all possible outcomes weighted by how often each happens.',
    whatItAchieves:
      'It puts an exact number on "how confused or unpredictable is this situation?"—letting Decision Trees pick the sharpest yes/no split questions and powering compression (ZIP/JPEG) and AI loss functions.',
    friendSummary:
      'Entropy counts the average number of clever yes/no questions you’d need in a game of 20 Questions to guess the next outcome.',
  },
  38: {
    whyCalled:
      '"Cross"-Entropy literally crosses (mixes) two different distributions: reality’s true frequencies (p) multiplied by the surprise of your model’s guess (−log₂ q). "KL Divergence" is named after Solomon Kullback & Richard Leibler (1951)—and called "divergence" (not distance!) because reversing p and q gives a different answer.',
    meaning:
      'Cross-Entropy H(p, q) grades how shocked your model gets when reality actually happens. Because it always splits cleanly into True Entropy H(p) + KL Divergence, KL measures the exact extra wasted bits you paid simply for guessing wrong.',
    whatItAchieves:
      'It creates the #1 training scoreboard in modern AI: arrogant wrong answers (giving 1% to the right label) get slammed with a gigantic logarithmic penalty, forcing models to calibrate honest, accurate probabilities fast.',
    friendSummary:
      'True Entropy is the weather’s natural unpredictability; Cross-Entropy is how badly your outfit failed; KL Divergence is the extra misery caused by ignoring the real forecast.',
  },
  39: {
    whyCalled:
      'Literally "Mutual" (shared equally both ways!) "Information" (bits of uncertainty removed). Because I(X; Y) = H(X) + H(Y) − H(X, Y), knowing X strips the exact same bits of confusion from Y as knowing Y strips from X.',
    meaning:
      'If two variables are totally independent (pure coincidence), knowing one shrinks confusion about the other by 0 bits. The more strongly knowing X narrows down Y—even along a U-curve, circle, or weird lookup table—the higher their shared overlap in bits.',
    whatItAchieves:
      'It overcomes straight-line correlation’s biggest blind spot (Lesson 31), allowing feature-selection tools and decision trees to spot nonlinear, curved clues that correlation r = 0 completely misses.',
    friendSummary:
      'Correlation asks "Do these move along a straight ramp?" Mutual Information asks "Does learning this clue actually help me guess the other answer?"',
  },
  40: {
    whyCalled:
      '"ArgMax" picks the argument (winning slot index) hard. "Softmax" is its *soft*, smooth, differentiable cousin—giving runner-up scores partial credit instead of smashing them to zero. "Temperature" (T) is borrowed from physics (Boltzmann distribution): hot molecules bounce freely; cold molecules freeze in the lowest-energy slot. "Log-Sum-Exp" names the smooth stabilized sum formula.',
    meaning:
      'Raw model scores (logits) can be any mix of positive or negative numbers. Softmax shifts by −max(z) so eˣ never overflows, divides by T to dial sharpness, exponentiates to turn every score positive, and divides by the total so all percentages sum neatly to 100%.',
    whatItAchieves:
      'It bridges raw linear scores and Cross-Entropy loss: smooth slopes let backpropagation learn during training, Temperature controls LLM creativity vs. precision at inference, and max-shifting guarantees zero NaN crashes at scale.',
    friendSummary:
      'Softmax turns judges’ messy scores into fair percentage odds adding to 100%—cold Temperature puts all chips on the leader, hot Temperature spreads chips playfully.',
  },

  // ── Phase 7: Classical ML & Core Optimization ───────────────────────
  41: {
    whyCalled:
      '"Train" is the study textbook you practice on, "Validate" is the practice mock exam used to tune settings, and "Test" is the sealed final exam opened once. "Data leakage" means secret answers literally *leaking* out of the final exam into your study notes.',
    meaning:
      'If you score a model on the exact same examples it studied, a mindless memorizer earns 100%. Splitting data into separate hidden buckets tests real generalization—and locking preprocessing (like scaling or averages) inside the train split stops accidental leakage.',
    whatItAchieves:
      'It guarantees your accuracy scoreboard measures true future skill on unseen real-world cases instead of flattering illusions from peeking at past answers.',
    friendSummary:
      'Memorizing last year’s answer key earns an A in practice and bombs the real exam—data splits keep your final exam honestly sealed.',
  },
  42: {
    whyCalled:
      '"Regression" comes from Francis Galton’s 1886 study noting tall parents’ kids "regressed" (drifted back) toward average height. "Least squares" means picking the line with the smallest total squared vertical error boxes. "R²" measures the squared fraction of wobble explained.',
    meaning:
      'For every dot, measure its vertical gap (residual) to your line, square it so + and − gaps don’t cancel out, and add them up. Least squares minimizes this sum. For a line with an intercept we need at least two distinct input values for unique coefficients.',
    whatItAchieves:
      'It turns messy scatterplots into a clean predictive formula with an instant report card (R²): 1.00 means the line hits every point dead-on, while 0.00 means it predicts no better than ignoring x and guessing the flat average.',
    friendSummary:
      'Picture attaching vertical rubber bands from each dot to a metal rod—where the rod settles at minimum stretch is the exact Least Squares line.',
  },
  43: {
    whyCalled:
      'Confusingly, it’s called "Regression" for historical math reasons because it fits a linear score inside the *logistic* (S-shaped sigmoid) function—even though its real job is yes/no classification!',
    meaning:
      'A straight line easily shoots past 100% or below 0%, which makes no sense for probabilities. Logistic Regression calculates a raw log-odds line (z = wx + b) and gently squeezes it through the S-curve σ(z) so every prediction stays honestly inside 0%–100%.',
    whatItAchieves:
      'It bridges linear regression directly to deep learning: every single artificial neuron with a sigmoid output is literally performing Logistic Regression trained with Cross-Entropy loss.',
    friendSummary:
      'Instead of yelling "180% spam!", a smooth S-curve bends huge positive scores gently up toward 99.9% and huge negatives gently toward 0.1%.',
  },
  44: {
    whyCalled:
      '"Bias" means systematic stubborn tilt (like a ruler consistently off by 2 inches); "Variance" means jittery sensitivity (changing wildly if you swap a few points). "Underfitting" fails to fit the true curve; "Overfitting" fits too tightly onto random static.',
    meaning:
      'A straight line on a curved hill has high bias—it misses the bend everywhere. A wiggly degree-9 polynomial chases every noisy bump, earning 0.00 error on training dots yet exploding wildly on brand-new test dots.',
    whatItAchieves:
      'It teaches the core Goldilocks tradeoff of all machine learning: picking the exact level of model flexibility that captures the real signal while ignoring harmless noise.',
    friendSummary:
      'Studying one vague rule underfits; memorizing exact typo quirks in old homework overfits; understanding the core pattern generalizes.',
  },
  45: {
    whyCalled:
      '"Regularization" means keeping something *regular* (smooth, disciplined, well-behaved). "Ridge" (L2) comes from adding a tiny diagonal ridge to stabilize math matrices; "Lasso" (L1) stands for Least Absolute Shrinkage and Selection Operator—it literally lassos useless weights right down to exact 0.',
    meaning:
      'Adding a penalty (+ λ × weight size) forces weights to justify their keep: a weight only grows large if it dramatically lowers prediction error. L2 rounds every weight calmly down; L1’s diamond corner chops small weights cleanly to zero.',
    whatItAchieves:
      'It tames overfitting automatically—keeping calm predictions even with many features, and (with L1) acting as built-in feature selection that switches off irrelevant columns.',
    friendSummary:
      'Think of a budget tax on knobs: L2 asks every knob to turn down politely; L1 shuts unneeded knobs completely off to save budget.',
  },
  46: {
    whyCalled:
      '"Gradient" is your steepest uphill compass arrow (Lesson 26), and "Descent" means walking *down* it (−∇L). "Learning rate" controls how big a step you take each turn. "Momentum" borrows physics’ rolling-ball memory so updates keep gliding past shallow bumps.',
    meaning:
      'Start at random weights and repeatedly update w ← w − η · slope. Too tiny η crawls forever; too huge η leaps right across the valley and explodes upward! Adding momentum averages past slopes to damp side-to-side zigzagging.',
    whatItAchieves:
      'It eliminates needing impossible closed-form equations—letting computers automatically minimize loss on models with billions of knobs across rugged high-dimensional landscapes.',
    friendSummary:
      'Walking downhill in thick fog by feeling the slope under your boots—too timid takes hours, too reckless flings you off the cliff, smooth momentum rolls right to the bottom.',
  },
  47: {
    whyCalled:
      '"Stochastic" means involving controlled randomness (from Greek "stochastikos," aiming by chance). "Mini-batch" means grabbing a tiny handful (e.g., 16 or 32 items) instead of loading the full dataset at once.',
    meaning:
      'Full-batch gradient descent computes the exact slope over all 10 million rows before taking just 1 step. Mini-batch SGD shuffles the rows and takes a fast, slightly wobbly step after every tiny chunk—taking thousands of steps in the same time!',
    whatItAchieves:
      'It makes training massive AI models actually feasible on GPU memory, and its gentle random wobble even helps escape tiny misleading puddles and flat plateaus.',
    friendSummary:
      'You don’t need to drink the entire swimming pool to tell if the soup needs salt—one quick spoonful gives a great clue right now.',
  },
  48: {
    whyCalled:
      'A "Confusion Matrix" literally counts where the model got *confused* (True/False Positives & Negatives). "Precision" measures purity of alarms; "Recall" measures how many true cases you *recalled* (caught). "ROC" (Receiver Operating Characteristic) came from WWII radar operators dialing alarm sensitivity; "AUC" is simply Area Under that Curve.',
    meaning:
      'If only 1% of emails are urgent fraud, a lazy model that ALWAYS predicts "safe" brags 99% accuracy while catching 0% of fraud! Lowering the probability threshold catches more real fraud (higher recall) yet triggers more false alarms (lower precision).',
    whatItAchieves:
      'It lets engineers choose the exact business tradeoff—like catching 99% of cancers (high recall) vs. never falsely locking a bank card (high precision)—and score ranking quality fairly with ROC-AUC.',
    friendSummary:
      'A metal detector set to max catches every coin (100% recall) while beeping at every candy wrapper (low precision).',
  },
  49: {
    whyCalled:
      '"Principal" means most important / chief; "Component" means a new rotated axis built by mixing your original columns. So PCA literally searches for the #1, #2, … chief camera angles carrying the widest spread (variance) of your data cloud.',
    meaning:
      'Using the covariance matrix’s eigenvectors (Lesson 19), PCA spins your coordinate grid until PC1 lines up along the longest stretch of the cloud, and PC2 points 90° sideways along the next widest stretch—letting you drop tiny flat axes safely.',
    whatItAchieves:
      'It shrinks hundreds of correlated spreadsheet columns down to a few crisp summary dimensions for fast training, denoising, and visualizing high-dimensional datasets in 2D plots.',
    friendSummary:
      'To snap the most informative flat shadow of a 3D banana, turn it broadside—not straight end-on where it looks like a tiny dot.',
  },
  50: {
    whyCalled:
      '"K-Means" finds K cluster centers using the *mean* (average) of each group. "k-NN" means "k Nearest Neighbors." "Naive Bayes" uses Bayes’ rule while *naively* pretending every clue is independent. "Decision Trees" branch like a literal yes/no tree using entropy drop.',
    meaning:
      'Four timeless instincts handle most classic tabular problems: grouping unlabeled points (K-Means), polling nearby examples (k-NN), multiplying clue odds (Naive Bayes), and playing smart 20 Questions (Decision Trees).',
    whatItAchieves:
      'It gives you a complete classical ML toolkit—showing when simple, fast, explainable rules beat heavy neural networks and completing Phase 7’s bridge into Phase 8’s Neural Bricks.',
    friendSummary:
      'Four everyday problem-solvers: sort laundry into K baskets, ask your closest neighbors, tally odds from clues, or play 20 Questions.',
  },

  // ── Phase 8: Neural Network Building Blocks ─────────────────────────
  51: {
    whyCalled:
      '"Neuron" was inspired loosely by biological brain cells that gather incoming signals and decide whether to fire. "Bias" sets how eager it is to fire (offset). "ReLU" stands for Rectified Linear Unit—"rectified" (borrowed from electronics!) means clipping negative voltage flat to zero.',
    meaning:
      'A single neuron does just two simple steps: compute a weighted vote plus bias (w₁x₁ + w₂x₂ + b), then pass that total through a bending curve (activation) like ReLU or Sigmoid. Without that bend, stacking 100 layers together collapses mathematically back into 1 boring straight line!',
    whatItAchieves:
      'It creates the universal Lego brick of deep learning—snap lots of simple hinge-shaped ReLU units together and you can sculpt literally any curvy pattern in data.',
    friendSummary:
      'Think of a mini judge weighing two clues, subtracting skepticism (bias), and ignoring anything below zero (ReLU).',
  },
  52: {
    whyCalled:
      '"One-hot" means one single switch glows "hot" (1) while all others stay cold (0). "Embedding" literally means *embedding* (tucking) abstract words or categories smoothly inside a compact geometric map of numbers.',
    meaning:
      'If you number "Cat = 1, Dog = 2, Car = 3," you falsely teach math that Dog is halfway between Cat and Car! One-hot avoids fake order yet wastes thousands of mostly-zero slots. Dense embeddings give every item a short learned list of coordinates (like [0.9, 0.2, −0.4]) where related ideas sit right next to each other.',
    whatItAchieves:
      'It lets neural nets read non-numeric things—words, products, songs, cities—and measure meaning-similarity directly with cosine angles (Lesson 11).',
    friendSummary:
      'Instead of assigning arbitrary zip codes to movies, embeddings pin movies onto a map where comedies hang out near comedies and sci-fi sits near sci-fi.',
  },
  53: {
    whyCalled:
      'Called a "Dense" (or "Fully Connected") layer because *every* input wire connects densely to *every* output neuron. Also called a "Linear" layer because before activation, it computes one matrix multiply XW + b.',
    meaning:
      'Rather than writing 64 separate for-loops for 64 neurons, stacking each neuron’s weight vector as a column inside one matrix W computes all 64 neurons across an entire batch of B examples simultaneously via one [B, in] × [in, out] matrix multiply.',
    whatItAchieves:
      'It turns messy neuron-wiring spaghetti into ultra-fast GPU matrix math—and lets engineers track exact tensor shapes end-to-end across deep architectures.',
    friendSummary:
      'Instead of polling 64 judges one room at a time, you hand everyone one shared spreadsheet and multiply everything in a single instant.',
  },
  54: {
    whyCalled:
      '"Computational graph" draws every tiny arithmetic step as connected boxes. "Backpropagation" is short for "backward propagation of errors"—literally passing blame signals *backward* from the final mistake to the very first weight.',
    meaning:
      'During the Forward pass, data flows left-to-right to compute the prediction and loss score. During the Backward pass, you walk right-to-left multiplying each box’s local slope (the Chain Rule from Lesson 22!) so every weight learns both the direction and size of its share of blame.',
    whatItAchieves:
      'It computes exact gradients for millions or billions of weights in just ONE backward sweep—instead of painstakingly nudging every single weight one by one!',
    friendSummary:
      'When a dish tastes too salty, blame travels backward from the finished bowl to the sauce, then the spice mix, showing each chef how much to dial back.',
  },
  55: {
    whyCalled:
      '"Vanishing" means gradients shrink so close to 0 that early layers freeze dead; "Exploding" means they snowball so huge they overflow to NaN. "LayerNorm" (Layer Normalization) re-centers each layer’s outputs to average 0, standard deviation 1—literally reusing the z-score from Lesson 29!',
    meaning:
      'Backprop multiplies one local slope per layer all the way back. Multiply 0.5 twenty times and you get 0.000001 (vanished!). Multiply 1.5 twenty times and you get 3,325 (exploded!). Keeping layer signals centered and calm prevents either runaway disaster.',
    whatItAchieves:
      'It unlocks depth: allowing models to stack dozens—or hundreds—of layers cleanly while keeping learning signals crisp from the output all the way back to layer 1.',
    friendSummary:
      'In a 20-person game of telephone, LayerNorm acts like a volume knob between every pair of people so whispers never fade out and shouts never clip.',
  },
  56: {
    whyCalled:
      '"Early Stopping" literally stops training *early*—the moment validation loss stops improving, before memorization climbs. "Dropout" randomly *drops out* (switches off) a slice of neurons during each training step, rescaling survivors so averages stay honest.',
    meaning:
      'Training longer always lowers training loss, yet past the turning point unseen validation error climbs upward (overfitting!). Early Stopping saves the best checkpoint right at the bottom. Dropout turns one giant brittle brain into an ensemble of smaller teams that can’t cheat by leaning on one star neuron.',
    whatItAchieves:
      'These two simple, practical safety rails finalize the entire foundations journey—giving you every mathematical, statistical, optimization, and neural building block behind modern AI!',
    friendSummary:
      'Early Stopping means closing the textbook right before you start memorizing typos; Dropout means practicing basketball with random teammates sitting out so everybody learns every role.',
  },
};

export function getConceptGuide(lessonId: number): ConceptGuide | undefined {
  return CONCEPT_GUIDES[lessonId];
}
