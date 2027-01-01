// Keep each explanation beside its own worked row. These lines are also
// the spoken script, so use words for operations and leave the notation
// in workings.ts. The closing question returns to the completed picture.
export type Explanation = {
  question: string;
  application: string;
  steps: string[];
};

export const explanations: Record<string, Explanation> = {
  'intro-1': {
    question: "Which part of the prediction needs fixing?",
    application: "Doubling gets the change right but leaves every answer one short. Adding one fixes all three rows. A repeated miss in the same direction is a clue to check the starting value.",
    steps: [
      "Try doubling the third input. Three gives six. How far is that from the observed seven?",
      "Subtract the guess from the observation. The missing one is the same gap we saw on the other rows.",
      "Keep that correction fixed and try four. Nine is a prediction we can now test.",
    ],
  },
  'intro-2': {
    question: "Which numbers can the model see?",
    application: "To predict a future measurement, give the model only information available at that moment. Here it sees two and predicts four. Five is for checking the guess afterwards.",
    steps: [
      "Imagine covering the answer column. Two is the only number left for this prediction.",
      "Uncover the answer. Five is what we measured, so it is the target against which we judge the rule.",
      "Doubling the input gives four. We can tell the rule fell short by one because we kept the target separate.",
    ],
  },
  'intro-3': {
    question: "Can we recover a missing input?",
    application: "If a sensor doubles a reading and adds one, a display of seven means the original reading was three. We could reverse both steps because neither erased a distinction.",
    steps: [
      "Start at the output, seven. Which operation touched it last?",
      "The last step added one. Subtract one from both sides so the two sides still agree. Six remains.",
      "Two equal copies make six. Divide both sides by two to find the value of one copy.",
    ],
  },
  'intro-4': {
    question: "Which example tells the rules apart?",
    application: "When two models agree on the same case, test one where they disagree. Here a measurement at three can distinguish the rules. Another at two cannot.",
    steps: [
      "The first rule starts at one and gains two per step. Two steps bring it to five.",
      "The second starts higher but gains just one per step. At input two it also reaches five.",
      "Move the input one step. The first output gains two and the other gains one. Now we can see the different weights.",
    ],
  },
  'intro-5': {
    question: "Could an average error of zero hide bad guesses?",
    application: "A model that misses by two in both directions still needs work. Use the signed average to check direction and the average squared error to compare the size of misses.",
    steps: [
      "Both targets are five. Subtract five from the first prediction. The negative sign means we guessed too low.",
      "The next guess is equally far above five. Adding the signed errors would make both mistakes disappear.",
      "Squaring turns each miss into a positive four. Their sum now counts both mistakes.",
      "Divide by the two examples. Four is the average squared miss. Taking its square root puts the size back in the original units.",
    ],
  },
  'intro-6': {
    question: "Did the extra adjustment help?",
    application: "One fresh case favours the simpler rule. Test many fresh cases like the ones you expect to see in use before deciding whether to keep the adjustment.",
    steps: [
      "Hide the new target. The first rule simply doubles four, giving eight.",
      "The second rule adds the correction learned from earlier examples. Its guess is nine.",
      "Reveal the measured eight. The correction that helped on the old rows now creates a miss of one.",
    ],
  },
  'intro-7': {
    question: "Why does a network have ordered layers?",
    application: "In a network each layer gets the previous layer’s result. Swapping the layers can turn 49 into 19 even if every individual setting stays fixed.",
    steps: [
      "Start with three. The first rule doubles it and adds one. Keep the result, seven, for the next rule.",
      "The second rule squares whatever arrives. It receives seven, so it gives forty-nine.",
      "Reverse the rules. Now three is squared first. Doubling nine and adding one gives nineteen.",
    ],
  },
  'lesson-1': {
    question: "What gets squared when a model makes a mistake?",
    application: "When a training rule squares a combined error, the parts interact. Squaring each piece separately would drop both rectangles and give the wrong loss.",
    steps: [
      "A square has equal sides. If each side is twice the input plus one, we must multiply the whole side by itself.",
      "The strip of height two x touches both widths. Its large square and narrow rectangle give the first two terms.",
      "The strip of height one also spans both widths. It contributes another rectangle and the small corner.",
      "Both rectangles have area two x. Adding them explains the middle term that disappears if we square the pieces separately.",
    ],
  },
  'lesson-2': {
    question: "What does a fitted slope predict?",
    application: "For this line every extra input unit adds two to the prediction. Three is the predicted value at zero. If zero lies outside the data, that starting value is an extrapolation.",
    steps: [
      "From the first point to the second, the height rises six over three steps. Divide to find the rise for one step.",
      "At input two, the slope accounts for four of the seven units. The remaining three must be the starting height.",
      "Try the other point. Five steps of two plus the starting three give thirteen, so both points lie on our line.",
    ],
  },
  'lesson-3': {
    question: "How fast will repeated growth use memory?",
    application: "If a dataset grows by a fifth per round, ten gigabytes become 14.4 after two rounds. Use repeated multiplication when each increase depends on the new size.",
    steps: [
      "Twenty percent means twenty parts out of a hundred. That is one fifth of whatever we start with.",
      "Keep the original whole and add one fifth of it. Multiplying by 1.2 does both at once.",
      "The first round changes ten to twelve. The second adds a fifth of twelve. The exponent counts the two rounds.",
    ],
  },
  'lesson-4': {
    question: "Why do unlikely outcomes have negative logs?",
    application: "A probability of one eighth sits three halvings below certainty. Its base two log is minus three. Reversing the sign gives three bits of surprise, a way to measure prediction mistakes.",
    steps: [
      "Zero doublings give one. To step backwards once, divide by two. The exponent records the direction.",
      "Three backward steps take one to a half, a quarter and then an eighth.",
      "The logarithm asks for that signed step count. The result is negative even though the amount is positive.",
    ],
  },
  'lesson-5': {
    question: "What does a single training loss represent?",
    application: "If three examples cost six, two and four, a mean loss of four lets us compare batches of different sizes. It hides which examples were difficult.",
    steps: [
      "The small number below each x is its address. The first address holds six, the second holds two and the third holds four.",
      "The large Greek letter sigma says to add. Start at address one, stop at three and use each entry exactly once.",
      "The total is twelve. Split it evenly over the three entries to get four. The bar over x names that average.",
    ],
  },
  'lesson-6': {
    question: "Why might a tiny update have no effect?",
    application: "A training update smaller than the spacing of stored numbers can leave a weight unchanged. Check the precision used to accumulate updates when small improvements vanish.",
    steps: [
      "The two measurements share their first digits. Subtract before rounding to expose the difference in the thousandths place.",
      "Round each measurement to two places first. Both become one, so subtraction now sees identical inputs.",
      "A rounded zero can hide a difference. The wavy sign marks an approximation and leaves open what the extra digits would show.",
    ],
  },
  'lesson-7': {
    question: "Why must feature order stay fixed?",
    application: "If a model expects distance first and time second, swapping the slots makes it apply each weight to the wrong measurement. Every operation depends on the meaning of each position.",
    steps: [
      "Read the pair as two measurements in a fixed order. A correction must use the same order.",
      "Subtract one from the first measurement and add three to the second. The arrow moves left one and up three.",
      "Doubling stretches both coordinates by the same factor. The arrow grows twice as long and keeps its direction.",
    ],
  },
  'lesson-8': {
    question: "Does adding another feature always add information?",
    application: "A feature that is exactly triple another gives a linear model no new direction. Many weight pairs can then produce the very same predictions.",
    steps: [
      "The second arrow reaches three times as far in both coordinates. It lies along the first arrow.",
      "Let a and b say how many copies of each arrow to use. Can any choice move us off that line?",
      "Replace each second arrow with three first arrows. Only the combined count matters, so the span is just one line.",
    ],
  },
  'lesson-9': {
    question: "How do we compare direction alone?",
    application: "When the size of a document vector mainly reflects document length, turn it into a unit vector before comparing directions. A vector of all zeros needs special handling.",
    steps: [
      "Think of going three across and four up. The two legs meet at a right angle, so their squares add to the squared diagonal.",
      "Twenty-five measures the square of the length. The positive square root gives the distance, five.",
      "Divide both coordinates by the same length. The arrow keeps its direction but now travels exactly one unit.",
    ],
  },
  'lesson-10': {
    question: "Can a strong input give a neuron zero signal?",
    application: "Yes. With these weights the two contributions cancel before adding the bias. A zero score alone cannot tell us whether an input was empty or its effects opposed each other.",
    steps: [
      "Treat the first arrow as measurements and the second as weights. Pair the first entries, then the second entries.",
      "One pair adds six and the other removes six. For these two nonzero arrows, the zero dot product also means a right angle.",
    ],
  },
  'lesson-11': {
    question: "Why divide by length in a similarity score?",
    application: "This vector scores 25 against itself. Dividing by both lengths gives one, the same self-similarity a shorter nonzero vector gets. That makes direction comparisons fairer.",
    steps: [
      "Write the arrow’s two coordinates across one row. Its length is five even though we have written two numbers.",
      "The little T turns the row into a column. The order and meaning of the coordinates stay the same.",
      "Match each entry with itself and add the squares. This gives length squared, which explains why a raw dot product depends on size.",
    ],
  },
  'lesson-12': {
    question: "How can one layer produce different features?",
    application: "The same two inputs give thirteen and fifteen because each output has its own row of weights. A layer can learn several combinations in a single multiplication.",
    steps: [
      "The column holds two inputs. Each row of the matrix is a different instruction for mixing that pair.",
      "The first row asks for two copies of four and one copy of five. Add them to obtain the first output.",
      "The zero in the second row switches off the first input. Only three copies of five reach that output.",
    ],
  },
  'lesson-13': {
    question: "Why must the inner dimensions agree?",
    application: "To combine two linear layers, every intermediate output needs a matching weight in the next layer. Here the two matched routes contribute two and twenty to a single entry.",
    steps: [
      "We want the second output row. Take row two from the left matrix and keep its entries in order.",
      "We want column three. Take that column from the right matrix. Now each of its two entries has a partner.",
      "The two paths contribute two and twenty. Their sum belongs at the intersection of row two and column three.",
    ],
  },
  'lesson-14': {
    question: "How can two biases serve a whole batch?",
    application: "Each output column has its own adjustment. Reusing the same pair on every row makes a prediction independent of which other examples share its batch.",
    steps: [
      "Read down the matrix for different examples and across it for different outputs.",
      "We have just two adjustments. Imagine copying that pair down until there is one copy per example. This is broadcasting.",
      "Add two throughout the first column and subtract one throughout the second. The same settings did both rows.",
    ],
  },
  'lesson-15': {
    question: "What does a tensor shape tell us to allocate?",
    application: "Two sequences of three pieces, with four numbers per piece, need 24 stored values. Two arrays can have the same total size and still organise their meanings differently.",
    steps: [
      "Read the three axes in order. Choose a sequence, then a piece of that sequence, then one of its four measurements.",
      "Hold the sequence fixed. Three pieces with four numbers each give twelve numbers in one sequence.",
      "There are two such sequences. Multiply by two to count all the entries without listing them.",
    ],
  },
  'lesson-16': {
    question: "When does a transformation erase information?",
    application: "A reversed orientation still leaves six units of area. A zero determinant would flatten the square and prevent unique recovery of the input. This is a test for square linear maps.",
    steps: [
      "The unit square stretches two across and three up. Its area grows by six, so the determinant has magnitude six.",
      "Exchange the two output directions. The rectangle keeps its area but the order of the directions flips, giving a negative sign.",
    ],
  },
  'lesson-17': {
    question: "Can a model undo a compressed representation?",
    application: "An output of five leaves several possible inputs. Keeping a second independent clue can make recovery possible. Compression that discards that clue cannot promise exact reconstruction.",
    steps: [
      "The map takes two coordinates and keeps only their sum. What could the original pair have been?",
      "Two different pairs land on five. Even a perfect calculation cannot choose between them using the sum alone.",
      "Suppose we also know the difference is minus three. Add it to the sum. The second coordinate cancels, leaving twice the first, or two.",
    ],
  },
  'lesson-18': {
    question: "Why change coordinates before a computation?",
    application: "A convenient basis can make a transformation easier to apply. Convert back before comparing results. Seven ordinary horizontal units here mean three and a half of the original steps.",
    steps: [
      "One horizontal basis step spans two ordinary units. Two such steps become four. Vertical units stay unchanged.",
      "The shear slides a point sideways by its height. At height three it adds three to the horizontal position.",
      "Convert back using the original two-unit steps. Divide only the horizontal coordinate because the vertical scale never changed.",
    ],
  },
  'lesson-19': {
    question: "Which direction will repeated updates amplify?",
    application: "This map multiplies the vertical component by five each time and the horizontal one by two. If both are present, the vertical component eventually dominates the direction.",
    steps: [
      "Start with an arrow pointing straight up. The matrix scales the axes separately, so zero horizontal movement stays zero.",
      "One multiplier, five, explains the whole new arrow. That is the eigenvalue. The original nonzero arrow is an eigenvector.",
    ],
  },
  'lesson-20': {
    question: "How can a model estimate the effect of a small change?",
    application: "At three the local slope is six. Raising the input by one hundredth should raise its square by about six hundredths. The estimate gets less reliable over large steps.",
    steps: [
      "At two the square had slope four. Move to three, where the height is nine. Will the curve rise faster here?",
      "These three notations ask the same question. How much does the output change per tiny unit of input near this point?",
      "Expand the new square. Subtracting nine leaves six times h plus h squared. Divide by the nonzero step h to get six plus h.",
      "Shrink the step towards zero. The extra h disappears in the limit, leaving six. We never divided by zero.",
    ],
  },
  'lesson-21': {
    question: "Which parts of a model affect its sensitivity?",
    application: "At input two the prediction changes by about eleven times a tiny input change. Raising the fixed seven shifts all predictions equally, so it cannot change that sensitivity.",
    steps: [
      "Separate the curved term, the straight term and the fixed height. Which ones move when x moves?",
      "The slope of x squared is twice x. Keep the outside multiplier. The straight term adds three and the fixed term adds nothing.",
      "At two the curved term contributes eight. The straight term still contributes three. Add their effects because both respond to the same change.",
    ],
  },
  'lesson-22': {
    question: "How does a change travel through division?",
    application: "If a model divides by a growing total, a fixed numerator gets a smaller share. The chain rule measures both how quickly the total grows and how strongly division responds.",
    steps: [
      "Let u stand for a changing denominator. With one on top, dividing by u is the same as raising u to minus one.",
      "The power rule brings minus one down and reduces the exponent by one. That negative sign predicts a falling output as a positive denominator grows.",
      "So far we changed the denominator directly. Multiply by its own slope to measure the effect of changing the original input.",
    ],
  },
  'lesson-23': {
    question: "How do we turn a rate into a total?",
    application: "A changing arrival rate can tell us how many requests a model must serve. Two equal time windows here accumulate one and three because the rate rises throughout.",
    steps: [
      "At time t the speed is twice t. A little time multiplied by that speed gives a little distance.",
      "The integral adds those distances. Time squared has the required slope, twice time. Its change from zero to one is one.",
      "At time two the accumulated distance is four. Remove the first interval’s one to find the three travelled in the second interval.",
    ],
  },
  'lesson-24': {
    question: "Can training stop at a zero slope?",
    application: "At the bottom of this bowl, yes. The slope is zero and the curve bends upwards. In a model with many settings you must also consider other directions before declaring a minimum.",
    steps: [
      "At the bottom of the square curve the tangent is level. A prediction based only on that slope says nothing will change.",
      "The slope itself is twice x. Its rate of change is two, so the curve bends upwards even when its slope is zero.",
      "Move a tenth away. The height increases by a hundredth. This is the effect the flat tangent missed.",
    ],
  },
  'lesson-25': {
    question: "Why can two settings need different corrections?",
    application: "A zero input makes the weight slope zero even for a wrong prediction. The bias can still move. Partial derivatives separate those two routes from the same mistake.",
    steps: [
      "Inside the square is prediction minus target. Freeze the example and ask how each setting changes that one gap.",
      "Changing the weight changes the prediction in proportion to the input. Multiply that input by twice the gap, the slope of squaring.",
      "Changing the bias passes straight through with multiplier one. That is why the input factor disappears from this slope.",
    ],
  },
  'lesson-26': {
    question: "Which way should training move?",
    application: "Here increasing the weight from one to 1.6 moves it towards four and lowers the loss. The gradient gives a local direction. The learning rate decides how far to trust it.",
    steps: [
      "The square measures distance from four. Starting at one puts us on the left side of the bowl.",
      "Twice the signed gap gives minus six. The negative sign says moving right lowers the loss locally.",
      "Subtract a tenth of the slope. Subtracting a negative adds six tenths, so the weight moves right.",
    ],
  },
  'lesson-27': {
    question: "Does a flat loss mean the best fit?",
    application: "At this saddle the training signal vanishes, yet changing the second setting can still reduce loss. Check nearby directions when a flat point looks suspicious.",
    steps: [
      "Start at zero on both axes. Both first slopes vanish. The subtraction means the two directions bend differently.",
      "Move just along the first axis. Its square raises the surface by one.",
      "Return to the centre and move along the second axis. That square is subtracted, so the surface drops by one.",
    ],
  },
  'lesson-28': {
    question: "How common is the positive class?",
    application: "If one means a positive example, always guessing positive gets three of five right here. That gives a simple baseline for judging a classifier on this group.",
    steps: [
      "Each zero or one is a recorded outcome. Count the ones and keep the total number of records as a separate count.",
      "Three records out of five contain a one. Divide by five because all five records belong to the group we sampled.",
      "A percentage describes the same fraction on a scale of a hundred. The data have stayed exactly the same.",
    ],
  },
  'lesson-29': {
    question: "Which spread should we use to scale new inputs?",
    application: "If two and six are the entire training set, their population spread is two. Subtract four and divide by two to put them at minus one and plus one. Save that ruler for new data.",
    steps: [
      "Two and six balance at four. Keep that centre fixed while we ask two different questions about spread.",
      "Each value lies two from the centre. Squaring prevents opposite gaps from cancelling and gives eight in total.",
      "To describe these two values themselves, divide by both observations. Their variance is four and their standard deviation is two.",
      "To estimate a wider population variance from independent draws, allow for fitting the mean. One gap fixes the other, leaving one free gap.",
    ],
  },
  'lesson-30': {
    question: "Why does the normal curve need a constant?",
    application: "A probability density must have total area one. The ring calculation gives the area of the unscaled bell as the square root of two pi. Dividing by that area makes probabilities add up.",
    steps: [
      "Multiply two identical bells, one along each axis. The total volume is the square of the area we want. Equal bases let us add the exponents.",
      "The sum of squares is distance from the centre squared. Walk around a circle and the height stays fixed.",
      "A thin ring is almost a strip of length equal to its circumference and width h. The small extra area shrinks like h squared.",
    ],
  },
  'lesson-31': {
    question: "Should changing units change a relationship?",
    application: "Measuring a feature in a unit ten times smaller multiplies its values by ten. Correlation stays fixed, so it can compare linear relationships across different measuring scales.",
    steps: [
      "Keep the first variable fixed. Write every measurement of the second as a number ten times larger.",
      "Its mean grows tenfold too. Each gap from the mean therefore grows tenfold, multiplying every paired product by ten.",
      "The second standard deviation also grows tenfold. The same factor above and below the correlation fraction cancels.",
    ],
  },
  'lesson-32': {
    question: "Can we trust an alert from a sensitive detector?",
    application: "Eight of ten real cases were caught, yet only eight of seventeen alerts were right. Use the first fraction to plan for missed cases and the second to plan how many alerts need checking.",
    steps: [
      "Start again with ten positives among a hundred cases. This detector raises nine false alerts. Which group should go under the fraction?",
      "Collect every alert. Eight come from real positives and nine from negatives, so seventeen cases were flagged.",
      "To measure recall, keep only the ten real positives. Eight were flagged. This asks how many cases we caught.",
      "To measure precision, keep only the seventeen alerts. The same eight now make up less than half of the group.",
    ],
  },
  'lesson-33': {
    question: "Does an expected payoff of zero mean no risk?",
    application: "The gain of six and the loss of two balance in the long run, yet three quarters of individual rounds lose. Expected cost guides repeated decisions. Check the spread for single decisions.",
    steps: [
      "Read each pair as a payoff and its chance. Imagine four rounds with one gain of six and three losses of two.",
      "The gain contributes one and a half per round on average. The losses remove exactly that amount. No individual round has to pay the average.",
    ],
  },
  'lesson-34': {
    question: "Why predict log-odds instead of a probability directly?",
    application: "A model score can be any real number. Interpreting it as log-odds lets us turn even very large or negative scores into valid probabilities. Zero means even odds.",
    steps: [
      "Imagine four equally likely cases. Three successes out of those four give probability three quarters.",
      "Odds compare the three successes with the one failure. The denominator changed from all cases to failures only.",
      "The natural logarithm asks what power of e gives three. Taking logs turns a multiplication of odds into an addition to a model score.",
    ],
  },
  'lesson-35': {
    question: "Why does the order of observations sometimes disappear?",
    application: "For independent tosses with one fixed chance of heads, every order has the same likelihood here. The count suffices for fitting that chance. In a sentence, swapping words can change the prediction.",
    steps: [
      "Two heads and one tail can arrive in three orders. List them so we count each possible event once.",
      "Along a single order multiply the two head probabilities and the tail probability. Independence is what lets us reuse the same p.",
      "The three orders cannot occur together in one trial. Add their equal chances, which is the same as multiplying one by three.",
    ],
  },
  'lesson-36': {
    question: "Could a measured improvement be noise?",
    application: "Under the specified normal null model a result two standard errors away has a two-sided p-value near 0.046. This measures surprise under that model. It says nothing directly about the size of the benefit.",
    steps: [
      "The capital Greek letter phi here counts area to the left of a point on a standard normal curve. At 1.96 it leaves 2.5 percent on the right.",
      "Symmetry leaves another 2.5 percent on the far left. Subtract the left tail from the accumulated area to get the middle 95 percent.",
      "Now test a distance of two. The table leaves 0.02275 above two. Double it because equally extreme results on either side count.",
    ],
  },
  'lesson-37': {
    question: "How many bits does a prediction save?",
    application: "Eight equally likely choices need three bits. If context cuts the choices to four equally likely ones, only two bits remain. A useful predictor reduces uncertainty before we see the answer.",
    steps: [
      "Start with eight possible outcomes. A balanced yes-or-no question removes half. How many such questions leave just one?",
      "Each question halves the choices. Counting the halvings is the same as counting the doublings needed to build eight from one.",
      "An individual outcome has chance one eighth. The minus sign turns its negative log into three positive bits of surprise.",
    ],
  },
  'lesson-38': {
    question: "Why can confidence make a predictor worse?",
    application: "On fair outcomes the confident forecast costs about 0.322 extra bits per prediction. Cross-entropy penalises assigning tiny chances to events that actually happen often.",
    steps: [
      "The first pair describes reality. Each outcome occurs half the time, so each must count equally when we evaluate a forecast.",
      "The model favours the first outcome four to one. That helps on one half of the data. What happens on the other half?",
      "Average the two negative logs. Adding logs multiplies their arguments, so the small chance of 0.2 pulls the product down.",
      "A fair forecast would cost one bit. Remove that unavoidable uncertainty. The extra cost is the divergence caused by the model’s mismatch.",
    ],
  },
  'lesson-39': {
    question: "Does one feature tell us anything about the other?",
    application: "For two identical fair bits, seeing one resolves the other completely. They share one bit of information. That helps identify redundant measurements without deciding which one causes the other.",
    steps: [
      "Each bit is equally likely to be zero or one. Since they always match, two ones appear together half the time.",
      "If knowing one bit told us nothing, both being one would have chance one half times one half. Use that as the comparison.",
      "The observed pair occurs twice as often as independence predicts. One doubling means one bit. The matching zeros give the same result.",
    ],
  },
  'lesson-40': {
    question: "Why does one class lose probability when another score rises?",
    application: "Softmax makes classes compete for one whole. Increasing a rival enlarges the shared total. The effect on our class is strongest when both classes already have substantial shares.",
    steps: [
      "Call the sum of all exponentials S. Every score contributes to this same total, including the competing score j.",
      "For class i, keep its own exponential on top. Dividing by the total is multiplying by its reciprocal.",
      "Change only the rival score. The top stays fixed. The reciprocal contributes a minus sign and a squared denominator. The inner exponential supplies the last factor.",
      "Split the two copies of the total between the two exponentials. Each fraction is now a class probability, so the slope is their negative product.",
    ],
  },
  'lesson-41': {
    question: "Can a test set leak information without labels?",
    application: "Yes. The future sixteen shifts the centre if we include it. Learn the centre, spread and any other data-dependent preprocessing on the training rows alone, then freeze them.",
    steps: [
      "Ten and fourteen balance at twelve. Each is two away, giving a population standard deviation of two.",
      "Sixteen is four above that training mean. Divide by the training spread to locate it two standard deviations above centre.",
      "Including sixteen would pull the centre above twelve. That changes even the old rows using information unavailable when the model was fitted.",
    ],
  },
  'lesson-42': {
    question: "How do we tell whether a fitted line is useful?",
    application: "The zero rule costs 29 here. Predicting the target mean of five costs only four. Before trusting a fitted line, compare it with a simple baseline on fresh examples.",
    steps: [
      "Take the two scaled inputs from the previous lesson. Only the inputs changed units. The answers we want are still three and seven.",
      "Set both weight and bias to zero. Regardless of the input, both predictions now land at zero.",
      "Subtract the targets from those predictions. Both errors are negative because the starting line lies below both observations.",
      "Squaring makes the larger miss count more. Add nine and forty-nine, then divide by two for the mean loss we will try to reduce.",
    ],
  },
  'lesson-43': {
    question: "Which positive examples push a classifier hardest?",
    application: "For a positive target, a predicted chance near zero gives a score slope near minus one. A chance near one gives almost zero. Training therefore pushes harder on confident mistakes.",
    steps: [
      "Call the whole sigmoid denominator u. The probability is its reciprocal, which lets us handle the two operations separately.",
      "Differentiating the reciprocal introduces one minus sign. Differentiating the negative score in the exponent introduces another. They cancel.",
      "The exponential is the denominator minus one. Splitting the fraction gives the probability times its remaining distance to one.",
      "A positive target costs the negative log of its probability. The log contributes a reciprocal, cancelling one probability factor.",
    ],
  },
  'lesson-44': {
    question: "Should we change the rule or stabilise the fit?",
    application: "Four of five units of error here come from variation between fits. Averaging models that make different mistakes may help more than shifting every prediction by one.",
    steps: [
      "Train twice on different samples and predict the same case. The target stays at five, yet the fits give two and six.",
      "Their centre is four, one below the truth. Squaring this persistent gap gives squared bias.",
      "Measure each fit from their own centre this time. Both sit two away, giving variance four.",
      "Measure from the true five instead. The average squared miss is five. The error around the centre and the centre’s own miss add up.",
    ],
  },
  'lesson-45': {
    question: "Why can two libraries use different penalty strengths?",
    application: "Check whether the published penalty includes a half. With the same setting, one convention gives twice the pull towards zero. Match the actual penalty before comparing models.",
    steps: [
      "Take a weight below zero and a positive penalty strength. Which direction would shrink the size of the weight?",
      "Differentiating the square brings down a two. The penalty slope is negative, so subtracting it moves the weight towards zero.",
      "Putting a half in the original penalty cancels that two. The direction stays the same but the correction halves.",
    ],
  },
  'lesson-46': {
    question: "What actually changes when a model trains?",
    application: "On the two training rows the weight and bias changed twice. The prediction of 6.75 uses those saved settings on a new input. Making that prediction requires no new update.",
    steps: [
      "Return to the two misses of minus three and minus seven. Each pushes the weight through its own input. The opposite input signs make the pushes partly cancel.",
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
    application: "One update stops at 0.6 while two reach 1.12. Even with identical examples, updating between rows changes the training path. Count updates as well as examples when comparing runs.",
    steps: [
      "One row pulls the weight towards two. The other pulls towards four. Both costs square the gap.",
      "Evaluate both slopes at zero. The second target is twice as far away, so it pulls twice as hard.",
      "Average the slopes before moving. Subtract a tenth of that average from zero to make one batch update.",
      "Move after the first row instead. The next slope now starts at 0.4, so it is minus 7.2. Adding 0.72 takes us to 1.12.",
    ],
  },
  'lesson-48': {
    question: "Can high accuracy conceal a useless detector?",
    application: "With ten positives in a hundred, silence scores ninety percent accuracy but catches nobody. Check recall and how many alerts were actually issued before interpreting precision.",
    steps: [
      "Imagine a detector that never sounds. Of ten real cases it detects none. Recall is zero because there were ten opportunities.",
      "Precision asks what fraction of alerts were right. With no alerts there is no group to divide by, so the fraction is undefined.",
    ],
  },
  'lesson-49': {
    question: "How much information can we discard?",
    application: "Keeping two principal directions preserves ninety percent of the variation in this dataset. A low-variance direction could still identify the class, so check prediction quality after compression.",
    steps: [
      "The three numbers measure how much the data vary along three perpendicular directions. Rank them from most variation to least.",
      "Keep the two largest. They account for nine of the ten units of variation. Divide by the original total to measure what survives.",
    ],
  },
  'lesson-50': {
    question: "How local should a nearest-neighbour decision be?",
    application: "Three neighbours predict B and five predict A for the same point. Choose the neighbourhood size on validation examples. A wider vote can smooth noise or cross a real boundary.",
    steps: [
      "Order the labelled examples by distance to the new point. The leftmost label belongs to its nearest neighbour.",
      "Stop after three neighbours. Two vote B, so the closest individual vote for A is outnumbered.",
      "Invite two more neighbours. Both vote A, flipping the majority without moving a single point.",
    ],
  },
  'lesson-51': {
    question: "Why can a neuron switch off?",
    application: "The weighted sum here falls below zero, so this neuron sends no signal. Increasing the first input from two to four would turn it on. That switch lets a network bend its response.",
    steps: [
      "Pair each input with its own weight. The first input helps the score. The second has a negative weight and opposes it.",
      "Two units of support meet three units of opposition. With zero bias, the result lies one below zero.",
      "ReLU keeps the larger of zero and the score. Everything below the threshold lands at zero.",
    ],
  },
  'lesson-52': {
    question: "Why use a lookup table for categories?",
    application: "A category number locates a row. Learning can change the values in that row without renumbering any categories. The same idea lets a language model look up a token vector.",
    steps: [
      "Each row holds two learned features for one category. Which pair should the second category receive?",
      "Only the middle selector is one. The zeros remove the other rows, leaving exactly the middle pair. Direct lookup skips those multiplications.",
    ],
  },
  'lesson-53': {
    question: "Does a bigger batch require more learned weights?",
    application: "Four examples and eight examples use the same eight learned settings here. The larger batch needs room for more intermediate outputs, even though the model itself has the same size.",
    steps: [
      "Four rows mean four examples. Each supplies three input features, so a single row contains three numbers.",
      "Every output must read those three features. Two outputs need two columns of three weights each.",
      "The three feature positions pair up and get summed away. Four examples remain, with two answers per example.",
      "Count six weights and one bias per output. The four examples all share these eight settings.",
    ],
  },
  'lesson-54': {
    question: "Why can a weight still learn through a blocked neuron?",
    application: "The first example sends zero back through its negative score. The second still contributes three to the same weight. Backpropagation adds every open route before updating a shared setting.",
    steps: [
      "Reuse the scores from the previous layer. ReLU clips the negative one. A tiny change there still leaves its output at zero.",
      "For this calculation simply add the four outputs. Increasing any output by one would increase this loss by one.",
      "Send that unit slope backwards. Positive scores pass it through unchanged. The clipped score stops it completely.",
      "The first weight affects the two rows through inputs one and three. Multiply by their returning slopes, zero and one. Only the second row contributes.",
      "Turning input columns into rows pairs each feature with every column of returning slopes. This computes all four weight effects at once.",
      "A bias adds directly to every example in its column. Each contribution has multiplier one, so just add down each column.",
    ],
  },
  'lesson-55': {
    question: "Why might early layers barely learn?",
    application: "After ten halvings less than a thousandth of the original slope reaches the first layer. Check how large gradients are at different depths when only the last layers improve.",
    steps: [
      "Imagine three successive operations. Each passes on half of any small change that arrives.",
      "The chain rule multiplies these effects. One becomes a half, then a quarter, then an eighth.",
      "Repeat the same local change ten times. Its effect shrinks exponentially even though no individual step looks extreme.",
    ],
  },
  'lesson-56': {
    question: "Why is dropout switched off for prediction?",
    application: "During training the next layer sometimes receives eight and sometimes zero. At prediction time it receives four every time. This preserves the average input while removing random variation.",
    steps: [
      "This time an activation of four survives half the draws. If we left survivors unchanged, the average would fall to two.",
      "Divide a survivor by its chance of surviving. Halving the frequency calls for doubling the surviving value.",
      "Average the two equally likely outcomes. The zero and eight balance at the original four.",
    ],
  },
  'lesson-57': {
    question: "When does tuning one setting change another’s slope?",
    application: "Here raising y by one makes the slope in x three units larger. This off-diagonal entry of the Hessian tells us the settings interact, which can make independent tuning misleading.",
    steps: [
      "The square involves x alone. The product includes both settings. Which part can make one slope depend on the other setting?",
      "Hold y still. The square contributes twice x and the product contributes three times that fixed y.",
      "Now vary y in the slope we just found. Twice x stays fixed. The remaining term changes by three per unit.",
    ],
  },
  'lesson-58': {
    question: "How much does a smaller matrix lose?",
    application: "Keeping only the strongest component drops nine of twenty-five units of squared size. Use that discarded amount to estimate reconstruction error, then test how the smaller model performs.",
    steps: [
      "The singular values say how strongly the matrix stretches two perpendicular directions. Four marks the stronger one.",
      "Perpendicular contributions combine like the legs of a right triangle. Their squares add to twenty-five.",
      "Keeping only the first direction retains sixteen. The missing nine is squared error, so the error length is three.",
    ],
  },
  'lesson-59': {
    question: "Why do wider layers start with smaller weights?",
    application: "With a hundred inputs, weight variance 0.02 balances the loss through ReLU here. Doubling the input count calls for halving that variance to keep signals on the same scale.",
    steps: [
      "Assume independent, zero-mean weights and inputs whose squares average one. Each weighted input contributes 0.02 to the expected square. A hundred contribute two.",
      "For symmetric scores the positive and negative sides contribute equally to the average square. ReLU erases one side, leaving one.",
    ],
  },
  'lesson-60': {
    question: "Can normalisation create a distinction?",
    application: "Two equal features give identical normalised values. A learned shift can move both to two, but scaling the zeros cannot restore a difference that never existed.",
    steps: [
      "The average of two fours is four. Subtract it from both entries and each becomes zero.",
      "Both the spread and the centred values are zero. A tiny positive epsilon under the root prevents division by zero.",
      "Multiplication by three still gives zero. The learned shift of two is the only part that changes this output.",
    ],
  },
  'lesson-61': {
    question: "Why does momentum keep moving after a zero gradient?",
    application: "An earlier gradient still contributes 0.64 after two quiet steps. This memory smooths noisy directions but can also keep an update moving after the local slope changes.",
    steps: [
      "Keep eighty percent of the previous average. The remaining twenty percent is the share for the newest gradient.",
      "With no previous movement, only a fifth of the incoming five enters the average. The first stored direction is one.",
      "Now send in zeros. Each step keeps four fifths of what remains, so the old signal fades instead of disappearing at once.",
    ],
  },
  'lesson-62': {
    question: "Why correct Adam’s first estimate?",
    application: "A gradient of five initially looks like half a unit because the average started at zero. Bias correction removes that artificial dilution before Adam uses the estimate to scale a step.",
    steps: [
      "The first observation is five. With nine tenths reserved for history, how much actual history do we have?",
      "The stored starting value is zero. Only one tenth of the new measurement reaches the running average.",
      "Divide by the fraction of weight assigned to real observations. On the first step this recovers the only measurement we have.",
    ],
  },
  'lesson-63': {
    question: "Can we limit an update without changing direction?",
    application: "Both components shrink by half, preserving their ratio. Clip the whole gradient this way when one unusually large batch might dominate an update. Shorter gradients stay unchanged.",
    steps: [
      "Six across and eight up have squared length one hundred. The combined gradient is ten units long.",
      "Our limit is five. Divide it by ten to obtain the shrink factor. Taking the smaller of that ratio and one prevents enlargement.",
      "Apply the same half to both components. Three across and four up reach the limit along the original direction.",
    ],
  },
  'lesson-64': {
    question: "Does a negative scaled input mean a bug?",
    application: "A new value of two sits a quarter of a training range below the minimum. A negative result is useful evidence that the new data extend beyond the range used to fit the scaler.",
    steps: [
      "Save the lowest and highest training values. The distance between four and twelve gives a ruler eight units long.",
      "Eight sits four above the start. Divide those four units by the full eight to place the value halfway along the ruler.",
      "Keep the original ruler for the next observation. Two is two units below its start, so its scaled position is negative.",
    ],
  },
  'lesson-65': {
    question: "How do two perfect fits disagree?",
    application: "A line and a square both match the two observations. Preferring one continuation is an inductive bias. A new observation at two would test that choice.",
    steps: [
      "We know only what happens at zero and one. What do those examples force a model to do at two?",
      "Copying the input and squaring it give identical answers on the observed points. Training error cannot separate these rules.",
      "Try the first unseen input. The line gives two while the square gives four. The disagreement exposes the assumption each rule made.",
    ],
  },
  'lesson-66': {
    question: "What does a tree learn at a split?",
    application: "A threshold of 2.5 separates the two labels perfectly here. A decision tree compares candidate questions by how much they reduce mixing, then repeats inside the resulting groups.",
    steps: [
      "Sort the four inputs and keep each label attached. Candidate thresholds fall in the gaps between neighbours.",
      "The squared class shares add up to the chance that two independent draws agree. Subtract from one to measure disagreement.",
      "Isolate the first A. The other side contains one A and two Bs. Its unequal shares reduce disagreement only a little.",
      "The isolated example has no disagreement. Weight the other side by three quarters because it still contains three of the four examples.",
      "Move the split between two and three. Each side now has a single class. Both contributions vanish.",
    ],
  },
  'lesson-67': {
    question: "Why can a new tree leave some errors unchanged?",
    application: "One leaf groups a low prediction and a high one. Their requested corrections cancel. A later tree needs a split that distinguishes them to fix them separately.",
    steps: [
      "All three predictions start at three. This time the new tree will learn what still needs correcting.",
      "Subtract predictions from targets. Positive residuals ask for an increase and negative ones ask for a decrease.",
      "The first two examples share a leaf. Their opposite corrections average to zero. The third has a leaf to itself.",
      "Take only a quarter of each proposed correction. Only the third prediction rises, from three to four and a half.",
    ],
  },
  'lesson-68': {
    question: "Where is the gap around a decision boundary?",
    application: "The boundary is at two. The two reference scores enclose one unit of input space. A support vector machine seeks a wide separating gap while accounting for classification violations.",
    steps: [
      "The score increases by two per input unit. Its sign determines the class.",
      "Set the score to zero. Two copies of x must cancel four, placing the decision boundary at two.",
      "To reach scores minus one and plus one, move half an input unit each way because the score changes twice as fast.",
      "Measure between the two outer points. That full width is twice the distance from the boundary to either edge.",
    ],
  },
  'lesson-69': {
    question: "Is an isolated observation an anomaly?",
    application: "At radius one, nine has no other neighbour. A density-based method marks it as noise under these settings. A different radius could change the result, so investigate before discarding it.",
    steps: [
      "Use a radius of one. Count the centre itself and require at least three points to make a dense centre.",
      "Around one we find zero, one and two. The endpoints can join this group even though their own neighbourhoods are smaller.",
      "Around nine only nine appears. It cannot start a dense group and lies beyond the reach of the other group.",
    ],
  },
  'lesson-70': {
    question: "Should we act on a fifteen percent risk?",
    application: "When a miss costs nine times a false alarm, acting costs less on average here. Choose the threshold from the consequences and check that predicted risks match observed frequencies.",
    steps: [
      "Suppose the event happens in fifteen out of a hundred similar cases. Compare the cost of the two available actions.",
      "Acting unnecessarily costs one. This happens in the other eighty-five percent of cases, giving average cost 0.85.",
      "Doing nothing costs nine when the event happens. Multiplying nine by the risk gives 1.35, more than acting.",
    ],
  },
  'lesson-71': {
    question: "Why can the same filter fire in two places?",
    application: "Both windows rise by four from left to right. The shared filter sees the same change at different starting heights. This lets one image filter detect the same edge in different locations.",
    steps: [
      "Add a zero at each end. These extra positions let a three-entry window reach beyond the original edge.",
      "Start at the left, then move two positions. Another two would leave too few entries for a full window.",
      "Subtract the last value from the first in each window. The middle coefficient is zero. Both windows give minus four.",
    ],
  },
  'lesson-72': {
    question: "How much of an image influences a deeper unit?",
    application: "Combining two overlapping windows gives one later unit access to five original positions. This growing region is its receptive field, even when the individual filters stay small.",
    steps: [
      "Trace two neighbouring outputs backwards. Each reads three positions and their starting points differ by two.",
      "Collect every original position that could affect either output. The middle position belongs to both windows.",
      "Adding three and three counts the centre twice. Remove that extra copy to get five distinct positions.",
    ],
  },
  'lesson-73': {
    question: "How long does a recurrent network remember?",
    application: "The first four still contributes one after two quiet inputs. A fixed decay makes distant evidence progressively weaker. Learned gates let the model control when to keep it.",
    steps: [
      "The subscript t labels the present step. Keep half the previous state and add the current observation.",
      "Start with an empty memory. Send in four just once and then two zeros so we can isolate the effect of that first input.",
      "Four enters intact. Even with no fresh input, the state changes twice because each step halves what survived.",
    ],
  },
  'lesson-74': {
    question: "Can an LSTM write and forget at the same time?",
    application: "The cell keeps six units and writes a negative half, leaving 5.5. Separate gates let it retain most of an earlier signal while correcting part of it.",
    steps: [
      "The cell holds eight. A forget gate of three quarters means that much survives. Two units are removed.",
      "Round a strong negative proposal to minus one. The input gate lets half through, so the write removes half a unit.",
      "Combine what survived with what was written. This is the internal cell value, before the output gate decides what to expose.",
    ],
  },
  'lesson-75': {
    question: "How fast should a GRU replace its memory?",
    application: "The new state moves only a quarter of the way from 0.4 to 0.8. A small update gate in this convention lets a sequence model preserve earlier evidence through a noisy step.",
    steps: [
      "The old state is 0.4 and the proposed replacement is 0.8. The tanh function keeps the proposed value between minus one and one.",
      "Give the proposal one quarter of the weight. That leaves three quarters for the previous state.",
      "The old state contributes 0.3 and the proposal contributes 0.2. Together they give 0.5, closer to the old value.",
    ],
  },
  'lesson-76': {
    question: "Why do skip connections help deep networks?",
    application: "The learned route alone would pass on only 0.02 of a small change. The direct path adds a full unit. This helps signals survive depth, though an opposing branch can still cancel them.",
    steps: [
      "The input takes two routes. One goes straight to the sum. The other passes through a learned transformation.",
      "Differentiate each route. Copying has slope one and the learned route adds its own slope.",
      "With a branch slope of only 0.02 the combined slope stays close to one. The direct route is doing most of the work.",
    ],
  },
  'lesson-77': {
    question: "Why must a reply include a stopping probability?",
    application: "Generating A then B has chance 0.4 here. Generating exactly those two tokens and stopping has chance 0.1. Scoring complete replies requires including the decision to end.",
    steps: [
      "Start with the chance of emitting A at the first position given the source sequence.",
      "Once A is present, half the probability goes to B. Only four tenths of all paths now have this prefix.",
      "Among paths beginning with A and B, just a quarter choose to stop here.",
      "Multiply along this single path. Each factor keeps a fraction of the paths that survived the previous choice.",
    ],
  },
  'lesson-78': {
    question: "Should a graph network count its neighbours?",
    application: "Duplicating all incoming messages doubles the sum but leaves the mean at three. Use a sum when the amount of evidence matters, or a mean to describe the typical neighbour.",
    steps: [
      "Two neighbours send the values one and five into the same node. How should the node combine them?",
      "Their sum is six. Sharing it equally between two messages gives a mean of three.",
      "Duplicate both messages. Twelve divided by four still gives three. Averaging loses the evidence that the group grew.",
    ],
  },
  'lesson-79': {
    question: "What is the trade-off in a larger vocabulary?",
    application: "The same text now occupies three positions instead of five. A model can fit more text in a fixed token window, but each extra vocabulary entry needs storage.",
    steps: [
      "Read the five starting symbols. The adjacent pair a followed by b occurs twice without overlap.",
      "Give that pair one token ID. Replace both occurrences and leave the final c untouched.",
      "Two of the original five positions disappeared. Divide by the original count to measure a forty percent saving.",
    ],
  },
  'lesson-80': {
    question: "How can attention sense relative position?",
    application: "Turning both arrows together leaves the match unchanged. Turning just one changes the match. Rotary position encoding uses this difference to make attention sensitive to separation.",
    steps: [
      "The horizontal and vertical arrows meet at a right angle. Their dot product is zero.",
      "Rotate both by a quarter turn. One points up and the other left. The right angle survives, so the score stays zero.",
      "Return to the start and turn only the first arrow upwards. It now lines up with the second and their score rises to one.",
    ],
  },
  'lesson-81': {
    question: "Does the best match decide the message?",
    application: "The second key scores four against two for the first. That makes it the stronger match. Its value still decides what information it contributes to the result.",
    steps: [
      "Read the query as two preferences. The second coordinate receives twice the emphasis of the first.",
      "The keys have equal length. One points entirely along the first coordinate and the other along the second.",
      "Pair each key with the query and add matching products. The equal lengths let us see the effect of direction alone.",
    ],
  },
  'lesson-82': {
    question: "How does attention mix information?",
    application: "The stronger match sends six units and the weaker one sends one. The output is seven, between the two values. Attention can blend evidence without copying either source exactly.",
    steps: [
      "Take values four and eight. Give the first score zero and the second the natural log of three. What ratio will that create?",
      "Exponentiation undoes the logarithm. The first score becomes one and the second becomes three.",
      "There are four parts in total. Divide each amount by four to get shares that add to one.",
      "Only now use the values. A quarter of four contributes one. Three quarters of eight contribute six.",
    ],
  },
  'lesson-83': {
    question: "What stops a model from reading the answer?",
    application: "The first position can only copy four. The second can average four and eight to get six. Masking keeps training honest by giving each prediction only the context it will have during generation.",
    steps: [
      "Give both positions equal scores. Without a visibility rule, even the first position could read the future.",
      "At the first position block the second score before taking softmax. Negative infinity stands for a contribution of zero after exponentiation.",
      "At the second position both sources are legal. Their equal scores give them equal shares.",
      "The first output receives all of four. The second receives half of four and half of eight. Identical raw scores produced different mixtures.",
    ],
  },
  'lesson-84': {
    question: "Why keep several attention heads?",
    application: "The two heads disagree about which source matters. Keeping both mixtures lets the next layer measure that disagreement. Averaging them immediately would lose the difference of 4.2.",
    steps: [
      "The first head puts nine tenths of its weight on two. Its mixture stays close to that smaller value.",
      "The second head reads the same values but puts four fifths on eight. Its answer shifts towards eight.",
      "Keep both answers side by side. A final pair of weights, one and minus one, asks how much the first answer differs from the second.",
    ],
  },
  'lesson-85': {
    question: "Which operation lets words affect each other?",
    application: "Changing one input changes the shared average in this example. Attention carries that change across positions. The following local transformation processes each updated position separately.",
    steps: [
      "Start with two positions holding two and six. Leave normalisation aside to isolate the routes information takes.",
      "Use equal attention at each position. Both read the average of two and six, giving the same message of four.",
      "Add that message to each original input. The skip connection preserves their difference even though attention sent identical messages.",
      "Let the local branch return half its own input. Adding those separate corrections yields nine and fifteen without another exchange.",
    ],
  },
  'lesson-86': {
    question: "Why can translation use a rectangular attention map?",
    application: "A two-position reply can inspect four source positions. The eight cells record possible matches. The source and reply can have different lengths because they supply different axes.",
    steps: [
      "The source sentence is already known. Four encoded positions supply four keys for each lookup.",
      "The reply has reached two positions. Each supplies a query, so we need two rows of matches.",
      "Each row compares its query with all four source keys. Multiplying rows by columns gives eight scores for this head.",
    ],
  },
  'lesson-87': {
    question: "Why can longer prompts cost so much?",
    application: "Doubling context doubles stored token features but quadruples the pairs in full attention. Efficient implementations can avoid storing the whole score grid even when they still compute those pairs.",
    steps: [
      "A hundred positions each supply a query and a key. Pair every query with every key to count the full grid.",
      "Double the length. The grid now has twice as many rows and twice as many columns. Those two factors multiply.",
      "Compare the token features. Each token still stores eight numbers, so only the number of rows doubles.",
    ],
  },
  'lesson-88': {
    question: "How does a generator assign a sequence probability?",
    application: "The chance of starting with A then B is 0.3. To score another prefix, follow its own choices in order. The distribution at each step can change with the text already present.",
    steps: [
      "The first choice divides all possible continuations into two groups. Six tenths start with A.",
      "Follow only the A branch. Half of the continuations remaining there next choose B.",
      "Half of six tenths is three tenths. Multiplying works here because the second probability already takes the first choice into account.",
    ],
  },
  'lesson-89': {
    question: "What can a one-number code forget?",
    application: "Two and eight share the same average as four and six. This encoder loses their separation. For compression, test which differences a decoder can still recover from the code.",
    steps: [
      "Compress the two inputs to their average. Five tells us the centre. Can we tell how far apart the values were?",
      "Give only that five to the decoder. Copying it twice reconstructs the centre in both positions.",
      "The reconstructed values miss by three in opposite directions. Squaring makes both count, producing mean error nine.",
    ],
  },
  'lesson-90': {
    question: "Why is it called a lower bound?",
    application: "The training score lies below the log probability by the size of the encoder’s mismatch. A better encoder alone can close that gap, even if the generator still gives the observation the same probability.",
    steps: [
      "Fix the observation x. The posterior asks which hidden codes z could have produced it. Bayes’ rule divides their joint probability by the probability of x.",
      "The encoder q guesses that posterior. Measure its mismatch by averaging the log probability ratio over codes drawn from the encoder.",
      "Substitute the first line. The log turns division into subtraction. The probability of x stays fixed as we average over codes, so it can leave the average.",
      "Split the joint probability into how likely the code was beforehand and how well that code explains the observation.",
      "Collect the terms. The first rewards reconstruction and the second charges for departing from the prior. The nonnegative posterior mismatch is the gap to the true log probability.",
    ],
  },
  'lesson-91': {
    question: "What signal teaches a generator?",
    application: "When the discriminator gives a generated sample a higher chance of being real, this generator loss falls. During the generator update we follow the slope through the discriminator while holding its weights fixed.",
    steps: [
      "The discriminator gives this sample only a one-in-five chance of being real. Taking the negative log makes that low score costly.",
      "Now it gives four chances in five. The log is closer to zero, so reversing its sign gives a much smaller cost.",
    ],
  },
  'lesson-92': {
    question: "Why does diffusion use square roots?",
    application: "After two steps, 64 percent of the original signal power remains. Multiply the original values by 0.8 to achieve that. Using 0.64 directly would weaken the signal twice over.",
    steps: [
      "At each step beta sets the variance contributed by fresh unit-variance noise. Here it contributes one fifth.",
      "The remaining four fifths is the fraction of the previous signal power carried forward.",
      "The second step keeps four fifths of what survived the first. Multiply the fractions to track the original contribution.",
      "Scaling a value scales its squared size by the square of that factor. Take the square root to go from retained power to amplitude.",
    ],
  },
  'lesson-93': {
    question: "Why is denoising harder at high noise?",
    application: "Recovering three worked because the noise estimate was exact. With less signal left, dividing by the smaller signal factor amplifies even a tiny estimation error. Real generation uses repeated estimates.",
    steps: [
      "Mix a clean value of three with a noise draw of minus one. Their weighted contributions are 2.4 and minus 0.6.",
      "Suppose a model correctly predicts that noise draw. Subtract its weighted contribution. Removing a negative brings the value back up.",
      "The remaining 2.4 is still a reduced signal. Divide by the retained amplitude to undo the original scaling.",
    ],
  },
  'lesson-94': {
    question: "How can a model move towards an unknown sample?",
    application: "During training we know both endpoints and can calculate the desired velocity. During generation the model supplies a direction and speed from the current point and time. Small steps trace the path.",
    steps: [
      "Time runs from zero to one. At first all weight belongs to two. As time passes the weight shifts to eight.",
      "The path gains six over one time unit. That constant rate is the velocity we want to learn in this example.",
      "Travel at that rate for a quarter unit. Add one and a half to the starting point to reach 3.5.",
    ],
  },
  'lesson-95': {
    question: "How do matching pairs train a search model?",
    application: "The matching item wins four fifths of the probability here. Training lowers loss by increasing its score relative to competing items. That encourages a query to rank its match ahead of distractors.",
    steps: [
      "Put the matching score first and a competing score second. Only their difference will matter after normalising.",
      "Exponentiation turns the scores into four parts and one part. The correct match receives four of the five.",
      "Take the negative log of the matching share. Raising that share towards one drives the cost towards zero.",
    ],
  },
  'lesson-96': {
    question: "How can the same rewards favour opposite actions?",
    application: "With a steep discount, three now beats the delayed eight. With a gentler discount, waiting wins. The discount changes the decision even when the environment stays fixed.",
    steps: [
      "The first option gives three immediately. No time passes before payment, so it receives its full weight.",
      "The other option gives eight after two delays. Each delay multiplies its contribution by the discount.",
      "Keeping half at each delay reduces eight to four and then two. That loses to the immediate three.",
      "Keep nine tenths at each delay instead. The delayed reward is now worth 6.48, enough to reverse the choice.",
    ],
  },
  'lesson-97': {
    question: "How can we value a decision before an episode ends?",
    application: "The next states are worth six on average. Discounting that estimate and adding today’s two gives five. The Bellman equation lets one step borrow information from estimates further ahead.",
    steps: [
      "Two possible next states have values four and twelve. Those numbers already include what could happen after reaching them.",
      "The lower value is three times as likely. Weight each by its chance. Each branch contributes three to the average.",
      "Half of the future value counts today. Add that three to the immediate reward of two. Discount the future only once.",
    ],
  },
  'lesson-98': {
    question: "When should Q-learning stop looking ahead?",
    application: "At a genuine terminal state the final reward is the whole target. Bootstrapping from another action would invent future value. A time limit that merely interrupts observation needs separate treatment.",
    steps: [
      "The stored estimate for taking this action is eight. The next observed outcome will test it.",
      "The episode ends with reward four. There are no later actions, so the future term contributes zero.",
      "The target falls four short of the estimate. A learning rate of one half closes half that gap, lowering the estimate to six.",
    ],
  },
  'lesson-99': {
    question: "Why compare reward with a baseline?",
    application: "An outcome of eight beats the usual five by three. Increasing the probability of this action makes sense for this sample. The same eight would discourage it if the usual return were ten.",
    steps: [
      "Subtract the expected return from the observed return. The excess of three is the estimated advantage of the chosen action.",
      "The policy already takes this action six times in ten. Its probability has four tenths of room left before reaching one.",
      "The chosen log probability has score slope one minus its probability. Multiply by negative advantage for a loss. Subtracting that negative slope raises the score.",
    ],
  },
  'lesson-100': {
    question: "What does PPO clipping actually limit?",
    application: "The objective gives this example no extra credit beyond 3.6. Other examples can still change the same parameters, so clipping alone cannot guarantee that the policy stays close.",
    steps: [
      "The chosen action rose from probability 0.4 to 0.6. Divide new by old. It is now one and a half times as likely.",
      "Its advantage is positive three. Without clipping, multiplying by the ratio gives credit of four and a half.",
      "The upper ratio limit is 1.2. For a positive advantage the smaller of the two credits wins, flattening the incentive past that point.",
    ],
  },
  'lesson-101': {
    question: "Could a system improve its score while wasting effort?",
    application: "The reward gives seven for a wasteful sequence and only two for a clean success. Evaluate completed tasks, failures and resource use separately to catch policies exploiting the scoring rule.",
    steps: [
      "Pay two points for every attempt. Five attempts collect ten points even before we ask whether they helped.",
      "Charge three points for one failure. Seven points survive, so repeated attempts still look attractive.",
      "A single successful action earns only two. The score rewards extra activity even if the task could have ended sooner.",
    ],
  },
  'lesson-102': {
    question: "Which earlier actions deserve credit?",
    application: "The final eight contributes two to the first return after two discounts. Working backwards lets every earlier decision account for later outcomes. Compare each return with its own state’s expected value.",
    steps: [
      "Keep the three rewards in time order. Each delay cuts a future reward’s contribution in half.",
      "Start at the end. There is no future term to estimate, so the last return is exactly eight.",
      "Step back once. Add the current zero to half of eight. Even an action with zero immediate reward can precede a valuable outcome.",
      "Step back again. Add the first reward of one to half of four. The first action now has a return of three.",
    ],
  },
  'lesson-103': {
    question: "How does one sentence create training examples?",
    application: "A B A provides two next-token targets when we use the first token as context. The first prediction gets a larger penalty because it put less probability on the token that occurred.",
    steps: [
      "Treat A and B as a prompt and the final A as a reply. Join them into one sequence of three tokens.",
      "Leave the last token out of the input list. The two positions can now predict what follows each of them.",
      "Shift the original sequence left by one position to find the targets. The first A predicts B and the following B predicts A.",
      "Read only the probability assigned to each correct target. The model gave B a quarter and the final A a half.",
      "Small probabilities have larger negative logs. Add both costs and divide by two because both predictions count in this training pass.",
    ],
  },
  'lesson-104': {
    question: "How should we compare language models?",
    application: "Perplexity near 2.83 corresponds to a typical correct-token probability near 0.354. Compare on the same held-out text with compatible tokenisation. Changing the token units can change the score.",
    steps: [
      "Return to the two correct-token chances. Multiply a quarter by a half to get the probability of that continuation given its starting context.",
      "Find one equal chance that would give the same product twice. The side of a square with the same area is the square root.",
      "Invert that typical chance. A larger correct-token probability now gives a smaller effective number of equally likely choices.",
    ],
  },
  'lesson-105': {
    question: "Why can the model read a prompt without learning to repeat it?",
    application: "The prompt helps predict the reply, but only the reply position contributes a direct loss here. Gradients can still travel through the computations that processed the prompt.",
    steps: [
      "Use the same targets B and A from next-token training. This time only the last A belongs to the reply.",
      "The first prediction has seen A. The second has seen A and B. Leave both contexts intact.",
      "Give the first mistake a weight of zero because its target belongs to the prompt. Give the reply mistake a weight of one.",
      "Multiply the losses by those weights. Divide by the sum of the weights because only one target contributed.",
    ],
  },
  'lesson-106': {
    question: "What does a low-rank adapter save?",
    application: "The update still fits all 48 positions, but only 28 numbers need training here. The saving comes from restricting how independently those positions can change. The original matrix stays frozen.",
    steps: [
      "An eight by six matrix has forty-eight entries. A completely independent correction would need another forty-eight numbers.",
      "Send the change through two intermediate coordinates. The first factor needs sixteen entries and the second twelve.",
      "The inner dimensions match and are summed away. The product has the original shape, but its columns share at most two independent directions.",
    ],
  },
  'lesson-107': {
    question: "Can a reward score of thirteen prove improvement?",
    application: "Adding ten to both replies changes neither their gap nor the predicted preference. Compare replies under the same scoring rule before treating a higher absolute number as progress.",
    steps: [
      "Give the two replies scores of three and one. What evidence favours the first reply?",
      "Subtract the second score from the first and pass the gap through a sigmoid. A gap of two gives about an 88 percent chance of preferring the first.",
      "Raise both scores by ten. The extra tens cancel in the subtraction, leaving exactly the same preference.",
    ],
  },
  'lesson-108': {
    question: "Why might higher reward lose during alignment?",
    application: "The second policy gains 0.3 in reward but pays an extra 0.6 for moving away from the reference. The chosen penalty sets the price of changing behaviour.",
    steps: [
      "The first policy earns one. Charge twice its measured divergence from the reference policy. Eight tenths remain.",
      "The other policy earns more but diverges much further. The larger deduction leaves only half a unit of the objective.",
    ],
  },
  'lesson-109': {
    question: "What does direct preference optimisation compare?",
    application: "The chosen reply improved relative to its reference while the rejected one lost ground. Their relative change gives preference probability 0.8 here. This differs from the probability of generating either reply.",
    steps: [
      "Compare the chosen reply with its own reference probability. The new model makes it twice as likely.",
      "Repeat for the rejected reply. Its chance has halved relative to the reference.",
      "Subtract the log ratios. A difference of logs is the log of a quotient. Twice divided by half gives a fourfold advantage.",
      "With preference scale one, four-to-one odds mean four of five parts favour the preferred reply.",
      "Charge the negative log of the preference probability. Increasing the relative advantage of the preferred reply lowers that cost.",
    ],
  },
  'lesson-110': {
    question: "Why can the same model give different replies?",
    application: "After filtering, the leading token still has only a 62.5 percent chance. Sampling can choose the runner-up. Always taking the largest probability would remove that variation at this step.",
    steps: [
      "The three possible next tokens share one unit of probability. The first holds half.",
      "Keep the two most likely tokens. Removing the third leaves only eight tenths to sample from.",
      "Divide each surviving chance by that remaining total. The shares now fill one whole while keeping the same relative odds.",
    ],
  },
  'lesson-111': {
    question: "Why does a longer chat consume more memory?",
    application: "Each extra position adds 96 bytes in this tiny model. Caching lets later queries reuse earlier keys and values. The price of avoiding that repeated work is a growing store for each active sequence.",
    steps: [
      "For one token in one head, keep a key of length four and a value of length four. That makes eight numbers.",
      "Each of three layers has two such heads. Six copies of those eight numbers are needed per position.",
      "At two bytes per number, the forty-eight entries occupy ninety-six bytes. Multiply by the number of stored positions to budget a sequence.",
    ],
  },
  'lesson-112': {
    question: "Will four-bit weights halve model memory?",
    application: "Against eight-bit weights the raw storage halves. Actual memory also includes numbers that describe the scale, temporary calculations and cached context. Check the full footprint before choosing a device.",
    steps: [
      "A byte contains eight binary digits. Each digit has two possible settings.",
      "A four-bit code uses half a byte. Pack two such codes side by side to fill one byte.",
      "A hundred weights require four hundred bits. Split those into groups of eight to get fifty bytes before any extra data.",
    ],
  },
  'lesson-113': {
    question: "Is the model learning each time it answers?",
    application: "A fixed weight of three and bias of two produce both five and fourteen. A different response can come entirely from a different input. Check whether training actually changed stored settings.",
    steps: [
      "Freeze the learned rule after training. Neither the multiplier nor the added amount will change during these predictions.",
      "Supply one as input. The multiplication contributes three and the bias contributes two.",
      "Replace only the input with four. The multiplication now contributes twelve, while the same bias still adds two.",
    ],
  },
  'lesson-114': {
    question: "Should we retrieve more passages?",
    application: "Two of three returned passages help, but two relevant ones are missing. If an answer needs a missing fact, improving the shortlist matters more than rearranging the passages already found.",
    steps: [
      "First identify all passages known to contain useful evidence. The numbers are document identifiers, not scores.",
      "The system returns three IDs. Compare them with the relevant set. Only one and three occur in both.",
      "Precision starts from what came back. Two useful passages among three returned measures how clean the shortlist is.",
      "Recall starts from everything useful. Two found among four available measures how much evidence survived.",
    ],
  },
  'lesson-115': {
    question: "Why can a document be found but never used?",
    application: "Only three complete passages fit once the reply budget is protected. Rank the evidence before inserting it into a prompt. Otherwise the crucial passage may be the one left outside.",
    steps: [
      "Treat eight hundred positions as the shared limit for the prompt and its continuation.",
      "Instructions use 150, the question uses fifty and the reply needs room for two hundred. Subtract their total from the limit.",
      "Four hundred positions remain. Three full passages use 360. The leftover forty cannot hold a fourth, which is why we round down.",
    ],
  },
  'lesson-116': {
    question: "Why check tool arguments separately?",
    application: "Out of a hundred requests we expect about 72 to have both the correct tool and correct arguments. Verify execution and the final result too. A valid request can still fail.",
    steps: [
      "The first decision is which tool to call. Nine out of ten requests reach the correct tool.",
      "Among just those correct selections, four out of five also supply the right arguments. The group being measured is now smaller.",
      "Take eighty percent of the surviving ninety percent. Multiplication works because the second rate was measured inside the first group.",
    ],
  },
  'lesson-117': {
    question: "Why can a larger image make attention expensive?",
    application: "Sixteen image patches and eight text tokens give 576 possible pairs in full attention. Smaller patches keep finer detail but create more positions that must exchange information.",
    steps: [
      "Divide the thirty-two pixels along one side into non-overlapping patches eight pixels wide. Four fit across.",
      "The image is square, so four patches also fit downwards. Count the whole grid by multiplying across by down.",
      "Represent each patch by one vector of the same width as a text vector. Eight text tokens bring the total sequence length to twenty-four.",
      "Each of the twenty-four queries can compare with twenty-four keys in full attention. A mask could exclude some of these pairs.",
    ],
  },
  'lesson-118': {
    question: "Are nine wins in twelve comparisons convincing?",
    application: "Under independent fair comparisons, nine or more wins occur in 299 of 4,096 sequences, about 7.3 percent. Count the more extreme outcomes too before judging whether chance is plausible.",
    steps: [
      "Suppose each of twelve comparisons ends in a win or a loss. Exactly nine wins leaves three positions to fill with losses.",
      "Pick the loss positions one after another. Twelve choices remain for the first, eleven for the second and ten for the third.",
      "Each set of three positions was counted six times because we could pick it in six orders. Divide out those duplicates.",
      "Two choices at each of twelve positions give 4,096 sequences. Exactly nine wins accounts for 220. Add 66, twelve and one for ten, eleven and twelve wins.",
    ],
  },
  'lesson-119': {
    question: "How do we estimate training compute?",
    application: "This dense calculation costs roughly 48,000 arithmetic operations. Doubling either the active weights or token count roughly doubles the estimate. Memory traffic and attention can change actual runtime.",
    steps: [
      "Count two hundred dense weights used for each of forty tokens. Their product counts how many times the weights participate.",
      "Each use multiplies an input by a weight and adds the contribution to a total. Counting both gives sixteen thousand forward operations.",
      "Backpropagation needs comparable products for weight and input gradients. Three passes of roughly the same cost explain the factor of six.",
    ],
  },
  'lesson-120': {
    question: "How large is a rise in model errors?",
    application: "Two errors per hundred becoming three means ten more errors per thousand predictions. Reporting the starting rate alongside the change makes a monitoring alert easier to judge.",
    steps: [
      "Use the same definition of error in both periods. The rate goes from two in a hundred to three in a hundred.",
      "Subtract the percentages directly. The gap is one percentage point.",
      "Compare the extra one with the original two. The increase is half the original error rate, or fifty percent.",
    ],
  },
  'lesson-121': {
    question: "Why might strong evidence only bring us to a tie?",
    application: "A was initially four times less likely than B. Evidence four times more likely under A exactly offsets that disadvantage. Bayesian updating keeps track of both pieces of information.",
    steps: [
      "Start with two possibilities. Divide their prior probabilities to get odds of one to four for A against B.",
      "The observation has chance 0.8 under A and 0.2 under B. Their ratio tells us how strongly this observation favours A.",
      "Multiply the starting odds by the evidence ratio. Odds of one mean a tie, so each possibility now has probability one half.",
    ],
  },
  'lesson-122': {
    question: "Would more training data remove all uncertainty?",
    application: "Four units of variance come from disagreement between models. Two remain inside their predictions. More informative data may reduce disagreement while the outcome itself stays noisy.",
    steps: [
      "Give the two models equal weight. Their central predictions of four and eight balance at six.",
      "Measure both predictions from six. Each is two away. The average squared gap between their centres is four.",
      "Even a fixed model allows several outcomes. Average the two within-model variances of one and three to get two.",
      "The law of total variance adds the spread of the centres and the average spread around those centres. Both are already squared quantities.",
    ],
  },
  'lesson-123': {
    question: "What can a smaller model learn from soft targets?",
    application: "Both examples have the same winning class, yet only the first is a close call. Distillation gives the student information about plausible alternatives that a single winning label throws away.",
    steps: [
      "Compare two probability pairs from a teacher. The first splits its support fairly evenly. The second assigns almost everything to one class.",
      "Keep only the largest entry’s label. Both pairs now give exactly the same instruction to the student.",
      "Divide the larger chance by the smaller. The teacher favours one answer by a factor of 1.5 in one case and 99 in the other.",
    ],
  },
  'lesson-124': {
    question: "Does a token use every expert?",
    application: "Only two selected experts contribute to this output of six. Sparse routing can save computation per token while storage must still accommodate experts used by other tokens.",
    steps: [
      "The router has kept two experts with original shares of a half and a quarter. Some probability was left behind.",
      "The selected shares total three quarters. Divide each by that total to restore a complete mixture without changing their ratio.",
      "The first expert sends two units and the other sends four. The smaller routing share can contribute more when its value is larger.",
    ],
  },
  'lesson-125': {
    question: "Can we shrink the cache without losing query heads?",
    application: "Sixteen queries still ask different questions. Sharing four sets of keys and values cuts their cache storage by three quarters at fixed width. It does not remove three quarters of the queries.",
    steps: [
      "Begin with sixteen query heads. With separate keys and values each would need its own cached pair.",
      "Place four queries in each group. Every group reads the same key and value pair within that group.",
      "Compare four stored pairs with the original sixteen. One quarter of the cache entries remain.",
    ],
  },
  'lesson-126': {
    question: "What does a state remember without storing the sequence?",
    application: "After two silent steps the original input still contributes 3.84 to the state. This fixed-size summary is cheap to carry forward but cannot generally recover every earlier input separately.",
    steps: [
      "At each step retain eighty percent of the old state and add twice the new input. These are two different routes into memory.",
      "Start at zero and send in three. The old route contributes nothing and the new route contributes six.",
      "Send in two zeros. Six falls to 4.8 and then 3.84. The exponent counts the delays since the original input arrived.",
    ],
  },
  'lesson-127': {
    question: "Why compare replies to the same prompt?",
    application: "The best reply sits about 1.225 group standard deviations above its peers. A common bonus changes none of the rankings. Equal rewards give no preference signal and require safe handling of zero spread.",
    steps: [
      "Score three replies to the same prompt. Their mean reward is three.",
      "Subtract that mean from each score. The middle reply is now neutral. The others lie equally far on opposite sides.",
      "Square the gaps and average across all three replies. Take the square root to measure spread in reward units.",
      "Divide the best reply’s excess of two by that spread. This expresses its advantage relative to how varied the group was.",
    ],
  },
  'lesson-128': {
    question: "How should workers combine gradients?",
    application: "The six-row worker represents three times as many examples as the two-row worker. Weighting by counts gives four. For language models the relevant counts may be the tokens that actually contributed loss.",
    steps: [
      "The first worker averaged two examples and reported one. Multiply by two to recover their total contribution.",
      "The second worker averaged six examples and reported five. Its total is thirty.",
      "Add both totals and divide by all eight examples. This gives every example equal influence, assuming both workers used the same weights.",
      "Averaging the two reports directly gives three. That gives a row on the smaller worker three times the influence of a row on the larger one.",
    ],
  },
  'lesson-129': {
    question: "What should a forecasting model beat?",
    application: "Repeating the last observation misses by three. Evaluate a new method against that simple forecast at several dates, giving both exactly the history available at each date.",
    steps: [
      "Freeze time after the third observation. Four, seven and nine are the only measurements we may use.",
      "Predict that the latest value will persist. Write down nine before looking at the next observation.",
      "Now reveal twelve. It becomes available for future forecasts, but changing the previous prediction would leak information.",
      "The absolute value bars measure distance without direction. Twelve is three units above the forecast, so the error size is three.",
    ],
  },
  'lesson-130': {
    question: "Can the gap between groups be called an effect?",
    application: "Random assignment supports interpreting the gap of three as an estimate of the average treatment effect. With only four observations the estimate can still be noisy. Selection by choice would need further assumptions.",
    steps: [
      "Two randomly assigned treated units have outcomes six and ten. Their average is eight.",
      "The untreated group has outcomes four and six. Its average of five estimates what we would expect without treatment.",
      "Subtract the untreated average from the treated average. The positive sign says the treated group scored higher in this experiment.",
    ],
  },
  'lesson-131': {
    question: "What did one training step actually teach the model?",
    application: "The reply probability rose from a half to about 0.577. Only the output weights moved on this first step because their old zeros blocked the returning signal. Later steps can change earlier layers too.",
    steps: [
      "Reuse the prompt from fine-tuning. At B the query is one. The positive key scores two more than its rival, so it receives most of the attention.",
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
    application: "Model B beat the constant baseline on these two untouched cases. Before claiming broader success, check the split, metric, baseline and range of likely errors. New tuning needs another independent test.",
    steps: [
      "Use validation loss to choose a model. Smaller is better for this loss, so B wins. Keep the final test hidden during this choice.",
      "Freeze B before revealing the test answers. Compare each prediction with its own target, keeping the two rows aligned.",
      "The misses have sizes one and two. Their average is 1.5 in the original units, making it easy to interpret.",
      "A constant guess of five misses by one and four. Its mean miss is 2.5. Beating this simple rule gives our result a meaningful comparison.",
    ],
  },
};
