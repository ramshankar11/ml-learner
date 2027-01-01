// A row pairs an operation in words with the exact expression it produces.
// Place a derivation after a specific paragraph when a later step needs it.
export interface Working {
  title: string;
  after?: number;
  rows: [operation: string, math: string][];
  conclusion: string;
}

export const workings: Record<string, Working> = {
  'intro-1': {
    title: "Why add one every time?",
    rows: [
      ["Double the input", "2\\times 3=6"],
      ["Compare with the target", "7-6=1"],
      ["Use the same gap at four", "2\\times4+1=9"],
    ],
    conclusion: "The first two pairs also leave a gap of one. We are betting that this regularity continues. A fourth measurement can challenge that bet.",
  },
  'intro-2': {
    title: "One row of data",
    rows: [
      ["Input x", "2"],
      ["Measured target y", "5"],
      ["Prediction if we just double", "2\\times2=4"],
    ],
    conclusion: "The model gets the input before it predicts. Only afterwards do we use the target to measure the miss.",
  },
  'intro-3': {
    title: "Undo the rule, one operation at a time",
    rows: [
      ["Start with the known output", "2x+1=7"],
      ["Subtract one on both sides", "2x=6"],
      ["Split six into two equal parts", "x=6/2=3"],
    ],
    conclusion: "Check by putting 3 back into the original equation. The multiplication makes 6 and the addition restores 7.",
  },
  'intro-4': {
    title: "Two lines meet at one input",
    rows: [
      ["First rule at two", "2(2)+1=5"],
      ["Second rule at two", "1(2)+3=5"],
      ["Try three instead", "2(3)+1=7\\quad 1(3)+3=6"],
    ],
    conclusion: "A weight tells you how much the prediction changes per extra unit. A bias tells you the prediction at zero. These lines agree once but grow at different rates.",
  },
  'intro-5': {
    title: "How can two errors cancel?",
    rows: [
      ["Below the target", "3-5=-2"],
      ["Above the target", "7-5=+2"],
      ["Square each before adding", "(-2)(-2)+2(2)=8"],
      ["Share the total across two rows", "\\frac{8}{2}=4"],
    ],
    conclusion: "The minus sign says which way we missed. Multiplying two negatives gives a positive, so a miss on either side now increases the loss.",
  },
  'intro-6': {
    title: "A new example can reverse the result",
    rows: [
      ["Before learning the bias", "2(4)+0=8"],
      ["After learning the bias", "2(4)+1=9"],
      ["Squared errors against eight", "(8-8)^2=0\\quad (9-8)^2=1"],
    ],
    conclusion: "Both rules used the same input. The second fitted every training row and still missed this one. That is why we set examples aside.",
  },
  'intro-7': {
    title: "The first output becomes the next input",
    rows: [
      ["Start with three", "2(3)+1=7"],
      ["Send seven to the square", "7\\times7=49"],
      ["Reverse the order", "2(3\\times3)+1=19"],
    ],
    conclusion: "A network is sensitive to the order of its operations. Even the same two rules give different answers when connected differently.",
  },
  'lesson-1': {
    title: "Why does the square have a middle term?",
    after: 14,
    rows: [
      ["Write out the square", "(2x+1)(2x+1)"],
      ["Multiply both terms by 2x", "4x^2+2x"],
      ["Multiply both terms by one", "2x+1"],
      ["Add the two contributions", "4x^2+4x+1"],
    ],
    conclusion: "Each term in one bracket must multiply every term in the other. This is the distributive rule. At $x = 2$ both the original square and the expansion give 25. Leaving out the two cross products gives only 17.",
  },
  'lesson-2': {
    title: "Find the line through (2, 7) and (5, 13)",
    rows: [
      ["Rise over run", "w=\\frac{13-7}{5-2}=2"],
      ["Recover the starting height", "b=7-2(2)=3"],
      ["Check the other point", "2(5)+3=13"],
    ],
    conclusion: "Subtracting the two outputs cancels the shared bias. Dividing by the input gap tells us the change per unit. Equal inputs would give no horizontal distance to divide by.",
  },
  'lesson-3': {
    title: "What does 20% growth mean?",
    after: 4,
    rows: [
      ["Per hundred", "\\frac{20}{100}=\\frac15=0.2"],
      ["Keep the original and add a fifth", "1+0.2=1.2"],
      ["Grow twice from ten", "10(1.2)^2=14.4"],
    ],
    conclusion: "The second increase is 2.4 because it acts on 12. A fixed increase of two each time would have ended at 14.",
  },
  'lesson-4': {
    title: "How can a logarithm be negative?",
    rows: [
      ["Halve once", "2^{-1}=1/2"],
      ["Halve three times", "2^{-3}=1/8"],
      ["Read the exponent", "\\log_2(1/8)=-3"],
    ],
    conclusion: "A negative exponent reverses multiplication. Every finite power of two stays positive, so no finite exponent reaches zero. A probability of zero makes the corresponding negative log loss infinite in the limit.",
  },
  'lesson-5': {
    title: "Read a sum as instructions",
    rows: [
      ["List three measurements", "(x_1,x_2,x_3)=(6,2,4)"],
      ["Let i visit each position", "\\sum_{i=1}^3 x_i=6+2+4"],
      ["Divide by the count", "\\bar{x}=12/3=4"],
    ],
    conclusion: "The bar denotes the mean. The smallest value is 2 and its position happens to be 2. Move it to the front and the minimum stays 2 while the position becomes 1.",
  },
  'lesson-6': {
    title: "Rounding can erase a real difference",
    after: 1,
    rows: [
      ["Exact gap", "1.004-1.001=0.003"],
      ["Round each to two decimal places", "1.00-1.00=0"],
      ["Round only at the end", "0.003\\approx0.00"],
    ],
    conclusion: "The wavy equals sign means approximately equal. If we need to multiply the gap by a thousand later, early rounding would turn an answer of three into zero.",
  },
  'lesson-7': {
    title: "Why does order matter in a vector?",
    rows: [
      ["Two features in a fixed order", "x=[2,5]"],
      ["Add a change to each", "[2,5]+[-1,3]=[1,8]"],
      ["Scale both features", "2[1,8]=[2,16]"],
    ],
    conclusion: "The first slot always represents the first measurement. Swapping the slots while leaving the model unchanged silently applies its weights to the wrong features.",
  },
  'lesson-8': {
    title: "Can a direction be made from the others?",
    rows: [
      ["Compare two arrows", "[6,9]=3[2,3]"],
      ["Any mixture", "a[2,3]+b[6,9]"],
      ["Collect the shared direction", "(a+3b)[2,3]"],
    ],
    conclusion: "Changing either coefficient can only move along the same line. A new coordinate pair gives a second independent direction only if it takes us off that line.",
  },
  'lesson-9': {
    title: "A direction with length one",
    rows: [
      ["Square the two sides", "3^2+4^2=25"],
      ["Undo the square", "\\sqrt{25}=5"],
      ["Divide every entry by five", "[3/5,4/5]=[0.6,0.8]"],
    ],
    conclusion: "Now the squared length is 0.36 plus 0.64, exactly one. The zero vector has no direction to preserve and cannot be normalised this way.",
  },
  'lesson-10': {
    title: "What makes a dot product zero?",
    rows: [
      ["Pair matching positions", "[2,3]\\cdot[3,-2]"],
      ["Multiply before adding", "2(3)+3(-2)=6-6=0"],
    ],
    conclusion: "One contribution cancels the other. Both arrows have length, but neither has any component along the other. This is perpendicularity in coordinates.",
  },
  'lesson-11': {
    title: "A row and a column can hold the same arrow",
    after: 1,
    rows: [
      ["Across one row", "u=\\begin{bmatrix}3&4\\end{bmatrix}"],
      ["Down one column", "u^T=\\begin{bmatrix}3\\\\4\\end{bmatrix}"],
      ["Row meets column", "uu^T=3^2+4^2=25"],
    ],
    conclusion: "The small T means transpose, exchanging rows and columns. The matching entries give a dot product. Here its square root is the length we divide by to compare directions.",
  },
  'lesson-12': {
    title: "Read the output one row at a time",
    rows: [
      ["A matrix and a column", "\\begin{bmatrix}2&1\\\\0&3\\end{bmatrix}\\begin{bmatrix}4\\\\5\\end{bmatrix}"],
      ["Top row", "2(4)+1(5)=13"],
      ["Bottom row", "0(4)+3(5)=15"],
    ],
    conclusion: "Both rows read the same two inputs. Stacking their answers gives a column with 13 above 15. A third row would add one output.",
  },
  'lesson-13': {
    title: "Locate a single entry of a product",
    rows: [
      ["Select row two", "[1,4]"],
      ["Select column three", "[2,5]^T"],
      ["Write in row two, column three", "1(2)+4(5)=22"],
    ],
    conclusion: "The row and column each supply two entries. Matching their lengths makes every multiplication well defined. The selected row and column numbers tell you where the answer belongs.",
  },
  'lesson-14': {
    title: "One bias per output column",
    rows: [
      ["Before adding a bias", "\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}"],
      ["Repeat the same row", "\\begin{bmatrix}2&-1\\\\2&-1\\end{bmatrix}"],
      ["Add matching positions", "\\begin{bmatrix}3&1\\\\5&3\\end{bmatrix}"],
    ],
    conclusion: "The two rows share the same two settings. Broadcasting lets us describe that repetition without storing a separate bias for every example.",
  },
  'lesson-15': {
    title: "Why three numbers describe this shape",
    rows: [
      ["Examples, positions, features", "(2,3,4)"],
      ["One example", "3\\times4=12"],
      ["Whole batch", "2\\times12=24"],
    ],
    conclusion: "A token is one unit of a sequence, such as a piece of a word. Here each example has three such positions and each position has four features. Reordering the axes changes how we read the same 24 numbers.",
  },
  'lesson-16': {
    title: "Area and orientation are different",
    rows: [
      ["Scale two axes", "\\det\\begin{bmatrix}2&0\\\\0&3\\end{bmatrix}=6"],
      ["Exchange the axes", "\\det\\begin{bmatrix}0&3\\\\2&0\\end{bmatrix}=-6"],
    ],
    conclusion: "Both rectangles cover six unit squares. The minus sign records the reversal of orientation. If the two sides pointed along the same line, the area would vanish.",
  },
  'lesson-17': {
    title: "Can you undo this map?",
    rows: [
      ["Keep only a sum", "(x,y)\\mapsto x+y"],
      ["Two possible sources", "1+4=2+3=5"],
      ["Add an independent clue", "x-y=-3"],
    ],
    conclusion: "The sum alone loses the difference. With both clues, adding the equations gives twice x equal to 2. That recovers x as 1 and y as 4.",
  },
  'lesson-18': {
    title: "Change units, shear, change back",
    rows: [
      ["One horizontal unit counts twice", "(2,3)\\to(4,3)"],
      ["Add height to horizontal position", "(4+3,3)=(7,3)"],
      ["Return to the original units", "(7/2,3)=(3.5,3)"],
    ],
    conclusion: "This sliding motion is a shear. Its horizontal shift depends on height. The two conversions explain why a change of basis surrounds the transformation on both sides.",
  },
  'lesson-19': {
    title: "How to recognise an eigenvector",
    rows: [
      ["Apply a diagonal scaling", "\\begin{bmatrix}2&0\\\\0&5\\end{bmatrix}\\begin{bmatrix}0\\\\3\\end{bmatrix}=\\begin{bmatrix}0\\\\15\\end{bmatrix}"],
      ["Compare with the original", "[0,15]=5[0,3]"],
    ],
    conclusion: "The same multiplier works in every coordinate. A direction with both entries nonzero would require multipliers two and five at once, so it would turn.",
  },
  'lesson-20': {
    title: "One slope, three ways to write it",
    rows: [
      ["Name the output", "y=f(x)=x^2"],
      ["Ask how fast it changes", "f'(x)=\\frac{dy}{dx}=\\frac{d}{dx}(x^2)"],
      ["At input three", "\\frac{(3+h)^2-9}{h}=6+h"],
      ["As the step shrinks", "f'(3)=6"],
    ],
    conclusion: "Read the prime as “slope of f”. The d over dx is an instruction to differentiate with respect to x. Keep the step nonzero until after cancellation. The derivative describes a local rate, even on a curve.",
  },
  'lesson-21': {
    title: "What happens to the other terms?",
    after: 6,
    rows: [
      ["Start with a sum", "f(x)=2x^2+3x+7"],
      ["Differentiate each part", "f'(x)=2(2x)+3(1)+0"],
      ["Evaluate at two", "f'(2)=8+3=11"],
    ],
    conclusion: "A fixed seven contributes no change. Adding functions adds their changes, and doubling a function doubles its change. Dividing by the same step and taking a limit preserves both facts. That is why the constant, sum and multiplier rules work.",
  },
  'lesson-22': {
    title: "A reciprocal is a power too",
    rows: [
      ["Rewrite the division", "y=1/u=u^{-1}"],
      ["Slope in u", "\\frac{dy}{du}=-u^{-2}"],
      ["Include the inside change", "\\frac{dy}{dx}=-\\frac{u'(x)}{u^2}"],
    ],
    conclusion: "With u equal to twice x, at $x = 1$ the slope is $-2/4$. The minus sign makes sense. Increasing a positive denominator reduces the share. We will use this when turning scores into probabilities.",
  },
  'lesson-23': {
    title: "Why sum thin strips?",
    rows: [
      ["Speed at time t", "v(t)=2t"],
      ["Distance in the first second", "\\int_0^1 2t\\,dt=[t^2]_0^1=1"],
      ["Distance in the next", "\\int_1^2 2t\\,dt=4-1=3"],
    ],
    conclusion: "Each narrow strip has height speed and width time. Their product measures distance when speed is positive. The brackets ask for the accumulated amount at the upper endpoint minus the amount already accumulated at the lower one.",
  },
  'lesson-24': {
    title: "When the slope is zero",
    rows: [
      ["At the bottom", "f(x)=x^2,\\quad f'(0)=0"],
      ["Look at the next derivative", "f''(0)=2"],
      ["Move a tenth", "f(0.1)-f(0)=0.01"],
    ],
    conclusion: "A straight-line forecast gives no change. Curvature supplies the missing amount, half the second derivative times the squared step. Negating the function flips this bottom into a peak.",
  },
  'lesson-25': {
    title: "Which quantity is allowed to move?",
    rows: [
      ["Two inputs to a loss", "L=(wx+b-y)^2"],
      ["Hold b fixed", "\\frac{\\partial L}{\\partial w}=2(wx+b-y)x"],
      ["Hold w fixed", "\\frac{\\partial L}{\\partial b}=2(wx+b-y)"],
    ],
    conclusion: "The curled symbol marks a partial derivative. Adding one to the bias moves every prediction by one. A weight change is multiplied by the input, so a row with zero input contributes no weight slope.",
  },
  'lesson-26': {
    title: "Why subtract a negative gradient?",
    rows: [
      ["Objective", "L=(w-4)^2"],
      ["Slope at one", "2(1-4)=-6"],
      ["Step of size one tenth", "w=1-0.1(-6)=1.6"],
    ],
    conclusion: "The negative slope means a small move to the right lowers the loss. Squared distance drops from 9 to 5.76. The gradient describes the current location, so recalculate it after moving.",
  },
  'lesson-27': {
    title: "A flat point can hide a downhill direction",
    rows: [
      ["Surface", "f(x,y)=x^2-y^2"],
      ["Move along x", "f(1,0)=1"],
      ["Move along y", "f(0,1)=-1"],
    ],
    conclusion: "Both slopes vanish at the origin. Nearby points on one axis are higher and those on the other are lower. This is a saddle. A zero gradient alone cannot certify a minimum.",
  },
  'lesson-28': {
    title: "From counts to a probability",
    rows: [
      ["Count the outcomes", "[0,0,1,1,1]"],
      ["Share of ones", "P(X=1)=3/5=0.6"],
      ["Convert to a percentage", "0.6\\times100=60\\%"],
    ],
    conclusion: "The denominator defines the group we are talking about. The fraction describes this group exactly. Using it as a forecast assumes the next cases resemble these five.",
  },
  'lesson-29': {
    title: "Which variance are we measuring?",
    after: 16,
    rows: [
      ["Measurements and mean", "[2,6]\\quad \\bar x=4"],
      ["Total squared gaps", "(2-4)^2+(6-4)^2=8"],
      ["Describe this whole list", "8/2=4"],
      ["Estimate from a sample", "8/(2-1)=8"],
    ],
    conclusion: "A population is the full group we want to describe. A sample is a subset we observe. If these two readings are independent draws from a larger population with unknown mean, we estimated the centre from them. Once we know one gap the other is fixed. That lost freedom explains the second divisor.",
  },
  'lesson-30': {
    title: "Why integrate around a circle?",
    after: 11,
    rows: [
      ["Multiply the two heights", "e^{-x^2/2}e^{-y^2/2}=e^{-(x^2+y^2)/2}"],
      ["A right triangle gives the radius", "r^2=x^2+y^2"],
      ["Area gained by widening a disk", "\\pi(r+h)^2-\\pi r^2=2\\pi rh+\\pi h^2"],
    ],
    conclusion: "All points at radius r share one height. For a very thin ring the squared width contributes negligibly. Multiply that common height by circumference times width and add the rings. The symbol dr represents the shrinking width.",
  },
  'lesson-31': {
    title: "Why correlation forgets units",
    rows: [
      ["Scale the second feature", "Y'=10Y"],
      ["Covariance grows tenfold", "\\mathrm{cov}(X,Y')=10\\,\\mathrm{cov}(X,Y)"],
      ["So does the divisor", "\\sigma_X\\sigma_{Y'}=10\\sigma_X\\sigma_Y"],
    ],
    conclusion: "The tens cancel in the ratio. A negative multiplier reverses the covariance but the spread remains positive, so only the sign flips. A constant column gives zero spread and an undefined correlation.",
  },
  'lesson-32': {
    title: "Which group belongs underneath?",
    rows: [
      ["Among a hundred cases", "10\\text{ positive},\\quad90\\text{ negative}"],
      ["Alerts from each group", "8+9=17"],
      ["Given a positive, chance of alert", "8/10=0.8"],
      ["Given an alert, chance of positive", "8/17\\approx0.47"],
    ],
    conclusion: "Both questions use the same eight cases. The word “given” restricts the denominator. A rare condition can account for fewer than half of all alerts even when most positive cases trigger one.",
  },
  'lesson-33': {
    title: "Expectation is a weighted average",
    rows: [
      ["Payoffs and shares", "(6,0.25),\\quad(-2,0.75)"],
      ["Weight each payoff", "6(0.25)+(-2)(0.75)=0"],
    ],
    conclusion: "A single round never pays zero. Over many independent rounds the total per round tends towards zero because three small losses balance one larger win on average.",
  },
  'lesson-34': {
    title: "Switch between odds and probabilities",
    rows: [
      ["Probability of the event", "p=0.75"],
      ["Compare success to failure", "\\frac{p}{1-p}=\\frac{0.75}{0.25}=3"],
      ["Take a natural logarithm", "\\ln 3\\approx1.099"],
    ],
    conclusion: "Odds of three mean three successes per failure. Interchanging success and failure gives reciprocal odds. A logarithm turns that reciprocal into a sign change.",
  },
  'lesson-35': {
    title: "Count the sequences before multiplying",
    rows: [
      ["Exactly two heads", "HHT,\\ HTH,\\ THH"],
      ["Probability of one sequence", "p^2(1-p)"],
      ["Any of those three", "3p^2(1-p)"],
    ],
    conclusion: "For independent tosses multiply along each sequence. These sequences cannot occur together so we add across them. If the order itself was observed, use just the one sequence in the likelihood.",
  },
  'lesson-36': {
    title: "Where 1.96 comes from",
    rows: [
      ["Area left of 1.96", "\\Phi(1.96)\\approx0.975"],
      ["Area between the two cutoffs", "0.975-0.025=0.95"],
      ["Both tails beyond two", "2(1-0.97725)=0.0455"],
    ],
    conclusion: "A standard normal table lists the accumulated area Φ to the left of each z-score. Look up row 1.9 and column 0.06 for 1.96. Symmetry gives equal tails. The two-sided tail at 2 rounds to about 0.046.",
  },
  'lesson-37': {
    title: "How many yes-or-no decisions?",
    rows: [
      ["Eight equal choices", "8\\to4\\to2\\to1"],
      ["Halvings needed", "\\log_2 8=3"],
      ["Information in one outcome", "-\\log_2(1/8)=3"],
    ],
    conclusion: "A bit measures one fair binary choice. Here every result needs three, so their average also equals three. Unequal probabilities let frequent outcomes carry less surprise.",
  },
  'lesson-38': {
    title: "The price of using the wrong forecast",
    rows: [
      ["True shares", "(0.5,0.5)"],
      ["Forecast shares", "(0.8,0.2)"],
      ["Average log cost in bits", "-\\frac12\\log_2(0.8\\times0.2)\\approx1.322"],
      ["Excess over the true entropy", "1.322-1=0.322"],
    ],
    conclusion: "The true distribution supplies the weights in the average. The model supplies the probabilities inside the logs. Swapping these roles generally gives a different divergence.",
  },
  'lesson-39': {
    title: "Two fair bits that always agree",
    rows: [
      ["Chance of two ones together", "P(1,1)=1/2"],
      ["If the bits were independent", "(1/2)(1/2)=1/4"],
      ["Extra information", "\\log_2\\frac{1/2}{1/4}=1"],
    ],
    conclusion: "The same calculation holds for two zeros. Both observed pairs contribute one bit per occurrence. Learning either bit removes all uncertainty about the other.",
  },
  'lesson-40': {
    title: "Where the negative slope comes from",
    after: 5,
    rows: [
      ["Name the sum at unit temperature", "S=\\sum_k e^{s_k}"],
      ["Probability as a product", "p_i=e^{s_i}S^{-1}"],
      ["For a different score j", "\\partial p_i/\\partial s_j=-e^{s_i}S^{-2}e^{s_j}"],
      ["Group the two shares", "-\\frac{e^{s_i}}S\\frac{e^{s_j}}S=-p_i p_j"],
    ],
    conclusion: "A logit is a raw class score before softmax. Raising a competitor’s logit only grows the denominator of our share. For our own score the numerator also grows, contributing an extra copy of our probability.",
  },
  'lesson-41': {
    title: "A future row must stay outside the fit",
    rows: [
      ["Training values", "[10,14]\\quad\\mu=12,\\ \\sigma=2"],
      ["Scale the held-out value", "z=(16-12)/2=2"],
      ["If we had included it", "\\mu_{\\rm leaked}=(10+14+16)/3"],
    ],
    conclusion: "Even without a target, the future row could change every training input. Keep the fitted scale. We will use these same rows again when we update a model.",
  },
  'lesson-42': {
    title: "Carry the scaled rows into regression",
    rows: [
      ["Scaled inputs and targets", "(-1,3),\\quad(1,7)"],
      ["Start both settings at zero", "\\hat y=wz+b=0"],
      ["Prediction minus target", "e=[-3,-7]"],
      ["Mean of the squares", "L=(9+49)/2=29"],
    ],
    conclusion: "The constant model that always predicts the training mean 5 already scores 4. Training must improve on a sensible baseline to be useful. Keep these same two errors for the update in lesson 46.",
  },
  'lesson-43': {
    title: "Why the sigmoid slope contains two factors",
    rows: [
      ["Name the denominator", "u=1+e^{-s},\\quad p=1/u"],
      ["Differentiate the reciprocal", "\\frac{dp}{ds}=\\frac{e^{-s}}{u^2}"],
      ["Separate the two shares", "\\frac1u\\frac{u-1}u=p(1-p)"],
      ["For a positive label", "\\frac{d(-\\ln p)}{ds}=-\\frac{p(1-p)}p=p-1"],
    ],
    conclusion: "Higher scores help the positive class. Near probability one, little correction remains. A weight affects the score through its input, so multiply this last slope by the input.",
  },
  'lesson-44': {
    title: "Separate two sources of error",
    rows: [
      ["Two fitted predictions", "[2,6]\\quad\\text{truth}=5"],
      ["Mean prediction and squared bias", "\\bar y=4,\\quad(4-5)^2=1"],
      ["Variance around that mean", "(4+4)/2=4"],
      ["Average error against truth", "(9+1)/2=5=1+4"],
    ],
    conclusion: "One part measures a systematic miss and the other measures how much the fitted answers disagree. Randomness in the target would add another term.",
  },
  'lesson-45': {
    title: "The half changes the numerical slope",
    rows: [
      ["Take one weight", "w=-2,\\quad\\lambda=0.5"],
      ["Penalty without a half", "\\lambda w^2\\to2\\lambda w=-2"],
      ["Penalty with a half", "\\lambda w^2/2\\to\\lambda w=-1"],
    ],
    conclusion: "The arrow here means take the derivative. Subtracting either negative slope moves this weight towards zero. Always read the coefficient of the square before comparing two regularisation settings.",
  },
  'lesson-46': {
    title: "One update on the rows from lesson 42",
    rows: [
      ["Each error times its input", "g_w=(-3)(-1)+(-7)(1)=-4"],
      ["Each error times one", "g_b=-3-7=-10"],
      ["Rate one quarter, starting at zero", "(w,b)=(1,2.5)"],
      ["Predictions after one step", "(1.5,3.5)"],
      ["Average the squared misses", "(1.5^2+3.5^2)/2=7.25"],
      ["Next slopes from the new errors", "[1.5-3.5,-1.5-3.5]=[-2,-5]"],
      ["Apply the same rate", "[1,2.5]-0.25[-2,-5]=[1.5,3.75]"],
      ["Predict for a scaled input of two", "1.5(2)+3.75=6.75"],
    ],
    conclusion: "The 2 from differentiating the square cancels division by two rows. Repeating once gives weight 1.5 and bias 3.75. The untouched input 16 has scaled value 2, so its prediction is 6.75. Against target 9 the error magnitude is 2.25. The baseline predicts 5 and misses by 4.",
  },
  'lesson-47': {
    title: "Why a batch average is different from two steps",
    rows: [
      ["Two losses", "(w-2)^2,\\quad(w-4)^2"],
      ["At zero the slopes are", "-4,\\quad-8"],
      ["One averaged step at rate 0.1", "0-0.1(-6)=0.6"],
      ["Two separate steps", "0\\to0.4\\to1.12"],
    ],
    conclusion: "After the first separate step the second slope is twice the gap from 0.4 to 4, giving $-7.2$. A batch evaluates both slopes at the same settings. The separate route also takes twice as many steps.",
  },
  'lesson-48': {
    title: "What happens if there are no alerts?",
    rows: [
      ["Ten real positives, none detected", "\\mathrm{recall}=0/10=0"],
      ["No predicted positives", "\\mathrm{precision}=0/0"],
    ],
    conclusion: "There is no fraction of correct alerts to estimate. Some software reports zero by convention. Show the alert count and state that choice before comparing models.",
  },
  'lesson-49': {
    title: "How much variance survives compression?",
    rows: [
      ["Variance along three principal axes", "6,\\ 3,\\ 1"],
      ["Keep the first two", "\\frac{6+3}{6+3+1}=0.9"],
    ],
    conclusion: "The eigenvalues measure variance along unit directions. Keeping $90\\%$ of variance says nothing by itself about retaining $90\\%$ of the information needed to predict a particular target.",
  },
  'lesson-50': {
    title: "How one setting changes a vote",
    rows: [
      ["Labels from nearest to farthest", "A,\\ B,\\ B,\\ A,\\ A"],
      ["Nearest three", "B\\quad(2/3)"],
      ["Nearest five", "A\\quad(3/5)"],
    ],
    conclusion: "Using a larger neighbourhood smooths local changes but can include points from another region. Choose the neighbour count on validation examples before the final test.",
  },
  'lesson-51': {
    title: "A threshold inside the neuron",
    rows: [
      ["Input, weights and bias", "x=[2,1],\\ w=[1,-3],\\ b=0"],
      ["Weighted sum", "2(1)+1(-3)=-1"],
      ["Keep only a positive score", "\\max(0,-1)=0"],
    ],
    conclusion: "Raise the first input to four and the output becomes one. A straight line cannot be flat on one side and increase on the other. The bend lets later layers combine different regimes.",
  },
  'lesson-52': {
    title: "Why a category number is an address",
    rows: [
      ["A row for each of three tokens", "E=\\begin{bmatrix}2&1\\\\4&0\\\\1&3\\end{bmatrix}"],
      ["Select the second row", "[0,1,0]E=[4,0]"],
    ],
    conclusion: "The one in the selector keeps just one row. A lookup retrieves exactly that row. The token number identifies which values to use and carries no numerical distance on its own.",
  },
  'lesson-53': {
    title: "Which dimensions determine the parameter count?",
    rows: [
      ["Examples by features", "X:\\ 4\\times3"],
      ["Features by neurons", "W:\\ 3\\times2"],
      ["One output per example and neuron", "XW:\\ 4\\times2"],
      ["Weights and biases", "3(2)+2=8"],
    ],
    conclusion: "Doubling the batch doubles the output rows while all eight learned settings are reused. The same shape rule applies to each position of a sequence.",
  },
  'lesson-54': {
    title: "Back through the exact batch from lesson 53",
    rows: [
      ["Before and after ReLU", "\\begin{bmatrix}-1&7\\\\5&13\\end{bmatrix}\\to\\begin{bmatrix}0&7\\\\5&13\\end{bmatrix}"],
      ["Use the sum of outputs as loss", "L=0+7+5+13=25"],
      ["Slopes through the four scores", "G=\\begin{bmatrix}0&1\\\\1&1\\end{bmatrix}"],
      ["First weight across both rows", "1(0)+3(1)=3"],
      ["All weights together", "X^TG=\\begin{bmatrix}3&4\\\\4&6\\end{bmatrix}"],
      ["Biases use column sums", "[0+1,1+1]=[1,2]"],
    ],
    conclusion: "We used a sum to isolate the layer. Each output contributes slope one. The negative score stays below zero under a tiny change, so that path returns zero. Turning each feature column into a row lets one matrix product add all the contributions. Automatic differentiation records operations and applies these local rules in reverse.",
  },
  'lesson-55': {
    title: "How a gradient fades",
    rows: [
      ["Three local slopes", "0.5,\\ 0.5,\\ 0.5"],
      ["Start with slope one", "1(0.5)^3=0.125"],
      ["Ten such layers", "(0.5)^{10}\\approx0.00098"],
    ],
    conclusion: "Each step transmits half of what reached it. Replacing every half by two would instead give 1024 after ten steps. The product along the path controls what earlier layers can learn.",
  },
  'lesson-56': {
    title: "Why amplify a surviving unit?",
    rows: [
      ["Original value and chance kept", "a=4,\\quad p=0.5"],
      ["During training if kept", "a/p=8"],
      ["Average across both outcomes", "0.5(8)+0.5(0)=4"],
    ],
    conclusion: "The scaling preserves the expected input to the next linear operation. At inference we use the original four directly. A single training pass can still be quite different.",
  },
  'lesson-57': {
    title: "Which entry measures interaction?",
    rows: [
      ["Loss", "L=x^2+3xy"],
      ["First change x", "L_x=2x+3y"],
      ["Now vary y in that slope", "L_{xy}=3"],
    ],
    conclusion: "Adding one unit to y makes the slope in x three units larger. A mixed second derivative measures dependence between sensitivities.",
  },
  'lesson-58': {
    title: "Why square the discarded sizes?",
    rows: [
      ["Two perpendicular components", "4,\\quad3"],
      ["Total squared size", "4^2+3^2=25"],
      ["Keep only the first", "25-4^2=9"],
    ],
    conclusion: "In a singular value decomposition the components are perpendicular in matrix space. Their squared entries add like squared lengths. The remaining error has length three and squared length nine.",
  },
  'lesson-59': {
    title: "Why divide initial variance by input count?",
    rows: [
      ["Independent centred contributions", "100\\times0.02=2"],
      ["Symmetric scores through ReLU", "\\mathbb E[\\max(0,Z)^2]=2/2=1"],
    ],
    conclusion: "Assume unit input second moments and independent zero-mean weights. Symmetry splits squared size evenly across the two signs. Starting with weight variance two divided by input count offsets that loss on average.",
  },
  'lesson-60': {
    title: "Two features with no spread",
    rows: [
      ["Subtract the feature mean", "[4,4]-[4,4]=[0,0]"],
      ["Protect against zero division", "\\frac{0}{\\sqrt{0+\\epsilon}}=0"],
      ["Apply learned scale and offset", "3(0)+2=2"],
    ],
    conclusion: "Epsilon is a tiny positive number. It makes this division safe. The learned offset can still give a nonzero result. Layer normalisation uses features within a row, so another row cannot change this mean.",
  },
  'lesson-61': {
    title: "How long does one gradient matter?",
    rows: [
      ["Retention and incoming share", "\\beta=0.8,\\quad1-\\beta=0.2"],
      ["First gradient five, starting at zero", "0.8(0)+0.2(5)=1"],
      ["Two more zero gradients", "1\\to0.8\\to0.64"],
    ],
    conclusion: "Only $80\\%$ of the previous average survives each step. A large retention smooths short fluctuations and delays responses to a genuine change.",
  },
  'lesson-62': {
    title: "Why correct the first average?",
    rows: [
      ["First gradient and retention", "g=5,\\quad\\beta=0.9"],
      ["Starting from zero", "m_1=0.9(0)+0.1(5)=0.5"],
      ["Remove the missing initial weight", "\\hat m_1=\\frac{0.5}{1-0.9}=5"],
    ],
    conclusion: "Only one tenth of the weight came from data. The rest came from the artificial zero. After t steps the data carry weight one minus retention raised to t.",
  },
  'lesson-63': {
    title: "Clip a vector without turning it",
    rows: [
      ["Gradient and length", "g=[6,8],\\quad\\lVert g\\rVert=10"],
      ["Allow length five", "c=\\min(1,5/10)=0.5"],
      ["Apply one multiplier", "cg=[3,4]"],
    ],
    conclusion: "Both coordinates shrink in the same proportion. Capping each coordinate at five instead would give a new direction and still exceed the length limit.",
  },
  'lesson-64': {
    title: "Min–max scaling outside the training range",
    rows: [
      ["Training limits", "a=4,\\quad b=12"],
      ["Place eight between them", "\\frac{8-a}{b-a}=\\frac48=0.5"],
      ["A later value below the minimum", "\\frac{2-4}{12-4}=-0.25"],
    ],
    conclusion: "Subtracting the minimum makes it zero. Dividing by the range makes the maximum one. A z-score instead measures distance from the mean in standard deviations. Either method needs a separate rule for constant features.",
  },
  'lesson-65': {
    title: "Different assumptions fit the same observations",
    rows: [
      ["Two observed pairs", "(0,0),\\ (1,1)"],
      ["Both rules fit", "f(x)=x,\\quad g(x)=x^2"],
      ["Outside those observations", "f(2)=2,\\quad g(2)=4"],
    ],
    conclusion: "Preferring a line commits us to a particular continuation of the data. That preference is an inductive bias. It can help with limited data or hurt if the underlying pattern bends.",
  },
  'lesson-66': {
    title: "Build a tree with one question",
    rows: [
      ["Inputs in order and their labels", "1,2,3,4\\quad A,A,B,B"],
      ["Parent disagreement", "1-(1/2)^2-(1/2)^2=0.5"],
      ["Right child after splitting off one A", "1-(1/3)^2-(2/3)^2=4/9"],
      ["Split after one, weighted impurity", "\\frac14(0)+\\frac34\\frac49=\\frac13"],
      ["Split after two, both sides pure", "\\frac24(0)+\\frac24(0)=0"],
    ],
    conclusion: "The second split removes more impurity. Use the midpoint 2.5 as the threshold. An input of 2.2 goes left to the leaf containing two A labels, so the tree predicts A. Other features and cutoffs can compete by this same rule.",
  },
  'lesson-67': {
    after: 6,
    title: "Let the next tree correct a miss",
    rows: [
      ["Current predictions", "[3,3,3]"],
      ["Targets minus predictions", "[2,4,9]-[3,3,3]=[-1,1,6]"],
      ["Fit the first two together", "[0,0,6]"],
      ["Apply a quarter of the correction", "[3,3,4.5]"],
    ],
    conclusion: "For squared loss the mean residual is the best constant correction in each leaf. The first two misses cancel. A new split could separate them on a later round.",
  },
  'lesson-68': {
    title: "How the margin gets its width",
    rows: [
      ["Decision score", "s=2x-4"],
      ["Boundary at zero", "x=2"],
      ["Solve for scores −1 and +1", "x=1.5,\\quad x=2.5"],
      ["Width", "2.5-1.5=1"],
    ],
    conclusion: "Doubling the entire score leaves its zero in place and halves the distance between these two score levels. Margin methods constrain the labelled scores while preferring shorter weight vectors.",
  },
  'lesson-69': {
    after: 7,
    title: "Does a neighbourhood include its centre?",
    rows: [
      ["Points and radius", "[0,1,2,9],\\quad r=1"],
      ["Within reach of one", "[0,1,2]"],
      ["Within reach of nine", "[9]"],
    ],
    conclusion: "Counting each centre itself, only the point at 1 has three points within reach. It is a core point for minimum count three. Zero and two touch that core. Nine lies outside and is marked as noise.",
  },
  'lesson-70': {
    title: "Can a small probability justify action?",
    rows: [
      ["Reliable predicted probability", "p=0.15"],
      ["False alarm cost one", "1(1-p)=0.85"],
      ["Missed positive cost nine", "9p=1.35"],
    ],
    conclusion: "Acting costs less on average. The costs tie at probability 0.1. If costs or calibration change, revisit the decision using validation data. Reusing the test set to choose a better cutoff would bias the final estimate.",
  },
  'lesson-71': {
    title: "Where can a filter start?",
    rows: [
      ["Add one zero at each end", "[0,2,4,6,8,0]"],
      ["Width three, stride two", "[0,2,4]\\quad[4,6,8]"],
      ["Apply weights [1, 0, −1]", "0-4=-4,\\quad4-8=-4"],
    ],
    conclusion: "Padding supplies the extra positions. Stride is the distance between starts. Another step leaves only two entries, too few for the filter. A partial window does not count here.",
  },
  'lesson-72': {
    title: "How far can the second layer see?",
    rows: [
      ["First two windows", "[1,2,3],\\quad[3,4,5]"],
      ["Combine their positions", "\\{1,2,3,4,5\\}"],
      ["Count the shared position once", "3+3-1=5"],
    ],
    conclusion: "One later output depends on five original positions even though each first filter saw only three. This span is its receptive field.",
  },
  'lesson-73': {
    title: "Trace a memory that keeps half",
    rows: [
      ["Update", "h_t=0.5h_{t-1}+x_t"],
      ["One impulse, then silence", "x=[4,0,0],\\quad h_0=0"],
      ["States", "4\\to2\\to1"],
    ],
    conclusion: "The first input still affects the last state. Its influence was multiplied twice by one half. The same chain of multiplications affects the gradient travelling back.",
  },
  'lesson-74': {
    title: "Read a memory update as two contributions",
    rows: [
      ["Keep some of the old value", "0.75(8)=6"],
      ["Write part of a new candidate", "0.5(-1)=-0.5"],
      ["Next memory", "6-0.5=5.5"],
    ],
    conclusion: "The forget gate decides how much to keep. The input gate controls how much to write. They are independent here, so their weights need not add to one.",
  },
  'lesson-75': {
    title: "Which side does the update gate favour?",
    rows: [
      ["Old state and candidate", "h=0.4,\\quad c=0.8"],
      ["Use z as the new share", "z=0.25"],
      ["Blend the two", "(1-z)h+zc=0.3+0.2=0.5"],
    ],
    conclusion: "With this convention a zero gate leaves the old state unchanged. Some descriptions assign the gate to the old state instead. Check the endpoints before interpreting the number.",
  },
  'lesson-76': {
    title: "Why a skip connection changes training",
    rows: [
      ["Output", "y=x+F(x)"],
      ["Slope through both paths", "\\frac{dy}{dx}=1+F'(x)"],
      ["A nearly flat learned path", "1+0.02=1.02"],
    ],
    conclusion: "The direct route carries a change even when the learned path barely responds. The two paths can also cancel if the learned slope is near negative one.",
  },
  'lesson-77': {
    title: "Probability of a complete reply",
    rows: [
      ["First token", "P(A)=0.8"],
      ["Next token after A", "P(B\\mid A)=0.5"],
      ["Stop after both", "P(\\mathrm{end}\\mid A,B)=0.25"],
      ["Whole reply", "0.8(0.5)(0.25)=0.1"],
    ],
    conclusion: "Each probability assumes the preceding tokens are already present. Omitting the stop event would include every longer reply starting with A and B.",
  },
  'lesson-78': {
    title: "Does another neighbour change the scale?",
    rows: [
      ["Two incoming features", "[1,5]"],
      ["Sum or average", "1+5=6,\\quad6/2=3"],
      ["Duplicate both neighbours", "12/4=3"],
    ],
    conclusion: "The sum doubles while the mean is unchanged. A sum can encode how many neighbours contributed. The mean makes the scale more comparable across nodes with different degrees.",
  },
  'lesson-79': {
    after: 6,
    title: "What a shorter sequence costs",
    rows: [
      ["Before one merge", "[a,b,a,b,c]"],
      ["Replace each ab by a new token", "[ab,ab,c]"],
      ["Fraction of positions removed", "\\frac{5-3}{5}=0.4"],
    ],
    conclusion: "The text can be recovered exactly. Sequence length fell by $40\\%$, but the vocabulary grew by one. A learned embedding table must store a row for the new token.",
  },
  'lesson-80': {
    title: "Why rotate both vectors?",
    rows: [
      ["Before rotation", "[1,0]\\cdot[0,1]=0"],
      ["Rotate each a quarter turn", "[0,1]\\cdot[-1,0]=0"],
      ["Rotate only the first", "[0,1]\\cdot[0,1]=1"],
    ],
    conclusion: "A common rotation preserves alignment. Using a different rotation at each position therefore lets a dot product respond to relative separation.",
  },
  'lesson-81': {
    title: "What determines where attention goes?",
    rows: [
      ["One query", "q=[1,2]"],
      ["Two keys", "k_1=[2,0],\\quad k_2=[0,2]"],
      ["Compatibility scores", "q\\cdot k_1=2,\\quad q\\cdot k_2=4"],
    ],
    conclusion: "The second key matches better. Changing the values alone would leave both scores unchanged but alter the information returned. That distinction motivates separate key and value projections.",
  },
  'lesson-82': {
    title: "From a score difference to a mixture",
    rows: [
      ["Scores after scaling", "[0,\\ln3]"],
      ["Exponentiate", "[1,3]"],
      ["Divide by their sum", "[1/4,3/4]"],
      ["Mix values four and eight", "0.25(4)+0.75(8)=7"],
    ],
    conclusion: "A larger score gives a larger share. Because the shares add to one and neither is negative, this scalar mixture stays between four and eight.",
  },
  'lesson-83': {
    title: "The same values at two positions",
    rows: [
      ["Unmasked scores", "[0,0]"],
      ["First position hides the future", "[0,-\\infty]\\to[1,0]"],
      ["Second position sees both", "[0,0]\\to[0.5,0.5]"],
      ["Outputs using four and eight", "[4,6]"],
    ],
    conclusion: "Mask before normalising. If we simply erased half of an already normalised pair at the first position, four would contribute only two. The remaining shares need to sum to one.",
  },
  'lesson-84': {
    title: "Two heads can favour different tokens",
    rows: [
      ["First mixture", "0.9(2)+0.1(8)=2.6"],
      ["Second mixture", "0.2(2)+0.8(8)=6.8"],
      ["Join before projecting", "[2.6,6.8]\\begin{bmatrix}1\\\\-1\\end{bmatrix}=-4.2"],
    ],
    conclusion: "Keeping separate answers lets the output projection learn a difference. Averaging the heads immediately would lose that comparison.",
  },
  'lesson-85': {
    title: "What crosses positions in a block?",
    rows: [
      ["Two positions, one feature each", "[2,6]"],
      ["Attention returns a shared mean", "[4,4]"],
      ["Add each original input", "[6,10]"],
      ["Local change of half the value", "[6,10]+[3,5]=[9,15]"],
    ],
    conclusion: "This stripped-down block omits normalisation. Attention moved information between positions. The same feed-forward rule then acted separately at each position. Those roles remain distinct in a wider model.",
  },
  'lesson-86': {
    title: "What makes cross-attention rectangular?",
    rows: [
      ["Source tokens encoded", "4"],
      ["Target positions asking questions", "2"],
      ["Comparisons per head", "2\\times4=8"],
    ],
    conclusion: "A prefix is the portion read so far. The decoder can examine the whole known source while restricting its target context to the prefix. Each target position gets its own row of four source scores.",
  },
  'lesson-87': {
    title: "What changes when context doubles?",
    rows: [
      ["Scores at 100 positions", "100^2=10{,}000"],
      ["Scores at 200 positions", "200^2=40{,}000"],
      ["Stored keys of width eight", "100(8)\\to200(8)"],
    ],
    conclusion: "Every new query can compare with every key. A full score matrix grows quadratically. Storing one key per position grows linearly for fixed width. A byte is eight binary digits and measures how much storage each entry needs.",
  },
  'lesson-88': {
    title: "A generator assigns probability to a sequence",
    rows: [
      ["Two ways to start", "P(A)=0.6,\\quad P(B)=0.4"],
      ["Continue after A", "P(B\\mid A)=0.5"],
      ["Probability of AB", "0.6(0.5)=0.3"],
    ],
    conclusion: "Changing what follows B cannot change the probability of AB. Each factor asks what is likely given the exact prefix reached so far.",
  },
  'lesson-89': {
    title: "What gets lost in one number?",
    rows: [
      ["Compress by averaging", "[2,8]\\to5"],
      ["Decode by repeating", "5\\to[5,5]"],
      ["Mean squared reconstruction error", "(3^2+(-3)^2)/2=9"],
    ],
    conclusion: "The pair $[4,6]$ would have exactly the same code. No decoder seeing just that mean can recover both pairs perfectly. Learning an encoder means choosing which distinctions to preserve.",
  },
  'lesson-90': {
    title: "Why the objective is a lower bound",
    after: 8,
    rows: [
      ["Bayes’ rule for a hidden code", "p(z\\mid x)=p(x,z)/p(x)"],
      ["Average the log ratio under q", "D=\\mathbb E_q[\\ln q(z\\mid x)-\\ln p(z\\mid x)]"],
      ["Substitute and collect terms", "D=\\ln p(x)-\\mathbb E_q[\\ln p(x,z)-\\ln q(z\\mid x)]"],
      ["Use the joint probability", "p(x,z)=p(x\\mid z)p(z)"],
      ["What remains below log evidence", "\\mathbb E_q[\\ln p(x\\mid z)]-D_{\\rm KL}(q\\Vert p(z))"],
    ],
    conclusion: "The posterior is the distribution of codes after observing x. The encoder q approximates it. D measures the divergence from q to that posterior. It cannot be negative, so subtracting D gives a lower bound. The last line expands that bound into expected reconstruction quality minus the cost of departing from the prior.",
  },
  'lesson-91': {
    title: "Which direction helps the generator?",
    rows: [
      ["Discriminator gives a low probability", "-\\ln(0.2)\\approx1.609"],
      ["A more convincing output", "-\\ln(0.8)\\approx0.223"],
    ],
    conclusion: "In this non-saturating loss the generator benefits when the discriminator thinks its samples are real. During that step keep the discriminator’s weights fixed but pass its input slopes back to the generator.",
  },
  'lesson-92': {
    title: "Noise power and signal amplitude",
    rows: [
      ["New noise fraction per step", "\\beta=0.2"],
      ["Keep this fraction each time", "1-\\beta=0.8"],
      ["After two steps", "a=0.8^2=0.64"],
      ["Multiplier on the original signal", "\\sqrt a=0.8"],
    ],
    conclusion: "The cumulative fraction describes a contribution to variance. Multiplying a variable by 0.8 multiplies its variance by 0.64. Mixing these two meanings changes how much signal survives.",
  },
  'lesson-93': {
    title: "Undo one known noise mixture",
    rows: [
      ["Forward mixture", "x_t=0.8(3)+0.6(-1)=1.8"],
      ["Subtract the estimated noise", "1.8-0.6(-1)=2.4"],
      ["Divide out the signal multiplier", "2.4/0.8=3"],
    ],
    conclusion: "This recovers the original only because the estimate was exact. At high noise the divisor is small, so a small noise error can become a large reconstruction error.",
  },
  'lesson-94': {
    title: "Why predict a velocity?",
    rows: [
      ["Straight path from two to eight", "x(t)=(1-t)2+t8"],
      ["Change per unit time", "v=8-2=6"],
      ["Take a quarter step", "2+0.25(6)=3.5"],
    ],
    conclusion: "During generation the endpoint is unknown. A learned velocity supplies a local direction from the current position and time. Re-evaluate after each step because a learned field can bend.",
  },
  'lesson-95': {
    title: "Turn a match into a learning signal",
    rows: [
      ["One true pair and one mismatch", "s=[\\ln 4,0]"],
      ["Exponentiate and normalise", "p=4/(4+1)=0.8"],
      ["Cost of the matching pair", "-\\ln(0.8)\\approx0.223"],
    ],
    conclusion: "Tying both scores gives probability one half and cost about 0.693. Raising every score equally cannot help because the common factor cancels. Training has to improve relative similarity.",
  },
  'lesson-96': {
    title: "Is waiting worth it?",
    rows: [
      ["Immediate reward", "3"],
      ["Reward two steps later", "8\\gamma^2"],
      ["At discount one half", "8(0.5)^2=2"],
      ["At discount nine tenths", "8(0.9)^2=6.48"],
    ],
    conclusion: "The same rewards lead to opposite choices. The discount sets how much future rewards contribute to the objective. A trajectory is one observed sequence of states, actions and rewards.",
  },
  'lesson-97': {
    title: "Break a long return into one step and the rest",
    rows: [
      ["Possible future values", "4,\\ 12"],
      ["Expected future value", "0.75(4)+0.25(12)=6"],
      ["Add reward two and discount once", "2+0.5(6)=5"],
    ],
    conclusion: "The future values already account for rewards after the next state. Discounting once moves their time reference back by one step. Counting those later rewards separately would double count them.",
  },
  'lesson-98': {
    title: "A terminal state changes the target",
    rows: [
      ["Current estimate", "Q=8"],
      ["No future reward after termination", "y=4+0=4"],
      ["Move halfway towards the target", "8+0.5(4-8)=6"],
    ],
    conclusion: "The prediction error supplies a direction and the rate controls how far to move. Termination means there is no next action whose value should be added.",
  },
  'lesson-99': {
    title: "Was the action better than expected?",
    after: 2,
    rows: [
      ["Return minus state baseline", "A=8-5=3"],
      ["Chosen action probability", "p=0.6"],
      ["Loss slope in the binary logit", "-A(1-p)=-1.2"],
    ],
    conclusion: "This sample estimates the advantage, the excess return relative to the usual outcome in this state. Subtracting a negative slope raises the chosen action’s score. If the return were below baseline, the update would reverse.",
  },
  'lesson-100': {
    title: "Why a clipped objective stops rewarding change",
    rows: [
      ["New versus old probability", "r=0.6/0.4=1.5"],
      ["Positive advantage three", "rA=4.5"],
      ["Upper ratio limit 1.2", "\\min(4.5,1.2(3))=3.6"],
    ],
    conclusion: "For this sample increasing the ratio further gives no extra credit. Clipping the objective does not guarantee that the actual probability stays inside the interval.",
  },
  'lesson-101': {
    title: "Reward can disagree with success",
    rows: [
      ["Points for each attempted action", "5(2)=10"],
      ["Cost of one failure", "10-3=7"],
      ["Alternative with one successful action", "1(2)=2"],
    ],
    conclusion: "A policy maximising this reward would prefer five attempts with one failure over a single clean success. Evaluate actual outcomes separately before trusting a reward curve.",
  },
  'lesson-102': {
    title: "Work from the final action back to the first",
    rows: [
      ["Rewards and discount", "[1,0,8],\\quad\\gamma=0.5"],
      ["Last return", "G_3=8"],
      ["One step back", "G_2=0+0.5(8)=4"],
      ["First return", "G_1=1+0.5(4)=3"],
    ],
    conclusion: "A positive return can be disappointing. If the first state normally returns five, the sampled advantage is negative two. Subtract the baseline for that same state.",
  },
  'lesson-103': {
    title: "Turn three tokens into two predictions",
    rows: [
      ["Prompt and reply", "[A,B]\\to[A]"],
      ["Training inputs", "[A,B]"],
      ["Targets one place later", "[B,A]"],
      ["Correct probabilities", "[0.25,0.5]"],
      ["Mean next-token loss", "\\frac{-\\ln0.25-\\ln0.5}{2}\\approx1.040"],
    ],
    conclusion: "At the first position the model sees A and predicts B. At the second it sees A and B and predicts the reply A. There is no future token in either input prefix. Keep these two rows for fine-tuning.",
  },
  'lesson-104': {
    title: "Return to the two predictions from Lesson 103",
    rows: [
      ["Probability of the continuation", "0.25(0.5)=0.125"],
      ["Typical probability per token", "\\sqrt{0.125}\\approx0.354"],
      ["Invert the typical probability", "1/\\sqrt{0.125}\\approx2.828"],
    ],
    conclusion: "Why did perplexity fall from four to about 2.83? One probability stayed at a half. The other doubled from an eighth to a quarter, so the area doubled. The side of the square grew by a factor of $\\sqrt{2}$. Its reciprocal shrinks by the same factor, so $4/\\sqrt{2}\\approx2.83$. This comparison assumes the same tokenisation.",
  },
  'lesson-105': {
    title: "Only the reply should contribute directly",
    rows: [
      ["Targets from lesson 103", "[B,A]"],
      ["Context allowed at each position", "[A],\\ [A,B]"],
      ["Loss weights on the two targets", "[0,1]"],
      ["Average over the one selected token", "\\frac{0(1.386)+1(0.693)}{0+1}=0.693"],
    ],
    conclusion: "B belongs to the prompt. We ignore the loss for predicting it while retaining B as context for the reply. An attention mask controls visibility. A loss mask decides which mistakes count. A batch with zero selected targets needs to be skipped or repaired.",
  },
  'lesson-106': {
    title: "How a narrow update saves parameters",
    rows: [
      ["Frozen projection", "8\\times6=48"],
      ["Two factors of rank two", "8(2)+2(6)=28"],
      ["Shape of their product", "(8\\times2)(2\\times6)=8\\times6"],
    ],
    conclusion: "The update fits the original matrix but its columns come from at most two independent directions. We train 28 entries and still need the original 48 for the forward calculation.",
  },
  'lesson-107': {
    title: "Only the score difference matters",
    rows: [
      ["Two response scores", "[3,1]"],
      ["Preference probability", "\\frac{1}{1+e^{-(3-1)}}\\approx0.881"],
      ["Shift both scores by ten", "13-11=2"],
    ],
    conclusion: "Comparisons cannot determine a shared offset. A larger absolute reward after a scoring model changes may say little about how the ordering changed.",
  },
  'lesson-108': {
    title: "When better reward gives a worse objective",
    rows: [
      ["First policy, penalty weight two", "1.0-2(0.1)=0.8"],
      ["Second policy", "1.3-2(0.4)=0.5"],
    ],
    conclusion: "The second policy gains 0.3 reward but spends another 0.6 on divergence from the reference. The coefficient decides the trade-off between the two quantities.",
  },
  'lesson-109': {
    title: "Recover a preference from two ratios",
    rows: [
      ["Chosen reply, policy over reference", "0.4/0.2=2"],
      ["Rejected reply, same comparison", "0.2/0.4=0.5"],
      ["Subtract logs", "\\ln2-\\ln0.5=\\ln4"],
      ["At unit scale, apply sigmoid", "1/(1+1/4)=0.8"],
      ["Negative log loss", "-\\ln0.8\\approx0.223"],
    ],
    conclusion: "The reference gives each reply its own starting point. In the implied reward formula both replies share the same prompt-dependent normalising constant. Subtracting cancels that constant. The remaining gap measures how the preference changed relative to the reference.",
  },
  'lesson-110': {
    title: "Why sampling needs another division",
    rows: [
      ["Original probabilities", "[0.5,0.3,0.2]"],
      ["Keep only the first two", "0.5+0.3=0.8"],
      ["Rescale to a total of one", "[0.5/0.8,0.3/0.8]=[0.625,0.375]"],
    ],
    conclusion: "Filtering removes probability mass. Renormalising redistributes it among surviving tokens while preserving their odds relative to each other.",
  },
  'lesson-111': {
    title: "What gets saved after each token?",
    rows: [
      ["One key and value, width four", "2(4)=8"],
      ["Three layers, two heads each", "8(3)(2)=48"],
      ["Two bytes per number", "48(2)=96\\text{ bytes}"],
    ],
    conclusion: "For a single sequence each extra position adds 96 bytes in this example. The old keys and values are reusable because a causal position cannot change when future text arrives.",
  },
  'lesson-112': {
    title: "How many numbers fit in one byte?",
    rows: [
      ["Bits per byte", "8"],
      ["Four bits per weight", "8/4=2"],
      ["One hundred weights", "100(4)/8=50\\text{ bytes}"],
    ],
    conclusion: "Four bits allow sixteen different codes. Mapping them back to approximate weights needs scale information. Real storage also includes that information and sometimes padding.",
  },
  'lesson-113': {
    title: "What stays fixed at inference?",
    rows: [
      ["Stored rule", "\\hat y=3x+2"],
      ["First request", "x=1\\to5"],
      ["Second request", "x=4\\to14"],
    ],
    conclusion: "The activations change while the weight and bias stay fixed. A cache can also change between requests without a single training update. Check the input transformation as well as the stored parameters when reproducing a prediction.",
  },
  'lesson-114': {
    title: "Precision and recall answer different questions",
    rows: [
      ["Relevant IDs", "\\{1,3,8,9\\}"],
      ["First three results", "[1,2,3]"],
      ["Useful share of returned items", "2/3"],
      ["Share of all relevant items found", "2/4"],
    ],
    conclusion: "The first fraction describes how much irrelevant text reaches the next stage. The second measures how much relevant evidence never arrived.",
  },
  'lesson-115': {
    title: "Can the evidence fit?",
    rows: [
      ["Context limit", "800"],
      ["Instructions, question and reply budget", "150+50+200=400"],
      ["Room for complete 120-token passages", "\\lfloor400/120\\rfloor=3"],
    ],
    conclusion: "The floor symbol rounds down. Forty tokens remain after three passages. If a correct document was retrieved but the key sentence was cut off, inspect the actual text supplied to the generator.",
  },
  'lesson-116': {
    title: "Why every stage needs a check",
    rows: [
      ["Correct tool", "P(T)=0.9"],
      ["Correct arguments given that tool", "P(A\\mid T)=0.8"],
      ["Both correct", "P(T,A)=0.9(0.8)=0.72"],
    ],
    conclusion: "The second rate already assumes the first decision succeeded. Even a plausible plan needs permission checks, argument validation and verification of the returned result before the system claims success.",
  },
  'lesson-117': {
    title: "An image becomes a sequence",
    rows: [
      ["Image side and patch side", "32/8=4"],
      ["Four patches on each axis", "4^2=16"],
      ["Add eight text tokens", "16+8=24"],
      ["All position pairs", "24^2=576"],
    ],
    conclusion: "The patch projection must give each patch the width expected by the next layer. Sharing a numerical width allows joint processing. Learning from aligned examples gives the representations meaning.",
  },
  'lesson-118': {
    title: "Where do the 220 outcomes come from?",
    after: 4,
    rows: [
      ["Nine wins means three losses", "12-9=3"],
      ["Choose three loss positions in order", "12(11)(10)=1320"],
      ["Divide out their possible orders", "\\frac{1320}{3(2)(1)}=220"],
      ["All fair independent sequences", "2^{12}=4096"],
    ],
    conclusion: "For at least nine wins include two, one and zero losses as well. The counts are 66, 12 and 1. Every sequence has the same probability under this assumption. Repeated versions of one test question could violate independence.",
  },
  'lesson-119': {
    title: "Why the rough factor of six?",
    rows: [
      ["Dense weights and tokens", "N=200,\\quad D=40"],
      ["One multiply and add per use", "2ND=16{,}000"],
      ["Forward and two backward products", "6ND=48{,}000"],
    ],
    conclusion: "A dense layer needs one product for outputs, one for input gradients and one for weight gradients. This approximation ignores many costs, including attention between tokens and data movement.",
  },
  'lesson-120': {
    title: "Percentage points or relative change?",
    rows: [
      ["Old and new failure rates", "0.02\\to0.03"],
      ["Difference in percentage points", "3-2=1"],
      ["Relative increase", "\\frac{0.03-0.02}{0.02}=0.5"],
    ],
    conclusion: "Both one percentage point and a $50\\%$ increase describe the same change. Report the original counts too. Three failures among a hundred cases give much weaker evidence than three thousand among a hundred thousand.",
  },
  'lesson-121': {
    title: "How evidence moves prior odds",
    rows: [
      ["Prior odds of A over B", "0.2/0.8=1/4"],
      ["Observation four times likelier in A", "0.8/0.2=4"],
      ["Posterior odds", "(1/4)(4)=1"],
    ],
    conclusion: "A and B are now equally likely if these are the only possibilities. The observation offsets the prior preference. It cannot by itself prove A.",
  },
  'lesson-122': {
    title: "Two sources of prediction spread",
    rows: [
      ["Equally likely model means", "[4,8]\\quad\\bar y=6"],
      ["Spread between their means", "(4+4)/2=4"],
      ["Average noise variance", "(1+3)/2=2"],
      ["Total predictive variance", "4+2=6"],
    ],
    conclusion: "Agreement between models can reduce the first term without removing noise in the outcomes. These components depend on the assumed model and data.",
  },
  'lesson-123': {
    title: "What a hard label discards",
    rows: [
      ["Two teachers", "[0.6,0.4],\\quad[0.99,0.01]"],
      ["Both select the first class", "0.6>0.4,\\quad0.99>0.01"],
      ["Their odds differ", "1.5\\quad\\text{versus}\\quad99"],
    ],
    conclusion: "Distillation can preserve differences in confidence for a smaller student. Pruning instead removes selected weights or structures. A zero weight only saves computation when the implementation can skip it.",
  },
  'lesson-124': {
    title: "How a router combines two experts",
    rows: [
      ["Retained shares", "0.5,\\ 0.25"],
      ["Divide by the retained total", "[0.5,0.25]/0.75=[2/3,1/3]"],
      ["Expert outputs three and twelve", "3(2/3)+12(1/3)=6"],
    ],
    conclusion: "Only selected experts perform their full computation for this token. The other experts still occupy storage and can be chosen for other tokens.",
  },
  'lesson-125': {
    title: "How shared keys save memory",
    rows: [
      ["Query heads", "16"],
      ["One key and value head per group of four", "16/4=4"],
      ["Relative cache size", "4/16=0.25"],
    ],
    conclusion: "This saves three quarters of key and value storage at fixed width. Each query head still has its own queries, so the number of attention outputs need not fall.",
  },
  'lesson-126': {
    title: "How much of the first input survives?",
    rows: [
      ["Scalar update", "h_t=0.8h_{t-1}+2x_t"],
      ["Start at zero, input three", "h_1=6"],
      ["Two steps with no input", "h_3=6(0.8)^2=3.84"],
    ],
    conclusion: "Expanding the recurrence turns past inputs into a weighted sum. With fixed coefficients each additional delay adds another factor of 0.8. Input-dependent coefficients can change that retention over time.",
  },
  'lesson-127': {
    title: "Compare replies to their own group",
    rows: [
      ["Rewards for one prompt", "[1,3,5]"],
      ["Centre at the group mean", "[-2,0,2]"],
      ["Population spread", "\\sqrt{8/3}\\approx1.633"],
      ["Highest standardised reward", "2/1.633\\approx1.225"],
    ],
    conclusion: "Adding the same bonus to all replies leaves the centred rewards unchanged. If every reward ties, the group offers no ranking signal. A small positive divisor adjustment avoids division by zero.",
  },
  'lesson-128': {
    title: "Why averaging averages can fail",
    rows: [
      ["Two rows at mean one", "2(1)=2"],
      ["Six rows at mean five", "6(5)=30"],
      ["One vote per row", "\\frac{2+30}{2+6}=4"],
      ["One vote per worker", "(1+5)/2=3"],
    ],
    conclusion: "Recover each worker’s total before dividing by the full count. For token losses count valid tokens. Perform one update after combining gradients evaluated at the same weights.",
  },
  'lesson-129': {
    title: "Which information existed at forecast time?",
    rows: [
      ["Known observations", "[4,7,9]"],
      ["Last-value prediction", "9"],
      ["Actual next value", "12"],
      ["Absolute baseline error", "\\lvert12-9\\rvert=3"],
    ],
    conclusion: "At the next forecast origin the value twelve becomes history. Using it to scale the earlier inputs would give the model information unavailable at the time. Repeat the evaluation at several origins.",
  },
  'lesson-130': {
    title: "What does a difference estimate?",
    rows: [
      ["Randomly assigned treatment mean", "(6+10)/2=8"],
      ["Control mean", "(4+6)/2=5"],
      ["Estimated average effect", "8-5=3"],
    ],
    conclusion: "Random assignment makes the groups comparable on average over repeated experiments. Four observations still leave substantial uncertainty. Without assignment, a pre-existing group difference could explain the gap.",
  },
  'lesson-131': {
    title: "Train the reply from lesson 105",
    rows: [
      ["At B, use query one, keys and values −1 and 1", "\\mathrm{softmax}([-1,1])\\approx[0.1192,0.8808]"],
      ["Mix values and add the original one", "h=1-0.1192+0.8808=1.7616"],
      ["Two zero output weights, target A", "p-y=[-0.5,0.5]"],
      ["Multiply each slope by h", "g_W\\approx[-0.8808,0.8808]"],
      ["Subtract one tenth of each slope", "W'\\approx[0.08808,-0.08808]"],
      ["New scores", "hW'\\approx[0.155,-0.155]"],
      ["Share for the first token", "1/(1+e^{-0.31})\\approx0.577"],
      ["Cost of predicting A", "-\\ln(0.577)\\approx0.550"],
    ],
    conclusion: "The reply loss drops from 0.693 to about 0.550. Only the reply was scored, yet the first token helped form its input. This tiny example uses one head and a skip connection. The initially zero output weights block the first gradient to the earlier layer. Once they change, that path opens.",
  },
  'lesson-132': {
    title: "Can you defend a complete model choice?",
    rows: [
      ["Validation losses for two models", "L_A=0.8,\\quad L_B=0.6"],
      ["Freeze B, then open the test set", "\\hat y_B=[3,7],\\quad y=[4,9]"],
      ["Mean absolute error", "(1+2)/2=1.5"],
      ["Baseline predicts five each time", "(1+4)/2=2.5"],
    ],
    conclusion: "B beats the baseline on these two test cases. That is a narrow claim. Before deployment ask whether the sample represents real requests, which mistakes are expensive, and what would trigger another evaluation. If you tune again using these results, obtain fresh test data.",
  },
};
