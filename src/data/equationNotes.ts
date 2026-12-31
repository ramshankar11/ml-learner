// In reading order. Explain what changes and why, without reading TeX commands aloud.
export const equationNotes:Record<number,string[]> = {
  2: [
    "The jump from three to seven is four. It took two input steps to get there. That makes the slope two per step.",
    "Subtract the two predictions. The same bias appears once positively and once negatively. That is why the starting height cannot affect the slope.",
    "Divide the height change by the input change. Then undo the multiplication at either known point. The height left over is the bias.",
  ],
  3: [
    "Line up the sum with a copy multiplied by the common ratio. Every middle term cancels. Only the initial one and the last extra power survive.",
  ],
  4: [
    "Eight is three doublings. Four is two more. Multiplying the two numbers joins the sequences of doublings, so the exponents add.",
  ],
  5: [
    "The tiny numbers below and above sigma give the first and last positions. Add the values stored there and in between. Two plus five plus three gives ten.",
    "Add the next number to the proposed formula. Factor out n plus one. The remaining factor becomes n plus two over two, exactly the next version of the formula.",
  ],
  6: [
    "Replace a huge exponential with one and another smaller than one. The logarithm handles the small correction. Add back the original largest score only at the end.",
    "Pull the common exponential factor outside the sum. The logarithm converts that factor into an addition. This rearrangement keeps the result while avoiding enormous intermediate values.",
  ],
  8: [
    "Two copies of the horizontal unit arrow and three copies of the vertical one reach the point. Coordinates count how much of each direction we need.",
    "Both new arrows contribute positively to the horizontal coordinate. One points down. That changes addition into subtraction in the vertical coordinate.",
  ],
  9: [
    "The squared horizontal and vertical distances add to twenty-five. Taking the square root returns the length, five.",
    "Start with the outer square and remove the four triangles. The two cross terms cancel. The remaining area is the sum of the two smaller squares.",
  ],
  10: [
    "Start with one weight and its matching input. Multiply, move to the next pair and add all the contributions. The dot is shorthand for this entire operation.",
  ],
  11: [
    "A long arrow can win a dot-product comparison through length alone. Divide by both lengths to remove that advantage and retain the angle.",
    "Expand the squared distance between two unit arrows. It can never be negative. The dot product therefore cannot exceed one.",
  ],
  12: [
    "Read the first row against the input. Twice four plus zero times two gives eight. Now the second row. Four plus three times two gives ten. Each row produces one coordinate.",
  ],
  13: [
    "The matching threes tell us each dot product has three terms. Two choices of row and four choices of column give eight outputs.",
    "Look at the top right entry. In one order it is six, in the other four. Changing the order changes the input the second transformation receives.",
    "Fix the output address first. The row index stays put, the column index stays put, and only the middle index runs through the paired entries.",
  ],
  14: [
    "Compare every row with every row. The diagonal contains squared lengths. The matching elevens are the same pair compared in opposite orders.",
  ],
  16: [
    "Multiply along one diagonal and subtract the other product. The subtraction accounts for overlap when the sides lean. A reversal of orientation changes the sign.",
  ],
  17: [
    "Try multiplying this candidate by the original matrix. The off-diagonal terms cancel, while both diagonal terms equal the determinant before division. A zero determinant makes the last division impossible.",
  ],
  18: [
    "One new step moves up and right. The other moves down and right. Two of the first plus one of the second leave us three across and one up.",
    "Read right to left. First convert the new coordinates to the old system. Apply the original transformation there. Convert the result back into the new coordinates.",
  ],
  19: [
    "The left side applies a whole matrix. The right just scales one arrow. An eigenvector is a nonzero input for which those two actions agree.",
    "Subtract a possible stretch from each diagonal entry. If the result loses a direction, its determinant vanishes. Solving this small square gives stretches of one and three.",
  ],
  20: ["Replace the starting point two with any x. The numerator measures the rise, h measures the run, and the limit asks where their ratio settles as that run shrinks."],
  21: [
    "There are n choices for which factor supplies the small change. Each leaves n minus one untouched factors. This explains both parts of the power rule.",
    "After dividing by the step, two terms still contain that step and shrink to zero. The term with three copies of x squared survives.",
  ],
  23: [
    "The rate is twice x. A quantity growing at that rate is x squared. Evaluate it at the end and subtract its starting value. The accumulated change is four.",
  ],
  24: [
    "Start with the current height. Add the straight-line prediction of the change. The last term bends that prediction according to curvature and the square of the step.",
  ],
  25: [
    "The error moves by the weight step times the input. Expand its new square, subtract the old one, then divide by the step. Only twice the error times the input survives in the limit.",
  ],
  27: [
    "Pick two inputs and draw a straight line between their loss values. The inequality says the actual loss anywhere between them cannot rise above that line. This is convexity.",
  ],
  30: [
    "The first expression locates the observation in units of spread. Squaring makes equal gaps on each side behave alike. The minus sign makes distant points lower. The denominator keeps the total area one.",
    "In two dimensions, collect equal heights into thin rings. A ring at radius r has circumference two pi times r. Adding their weighted areas gives two pi. Taking the square root recovers the original one-dimensional area.",
  ],
  31: [
    "Divide covariance by both standard deviations. With the same divisors in all three quantities, those divisors cancel. What remains is cosine similarity between centred lists.",
  ],
  33: [
    "Expand the squared gap from the mean. When we take its average the middle term removes two copies of the squared mean and the last puts one back.",
    "Measure spread around the true mean. It splits into spread around the sample mean and an extra nonnegative term. Fitting the centre to our sample removes that extra term. Now we can see the bias.",
  ],
  35: [
    "Successes pull the estimate upward and failures pull it downward. At an interior maximum their pulls balance. Cross-multiplying gives the observed fraction of successes.",
  ],
  38: [
    "Each event costs the negative log of the probability the model assigned it. Weight those costs by how often the events really happen. That average is cross-entropy.",
    "Divide the true probability by the proposed one. The logarithm turns this ratio into a difference in surprise. Average under the true probabilities to measure the extra cost.",
  ],
  39: [
    "The denominator describes the pairs we would expect under independence. When the actual and independent probabilities coincide the ratio is one. Its logarithm contributes zero information.",
  ],
  40: [
    "Divide each score by the same temperature, exponentiate it and then divide by the sum of all those positive masses. The common denominator makes the shares add up to one.",
  ],
  41: [
    "The number of examples sits below the fraction. Four times as many independent observations halves this bound if the other choices stay fixed. Trying more candidate models pushes the bound upward.",
  ],
  43: [
    "When the score is zero the exponential is one, so the denominator is two. A positive score makes the exponential smaller and the probability rises towards one.",
    "The label acts as a switch. For a positive label only the cost of predicting positive survives. For a negative label only the cost of predicting negative survives.",
  ],
  44: [
    "Insert the true signal and the average fitted prediction into the gap. What looked like one error now separates into noise, a systematic offset, and a fluctuation across training sets.",
  ],
  48: [
    "The harmonic mean is pulled down by the smaller of precision and recall. Substitute their counts. True positives help twice, while missed positives and false alarms both add to the denominator.",
  ],
  51: [
    "Subtract five. Below that threshold the maximum returns zero. Above it the output grows one for one with the input.",
    "The second unit switches on to the left of five. Adding its mirror image gives a V-shaped function. Neither unit could draw both sides alone.",
  ],
  52: [
    "Follow the three multipliers. Zero removes the first row, one keeps the second and zero removes the third. A matrix multiplication has become a lookup.",
  ],
  53: [
    "Each example meets each neuron through a dot product. Add the same bias vector to every row. Apply the activation to each resulting score.",
    "For the top left score multiply one by two and two by one. That makes four. Switching columns keeps the example but changes the neuron. Switching rows keeps the neuron but changes the example.",
  ],
  56: [
    "Most of the time the gap is one. One fifth of the time it is minus four. The rare event has a squared cost of sixteen, enough to dominate this average.",
  ],
  57: [
    "Weight each output’s input slopes by the message coming from that output. Add those vectors. One input gets a negative one and the other gets zero because its two contributions cancel.",
  ],
  58: [
    "Follow a vector from the right. Choose the input axes, stretch along them, then orient the result in the output space. The middle matrix carries the stretch sizes.",
    "Applying the matrix and then its transpose produces a square map in the input space. Its eigenvalues give squared stretch factors.",
  ],
  59: [
    "For a symmetric input distribution the positive and negative sides contribute equal squared magnitude. A rectifier keeps the positive half and replaces the other half with zero.",
  ],
  61: [
    "Keep ninety percent of the old average and ten percent of the incoming gradient. Opposing signs nearly cancel on the first coordinate. The second keeps growing.",
  ],
  62: [
    "The numerator gives a smoothed direction. The square root below it gives a scale in gradient units. A small positive constant protects the division near zero.",
  ],
  63: [
    "When the gradient is already short enough, the ratio is above one. Taking the smaller number leaves it unchanged. For a long gradient the same ratio shrinks every coordinate.",
  ],
  65: [
    "The extra product vanishes at both training inputs. It can change the answer everywhere else without making a single training error.",
  ],
  66: [
    "Three out of eight rows reach a pure leaf. Five reach the mixed leaf. Multiply each impurity by its traffic share. Adding gives point two.",
  ],
  67: [
    "The first tree made a quarter of the weight incorrect. The correct to incorrect ratio is three, so its vote strength is half the natural logarithm of three.",
    "The missed case now has three parts of weight while each correct case has one. Divide by the six parts in total. That one mistake now gets half the attention.",
    "The two examples contribute two units of curvature. The penalty adds lambda. Divide four by this larger number to get a more cautious leaf correction.",
  ],
  68: [
    "Multiply the score by the signed label. A correctly classified point beyond the margin has no hinge loss. Inside the margin the remaining shortfall costs us even before the class flips.",
  ],
  69: [
    "Divide the first group’s evidence by the evidence from both groups. It accounts for three quarters of the observation’s total support.",
    "Use those responsibilities as fractional counts. The nearer point pulls three times as hard, so the updated centre sits at four rather than six.",
  ],
  70: [
    "The true outcome is positive a fraction q of the time. Weight the squared mistake on each possible outcome by its real frequency. The best reported probability matches q.",
  ],
  71: [
    "Subtract the left pixel from the right in each row. The top contributes five, the bottom adds three. The same patch has a response of eight.",
  ],
  72: [
    "Subtract the filter width from the padded length to find room for movement. Divide by the stride and discard any incomplete move. Add one because the first placement needed no move.",
  ],
  73: [
    "Transform the new input and the previous state separately. Add both messages and a bias. The activation turns that result into the next state.",
    "Unroll three updates. The newest input has no extra factor. The middle input travels through the recurrence once and the oldest twice.",
  ],
  74: [
    "The first product is what survives from the old memory. The second is the admitted part of the candidate. Separate gates let the cell keep old information and write new information independently.",
  ],
  75: [
    "Three quarters of the old value contribute point six. Add one quarter of the proposed value. The new state lies between the two.",
  ],
  79: [
    "Match the centre word with its actual neighbour. The first coordinates contribute two, the second zero. The positive score favours an observed pair.",
    "Keep the centre fixed and change the context. The second coordinates now contribute minus two. Training can distinguish the sampled pair using the same centre vector.",
  ],
  80: [
    "Take the dot product of two unit circle positions. The angle subtraction identity makes it depend only on their separation. Turning both by the same amount preserves it.",
  ],
  81: [
    "Start with the same token rows three times. Three different learned matrices determine what each token looks for, how it can be matched, and what it can contribute.",
  ],
  83: [
    "The forbidden position contributes zero mass. The allowed position now supplies the entire denominator. Its share becomes one.",
  ],
  84: [
    "The first column takes half of each head and produces six. The second subtracts the first head from the other and produces four. The output can contain agreement as well as contrast.",
  ],
  85: [
    "Normalise the current representations before sending them into attention. Add the resulting messages back to the original inputs. This preserves a direct path through the layer.",
    "Now work at each position separately. Transform the normalised features with the same network at every position and add that change back too.",
  ],
  89: [
    "Both inputs have the same code. The decoder must choose one value for both. Minimise the average squared distance to four and six. The compromise is five.",
  ],
  90: [
    "Moving the mean away from zero costs more. The variance and logarithm terms also penalise making the code distribution too narrow or too wide. The cost vanishes at the standard normal.",
  ],
  91: [
    "A real example contributes the negative log of the real score. A generated example uses the complementary probability. Thirty and ten count how often each cost appears.",
  ],
  92: [
    "The schedule describes retained variance. We need square roots because multiplying a random variable by a number multiplies its variance by that number squared.",
    "Substitute the first noisy sample into the second step. The original signal gets both retention factors. The first noise is weakened once more, while the new noise enters at full scheduled strength.",
  ],
  93: [
    "First subtract the predicted noise contribution. Then undo the shrinkage of the signal. A small remaining error can be magnified when very little signal survives.",
    "Recombine the estimated clean sample with the estimated noise using the next coefficients. This moves to a lower noise level without pretending we know the original sample exactly.",
  ],
  94: [
    "Velocity is distance per unit time. Multiply by a short time interval to approximate displacement. Add that to the current position and reevaluate the velocity there.",
  ],
  95: [
    "Only the gap between the competing score and the correct score matters in this two-way comparison. Dividing by a small temperature magnifies that gap.",
  ],
  96: [
    "The first reward arrives immediately. The second crosses one delay, so it gets one discount factor. Every further delay introduces one more factor.",
  ],
  97: [
    "Take the immediate reward and add the discounted value at the next state. Average across the possible outcomes from the current state.",
    "The superscript reminds us which policy selects actions. Change that policy and the future we average over can change too.",
  ],
  98: [
    "Subtract the old estimate from the new target. Take a fraction of that discrepancy and add it back. A step size of one would replace the old estimate entirely.",
    "The address now matters. Update the entry for the state and action we actually tried. Other entries keep their old values in this table.",
  ],
  99: [
    "For each action multiply its probability by its reward and the slope of its log probability. The probability makes the sum an expectation we can estimate from sampled actions.",
  ],
  100: [
    "Compute a contribution using the actual probability ratio and one using a clipped ratio. Take the smaller contribution. A negative advantage can reverse which of the two is smaller.",
  ],
  101: [
    "To avoid every mistake across fifty independent decisions, multiply fifty success probabilities. Even with ninety-eight percent accuracy per decision, only about thirty-six percent of complete sequences survive.",
  ],
  103: [
    "Taking the negative log of a softmax share produces two terms. The first depends on every competing score. The second rewards the correct score directly.",
    "Each row corresponds to an input feature. Each column corresponds to a class. The opposite signs show why subtracting the gradient raises the correct class and lowers its competitor.",
  ],
  104: [
    "Logarithms turn a product into a sum. Averaging these two token losses gives the logarithm of four. Undo the logarithm to recover perplexity.",
  ],
  105: [
    "The mask decides which positions contribute loss. Divide by the number of included positions. Counting the prompt in that denominator would shrink the apparent cost of the same reply.",
  ],
  106: [
    "Keep the large original matrix fixed. Add a product of two thin matrices. The narrow dimension inside that product limits the update’s rank.",
    "Notice that the second column is the negative of the first. All four entries can change even though the update supplies only one independent direction.",
  ],
  107: [
    "Divide top and bottom by the first exponential. You get the logistic function of the score difference. A shared offset disappears.",
  ],
  108: [
    "For each reply compare its new probability to its old one. Weight the log ratio by the new probabilities. The result measures a distribution change even if the preferred reply stayed the same.",
  ],
  111: [
    "There are two stored arrays, keys and values. Multiply by layers, the number of stored heads, coordinates per head and sequence length. That counts entries before converting to bytes.",
  ],
  121: [
    "Start with the prior density. Multiply by how well each possible parameter explains the data. The proportionality sign leaves out the shared divisor that makes the posterior integrate to one.",
    "After the first hypothetical success the next success becomes a little more likely. Multiply the two conditional probabilities. Using the original fraction twice would miss the update.",
  ],
  125: [
    "The old block’s weight and weighted sum have both been rescaled. Add the new contributions before dividing. This preserves the combined average of four.",
  ],
  126: [
    "The oldest input passes through the transition twice. The next passes once. The latest is read immediately. Unrolling the state exposes exactly how long each input travels.",
  ],
  130: [
    "Three quarters of the treated group have strong starting prospects. Weight each subgroup’s success rate by its share. The result is eighty percent.",
    "Keep both subgroup success rates identical. Reverse only the proportions and get sixty percent. Mixing different populations has created an apparent effect.",
  ],
  131: [
    "Each class sends back a negative contribution. They reinforce each other at the hidden feature. Increasing that feature slightly should now lower the loss.",
  ],
};
