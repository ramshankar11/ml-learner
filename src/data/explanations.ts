// Keep each explanation beside its own worked row. These lines are also
// the spoken script, so use words for operations and leave the notation
// in workings.ts. The closing question returns to the completed picture.
export type Explanation = {
  question: string;
  application: string;
  // Only override the last worked line when the closing question needs a different comparison.
  result?: string;
  steps: string[];
};

export const explanations: Record<string, Explanation> = {
  'intro-1': {
    question: "Which part of the prediction needs fixing?",
    application: "A model extends a pattern to an unseen input. Doubling alone falls short by one on every known row, so adding one predicts nine at four. A new observation can test that guess.",
    steps: [
      "Test the simplest guess first. Doubling three gives six. How far is that from the observed seven?",
      "Subtract the guess from the observation. The missing one is the same gap we saw on the other rows.",
      "Keep that correction fixed and try four. Nine is a prediction we can now test.",
    ],
  },
  'intro-2': {
    question: "Which numbers can the model see?",
    result: "2\\times2=4,\\quad 5-4=1",
    application: "An input is available when we predict. A target is the answer used to check the prediction. Here the model sees two, guesses four and learns from comparing four with five.",
    steps: [
      "Keep the answer covered while the rule runs. Two is the only number available to it.",
      "Uncover the answer. Five is what we measured, so it is the target against which we judge the rule.",
      "Doubling the input gives four. We can tell the rule fell short by one because we kept the target separate.",
    ],
  },
  'intro-3': {
    question: "Can we recover a missing input?",
    result: "x=(7-1)/2=3",
    application: "Read a model equation in the order the operations run. Doubling then adding one turns three into seven. To work backwards, remove one before dividing by two.",
    steps: [
      "We know how to go forwards. To recover an unknown input from seven, which operation should we undo first?",
      "The last step added one. Subtract one from both sides so the two sides still agree. Six remains.",
      "Two equal copies make six. Divide both sides by two to find the value of one copy.",
    ],
  },
  'intro-4': {
    question: "Which example tells the rules apart?",
    application: "A weight changes how fast the prediction grows. A bias shifts every prediction together. Both rules give five at two, but the next input separates them.",
    steps: [
      "Can one correct prediction settle which settings to use? At input two, a line starting at one and rising by two predicts five.",
      "The second starts higher but gains just one per step. At input two it also reaches five.",
      "Move the input one step. The first output gains two and the other gains one. Now we can see the different weights.",
    ],
  },
  'intro-5': {
    question: "Could an average error of zero hide bad guesses?",
    result: "\\frac{(-2)^2+2^2}{2}=4",
    application: "Signed errors tell us which way we missed. Squared errors tell us how costly the misses were. Two below and two above average to zero error, but the average squared error is four.",
    steps: [
      "Check each guess against the same target of five. Three minus five is negative, so the first guess was too low.",
      "The next guess is equally far above five. Adding the signed errors would make both mistakes disappear.",
      "Squaring turns each miss into a positive four. Their sum now counts both mistakes.",
      "Divide by the two examples. Four is the average squared miss. Taking its square root puts the size back in the original units.",
    ],
  },
  'intro-6': {
    question: "Did the extra adjustment help?",
    application: "Training chooses settings from known answers. Here the extra adjustment improves the fit but hurts the unseen case. To test generalisation, compare both rules on many fresh cases.",
    steps: [
      "Predict before revealing the fourth answer. With no adjustment, doubling four gives eight.",
      "The second rule adds the correction learned from earlier examples. Its guess is nine.",
      "Reveal the measured eight. The correction that helped on the old rows now creates a miss of one.",
    ],
  },
  'intro-7': {
    question: "Why does a network have ordered layers?",
    result: "(2\\cdot3+1)^2=49,\\quad 2(3^2)+1=19",
    application: "Machine learning uses examples to set the rule. A deep network chains many learned rules. The order matters because the second stage receives the first result, giving 49 in one order and 19 in the other.",
    steps: [
      "A network can also learn several rules in a row. The first doubles three and adds one. What does the next rule receive?",
      "The second rule squares whatever arrives. It receives seven, so it gives forty-nine.",
      "Reverse the rules. Now three is squared first. Doubling nine and adding one gives nineteen.",
    ],
  },
  'lesson-1': {
    question: "What gets squared when a model makes a mistake?",
    result: "(2x+1)^2=4x^2+4x+1",
    application: "Composition passes one rule’s whole output to the next. Squaring the prediction means squaring the whole sum. At two, omitting the two cross products gives 17 instead of 25.",
    steps: [
      "To see why order matters, draw the output of the first rule as the side of a square. The second rule multiplies that whole side by itself.",
      "The strip of height two x touches both widths. Its large square and narrow rectangle give the first two terms.",
      "The strip of height one also spans both widths. It contributes another rectangle and the small corner.",
      "Both rectangles have area two x. Adding them explains the middle term that disappears if we square the pieces separately.",
    ],
  },
  'lesson-2': {
    question: "What does a fitted slope predict?",
    application: "Slope is the change per extra input unit. Intercept is the prediction at zero. In this second example the slope is still two, but the line starts at three instead of one.",
    steps: [
      "Fit a new line from two price quotes. Two items cost seven and five cost thirteen. The six extra units pay for three more items.",
      "At input two, the slope accounts for four of the seven units. The remaining three must be the starting height.",
      "Try the other point. Five steps of two plus the starting three give thirteen, so both points lie on our line.",
    ],
  },
  'lesson-3': {
    question: "How fast will repeated growth use memory?",
    application: "Exponential growth multiplies the latest amount each round. At twenty percent growth, the second increase applies to twelve gigabytes, so ten becomes 14.4 after two rounds.",
    steps: [
      "Doubling is just one growth rate. What if ten units of data grow by twenty percent each round? Twenty parts per hundred means one fifth.",
      "Keep the original whole and add one fifth of it. Multiplying by 1.2 does both at once.",
      "The first round changes ten to twelve. The second adds a fifth of twelve. The exponent counts the two rounds.",
    ],
  },
  'lesson-4': {
    question: "Why do unlikely outcomes have negative logs?",
    application: "A logarithm counts multiplicative steps from one. Reaching one eighth takes three backwards doublings, so its base-two log is minus three. Prediction loss often reverses that sign.",
    steps: [
      "Predicted probabilities can be smaller than one. Starting at one, undo one doubling to reach a half. That backward step gives a negative exponent.",
      "Three backward steps take one to a half, a quarter and then an eighth.",
      "The logarithm asks for that signed step count. The result is negative even though the amount is positive.",
    ],
  },
  'lesson-5': {
    question: "What does a single training loss represent?",
    application: "An index selects a value. The sum sign tells us which values to combine. Averaging losses of six, two and four gives four per example, even though the three mistakes differ.",
    steps: [
      "Read a fresh list of three losses. The small numbers under the letter tell us where to look. The amounts at those positions are six, two and four.",
      "The large Greek letter sigma says to add. Start at address one, stop at three and use each entry exactly once.",
      "The total is twelve. Split it evenly over the three entries to get four. The bar over x names that average.",
    ],
  },
  'lesson-6': {
    question: "Why might a tiny update have no effect?",
    result: "1.004-1.001=0.003",
    application: "Precision limits which nearby values a computer can distinguish. Rounding both inputs to 1.00 erases their gap of 0.003. A small weight update can vanish the same way.",
    steps: [
      "Rounding can also hide the gap between two predictions. Subtract the original values first and the difference is three thousandths.",
      "Round each measurement to two places first. Both become one, so subtraction now sees identical inputs.",
      "A rounded zero can hide a difference. The wavy sign marks an approximation and leaves open what the extra digits would show.",
    ],
  },
  'lesson-7': {
    question: "Why must feature order stay fixed?",
    result: "[2,5]+[-1,3]=[1,8]",
    application: "A vector keeps related values in a fixed order. When a model expects time first and distance second, swapping them changes which measurement each weight acts on.",
    steps: [
      "Try a different reading, two hours and five kilometres. A correction must put the time change first and the distance change second.",
      "Subtract one from the first measurement and add three to the second. The arrow moves left one and up three.",
      "Doubling stretches both coordinates by the same factor. The arrow grows twice as long and keeps its direction.",
    ],
  },
  'lesson-8': {
    question: "Does adding another feature always add information?",
    result: "[6,9]=3[2,3]",
    application: "A span contains every combination of the available directions. Tripling an existing feature adds no direction, so many weight pairs can give the same predictions. A basis avoids that redundancy.",
    steps: [
      "Check whether these two directions really offer two choices. The second arrow is three copies of the first, so they lie on the same line.",
      "Let a and b say how many copies of each arrow to use. Can any choice move us off that line?",
      "Replace each second arrow with three first arrows. Only the combined count matters, so the span is just one line.",
    ],
  },
  'lesson-9': {
    question: "How do we compare direction alone?",
    application: "Distance is the length of the difference vector. Dividing a nonzero arrow by its length keeps only direction. The three-four-five triangle becomes an arrow with coordinates 0.6 and 0.8.",
    steps: [
      "We know how far apart the points are horizontally and vertically. For a right triangle, the squared diagonal equals the sum of the squares on those two sides.",
      "Twenty-five measures the square of the length. The positive square root gives the distance, five.",
      "Divide both coordinates by the same length. The arrow keeps its direction but now travels exactly one unit.",
    ],
  },
  'lesson-10': {
    question: "Can a strong input give a neuron zero signal?",
    application: "A dot product multiplies matching entries and adds the products. Here six and minus six cancel. Nonzero vectors can therefore give zero, which geometrically means a right angle.",
    steps: [
      "Can two strong signals cancel? Keep the counts two and three, but change the weights to three and negative two. Match the first entries, then the second.",
      "One pair adds six and the other removes six. For these two nonzero arrows, the zero dot product also means a right angle.",
    ],
  },
  'lesson-11': {
    question: "Why divide by length in a similarity score?",
    result: "\\frac{3^2+4^2}{5\\times5}=1",
    application: "Cosine similarity removes length from the dot product. The arrow scores 25 against itself. Dividing by five twice gives one, the same perfect match as any positive rescaling.",
    steps: [
      "To remove the effect of length, we first need to measure it. Write an arrow with coordinates three and four as a row. Can we use a dot product to find its length?",
      "The little T turns the row into a column. The order and meaning of the coordinates stay the same.",
      "Match each entry with itself and add the squares. This gives length squared, which explains why a raw dot product depends on size.",
    ],
  },
  'lesson-12': {
    question: "How can one layer produce different features?",
    result: "\\begin{bmatrix}2&1\\\\0&3\\end{bmatrix}\\begin{bmatrix}4\\\\5\\end{bmatrix}=\\begin{bmatrix}13\\\\15\\end{bmatrix}",
    application: "A matrix turns one input vector into several outputs. Each row combines the same inputs differently, producing thirteen and fifteen here. Each column shows one input’s influence.",
    steps: [
      "Now try inputs four and five. Read one row of the table for each output. Both rows act on the same pair of inputs.",
      "The first row asks for two copies of four and one copy of five. Add them to obtain the first output.",
      "The zero in the second row switches off the first input. Only three copies of five reach that output.",
    ],
  },
  'lesson-13': {
    question: "Why must the inner dimensions agree?",
    application: "Multiply weights along a route and add routes that meet. Here two and twenty combine to make one entry of twenty-two. The inner dimensions must match so each route has a partner.",
    steps: [
      "Find one connection through both layers. The second output takes its weights from the second row of the left matrix, one and four.",
      "We want column three. Take that column from the right matrix. Now each of its two entries has a partner.",
      "The two paths contribute two and twenty. Their sum belongs at the intersection of row two and column three.",
    ],
  },
  'lesson-14': {
    question: "How can two biases serve a whole batch?",
    result: "\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}+\\begin{bmatrix}2&-1\\\\2&-1\\end{bmatrix}=\\begin{bmatrix}3&1\\\\5&3\\end{bmatrix}",
    application: "A transpose exchanges rows and columns. Broadcasting reuses a smaller set of values across an axis. Here every example gets the same pair of adjustments, one per output.",
    steps: [
      "Now adjust two outputs at once. Each row belongs to a different example, but each column must get the same adjustment all the way down.",
      "We have just two adjustments. Imagine copying that pair down until there is one copy per example. This is broadcasting.",
      "Add two throughout the first column and subtract one throughout the second. The same settings did both rows.",
    ],
  },
  'lesson-15': {
    question: "What does a tensor shape tell us to allocate?",
    result: "2\\times3\\times4=24",
    application: "A tensor’s shape gives the size of each axis in order. Two sequences of three pieces with four values each need 24 numbers. The total alone cannot tell us what those numbers describe.",
    steps: [
      "Read a new shape from left to right. Choose one of two sequences, one of three pieces in it, then one of four measurements.",
      "Hold the sequence fixed. Three pieces with four numbers each give twelve numbers in one sequence.",
      "There are two such sequences. Multiply by two to count all the entries without listing them.",
    ],
  },
  'lesson-16': {
    question: "When does a transformation erase information?",
    application: "The determinant measures signed area change in two dimensions. A negative sign means a flip. Zero means the square has collapsed, so the original input cannot be recovered uniquely.",
    steps: [
      "Try a stretch without a tilt. One side doubles and the other triples. Six copies of the original square now fit inside.",
      "Exchange the two output directions. The rectangle keeps its area but the order of the directions flips, giving a negative sign.",
    ],
  },
  'lesson-17': {
    question: "Can a model undo a compressed representation?",
    result: "1+4=2+3=5",
    application: "Rank counts independent directions that survive. Keeping only a sum gives several possible inputs for five. An inverse needs enough independent clues to identify one starting point.",
    steps: [
      "Test the sum from the opening again. With just one output for two unknown coordinates, can we reconstruct a unique pair?",
      "Two different pairs land on five. Even a perfect calculation cannot choose between them using the sum alone.",
      "Suppose we also know the difference is minus three. Add it to the sum. The second coordinate cancels, leaving twice the first, or two.",
    ],
  },
  'lesson-18': {
    question: "Why change coordinates before a computation?",
    application: "Changing basis changes the coordinates used to describe a vector. Here one horizontal step spans two ordinary units, so seven ordinary units take three and a half steps.",
    steps: [
      "Use that two-unit horizontal step again. The address says two across and three up, so in ordinary units the point is four across and three up.",
      "The shear slides a point sideways by its height. At height three it adds three to the horizontal position.",
      "Convert back using the original two-unit steps. Divide only the horizontal coordinate because the vertical scale never changed.",
    ],
  },
  'lesson-19': {
    question: "Which direction will repeated updates amplify?",
    application: "An eigenvector stays on its line under a transformation. Its eigenvalue tells us the scaling. When one component grows fivefold and the other doubles, repeated transformations favour the first.",
    steps: [
      "Check a new matrix that stretches across by two and up by five. The vertical arrow stays vertical because its horizontal part starts at zero.",
      "One multiplier, five, explains the whole new arrow. That is the eigenvalue. The original nonzero arrow is an eigenvector.",
    ],
  },
  'lesson-20': {
    question: "How can a model estimate the effect of a small change?",
    result: "6\\times0.01=0.06",
    application: "A derivative is a local rate of change. For the square at three the rate is six, so a step of 0.01 raises the output by about 0.06. A larger step needs a fresh estimate.",
    steps: [
      "At two the square had slope four. Move to three, where the height is nine. Will the same small adjustment now have a larger effect?",
      "These three notations ask the same question. How much does the output change per tiny unit of input near this point?",
      "Expand the new square. Subtracting nine leaves six times h plus h squared. Divide by the nonzero step h to get six plus h.",
      "Shrink the step towards zero. The extra h disappears in the limit, leaving six. We never divided by zero.",
    ],
  },
  'lesson-21': {
    question: "Which parts of a model affect its sensitivity?",
    application: "A derivative records only what changes. The fixed seven adds height but no slope. At input two the changing terms together amplify a small input change by about eleven.",
    steps: [
      "Use the same idea on a model with three terms. Which change with the input, the curved part, the straight part or the fixed height?",
      "The slope of x squared is twice x. Keep the outside multiplier. The straight term adds three and the fixed term adds nothing.",
      "At two the curved term contributes eight. The straight term still contributes three. Add their effects because both respond to the same change.",
    ],
  },
  'lesson-22': {
    question: "How does a change travel through division?",
    application: "Along a chain, local rates multiply. When a change travels along two routes, their effects add. For a reciprocal, a growing denominator makes the answer shrink.",
    steps: [
      "Try a step that divides by a changing quantity. Calling the denominator u lets us write one divided by u as a power and use the derivative rule we know.",
      "The power rule brings minus one down and reduces the exponent by one. That negative sign predicts a falling output as a positive denominator grows.",
      "So far we changed the denominator directly. Multiply by its own slope to measure the effect of changing the original input.",
    ],
  },
  'lesson-23': {
    question: "How do we turn a rate into a total?",
    result: "\\int_0^1 2t\\,dt=1,\\quad\\int_1^2 2t\\,dt=3",
    application: "Integration adds small contributions over an interval. For a changing request rate, two equal time windows can contain different totals. Here the rising rate gives one request and then three.",
    steps: [
      "Return to the rising speed. At each time the speed is twice that time. Multiplying it by a short interval estimates how far we travelled during that interval.",
      "The integral adds those distances. Time squared has the required slope, twice time. Its change from zero to one is one.",
      "At time two the accumulated distance is four. Remove the first interval’s one to find the three travelled in the second interval.",
    ],
  },
  'lesson-24': {
    question: "Can training stop at a zero slope?",
    application: "The second derivative measures how the slope changes. A level tangent alone cannot identify a minimum. Here the upward bend on both sides makes the flat point a minimum.",
    steps: [
      "Look at the bottom of the square curve. A level tangent predicts no change, yet either move raises the loss. What can the bend tell us?",
      "The slope itself is twice x. Its rate of change is two, so the curve bends upwards even when its slope is zero.",
      "Move a tenth away. The height increases by a hundredth. This is the effect the flat tangent missed.",
    ],
  },
  'lesson-25': {
    question: "Why can two settings need different corrections?",
    result: "\\frac{\\partial L}{\\partial w}=x\\frac{\\partial L}{\\partial b}",
    application: "A partial derivative varies one setting while holding the others fixed. At input zero a weight cannot change the prediction, but a change in the bias still reaches the loss.",
    steps: [
      "Freeze the input and target. The quantity inside the square is the prediction error. Compare how the weight and the starting value each change that error.",
      "Changing the weight changes the prediction in proportion to the input. Multiply that input by twice the gap, the slope of squaring.",
      "Changing the bias passes straight through with multiplier one. That is why the input factor disappears from this slope.",
    ],
  },
  'lesson-26': {
    question: "Which way should training move?",
    application: "The gradient points towards the steepest local increase. Moving against it lowers the loss for a small enough step. Here the weight moves from one to 1.6 towards the minimum at four.",
    steps: [
      "To see why we subtract the slope, keep just one weight. Its best value is four. At one we are left of the bottom, so which sign should the move have?",
      "Twice the signed gap gives minus six. The negative sign says moving right lowers the loss locally.",
      "Subtract a tenth of the slope. Subtracting a negative adds six tenths, so the weight moves right.",
    ],
  },
  'lesson-27': {
    question: "Does a flat loss mean the best fit?",
    application: "A zero gradient can mark a minimum, a maximum or a saddle. Here moving the second setting still lowers the loss. Check how the surface bends before deciding training is done.",
    steps: [
      "Revisit the crossing point. The two squares have opposite signs, so the graph bends up in one direction and down in the other despite both slopes being zero.",
      "Move just along the first axis. Its square raises the surface by one.",
      "Return to the centre and move along the second axis. That square is subtracted, so the surface drops by one.",
    ],
  },
  'lesson-28': {
    question: "How common is the positive class?",
    result: "3/5=0.6=60\\%",
    application: "A distribution shows how often values occur. For zero-or-one outcomes the average is the fraction of ones. Three ones out of five give a simple prediction baseline of sixty percent.",
    steps: [
      "Now record only whether a prediction missed a threshold. One means a miss and zero means no miss. How often did a miss occur?",
      "Three records out of five contain a one. Divide by five because all five records belong to the group we sampled.",
      "A percentage describes the same fraction on a scale of a hundred. The data have stayed exactly the same.",
    ],
  },
  'lesson-29': {
    question: "Which spread should we use to scale new inputs?",
    result: "\\frac{2-4}{2}=-1,\\quad\\frac{6-4}{2}=1",
    application: "A z-score says how many standard deviations a value lies above or below the mean. Using both training values as the full group gives variance four. Its square root is two. Keep that scale for new inputs.",
    steps: [
      "With two readings, two and six, the centre is four. Are we describing just those readings or estimating how much the sensor usually varies?",
      "Each value lies two from the centre. Squaring prevents opposite gaps from cancelling and gives eight in total.",
      "To describe these two values themselves, divide by both observations. Their variance is four and their standard deviation is two.",
      "To estimate a wider population variance from independent draws, allow for fitting the mean. One gap fixes the other, leaving one free gap.",
    ],
  },
  'lesson-30': {
    question: "Why does the normal curve need a constant?",
    result: "\\text{area}^2=2\\pi\\ \\Rightarrow\\ \\text{area}=\\sqrt{2\\pi}",
    application: "A probability density needs total area one. Adding the thin rings gives us the square of the bell curve’s original area. Its square root tells us what to divide by to get probabilities.",
    steps: [
      "We need the area of one bell to turn it into probabilities. Multiplying two copies makes a hill whose volume is that area squared. Why is the hill easier?",
      "The sum of squares is distance from the centre squared. Walk around a circle and the height stays fixed.",
      "A thin ring is almost a strip of length equal to its circumference and width h. The small extra area shrinks like h squared.",
    ],
  },
  'lesson-31': {
    question: "Should changing units change a relationship?",
    result: "\\frac{10\\,\\mathrm{cov}(X,Y)}{10\\,\\sigma_X\\sigma_Y}=\\mathrm{corr}(X,Y)",
    application: "Correlation divides covariance by both spreads. Multiplying the second feature by ten multiplies both the top and bottom by ten, leaving the same linear relationship.",
    steps: [
      "Change only the units of the second reading so each number becomes ten times larger. Should that make the relationship stronger?",
      "Its mean grows tenfold too. Each gap from the mean therefore grows tenfold, multiplying every paired product by ten.",
      "The second standard deviation also grows tenfold. The same factor above and below the correlation fraction cancels.",
    ],
  },
  'lesson-32': {
    question: "Can we trust an alert from a sensitive detector?",
    result: "\\frac{8}{10}=80\\%,\\quad\\frac{8}{17}\\approx47\\%",
    application: "Conditional probability changes when we change the group we count. In the final example eight of ten real cases were caught, but only eight of seventeen alerts were correct.",
    steps: [
      "Start again with ten positives and ninety negatives. This time the detector raises nine false alerts. Which cases belong in the group we count?",
      "Collect every alert. Eight come from real positives and nine from negatives, so seventeen cases were flagged.",
      "To measure recall, keep only the ten real positives. Eight were flagged. This asks how many cases we caught.",
      "To measure precision, keep only the seventeen alerts. The same eight now make up less than half of the group.",
    ],
  },
  'lesson-33': {
    question: "Does an expected payoff of zero mean no risk?",
    application: "Expected value weights each outcome by its probability. One gain of six balances three losses of two in the long run. A zero average still leaves a three-in-four chance of losing on one try.",
    steps: [
      "Now compare a gain of six with a loss of two. Over four representative rounds, one gain and three losses show how frequency affects the average.",
      "The gain contributes one and a half per round on average. The losses remove exactly that amount. No individual round has to pay the average.",
    ],
  },
  'lesson-34': {
    question: "Why predict log-odds instead of a probability directly?",
    result: "\\ln\\frac{0.75}{0.25}=\\ln 3\\approx1.10",
    application: "Log-odds turn a probability into an unrestricted score. A chance of 75 percent gives three successes per failure and a positive score. Even odds give zero. Favouring failure makes the score negative.",
    steps: [
      "Use a smaller group to check the conversion. Three successes in four equally likely cases give a probability of three quarters. How many failures are left?",
      "Odds compare the three successes with the one failure. The denominator changed from all cases to failures only.",
      "The natural logarithm asks what power of e gives three. Taking logs turns a multiplication of odds into an addition to a model score.",
    ],
  },
  'lesson-35': {
    question: "Why does the order of observations sometimes disappear?",
    application: "Likelihood scores a proposed model using observed data. With independent tosses at fixed odds, the three orders with two heads have equal probability. A language model can assign different chances to reordered words.",
    steps: [
      "Does order matter to the observation? With two heads and one tail, put the tail in each possible position. Each order contributes to the chance of seeing that count.",
      "Along a single order multiply the two head probabilities and the tail probability. Independence is what lets us reuse the same p.",
      "The three orders cannot occur together in one trial. Add their equal chances, which is the same as multiplying one by three.",
    ],
  },
  'lesson-36': {
    question: "Could a measured improvement be noise?",
    application: "A p-value measures how unusual the data would be under a stated assumption. Here a gap of two standard errors gives about 0.046 across both tails. That number tells us little about the size of the benefit.",
    steps: [
      "To understand a two-sided uncertainty range, first count the area left of the upper boundary. The symbol phi gives that area for a standard normal curve.",
      "Symmetry leaves another 2.5 percent on the far left. Subtract the left tail from the accumulated area to get the middle 95 percent.",
      "Now test a distance of two. The table leaves 0.02275 above two. Double it because equally extreme results on either side count.",
    ],
  },
  'lesson-37': {
    question: "How many bits does a prediction save?",
    result: "\\log_2 8-\\log_2 4=1\\text{ bit}",
    application: "Entropy is the average surprise left before seeing the answer. Eight equally likely choices need three bits. Context that narrows them to four saves one bit per prediction.",
    steps: [
      "Start with eight equally likely words. Each balanced yes-or-no question halves the choices. How many answers identify one word?",
      "Each question halves the choices. Counting the halvings is the same as counting the doublings needed to build eight from one.",
      "An individual outcome has chance one eighth. The minus sign turns its negative log into three positive bits of surprise.",
    ],
  },
  'lesson-38': {
    question: "Why can confidence make a predictor worse?",
    application: "Cross-entropy is the average surprise charged to a forecast. Here the truth is a fair split. Predicting too confidently adds about 0.322 bits per outcome. That extra cost is the KL divergence.",
    steps: [
      "Now change reality to a fair split. When scoring a forecast, each outcome must count half the time, however strongly the model prefers one.",
      "The model favours the first outcome four to one. That helps on one half of the data. What happens on the other half?",
      "Average the two negative logs. Adding logs multiplies their arguments, so the small chance of 0.2 pulls the product down.",
      "A fair forecast would cost one bit. Remove that unavoidable uncertainty. The extra cost is the divergence caused by the model’s mismatch.",
    ],
  },
  'lesson-39': {
    question: "Does one feature tell us anything about the other?",
    application: "Mutual information measures how much uncertainty one observation removes about another on average. Identical fair bits share one full bit. That reveals redundancy without establishing cause.",
    steps: [
      "Switch from opposites to perfect agreement. Each bit has equal chances of zero and one. Whenever the first is one the second is too, so the pair occurs half the time.",
      "If knowing one bit told us nothing, both being one would have chance one half times one half. Use that as the comparison.",
      "The observed pair occurs twice as often as independence predicts. One doubling means one bit. The matching zeros give the same result.",
    ],
  },
  'lesson-40': {
    question: "Why does one class lose probability when another score rises?",
    result: "\\frac{\\partial p_i}{\\partial s_j}=-p_i p_j\\quad(i\\ne j)",
    application: "Softmax divides each positive weight by a shared total. Raising a rival’s score therefore lowers our share. With two classes, the same small change matters most near a tie.",
    steps: [
      "Why does raising one score lower another word’s chance? Both divide by the same total, called S. Raising either score increases that total.",
      "For class i, keep its own exponential on top. Dividing by the total is multiplying by its reciprocal.",
      "Change only the rival score. The top stays fixed. The reciprocal contributes a minus sign and a squared denominator. The inner exponential supplies the last factor.",
      "Split the two copies of the total between the two exponentials. Each fraction is now a class probability, so the slope is their negative product.",
    ],
  },
  'lesson-41': {
    question: "Can a test set leak information without labels?",
    result: "\\frac{10+14}{2}=12\\ne\\frac{10+14+16}{3}",
    application: "A test row can leak information even when we hide its answer. Including the future input sixteen shifts the centre. Fit the centre and spread on training rows and reuse them unchanged.",
    steps: [
      "Even choosing units can leak information. Use just the training readings ten and fourteen. Their mean is twelve and each sits two units away.",
      "Sixteen is four above that training mean. Divide by the training spread to locate it two standard deviations above centre.",
      "Including sixteen would pull the centre above twelve. That changes even the old rows using information unavailable when the model was fitted.",
    ],
  },
  'lesson-42': {
    question: "How do we tell whether a fitted line is useful?",
    result: "\\frac{3^2+7^2}{2}=29,\\quad\\frac{2^2+2^2}{2}=4",
    application: "Least squares chooses the line with the smallest total squared miss. Here the mean squared error is 29 for zero and four for a constant five. Check whether the fitted line beats that simple guess on new rows.",
    steps: [
      "Use the earlier training inputs ten and fourteen. Subtract twelve and divide by two to get minus one and one. Keep the original targets three and seven.",
      "Set both weight and bias to zero. Regardless of the input, both predictions now land at zero.",
      "Subtract the targets from those predictions. Both errors are negative because the starting line lies below both observations.",
      "Squaring makes the larger miss count more. Add nine and forty-nine, then divide by two for the mean loss we will try to reduce.",
    ],
  },
  'lesson-43': {
    question: "Which positive examples push a classifier hardest?",
    result: "\\frac{d(-\\ln p)}{ds}=p-1",
    application: "Logistic regression turns a straight-line score into a probability. When the answer is positive, a probability near zero gives a loss slope near minus one. A nearly correct forecast gives almost no push.",
    steps: [
      "To see how a change in score affects probability, split the curve into two operations. Call the denominator u. The last operation is taking its reciprocal.",
      "Differentiating the reciprocal introduces one minus sign. Differentiating the negative score in the exponent introduces another. They cancel.",
      "The exponential is the denominator minus one. Splitting the fraction gives the probability times its remaining distance to one.",
      "A positive target costs the negative log of its probability. The log contributes a reciprocal, cancelling one probability factor.",
    ],
  },
  'lesson-44': {
    question: "Should we change the rule or stabilise the fit?",
    application: "Bias measures a systematic miss. Variance measures how much predictions move between fits. Here variation accounts for four of five error units, so averaging models with different mistakes could help.",
    steps: [
      "Train twice on different samples. The same case gets guesses of two and six. Compare their average with the true value of five, then compare each guess with the average.",
      "Their centre is four, one below the truth. Squaring this persistent gap gives squared bias.",
      "Measure each fit from their own centre this time. Both sit two away, giving variance four.",
      "Measure from the true five instead. The average squared miss is five. The error around the centre and the centre’s own miss add up.",
    ],
  },
  'lesson-45': {
    question: "Why can two libraries use different penalty strengths?",
    result: "2\\lambda w=-2,\\quad\\lambda w=-1",
    application: "A squared weight penalty pulls even negative weights towards zero. Putting a half in front halves the pull at the same setting. Read the coefficient when comparing regularisation strengths.",
    steps: [
      "To discourage large weights of either sign, the update should pull each towards zero. For a weight of minus two, which direction is that?",
      "Differentiating the square brings down a two. The penalty slope is negative, so subtracting it moves the weight towards zero.",
      "Putting a half in the original penalty cancels that two. The direction stays the same but the correction halves.",
    ],
  },
  'lesson-46': {
    question: "What actually changes when a model trains?",
    application: "Gradient descent changes settings by stepping against the loss slope. Two updates here learn a weight of 1.5 and a bias of 3.75. With those fixed, a new input of two gives 6.75 without any further training.",
    steps: [
      "Start a fresh line with both settings at zero. For inputs minus one and one, both guesses are zero, so the errors are minus three and minus seven. Multiply each by its input and add.",
      "The bias lifts both predictions equally. Add the signed errors directly. The two from differentiating the square cancels the division by two rows.",
      "Start at zero and subtract a quarter of each slope. Both slopes are negative, so both settings increase.",
      "For the left point subtract the weight from the bias. For the right point add it. The new line is closer to both targets.",
      "The remaining gaps are half their previous size. Squaring halves twice, so the mean loss falls from twenty-nine to a quarter of that.",
      "Recalculate the slopes at the new line. The smaller errors now produce smaller pushes. Reusing the old slopes would ignore our progress.",
      "Subtract a quarter of each fresh slope from its own setting. We get a steeper line and a higher starting point.",
      "Freeze the settings. For a scaled input of two, take twice the learned weight and add the bias. That gives the new prediction.",
    ],
  },
  'lesson-47': {
    question: "Does changing batch size only change speed?",
    result: "0\\to0.6\\quad\\text{or}\\quad0\\to0.4\\to1.12",
    application: "A batch averages slopes measured at one set of weights. Updating after the first row changes where the next slope is measured. The same rows take us to 0.6 in one step or 1.12 in two.",
    steps: [
      "Compare two rows with different preferred weights. One squares the distance from two and the other from four. What changes if we update between them?",
      "Evaluate both slopes at zero. The second target is twice as far away, so it pulls twice as hard.",
      "Average the slopes before moving. Subtract a tenth of that average from zero to make one batch update.",
      "Move after the first row instead. The next slope now starts at 0.4, so it is minus 7.2. Adding 0.72 takes us to 1.12.",
    ],
  },
  'lesson-48': {
    question: "Can high accuracy conceal a useless detector?",
    result: "\\text{Accuracy}=\\tfrac{90}{100},\\quad\\text{Recall}=\\tfrac{0}{10}",
    application: "Accuracy counts all correct decisions. With ten positives in a hundred, issuing no alerts gets ninety percent right but catches nobody. Recall is zero and precision is undefined because there are no alerts.",
    steps: [
      "Return to the silent detector. Recall asks how many of the ten real cases it caught. Zero caught out of ten means zero recall.",
      "Precision asks what fraction of alerts were right. With no alerts there is no group to divide by, so the fraction is undefined.",
    ],
  },
  'lesson-49': {
    question: "How much information can we discard?",
    application: "PCA keeps the directions with the most variation. Here two preserve ninety percent of it. A small discarded variation could separate the classes, so check prediction quality after compressing.",
    steps: [
      "Suppose the three perpendicular directions carry six, three and one units of variation. How much do we preserve if we keep just the largest two?",
      "Keep the two largest. They account for nine of the ten units of variation. Divide by the original total to measure what survives.",
    ],
  },
  'lesson-50': {
    question: "How local should a nearest-neighbour decision be?",
    result: "k=3\\to B,\\quad k=5\\to A",
    application: "In nearest-neighbour classification the size of the neighbourhood can change the answer. Three neighbours choose B and five choose A. Validation examples help decide when a wider vote starts crossing real boundaries.",
    steps: [
      "Try five labelled neighbours ordered by distance, nearest first. Look at just the first label. Will the answer change if three neighbours vote instead?",
      "Stop after three neighbours. Two vote B, so the closest individual vote for A is outnumbered.",
      "Invite two more neighbours. Both vote A, flipping the majority without moving a single point.",
    ],
  },
  'lesson-51': {
    question: "Why can a neuron switch off?",
    result: "\\max(0,2-3)=0,\\quad\\max(0,4-3)=1",
    application: "A rectified neuron sends zero for a negative score and passes a positive score through. Raising the first input from two to four switches this one on. Combining such switches lets a network bend its response.",
    steps: [
      "With two inputs the switch depends on their combined score. The first input adds to it and the second takes away three per unit. Will the result be positive?",
      "Two units of support meet three units of opposition. With zero bias, the result lies one below zero.",
      "ReLU keeps the larger of zero and the score. Everything below the threshold lands at zero.",
    ],
  },
  'lesson-52': {
    question: "Why use a lookup table for categories?",
    application: "A category ID selects a row of learned numbers. Training can move that row without renumbering any categories. A language model uses the same lookup to give a token its vector.",
    steps: [
      "Instead of treating the label as a measurement, use it to select a row of learned features. Which two numbers does the second row give us?",
      "Only the middle selector is one. The zeros remove the other rows, leaving exactly the middle pair. Direct lookup skips those multiplications.",
    ],
  },
  'lesson-53': {
    question: "Does a bigger batch require more learned weights?",
    application: "A layer reuses its weights across examples. Doubling the batch from four to eight leaves the eight learned settings unchanged. The extra memory holds more intermediate results.",
    steps: [
      "Scale up to four examples with three measurements each. The four rows tell us how much data we have. The three columns tell us what each neuron must read.",
      "Every output must read those three features. Two outputs need two columns of three weights each.",
      "The three feature positions pair up and get summed away. Four examples remain, with two answers per example.",
      "Count six weights and one bias per output. The four examples all share these eight settings.",
    ],
  },
  'lesson-54': {
    question: "Why can a weight still learn through a blocked neuron?",
    result: "1\\times0+3\\times1=3",
    application: "Backpropagation adds the effects of every path to a shared weight. A negative score blocks the first example’s path here. The second contributes three, so the weight still receives a gradient of three.",
    steps: [
      "Trace the scores of two examples back through the activation that sets negatives to zero. The score minus one can change a little without changing the output, so its returning slope is zero.",
      "For this calculation simply add the four outputs. Increasing any output by one would increase this loss by one.",
      "Send that unit slope backwards. Positive scores pass it through unchanged. The clipped score stops it completely.",
      "The first weight affects the two rows through inputs one and three. Multiply by their returning slopes, zero and one. Only the second row contributes.",
      "Turning input columns into rows pairs each feature with every column of returning slopes. This computes all four weight effects at once.",
      "A bias adds directly to every example in its column. Each contribution has multiplier one, so just add down each column.",
    ],
  },
  'lesson-55': {
    question: "Why might early layers barely learn?",
    application: "Gradients shrink or grow as local slopes multiply along a path. Ten halvings leave less than a thousandth. If only the final layers improve, compare the gradients at different depths.",
    steps: [
      "Follow just one route through three operations. Each passes on half the change it receives. What fraction reaches the other end?",
      "The chain rule multiplies these effects. One becomes a half, then a quarter, then an eighth.",
      "Repeat the same local change ten times. Its effect shrinks exponentially even though no individual step looks extreme.",
    ],
  },
  'lesson-56': {
    question: "Why is dropout switched off for prediction?",
    application: "Dropout randomly silences signals during training. Here the next layer receives either eight or zero with equal chance. Sending four every time at prediction keeps the average input and removes the randomness.",
    steps: [
      "Now examine dropout during training. An activation of four survives half the draws. Without a correction the zeros would pull the average down to two.",
      "Divide a survivor by its chance of surviving. Halving the frequency calls for doubling the surviving value.",
      "Average the two equally likely outcomes. The zero and eight balance at the original four.",
    ],
  },
  'lesson-57': {
    question: "When does tuning one setting change another’s slope?",
    result: "\\frac{\\partial L}{\\partial x}=2x+3y",
    application: "A Jacobian records how outputs respond to inputs. Apply that idea to the gradient and we get the Hessian. Here raising y by one makes the slope in x three units larger, revealing an interaction.",
    steps: [
      "Treat the slopes of the loss as outputs. One term involves only the first setting. The other multiplies both. Which lets one setting change the other’s slope?",
      "Hold y still. The square contributes twice x and the product contributes three times that fixed y.",
      "Now vary y in the slope we just found. Twice x stays fixed. The remaining term changes by three per unit.",
    ],
  },
  'lesson-58': {
    question: "How much does a smaller matrix lose?",
    application: "Singular value decomposition separates a transformation into independent stretches. Keeping only the largest here loses nine of twenty-five units of squared size. That measures the reconstruction cost of compression.",
    steps: [
      "Compare two perpendicular directions stretched by four and three. If we can keep just one, keeping the stronger one leaves the smaller stretch to explain.",
      "Perpendicular contributions combine like the legs of a right triangle. Their squares add to twenty-five.",
      "Keeping only the first direction retains sixteen. The missing nine is squared error, so the error length is three.",
    ],
  },
  'lesson-59': {
    question: "Why do wider layers start with smaller weights?",
    result: "100(0.02)=200(0.01)=2",
    application: "Initial weights should let signals reach the next layer at a useful scale. For these ReLU units, a hundred inputs call for variance 0.02. With twice as many inputs, halve that variance.",
    steps: [
      "Check a neuron with a hundred inputs whose squares average one. Independent random weights centred on zero each contribute two hundredths to the expected squared score.",
      "For symmetric scores the positive and negative sides contribute equally to the average square. ReLU erases one side, leaving one.",
    ],
  },
  'lesson-60': {
    question: "Can normalisation create a distinction?",
    application: "Normalisation measures a value relative to its group. Two equal features both become zero here. A shared shift can move them to two, but rescaling cannot recover a distinction that was never there.",
    steps: [
      "What if both scores are identical to begin with? Their average is four. Subtracting it leaves both at zero, so centring cannot create a difference.",
      "Both the spread and the centred values are zero. A tiny positive epsilon under the root prevents division by zero.",
      "Multiplication by three still gives zero. The learned shift of two is the only part that changes this output.",
    ],
  },
  'lesson-61': {
    question: "Why does momentum keep moving after a zero gradient?",
    application: "Momentum carries part of each previous gradient into future steps. Here 0.64 survives two quiet steps. That memory smooths alternating pushes and can keep us moving after the slope changes.",
    steps: [
      "Choose how quickly to forget. Keeping eighty percent of the previous average leaves twenty percent for the newest slope. How much will the first observation still matter later?",
      "With no previous movement, only a fifth of the incoming five enters the average. The first stored direction is one.",
      "Now send in zeros. Each step keeps four fifths of what remains, so the old signal fades instead of disappearing at once.",
    ],
  },
  'lesson-62': {
    question: "Why correct Adam’s first estimate?",
    application: "Adam corrects for averages that start at zero. The first gradient of five initially registers as only half a unit. Correcting that dilution lets Adam use the full first observation when scaling its step.",
    steps: [
      "Check the first observation again. We saw five, but nine tenths of the average is set aside for history. How much real history do we have?",
      "The stored starting value is zero. Only one tenth of the new measurement reaches the running average.",
      "Divide by the fraction of weight assigned to real observations. On the first step this recovers the only measurement we have.",
    ],
  },
  'lesson-63': {
    question: "Can we limit an update without changing direction?",
    result: "0.5[6,8]=[3,4]",
    application: "A schedule adjusts step size over time. Clipping limits an unusually large gradient. Halving both components here keeps their direction while preventing one batch from dominating the update.",
    steps: [
      "Test a bigger spike. Moving six across and eight up makes a gradient of length ten. To shorten it without turning, both coordinates must shrink together.",
      "Our limit is five. Divide it by ten to obtain the shrink factor. Taking the smaller of that ratio and one prevents enlargement.",
      "Apply the same half to both components. Three across and four up reach the limit along the original direction.",
    ],
  },
  'lesson-64': {
    question: "Does a negative scaled input mean a bug?",
    application: "Preprocessing carries information learned from training into prediction. A new value of two falls a quarter of a training range below its minimum. A negative scaled value correctly preserves that fact.",
    steps: [
      "The same restriction applies when changing scale. Only training rows set the endpoints, four and twelve. That gives a ruler eight units long.",
      "Eight sits four above the start. Divide those four units by the full eight to place the value halfway along the ruler.",
      "Keep the original ruler for the next observation. Two is two units below its start, so its scaled position is negative.",
    ],
  },
  'lesson-65': {
    question: "How do two perfect fits disagree?",
    application: "An inductive bias is a preference among rules that fit the evidence. A line and a square both fit these two observations. Measuring the answer at two would let us test which continuation works.",
    steps: [
      "Cover the guesses at two again. The observed pairs only tell us what happens at zero and one. What, if anything, forces a unique prediction at two?",
      "Copying the input and squaring it give identical answers on the observed points. Training error cannot separate these rules.",
      "Try the first unseen input. The line gives two while the square gives four. The disagreement exposes the assumption each rule made.",
    ],
  },
  'lesson-66': {
    question: "What does a tree learn at a split?",
    result: "[1,2]\\quad\\big|\\,2.5\\,\\big|\\quad[3,4]",
    application: "A decision tree chooses questions that leave purer groups. A cut at 2.5 separates the labels perfectly here. If a group stays mixed, the tree can ask another question inside it.",
    steps: [
      "Build a small tree from four sorted inputs. Their labels are A, A, B and B. Test a cut in each gap. Which one leaves both sides unmixed?",
      "The squared class shares add up to the chance that two independent draws agree. Subtract from one to measure disagreement.",
      "Isolate the first A. The other side contains one A and two Bs. Its unequal shares reduce disagreement only a little.",
      "The isolated example has no disagreement. Weight the other side by three quarters because it still contains three of the four examples.",
      "Move the split between two and three. Each side now has a single class. Both contributions vanish.",
    ],
  },
  'lesson-67': {
    question: "Why can a new tree leave some errors unchanged?",
    result: "\\frac{-1+1}{2}=0",
    application: "Boosting fits corrections to the current prediction. A leaf makes one correction for everyone in it. Here equal and opposite requests cancel, so another split is needed to fix them separately.",
    steps: [
      "Start a different model at three on every row. For each prediction the new tree needs the correction that would take three to that row’s target.",
      "Subtract predictions from targets. Positive residuals ask for an increase and negative ones ask for a decrease.",
      "The first two examples share a leaf. Their opposite corrections average to zero. The third has a leaf to itself.",
      "Take only a quarter of each proposed correction. Only the third prediction rises, from three to four and a half.",
    ],
  },
  'lesson-68': {
    question: "Where is the gap around a decision boundary?",
    application: "A support vector machine rewards a wide margin and charges for violations. Here the decision boundary lies at two and the two margin lines enclose one unit of input distance.",
    steps: [
      "A boundary is where the score changes sign. Here doubling the input and subtracting four gives zero at two. How far is one score unit in input units?",
      "Set the score to zero. Two copies of x must cancel four, placing the decision boundary at two.",
      "To reach scores minus one and plus one, move half an input unit each way because the score changes twice as fast.",
      "Measure between the two outer points. That full width is twice the distance from the boundary to either edge.",
    ],
  },
  'lesson-69': {
    question: "Is an isolated observation an anomaly?",
    result: "9-2=7>1",
    application: "Density methods look for neighbours within a chosen distance. At radius one, nine has no neighbour besides itself and counts as noise here. Change the radius before deciding that the observation is unusual.",
    steps: [
      "Thin the group down to zero, one and two, keeping the distant nine. Count points within one unit, including the centre. Which point has at least three?",
      "Around one we find zero, one and two. The endpoints can join this group even though their own neighbourhoods are smaller.",
      "Around nine only nine appears. It cannot start a dense group and lies beyond the reach of the other group.",
    ],
  },
  'lesson-70': {
    question: "Should we act on a fifteen percent risk?",
    result: "1(0.85)=0.85<9(0.15)=1.35",
    application: "Calibration checks that predicted risks match observed frequencies. A miss costs nine times as much as a false alarm, so the break-even risk is ten percent. At fifteen percent, acting costs less on average.",
    steps: [
      "Suppose the model’s fifteen percent forecast really does mean fifteen events per hundred similar cases. Should we act? Compare what each decision costs.",
      "Acting unnecessarily costs one. This happens in the other eighty-five percent of cases, giving average cost 0.85.",
      "Doing nothing costs nine when the event happens. Multiplying nine by the risk gives 1.35, more than acting.",
    ],
  },
  'lesson-71': {
    question: "Why can the same filter fire in two places?",
    application: "A convolution reuses the same filter across locations. Both windows rise by four. Subtracting right from left gives minus four in each, so the filter detects the same edge at two different starting heights.",
    steps: [
      "Try a filter three positions wide on four readings. Adding a zero on either side lets the filter centre on the very first and last readings.",
      "Start at the left, then move two positions. Another two would leave too few entries for a full window.",
      "Subtract the last value from the first in each window. The middle coefficient is zero. Both windows give minus four.",
    ],
  },
  'lesson-72': {
    question: "How much of an image influences a deeper unit?",
    application: "A unit’s receptive field is the part of the original input that can influence it. Combining two overlapping windows gives one later unit access to five original positions, even with small filters.",
    steps: [
      "Now trace two outputs back to their inputs. Each reads three positions. Starting two places apart makes them share position three. How many different positions can affect them?",
      "Collect every original position that could affect either output. The middle position belongs to both windows.",
      "Adding three and three counts the centre twice. Remove that extra copy to get five distinct positions.",
    ],
  },
  'lesson-73': {
    question: "How long does a recurrent network remember?",
    application: "A recurrent network carries information forward in its state. Here an initial four still contributes one after two quiet steps. Fixed decay steadily fades old evidence. Gates let a model decide when to retain it.",
    steps: [
      "Try a memory that fades. At each step, labelled t, keep half of the previous memory and add the new reading. How long can the first reading influence the result?",
      "Start with an empty memory. Send in four just once and then two zeros so we can isolate the effect of that first input.",
      "Four enters intact. Even with no fresh input, the state changes twice because each step halves what survived.",
    ],
  },
  'lesson-74': {
    question: "Can an LSTM write and forget at the same time?",
    application: "LSTM gates let a cell retain old information and write a correction independently. Here it keeps six units and adds a negative half, leaving 5.5. The output gate controls what other units see.",
    steps: [
      "Trace the two contributions separately. The cell begins with eight and the forget gate keeps three quarters. Six units survive before we write anything new.",
      "Round a strong negative proposal to minus one. The input gate lets half through, so the write removes half a unit.",
      "Combine what survived with what was written. This is the internal cell value, before the output gate decides what to expose.",
    ],
  },
  'lesson-75': {
    question: "How fast should a GRU replace its memory?",
    application: "A GRU blends its previous state with a proposed replacement. Moving a quarter of the way from 0.4 to 0.8 gives 0.5. A small update in this convention preserves most of the earlier evidence.",
    steps: [
      "Separate the raw input from the proposal the network computes. Here the old memory is zero point four and the proposed replacement is zero point eight. Both are within the allowed range.",
      "Give the proposal one quarter of the weight. That leaves three quarters for the previous state.",
      "The old state contributes 0.3 and the proposal contributes 0.2. Together they give 0.5, closer to the old value.",
    ],
  },
  'lesson-76': {
    question: "Why do skip connections help deep networks?",
    application: "A residual connection gives a change two routes through a layer. Here the learned route passes on 0.02 and the direct route adds one. An opposing learned change can still cancel that advantage.",
    steps: [
      "Follow both routes from the same input. One carries it unchanged and the other computes a correction. Adding them gives the next layer both contributions.",
      "Differentiate each route. Copying has slope one and the learned route adds its own slope.",
      "With a branch slope of only 0.02 the combined slope stays close to one. The direct route is doing most of the work.",
    ],
  },
  'lesson-77': {
    question: "Why must a reply include a stopping probability?",
    application: "A sequence model makes a stopping decision as well as word choices. Starting with A then B has probability 0.4 here. Producing exactly A then B and stopping has probability 0.1.",
    steps: [
      "Follow one complete reply. Given the source, the model gives A an eighty percent chance of coming first. That accounts for just the first choice.",
      "Once A is present, half the probability goes to B. Only four tenths of all paths now have this prefix.",
      "Among paths beginning with A and B, just a quarter choose to stop here.",
      "Multiply along this single path. Each factor keeps a fraction of the paths that survived the previous choice.",
    ],
  },
  'lesson-78': {
    question: "Should a graph network count its neighbours?",
    application: "A graph network combines messages from neighbours. Duplicating all messages doubles their sum but leaves the mean at three. The sum keeps evidence about quantity and the mean describes a typical neighbour.",
    steps: [
      "Focus on one location with two neighbours sending one and five. Adding and averaging give different results. What should happen if we double the number of neighbours?",
      "Their sum is six. Sharing it equally between two messages gives a mean of three.",
      "Duplicate both messages. Twelve divided by four still gives three. Averaging loses the evidence that the group grew.",
    ],
  },
  'lesson-79': {
    question: "What is the trade-off in a larger vocabulary?",
    result: "5\\to3\\quad(40\\%\\text{ fewer positions})",
    application: "Tokenisation decides which pieces of text take up model positions. Here a larger vocabulary reduces five positions to three. That saves context space at the cost of storing more vocabulary entries.",
    steps: [
      "Check the saving from the merge. In the five original symbols the pair a followed by b appears twice without overlap. Each occurrence can become one piece.",
      "Give that pair one token ID. Replace both occurrences and leave the final c untouched.",
      "Two of the original five positions disappeared. Divide by the original count to measure a forty percent saving.",
    ],
  },
  'lesson-80': {
    question: "How can attention sense relative position?",
    result: "[0,1]\\cdot[-1,0]=0,\\quad[0,1]\\cdot[0,1]=1",
    application: "Rotary position encoding lets a match depend on relative position. Turning both arrows by the same angle preserves their match. Moving only one changes the angle between them.",
    steps: [
      "Measure the gap between two positions using arrows. A horizontal arrow and a vertical one are a quarter turn apart. Their dot product is zero.",
      "Rotate both by a quarter turn. One points up and the other left. The right angle survives, so the score stays zero.",
      "Return to the start and turn only the first arrow upwards. It now lines up with the second and their score rises to one.",
    ],
  },
  'lesson-81': {
    question: "Does the best match decide the message?",
    application: "A query scores keys to decide how strongly to read each source. The second key scores four against two here. Its value determines the information sent, independently of that higher match score.",
    steps: [
      "Change what the current word is looking for. In this query the second coordinate counts twice as much as the first. Which key will that favour?",
      "The keys have equal length. One points entirely along the first coordinate and the other along the second.",
      "Pair each key with the query and add matching products. The equal lengths let us see the effect of direction alone.",
    ],
  },
  'lesson-82': {
    question: "How does attention mix information?",
    application: "Attention turns scaled match scores into shares and uses them to mix values. A quarter of four contributes one. Three quarters of eight contribute six. Together they give seven, between the two original values.",
    steps: [
      "Try a fresh pair with values four and eight. The scores after scaling are zero and the natural log of three. What ratio will that create before the values enter?",
      "Exponentiation undoes the logarithm. The first score becomes one and the second becomes three.",
      "There are four parts in total. Divide each amount by four to get shares that add to one.",
      "Only now use the values. A quarter of four contributes one. Three quarters of eight contribute six.",
    ],
  },
  'lesson-83': {
    question: "What stops a model from reading the answer?",
    result: "4,\\quad(4+8)/2=6",
    application: "A causal mask gives each position only the context available at prediction time. The first can read just four. The second can already mix four and eight to get six.",
    steps: [
      "Equal scores give a simple test. Without a visibility rule, even the first of two positions would give half its attention to the future.",
      "At the first position block the second score before taking softmax. Negative infinity stands for a contribution of zero after exponentiation.",
      "At the second position both sources are legal. Their equal scores give them equal shares.",
      "The first output receives all of four. The second receives half of four and half of eight. Identical raw scores produced different mixtures.",
    ],
  },
  'lesson-84': {
    question: "Why keep several attention heads?",
    result: "|2.6-6.8|=4.2",
    application: "Multiple heads keep different mixtures available to the next layer. These heads favour different sources. Combining their outputs side by side preserves a difference of 4.2 that an immediate average would hide.",
    steps: [
      "Keep the two readings separate a little longer. The first head gives nine tenths of its attention to two and one tenth to eight. Its result stays close to two.",
      "The second head reads the same values but puts four fifths on eight. Its answer shifts towards eight.",
      "Keep both answers side by side. A final pair of weights, one and minus one, asks how much the first answer differs from the second.",
    ],
  },
  'lesson-85': {
    question: "Which operation lets words affect each other?",
    application: "A Transformer block mixes information across tokens and then processes each updated token locally. Changing one input shifts the shared average here. Only the attention step carries that change across positions.",
    steps: [
      "Replace the two word representations with single values, two and six. Leave normalisation aside so we can follow exactly where information crosses between positions.",
      "Use equal attention at each position. Both read the average of two and six, giving the same message of four.",
      "Add that message to each original input. The skip connection preserves their difference even though attention sent identical messages.",
      "Let the local branch return half its own input. Adding those separate corrections yields nine and fifteen without another exchange.",
    ],
  },
  'lesson-86': {
    question: "Why can translation use a rectangular attention map?",
    application: "Cross-attention takes queries from the reply and keys and values from the source. Two reply positions can each read four source positions, giving eight possible matches even though the lengths differ.",
    steps: [
      "Start with all four known source positions. Each supplies a key that a word in the reply can compare with its own query.",
      "The reply has reached two positions. Each supplies a query, so we need two rows of matches.",
      "Each row compares its query with all four source keys. Multiplying rows by columns gives eight scores for this head.",
    ],
  },
  'lesson-87': {
    question: "Why can longer prompts cost so much?",
    result: "(2n)^2=4n^2",
    application: "Doubling context doubles token features but quadruples the pairs in full attention. Computing those matches in pieces can save memory even when we still evaluate every pair.",
    steps: [
      "Scale the full grid to a hundred tokens. Each of the hundred queries compares with a hundred keys. Count all those pairs before changing the length.",
      "Double the length. The grid now has twice as many rows and twice as many columns. Those two factors multiply.",
      "Compare the token features. Each token still stores eight numbers, so only the number of rows doubles.",
    ],
  },
  'lesson-88': {
    question: "How does a generator assign a sequence probability?",
    application: "A generative model can build a sequence one conditional choice at a time. Starting with A then B has chance 0.3 here. A different first token would change the chances used for the second choice.",
    steps: [
      "Separate every possible reply by its starting symbol. Six tenths begin with A. The rest begin with B. Now we can split each group again.",
      "Follow only the A branch. Half of the continuations remaining there next choose B.",
      "Half of six tenths is three tenths. Multiplying works here because the second probability already takes the first choice into account.",
    ],
  },
  'lesson-89': {
    question: "What can a one-number code forget?",
    result: "\\frac{2+8}{2}=\\frac{4+6}{2}=5",
    application: "An autoencoder learns a code by reconstructing the input. The pairs two and eight, and four and six, both average five. Once the code keeps only that average, no decoder can tell these inputs apart.",
    steps: [
      "Now remove the fixed relationship. The pair two and eight has an average of five. From that one number alone could we recover the gap?",
      "Give only that five to the decoder. Copying it twice reconstructs the centre in both positions.",
      "The reconstructed values miss by three in opposite directions. Squaring makes both count, producing mean error nine.",
    ],
  },
  'lesson-90': {
    question: "Why is it called a lower bound?",
    result: "\\ln p(x)=\\text{lower bound}+D_{\\rm KL}",
    application: "A VAE trains on a lower bound for the log probability of the data. A better encoder can narrow the gap and raise that bound even if the generator assigns the observation exactly the same probability.",
    steps: [
      "Given an observed example, which codes might have produced it? Bayes’ rule divides the joint probability by the probability of observing the example across all codes.",
      "The encoder q guesses that posterior. Measure its mismatch by averaging the log probability ratio over codes drawn from the encoder.",
      "Substitute the first line. The log turns division into subtraction. The probability of x stays fixed as we average over codes, so it can leave the average.",
      "Split the joint probability into how likely the code was beforehand and how well that code explains the observation.",
      "Collect the terms. The first rewards reconstruction and the second charges for departing from the prior. The nonnegative posterior mismatch is the gap to the true log probability.",
    ],
  },
  'lesson-91': {
    question: "What signal teaches a generator?",
    application: "A GAN generator learns through the discriminator’s judgement. A higher chance of being judged real lowers this generator loss. We follow the slope through the discriminator while keeping its weights fixed for that step.",
    steps: [
      "The judge gives a generated sample just a one-in-five chance of being real. The generator wants a higher score. Taking the negative logarithm makes this low score costly.",
      "Now it gives four chances in five. The log is closer to zero, so reversing its sign gives a much smaller cost.",
    ],
  },
  'lesson-92': {
    question: "Why does diffusion use square roots?",
    application: "Signal power changes with the square of the multiplier. Keeping 64 percent of the original power after two diffusion steps means multiplying the values by 0.8. Using 0.64 would remove too much.",
    steps: [
      "Choose a noise level for one step. Beta tells us how much variance the new noise should contribute. One fifth is a share of variance, so how should we scale the noise itself?",
      "The remaining four fifths is the fraction of the previous signal power carried forward.",
      "The second step keeps four fifths of what survived the first. Multiply the fractions to track the original contribution.",
      "Scaling a value scales its squared size by the square of that factor. Take the square root to go from retained power to amplitude.",
    ],
  },
  'lesson-93': {
    question: "Why is denoising harder at high noise?",
    application: "Denoising subtracts estimated noise and rescales the remaining signal. We recovered three with an exact estimate. When little signal remains, rescaling magnifies small mistakes, which is why repeated estimates help.",
    steps: [
      "Check one known mixture before relying on a prediction. The clean three contributes two point four and the noise contributes minus zero point six, leaving one point eight.",
      "Suppose a model correctly predicts that noise draw. Subtract its weighted contribution. Removing a negative brings the value back up.",
      "The remaining 2.4 is still a reduced signal. Divide by the retained amplitude to undo the original scaling.",
    ],
  },
  'lesson-94': {
    question: "How can a model move towards an unknown sample?",
    application: "Flow matching teaches a direction and speed from known training paths. During generation only the current point and time are available. The model estimates the movement and small successive steps trace the path.",
    steps: [
      "Set the clock to zero at the start and one at the end. The position is a blend. As time passes, the share belonging to two moves over to eight.",
      "The path gains six over one time unit. That constant rate is the velocity we want to learn in this example.",
      "Travel at that rate for a quarter unit. Add one and a half to the starting point to reach 3.5.",
    ],
  },
  'lesson-95': {
    question: "How do matching pairs train a search model?",
    application: "Contrastive learning rewards the right match relative to alternatives. Here the matching item gets four fifths of the probability. Raising its score above the distractors reduces the loss and improves its ranking.",
    steps: [
      "Give the correct caption a score of the natural log of four and the other a score of zero. After exponentiation the better match has four times the weight.",
      "Exponentiation turns the scores into four parts and one part. The correct match receives four of the five.",
      "Take the negative log of the matching share. Raising that share towards one drives the cost towards zero.",
    ],
  },
  'lesson-96': {
    question: "How can the same rewards favour opposite actions?",
    result: "8(0.5)^2=2<3<8(0.9)^2=6.48",
    application: "Reinforcement learning compares actions by their expected rewards over time. A steep discount makes three now beat eight later. A gentler discount reverses that choice without changing either reward.",
    steps: [
      "Try a different immediate reward of three. It arrives now and counts in full. A later reward must be weighed against the delay.",
      "The other option gives eight after two delays. Each delay multiplies its contribution by the discount.",
      "Keeping half at each delay reduces eight to four and then two. That loses to the immediate three.",
      "Keep nine tenths at each delay instead. The delayed reward is now worth 6.48, enough to reverse the choice.",
    ],
  },
  'lesson-97': {
    question: "How can we value a decision before an episode ends?",
    application: "The Bellman equation combines immediate reward with discounted future value. The next states average six here. Taking half of that and adding today’s two gives a current value of five.",
    steps: [
      "Use four and twelve as the values of the next two possible states. They already include later rewards. What determines how much each should count?",
      "The lower value is three times as likely. Weight each by its chance. Each branch contributes three to the average.",
      "Half of the future value counts today. Add that three to the immediate reward of two. Discount the future only once.",
    ],
  },
  'lesson-98': {
    question: "When should Q-learning stop looking ahead?",
    result: "\\text{target}=4+0=4",
    application: "Q-learning uses the reward plus a discounted estimate of the best next action. At a true ending the reward is the whole target. A time limit that merely interrupts observation can still leave future value.",
    steps: [
      "Now check an action valued at eight. When the run ends immediately after that action, what information should replace our usual guess about the future?",
      "The episode ends with reward four. There are no later actions, so the future term contributes zero.",
      "The target falls four short of the estimate. A learning rate of one half closes half that gap, lowering the estimate to six.",
    ],
  },
  'lesson-99': {
    question: "Why compare reward with a baseline?",
    result: "8-5=3,\\quad8-10=-2",
    application: "A policy gradient uses how well an action did relative to a baseline. A return of eight beats five by three and encourages the action. Against a baseline of ten the same return discourages it.",
    steps: [
      "The agent expected five and received eight. The extra three, called the advantage, tells us that this action did better than expected.",
      "The policy already takes this action six times in ten. Its probability has four tenths of room left before reaching one.",
      "The chosen log probability has score slope one minus its probability. Multiply by negative advantage for a loss. Subtracting that negative slope raises the score.",
    ],
  },
  'lesson-100': {
    question: "What does PPO clipping actually limit?",
    application: "PPO clipping limits the reward for moving an action probability too far in a favourable direction. This example earns no extra credit beyond 3.6. Other examples can still push the same weights further.",
    steps: [
      "Measure the size of the change. The action went from forty to sixty percent. Dividing the new chance by the old gives one and a half.",
      "Its advantage is positive three. Without clipping, multiplying by the ratio gives credit of four and a half.",
      "The upper ratio limit is 1.2. For a positive advantage the smaller of the two credits wins, flattening the incentive past that point.",
    ],
  },
  'lesson-101': {
    question: "Could a system improve its score while wasting effort?",
    result: "5(2)-3=7>1(2)=2",
    application: "A policy can earn a higher reward while doing a worse job. Here waste earns seven and clean success earns two. Track completed tasks, failures and resource use alongside the training reward.",
    steps: [
      "Even a clear reward can teach the wrong behaviour. Award two points per attempt and five attempts earn ten, whether or not any of them worked.",
      "Charge three points for one failure. Seven points survive, so repeated attempts still look attractive.",
      "A single successful action earns only two. The score rewards extra activity even if the task could have ended sooner.",
    ],
  },
  'lesson-102': {
    question: "Which earlier actions deserve credit?",
    application: "A return counts immediate and discounted future rewards. Two halvings reduce the final eight to two. Add the first reward of one and the first return is three, below the usual five.",
    steps: [
      "Give the first action one immediate point this time. Keep the final eight. Each step of delay halves what a later reward contributes to the earlier return.",
      "Start at the end. There is no future term to estimate, so the last return is exactly eight.",
      "Step back once. Add the current zero to half of eight. Even an action with zero immediate reward can precede a valuable outcome.",
      "Step back again. Add the first reward of one to half of four. The first action now has a return of three.",
    ],
  },
  'lesson-103': {
    question: "How does one sentence create training examples?",
    result: "-\\ln(0.25)>-\\ln(0.5)",
    application: "Next-token training shifts the answers one position ahead. In A B A, the first A predicts B and A B predicts A. The first prediction costs more here because it gave the observed token less probability.",
    steps: [
      "Use just three tokens. Treat A and B as the prompt and the last A as the reply. Which positions can provide training targets?",
      "Leave the last token out of the input list. The two positions can now predict what follows each of them.",
      "Shift the original sequence left by one position to find the targets. The first A predicts B and the following B predicts A.",
      "Read only the probability assigned to each correct target. The model gave B a quarter and the final A a half.",
      "Small probabilities have larger negative logs. Add both costs and divide by two because both predictions count in this training pass.",
    ],
  },
  'lesson-104': {
    question: "How should we compare language models?",
    application: "Perplexity converts average token loss into an effective number of choices. A value of 2.83 corresponds to a geometric mean correct-token probability near 0.354. Compare on the same text with the same token units.",
    steps: [
      "The first correct token had a one-in-four chance. Given that token, the second had a one-in-two chance. Multiply them to find the chance of this whole continuation.",
      "Find one equal chance that would give the same product twice. The side of a square with the same area is the square root.",
      "Invert that typical chance. A larger correct-token probability now gives a smaller effective number of equally likely choices.",
    ],
  },
  'lesson-105': {
    question: "Why can the model read a prompt without learning to repeat it?",
    application: "A loss mask decides which predictions receive a direct penalty. Here only the reply counts, yet its prediction depends on the prompt. Gradients can therefore reach the computations that read the prompt.",
    steps: [
      "The next-token targets are B and A. Only the last A is part of the reply. We keep the prompt visible but score just that answer.",
      "The first prediction has seen A. The second has seen A and B. Leave both contexts intact.",
      "Give the first mistake a weight of zero because its target belongs to the prompt. Give the reply mistake a weight of one.",
      "Multiply the losses by those weights. Divide by the sum of the weights because only one target contributed.",
    ],
  },
  'lesson-106': {
    question: "What does a low-rank adapter save?",
    result: "8(2)+2(6)=28<8(6)=48",
    application: "Low-rank adaptation freezes the original matrix and trains two smaller factors. Their product reaches all 48 positions here using 28 trainable numbers. The positions can no longer change independently.",
    steps: [
      "Try a larger table. Eight rows of six weights would take forty-eight independent changes. How many would a narrow path need?",
      "Send the change through two intermediate coordinates. The first factor needs sixteen entries and the second twelve.",
      "The inner dimensions match and are summed away. The product has the original shape, but its columns share at most two independent directions.",
    ],
  },
  'lesson-107': {
    question: "Can a reward score of thirteen prove improvement?",
    result: "13-11=3-1=2",
    application: "A preference prediction depends on the gap between reward scores. Adding ten to both leaves the choice unchanged. An increase in the absolute score alone gives weak evidence of a better reply.",
    steps: [
      "The preferred answer gets three and the other gets one. If we raise both scores by the same amount, is there any stronger evidence for A?",
      "Subtract the second score from the first and pass the gap through a sigmoid. A gap of two gives about an 88 percent chance of preferring the first.",
      "Raise both scores by ten. The extra tens cancel in the subtraction, leaving exactly the same preference.",
    ],
  },
  'lesson-108': {
    question: "Why might higher reward lose during alignment?",
    result: "1.3-2(0.4)=0.5<0.8",
    application: "RLHF can balance reward against a cost for moving away from a reference policy. The second policy gains 0.3 in reward but pays an extra 0.6. That trade leaves it behind by 0.3 overall.",
    steps: [
      "Compare two ways of choosing replies. The first earns one reward point, but moving away from the original model costs twice the measured difference of one tenth.",
      "The other policy earns more but diverges much further. The larger deduction leaves only half a unit of the objective.",
    ],
  },
  'lesson-109': {
    question: "What does direct preference optimisation compare?",
    result: "\\frac{2}{2+0.5}=0.8",
    application: "DPO compares how much each reply gained relative to the reference. The chosen one gains and the rejected one loses here. The resulting 0.8 describes a preference between them, not the chance of generating either one.",
    steps: [
      "Try a new pair. The chosen reply rises from twenty to forty percent. That doubles its chance, but we still need to know what happened to the rejected reply.",
      "Repeat for the rejected reply. Its chance has halved relative to the reference.",
      "Subtract the log ratios. A difference of logs is the log of a quotient. Twice divided by half gives a fourfold advantage.",
      "With preference scale one, four-to-one odds mean four of five parts favour the preferred reply.",
      "Charge the negative log of the preference probability. Increasing the relative advantage of the preferred reply lowers that cost.",
    ],
  },
  'lesson-110': {
    question: "Why can the same model give different replies?",
    result: "\\frac{0.5}{0.5+0.3}=62.5\\%",
    application: "Filtering changes the choices and their probabilities. After we divide by the total kept, the leading token has a 62.5 percent chance. Sampling still gives the runner-up a chance, while greedy decoding always picks the leader.",
    steps: [
      "Return to the full distribution. The first token holds half of the probability. If we remove an unlikely token, where should its share go?",
      "Keep the two most likely tokens. Removing the third leaves only eight tenths to sample from.",
      "Divide each surviving chance by that remaining total. The shares now fill one whole while keeping the same relative odds.",
    ],
  },
  'lesson-111': {
    question: "Why does a longer chat consume more memory?",
    result: "48\\times2=96\\text{ bytes per position}",
    application: "A KV cache saves earlier keys and values so new queries can reuse them. Each extra position costs 96 bytes here. Longer conversations therefore use more memory even though the model weights stay fixed.",
    steps: [
      "Count the saved numbers for one token in one attention head. A key with four entries and a value with four entries take eight numbers together.",
      "Each of three layers has two such heads. Six copies of those eight numbers are needed per position.",
      "At two bytes per number, the forty-eight entries occupy ninety-six bytes. Multiply by the number of stored positions to budget a sequence.",
    ],
  },
  'lesson-112': {
    question: "Will four-bit weights halve model memory?",
    result: "100\\times4/8=50\\text{ bytes}",
    application: "Quantisation represents weights with fewer bits. Going from eight to four halves raw storage. The model also needs scales, temporary values and room for cached context when it runs.",
    steps: [
      "To count the saving, start with one byte. It contains eight binary digits, each either zero or one. How many four-bit codes fit?",
      "A four-bit code uses half a byte. Pack two such codes side by side to fill one byte.",
      "A hundred weights require four hundred bits. Split those into groups of eight to get fifty bytes before any extra data.",
    ],
  },
  'lesson-113': {
    question: "Is the model learning each time it answers?",
    application: "Training changes stored settings. Inference applies those settings to an input. With weight three and bias two, inputs one and four give five and fourteen without any further learning.",
    steps: [
      "Keep the learned rule fixed. It triples its input and adds two. If the answers change, compare the numbers entering that rule.",
      "Supply one as input. The multiplication contributes three and the bias contributes two.",
      "Replace only the input with four. The multiplication now contributes twelve, while the same bias still adds two.",
    ],
  },
  'lesson-114': {
    question: "Should we retrieve more passages?",
    result: "\\text{precision}=\\frac23,\\quad\\text{recall}=\\frac24",
    application: "Retrieval must find the evidence before ranking can help. Two of three returned passages are useful, but two relevant ones are missing. Reordering these three cannot recover a missing fact.",
    steps: [
      "To test the search results, first list the documents that really do answer the question. One, three, eight and nine are their identifiers. Which were found?",
      "The system returns three IDs. Compare them with the relevant set. Only one and three occur in both.",
      "Precision starts from what came back. Two useful passages among three returned measures how clean the shortlist is.",
      "Recall starts from everything useful. Two found among four available measures how much evidence survived.",
    ],
  },
  'lesson-115': {
    question: "Why can a document be found but never used?",
    application: "RAG can only use retrieved evidence that reaches the model. After reserving room for the reply, only three complete passages fit. Ranking decides which facts reach the answer step.",
    steps: [
      "Now fit the evidence into a fixed budget. The model has eight hundred token positions for everything it reads and writes. What must we reserve before adding passages?",
      "Instructions use 150, the question uses fifty and the reply needs room for two hundred. Subtract their total from the limit.",
      "Four hundred positions remain. Three full passages use 360. The leftover forty cannot hold a fourth, which is why we round down.",
    ],
  },
  'lesson-116': {
    question: "Why check tool arguments separately?",
    application: "A tool call needs both the right operation and the right inputs. About 72 of a hundred requests meet both conditions here. Execution can still fail, so the agent needs to check the result.",
    steps: [
      "Trace a hundred requests. The system first has to choose the correct tool. If nine in ten reach it, how many can still succeed along that route?",
      "Among just those correct selections, four out of five also supply the right arguments. The group being measured is now smaller.",
      "Take eighty percent of the surviving ninety percent. Multiplication works because the second rate was measured inside the first group.",
    ],
  },
  'lesson-117': {
    question: "Why can a larger image make attention expensive?",
    result: "(16+8)^2=576",
    application: "A multimodal model can let text and image positions exchange information. Sixteen image patches plus eight text tokens give 576 possible pairs. Smaller patches preserve detail but add positions to compare.",
    steps: [
      "Count along one edge first. A side of thirty-two pixels holds four patches eight pixels wide without overlap. How many rows of patches do we need?",
      "The image is square, so four patches also fit downwards. Count the whole grid by multiplying across by down.",
      "Represent each patch by one vector of the same width as a text vector. Eight text tokens bring the total sequence length to twenty-four.",
      "Each of the twenty-four queries can compare with twenty-four keys in full attention. A mask could exclude some of these pairs.",
    ],
  },
  'lesson-118': {
    question: "Are nine wins in twelve comparisons convincing?",
    result: "\\frac{220+66+12+1}{4096}\\approx7.3\\%",
    application: "An evaluation win can occur by chance. In twelve independent fair comparisons, nine or more wins occur in 299 of 4,096 sequences, about 7.3 percent. Include the more extreme results when assessing the evidence.",
    steps: [
      "Set the ties aside and examine twelve changed cases. Nine wins leave three losses. How many different arrangements give that result by chance?",
      "Pick the loss positions one after another. Twelve choices remain for the first, eleven for the second and ten for the third.",
      "Each set of three positions was counted six times because we could pick it in six orders. Divide out those duplicates.",
      "Two choices at each of twelve positions give 4,096 sequences. Exactly nine wins accounts for 220. Add 66, twelve and one for ten, eleven and twelve wins.",
    ],
  },
  'lesson-119': {
    question: "How do we estimate training compute?",
    result: "6(200)(40)=48{,}000",
    application: "A dense model’s training work grows roughly with active weights times tokens. Starting from 48,000 operations here, doubling either roughly doubles the estimate. Memory traffic and attention also affect elapsed time.",
    steps: [
      "Count a small dense model first. Each of two hundred weights participates once per token for forty tokens. That counts uses, before counting the arithmetic in each use.",
      "Each use multiplies an input by a weight and adds the contribution to a total. Counting both gives sixteen thousand forward operations.",
      "Backpropagation needs comparable products for weight and input gradients. Three passes of roughly the same cost explain the factor of six.",
    ],
  },
  'lesson-120': {
    question: "How large is a rise in model errors?",
    result: "(0.03-0.02)\\times1000=10",
    application: "Monitoring needs a starting rate and a change. Two errors per hundred becoming three is a fifty percent rise, or ten extra errors per thousand predictions. The absolute count helps judge the impact.",
    steps: [
      "Suppose the overall error rate moves from two in a hundred to three in a hundred. How large is that increase compared with the starting rate?",
      "Subtract the percentages directly. The gap is one percentage point.",
      "Compare the extra one with the original two. The increase is half the original error rate, or fifty percent.",
    ],
  },
  'lesson-121': {
    question: "Why might strong evidence only bring us to a tie?",
    application: "Bayesian updating combines prior odds with the relative support from new evidence. Starting odds of one to four for A become even when the observation is four times as likely under A as under B.",
    steps: [
      "Instead of a whole range of rates, consider just two explanations. Their starting chances are twenty and eighty percent, so A starts with odds of one to four against B.",
      "The observation has chance 0.8 under A and 0.2 under B. Their ratio tells us how strongly this observation favours A.",
      "Multiply the starting odds by the evidence ratio. Odds of one mean a tie, so each possibility now has probability one half.",
    ],
  },
  'lesson-122': {
    question: "Would more training data remove all uncertainty?",
    application: "Predictive uncertainty can come from model disagreement and from variation within each model’s predictions. Here four variance units come from disagreement and two from within. More data may reduce only the first part.",
    steps: [
      "Widen the gap between predictions. The two models now centre on four and eight. Giving both equal weight puts the combined centre at six.",
      "Measure both predictions from six. Each is two away. The average squared gap between their centres is four.",
      "Even a fixed model allows several outcomes. Average the two within-model variances of one and three to get two.",
      "The law of total variance adds the spread of the centres and the average spread around those centres. Both are already squared quantities.",
    ],
  },
  'lesson-123': {
    question: "What can a smaller model learn from soft targets?",
    result: "\\frac{0.6}{0.4}=1.5,\\quad\\frac{0.99}{0.01}=99",
    application: "Distillation trains a smaller model on information from a teacher. Keeping the full probabilities tells the student that one example was a close call and the other was decisive. A winning label alone loses that distinction.",
    steps: [
      "Try a sixty-forty split against a ninety-nine to one split. Both pick the same winner. What does the losing class reveal about each decision?",
      "Keep only the largest entry’s label. Both pairs now give exactly the same instruction to the student.",
      "Divide the larger chance by the smaller. The teacher favours one answer by a factor of 1.5 in one case and 99 in the other.",
    ],
  },
  'lesson-124': {
    question: "Does a token use every expert?",
    application: "Sparse routing activates a few experts for each token. Only two contribute to this output of six. Computation per token falls, but other tokens may need the remaining experts, so their weights still require storage.",
    steps: [
      "The router keeps two experts with shares of one half and one quarter. Those shares no longer add to one. How should we combine the selected answers?",
      "The selected shares total three quarters. Divide each by that total to restore a complete mixture without changing their ratio.",
      "The first expert sends two units and the other sends four. The smaller routing share can contribute more when its value is larger.",
    ],
  },
  'lesson-125': {
    question: "Can we shrink the cache without losing query heads?",
    result: "1-\\frac{4}{16}=75\\%",
    application: "Grouped-query attention lets several queries share keys and values. Sixteen queries using four sets instead of sixteen cut this cache by three quarters at fixed width. All sixteen queries still get their own answers.",
    steps: [
      "Now tackle a different memory cost, the stored keys and values. With sixteen independent query heads, the usual design saves sixteen pairs per token.",
      "Place four queries in each group. Every group reads the same key and value pair within that group.",
      "Compare four stored pairs with the original sixteen. One quarter of the cache entries remain.",
    ],
  },
  'lesson-126': {
    question: "What does a state remember without storing the sequence?",
    application: "A state-space model folds history into a fixed-size memory. The first input still contributes 3.84 after two silent steps. This compact state can retain useful evidence while losing the individual inputs.",
    steps: [
      "Change the rule. Keep eighty percent of the old memory and add twice the current reading. One factor controls what survives and the other controls what enters.",
      "Start at zero and send in three. The old route contributes nothing and the new route contributes six.",
      "Send in two zeros. Six falls to 4.8 and then 3.84. The exponent counts the delays since the original input arrived.",
    ],
  },
  'lesson-127': {
    question: "Why compare replies to the same prompt?",
    application: "GRPO measures reward against other replies to the same prompt. The best is 1.225 standard deviations above average. A shared bonus changes nothing. Equal rewards give no preference and must be handled without dividing by zero.",
    steps: [
      "Try three replies with scores of one, three and five. Their average is three. Which replies should become more likely compared with this group?",
      "Subtract that mean from each score. The middle reply is now neutral. The others lie equally far on opposite sides.",
      "Square the gaps and average across all three replies. Take the square root to measure spread in reward units.",
      "Divide the best reply’s excess of two by that spread. This expresses its advantage relative to how varied the group was.",
    ],
  },
  'lesson-128': {
    question: "How should workers combine gradients?",
    result: "\\frac{2(1)+6(5)}{2+6}=4",
    application: "When combining mean gradients, weight each by its share of the batch. Six rows count three times as much as two, giving four instead of three. For token losses, count the tokens that contributed.",
    steps: [
      "Try a second split. The first worker averaged two examples and got one. Multiplying by its example count recovers its total contribution of two.",
      "The second worker averaged six examples and reported five. Its total is thirty.",
      "Add both totals and divide by all eight examples. This gives every example equal influence, assuming both workers used the same weights.",
      "Averaging the two reports directly gives three. That gives a row on the smaller worker three times the influence of a row on the larger one.",
    ],
  },
  'lesson-129': {
    question: "What should a forecasting model beat?",
    application: "Forecasting needs a fair comparison at each prediction date. Repeating the last known value misses by three here. Test the new method at several dates, allowing both methods exactly the same history.",
    steps: [
      "Stop the clock just after the third reading. Only four, seven and nine are available. Make a prediction now, before uncovering the next value.",
      "Predict that the latest value will persist. Write down nine before looking at the next observation.",
      "Now reveal twelve. It becomes available for future forecasts, but changing the previous prediction would leak information.",
      "The absolute value bars measure distance without direction. Twelve is three units above the forecast, so the error size is three.",
    ],
  },
  'lesson-130': {
    question: "Can the gap between groups be called an effect?",
    application: "Random assignment lets us estimate the average treatment effect from the group difference. The gap is three here. Four observations still leave considerable uncertainty, and self-selected groups would require further assumptions.",
    steps: [
      "Try random assignment to break the link with initial prospects. Two treated cases have outcomes six and ten. Their mean of eight needs a comparison group.",
      "The untreated group has outcomes four and six. Its average of five estimates what we would expect without treatment.",
      "Subtract the untreated average from the treated average. The positive sign says the treated group scored higher in this experiment.",
    ],
  },
  'lesson-131': {
    question: "What did one training step actually teach the model?",
    result: "\\frac{1}{1+e^{-0.31}}\\approx0.577",
    application: "Training changes a prediction by sending loss slopes back through the old weights. Here the reply probability rises from half to about 0.577. The old zero output weights block the first signal to earlier layers. Later steps can reach them.",
    steps: [
      "Use the earlier prompt ending in B. Its query of one gives the two keys scores of minus one and one. Convert the scores into shares to see what information reaches the prediction.",
      "Multiply the shares by values minus one and plus one. Add the original signal of one through the residual path. Keep this hidden value for the return trip.",
      "Both output weights start at zero, so the two tokens tie. Subtract the target for A from the predicted shares to get the score slopes.",
      "Each score is a weight times the hidden value. Multiply both returning slopes by that same saved value to get the weight slopes.",
      "Subtract one tenth of each slope. The negative slope raises the weight for A and the positive slope lowers its rival.",
      "Run the same hidden value through the changed weights. The two scores now have opposite signs instead of tying.",
      "Softmax turns the score gap of about 0.31 into a probability. The correct reply now receives a little more than half.",
      "Take the negative log of that share. The cost fell from about 0.693 to 0.550 on this example. A fresh example is needed to test generalisation.",
    ],
  },
  'lesson-132': {
    question: "What can we claim before writing training code?",
    result: "\\frac{1+2}{2}=1.5<\\frac{1+4}{2}=2.5",
    application: "A fair test compares a frozen model with a baseline on unseen data. B’s average absolute error is 1.5 against 2.5 on just two cases. Check more cases before relying on that lead. Further tuning needs a fresh test.",
    steps: [
      "Use a loss that reflects the agreed costs. On validation data A scores zero point eight and B scores zero point six. Lower is better, so choose B before looking at the test.",
      "Freeze B before revealing the test answers. Compare each prediction with its own target, keeping the two rows aligned.",
      "The misses have sizes one and two. Their average is 1.5 in the original units, making it easy to interpret.",
      "A constant guess of five misses by one and four. Its mean miss is 2.5. Beating this simple rule gives our result a meaningful comparison.",
    ],
  },
};
