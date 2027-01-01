// The spoken line and its visual share an index. Keep TeX out of narration.
export type Frame = [formula: string, narration: string];
export interface Film { earlier?: string; frames: Frame[] }
export const films: Record<string, Film> = {
  'intro-1': { frames: [
    ["1\\to3\\quad 2\\to5\\quad 3\\to7","Look at the three dots. Each one is an answer we already know. Where would you put a fourth dot?"],
    ["+1\\ \\longrightarrow\\ +2","Move one step to the right. The answer climbs two steps. Try doubling each input."],
    ["2,\\ 4,\\ 6","The new dots miss every answer. But look at the gaps. Every one is exactly one step short."],
    ["2x+1","Lift the whole line by one. Now a single rule fits all three dots. That rule is our model. The letter x stands for the input."],
    ["2(4)+1=9","At four the line reaches nine. That hollow dot is a prediction. Only a new observation can tell us if the pattern continues."],
  ] },
  'intro-2': { earlier: 'intro-1', frames: [
    ["4\\ \\longrightarrow\\ {?}","We have an input of four. Before seeing the answer, what can we actually know?"],
    ["4\\ \\longrightarrow\\ 9","Doubling and adding one gives nine. This came from our rule, so we call it a prediction."],
    ["9\\quad\\text{versus}\\quad 11","Now we measure eleven. That observation is the target. Keeping the two numbers separate lets us see the model missed by two."],
  ] },
  'intro-3': { earlier: 'intro-2', frames: [
    ["2x+1\\qquad 2(x+1)","Do these rules give the same answer? Give each an input of three."],
    ["2(3)+1=7","On the left we double three, then add one. The extra one is added just once."],
    ["2(3+1)=8","On the right we double the whole group. That extra one gets doubled too. The brackets tell us what travels together."],
  ] },
  'intro-4': { earlier: 'intro-3', frames: [
    ["\\hat y=wx+b","Every guess is three too small. Which of these two settings can fix every guess at once?"],
    ["x=0\\quad\\Rightarrow\\quad\\hat y=b","Try zero. Multiplying zero by any weight gives zero, so changing the weight cannot fix this case."],
    ["b\\longrightarrow b+3","Raise the bias by three. Every prediction rises by three, including the one at zero. The bias sets the starting height."],
  ] },
  'intro-5': { earlier: 'intro-2', frames: [
    ["+2\\qquad -2","One prediction is two too high. The next is two too low. What does the average error tell us?"],
    ["(+2-2)/2=0","Zero. We have missed twice, yet opposite signs hide both mistakes."],
    ["2^2=4\\quad(-2)^2=4","Square each error first. Multiplying a negative by itself gives a positive, so both misses survive."],
    ["(4+4)/2=4","Now the average is four. This is mean squared error. It can reach zero only when every prediction is right."],
  ] },
  'intro-6': { earlier: 'intro-5', frames: [
    ["1\\to3\\quad 2\\to5\\quad 3\\to7","One model remembers these exact pairs. Another doubles and adds one. How could you tell them apart?"],
    ["\\text{Training error}=0","On familiar inputs they tie. Checking the same answers again cannot settle it."],
    ["4\\to {?}","Reserve examples before fitting. See which rule works on those unseen inputs. Success on fresh cases like the ones we care about is called generalisation."],
  ] },
  'intro-7': { earlier: 'intro-6', frames: [
    ["\\text{Input}\\to\\text{Decision}","Two programs make the same decisions. Did both have to learn?"],
    [" \\text{Expert}\\to\\text{Rules}","Someone could write every rule by hand. That is one way to build an artificial intelligence system."],
    ["\\text{Examples}\\to\\text{Rules}","If experience shapes the rule, we have machine learning. Deep learning is one way to do this, using a sequence of learned layers."],
  ] },
  'lesson-1': { earlier: 'intro-3', frames: [
    ["f(x)=x+3\\quad g(x)=2x","Take two rules. One adds three. The other doubles. If we use both, should the order matter?"],
    ["1\\to4\\to8","Add first. The doubling rule receives four, so even the extra three gets doubled."],
    ["1\\to2\\to5","Reverse the order. Now the extra three arrives too late to be doubled. The same rules give five."],
    ["g(f(1))=8","Feeding one output into the next rule is composition. Read from the inside out to recover the order."],
  ] },
  'lesson-2': { earlier: 'intro-4', frames: [
    ["0\\to5\\qquad2\\to11","A straight line passes through these points. What should happen at input three?"],
    ["\\frac{11-5}{2-0}=3","We climbed six units in two steps. The slope tells us how much we climb per step. Here it is three."],
    ["y=3x+5","At zero we already had five. That starting height is the intercept. Three equal climbs take us to fourteen."],
  ] },
  'lesson-3': { earlier: 'lesson-2', frames: [
    ["2\\to4\\to {?}","Two sequences start at two, then four. One adds two. One doubles. Where do they separate?"],
    ["4+2=6\\quad 4(2)=8","At six and eight. Adding gives equal gaps. Doubling gives equal factors."],
    ["2\\cdot2^3=16","Double once more and we have sixteen. The small three counts how many doublings came after the starting two."],
  ] },
  'lesson-4': { earlier: 'lesson-3', frames: [
    ["1\\to2\\to4\\to8\\to16\\to32","Imagine knowing the finish but losing count of the steps. How many doublings took us from one to thirty-two?"],
    ["2^{\\,?}=32","The missing number is an exponent. Count the arrows. There are five."],
    ["\\log_2 32=5","A logarithm asks for that missing exponent. The little two tells us which repeated factor counts as one step."],
  ] },
  'lesson-5': { earlier: 'lesson-1', frames: [
    ["[3,\\ 5,\\ 8]\\qquad\\sum_{i=2}^3x_i","Is the two below the sum a number to add, or a place to start?"],
    ["x_2=5\\quad x_3=8","Start at position two. Its value is five. Stop at position three, whose value is eight."],
    ["5+8=13","The big Greek letter sigma asks us to add those selected values. Changing the lower limit changes which entries get through."],
  ] },
  'lesson-6': { earlier: 'lesson-3', frames: [
    ["1.004-1.003","These measurements differ by a thousandth. What if we store only two decimal places?"],
    ["1.00-1.00=0","Both round to the same number. The subtraction is correct for the stored values, yet the original gap has disappeared."],
    ["0.001\\ne0","Adding precision afterwards cannot recover discarded digits. Small differences between close numbers are especially vulnerable."],
  ] },
  'lesson-7': { earlier: 'lesson-5', frames: [
    ["[2,9]\\quad[9,2]","Both lists add to eleven. Are they interchangeable?"],
    ["\\text{Height}=2\\quad\\text{Width}=9","Let position one mean height. The first pair describes a wide rectangle."],
    ["\\text{Height}=9\\quad\\text{Width}=2","Swapping the entries makes it tall. A vector stores several numbers in order, so the position carries information."],
  ] },
  'lesson-8': { earlier: 'lesson-7', frames: [
    ["[1,2]\\quad[2,4]","Two arrows, two numbers. Can we mix these arrows to reach any point on a sheet?"],
    ["[2,4]=2[1,2]","The second arrow moves along the very same line. Adding, reversing or stretching it never takes us off that line."],
    ["a[1,2]+b[2,4]=[t,2t]","Call the total horizontal movement t. The vertical movement is forced to be twice that. All reachable points form the span."],
    ["[0,1]\\quad\\text{out of reach}","Zero horizontal movement forces zero vertical movement. To reach this point we need a genuinely new direction."],
  ] },
  'lesson-9': { earlier: 'lesson-7', frames: [
    ["[1,1]\\longrightarrow[4,5]","How far apart are these two points? Start by ignoring where the origin is."],
    ["[4-1,\\ 5-1]=[3,4]","Subtract the start from the finish. Three steps across and four up form a right triangle."],
    ["\\sqrt{3^2+4^2}=5","We want the straight path across the triangle. Pythagoras gives five. Translating both points together leaves that distance unchanged."],
  ] },
  'lesson-10': { earlier: 'lesson-7', frames: [
    ["[1,2]\\cdot[2,-1]","Neither arrow has length zero. Can their dot product still vanish?"],
    ["1(2)+2(-1)","Pair matching coordinates. The first pair contributes two. The second takes two away."],
    ["2-2=0","Those effects cancel exactly. The arrows meet at a right angle, so neither has any component along the other."],
  ] },
  'lesson-11': { earlier: 'lesson-10', frames: [
    ["a\\to3a","Triple one arrow without turning it. Should two arrows now count as more similar?"],
    [" (3a)\\cdot b=3(a\\cdot b)","The dot product triples because each matching product triples. It mixes size with direction."],
    ["\\frac{3(a\\cdot b)}{3\\Vert a\\Vert\\Vert b\\Vert}","Divide by both lengths. The extra three cancels. This gives cosine similarity for nonzero arrows, which measures alignment."],
  ] },
  'lesson-12': { earlier: 'lesson-8', frames: [
    ["[4,2]=4[1,0]+2[0,1]","What would a matrix do to this point? Break the trip into four steps right and two up."],
    ["[1,0]\\to[2,1]","Watch the first grid direction tilt. A single rightward step now goes two across and one up. That destination is the first column."],
    ["[0,1]\\to[0,3]","Now stretch the second direction. One upward step becomes three. That destination is the other column."],
    ["4[2,1]+2[0,3]=[8,10]","Count the same four and two steps on the new grid. We land at eight, ten. Matrix multiplication keeps track of this movement."],
  ] },
  'lesson-13': { earlier: 'lesson-12', frames: [
    ["[1,0]\\quad\\text{stretch and swap}","One matrix doubles horizontal distances. A second swaps the axes. Can we swap the order?"],
    ["[1,0]\\to[2,0]\\to[0,2]","Stretch first and then swap. The extra length ends up pointing vertically."],
    ["[1,0]\\to[0,1]\\to[0,1]","Swap first and there is no horizontal part to stretch. A matrix product records an ordered sequence. On a column the rightmost matrix acts first."],
  ] },
  'lesson-14': { earlier: 'lesson-13', frames: [
    ["3\\times2\\quad+\\quad[1,5]","Three rows, two columns, and just two biases. How can we add them?"],
    ["[2,4]+[1,5]=[3,9]","Each column has its own correction. Add one to the first column and five to the second."],
    ["[7,0]+[1,5]=[8,5]","The very same pair works on every row. Reusing it across a compatible dimension is broadcasting. A transpose would instead swap rows and columns."],
  ] },
  'lesson-15': { earlier: 'lesson-14', frames: [
    ["4\\times6\\times8","Four sentences have six positions each and eight numbers per position. How can we average each sentence?"],
    ["6\\times8\\ \\longrightarrow\\ 8","Look at one sentence. Average down its six positions separately for each feature. Eight numbers survive."],
    ["4\\times6\\times8\\to4\\times8","Repeat for all four sentences. Only the middle axis disappears. Averaging the first axis would mix different sentences."],
  ] },
  'lesson-16': { earlier: 'lesson-12', frames: [
    ["\\text{Area}=1","Start with a unit square. If we tilt and stretch its sides, how much space will it cover?"],
    ["[1,0]\\to[2,1]","Move the first side two across and one up. While the other side stays vertical the area doubles."],
    ["[0,1]\\to[1,3]","Now tilt the second side one across and three up. The shape leans, so width times height alone overcounts."],
    ["2(3)-1(1)=5","The diagonal product gives six. Subtract the cross term to get five. This determinant tells us the signed area scale."],
  ] },
  'lesson-17': { earlier: 'lesson-16', frames: [
    ["[x,y]\\to[x,0]","Can perfect arithmetic reverse this transformation?"],
    ["[2,3]\\to[2,0]","Every point drops onto the horizontal axis. Here we started three units up."],
    ["[2,9]\\to[2,0]","Start nine units up and we land at exactly the same point. Only one independent direction survives. Rank one explains why no inverse can recover the original pair."],
  ] },
  'lesson-18': { earlier: 'lesson-8', frames: [
    ["[6,4]\\quad\\text{old units}","Keep a point fixed. If both measuring arrows double in length, do its coordinates double too?"],
    ["6/2=3\\qquad4/2=2","Each new step travels twice as far. We need only three steps across and two up."],
    ["3[2,0]+2[0,2]=[6,4]","Rebuild the point from the new arrows. It lands exactly where it started. A change of basis changes how we describe the point."],
  ] },
  'lesson-19': { earlier: 'lesson-12', frames: [
    ["Av=-2v","A nonzero arrow becomes twice as long and points backwards. Can it still be an eigenvector?"],
    ["v\\to-v\\to-2v","The arrow reverses, then stretches. Both changes keep it on its original line."],
    ["\\lambda=-2","That is the defining feature of an eigenvector. The multiplier is its eigenvalue. The minus sign records the reversal."],
  ] },
  'lesson-20': { earlier: 'lesson-2', frames: [
    ["f(x)=x^2\\qquad x=2","A slope needs two points. How could we measure the slope at just one point?"],
    [" \\frac{9-4}{3-2}=5","Start at two and step all the way to three. The slope is five, but we included a steeper part of the curve."],
    [" \\frac{(2+h)^2-4}{h}=4+h","Call the step h. Expand the square and cancel a factor of h. A smaller step makes the extra term smaller too."],
    ["h\\to0\\quad\\Rightarrow\\quad4+h\\to4","The points draw together and the line settles on slope four. We took a limit without ever dividing by zero."],
  ] },
  'lesson-21': { earlier: 'lesson-20', frames: [
    ["x^3\\quad x^3+100","One curve is a hundred units higher. Does it climb faster?"],
    ["(b^3+100)-(a^3+100)","Compare heights at any two positions. Both ends receive the same extra hundred, so it cancels."],
    ["f'(x)=3x^2","Every measured rise is unchanged, even as the points approach each other. Both curves have the same derivative."],
  ] },
  'lesson-22': { earlier: 'lesson-21', frames: [
    ["x\\to3x\\to(3x)^2","At input two, the middle value is six. Is the final slope just the slope of a square at six?"],
    ["2(6)=12","Twelve measures how quickly the square changes with its own input. We still have to reach that input."],
    ["3\\times12=36","The middle value changes three times as fast as the original input. Multiply the two local rates to get thirty-six. That is the chain rule."],
  ] },
  'lesson-23': { earlier: 'lesson-20', frames: [
    ["0\\to4\\quad\\text{in 3 seconds}","A rate climbs steadily from zero to four units per second. How much accumulates?"],
    ["4(3)=12","Twelve would require the final rate for all three seconds. The graph actually fills only half that rectangle."],
    ["\\tfrac12(3)(4)=6","The area is six units. Integration adds the contributions from tiny time intervals while allowing the rate to change."],
  ] },
  'lesson-24': { earlier: 'lesson-20', frames: [
    ["x^2\\quad -x^2","Both curves have a horizontal tangent at zero. Is zero a minimum for both?"],
    ["2x\\qquad -2x","Look at the slopes as we move right. The first goes from negative to positive. The other does the reverse."],
    ["2\\qquad -2","The second derivative measures how the slope changes. Positive gives a valley here and negative gives a peak."],
  ] },
  'lesson-25': { earlier: 'lesson-22', frames: [
    ["L=(wx+b)^2","Why does a weight change affect loss differently from an equal bias change?"],
    ["\\Delta b\\quad\\text{or}\\quad x\\,\\Delta w","The bias reaches the inside unchanged. A weight adjustment arrives multiplied by the input."],
    ["2(wx+b)\\quad\\text{and}\\quad2(wx+b)x","Both pass through the same square. Only the weight slope carries that extra input factor. Holding the other settings fixed gives a partial derivative."],
  ] },
  'lesson-26': { earlier: 'lesson-25', frames: [
    ["\\nabla L=[3,-4]","One slope is positive and one is negative. Which way takes us downhill fastest locally?"],
    ["-[3,-4]=[-3,4]","Decrease the first setting and increase the second. Reverse the whole gradient to combine both effects."],
    ["[-3/5,4/5]","The arrow has length five. Divide by five to describe direction alone. The size of the step is a separate choice."],
  ] },
  'lesson-27': { earlier: 'lesson-26', frames: [
    ["L=x^2-y^2","Both slopes vanish at the centre. Have we found a minimum?"],
    ["L(1,0)=1","Move along the first axis and the value increases. So far it looks like a valley."],
    ["L(0,1)=-1","Move along the other axis and the value falls. This is a saddle point. A zero gradient alone cannot certify a minimum."],
  ] },
  'lesson-28': { earlier: 'intro-5', frames: [
    ["[5,5,5]\\quad\\text{mean }5","All three errors are five. If I keep the average at five, how different could the individual errors look?"],
    ["[0,0,15]\\quad\\text{mean }5","Move all the error into the last example. Now two predictions are perfect and one misses badly. The total is still fifteen."],
    ["\\text{Median}\\quad5\\to0","The middle observation dropped to zero. A distribution shows how often each value occurs. A single average hid that change."],
  ] },
  'lesson-29': { earlier: 'lesson-28', frames: [
    ["x-\\mu=6","Two observations are both six units above their means. Should they look equally unusual?"],
    [" \\sigma_1=2\\quad \\sigma_2=12","Change the measuring stick. One group usually spreads out by two units around its centre. The other has a standard deviation of twelve."],
    ["6/2=3\\quad6/12=0.5","Count the number of standard deviations in each gap. Three versus half. This signed distance in standard units is the z-score."],
    ["z=\\frac{x-\\mu}{\\sigma}","Subtracting the mean moves the centre to zero. Dividing by the spread makes one standard deviation our new unit."],
  ] },
  'lesson-30': { earlier: 'lesson-29', frames: [
    ["\\sigma=6\\qquad n=4","If one reading has a standard deviation of six, how much will the average of four independent readings fluctuate?"],
    ["\\operatorname{Var}(\\text{sum})=4(6^2)","For independent readings with equal spread, variances add. The square root gives a standard deviation of twelve for the sum."],
    ["12/4=3","Averaging divides that sum by four. The spread falls to three. Copying one reading four times would give no such reduction."],
  ] },
  'lesson-31': { earlier: 'lesson-29', frames: [
    ["1\\ \\mathrm{m}=100\\ \\mathrm{cm}","Change lengths from metres to centimetres. Should their relationship with weight suddenly become stronger?"],
    ["\\operatorname{Cov}(100X,Y)=100\\operatorname{Cov}(X,Y)","Every gap from the mean is now a hundred times as large for length. Covariance scales by that same factor."],
    ["r=\\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y}","Correlation divides by both spreads. The length spread also grows a hundredfold. Those factors cancel and the correlation stays put."],
  ] },
  'lesson-32': { earlier: 'lesson-28', frames: [
    ["8\\ \\text{out of}\\ {?}","A detector caught eight positives. Can it be eighty percent successful and forty percent successful on exactly the same data?"],
    ["\\frac8{8+2}=80\\%","Keep only the actual positives. Eight were caught and two were missed. Among these ten, eight were flagged."],
    ["\\frac8{8+12}=40\\%","Now keep only the flags. The same eight are joined by twelve false alarms. Of these twenty, only eight were positive."],
    ["P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}","The overlap never moved. The condition on the right of the bar tells us which group to keep. That group supplies the denominator."],
  ] },
  'lesson-33': { earlier: 'lesson-28', frames: [
    ["0\\quad\\text{or}\\quad10","An outcome can only be zero or ten. Could its expected value be two?"],
    ["P(10)=0.2\\quad P(0)=0.8","Imagine five trials in those proportions. One ten and four zeros total ten."],
    ["0.2(10)+0.8(0)=2","Spread that total over five trials. Two is the long-run average we expect, even though a single trial can never give two."],
  ] },
  'lesson-34': { earlier: 'lesson-4', frames: [
    ["P=0.8","How can an eighty percent chance turn into the number four?"],
    ["\\text{odds}=0.8/0.2=4","Compare success with failure. For every one failure we expect four successes. Swap their names and the odds become a quarter."],
    ["\\log(1/4)=-\\log4","Taking a logarithm turns reciprocals into opposites. Log-odds place equally likely outcomes at zero and opposite preferences on opposite sides."],
  ] },
  'lesson-35': { earlier: 'lesson-34', frames: [
    ["\\checkmark\\quad\\checkmark\\quad\\times","Two successes and one failure. Why would perfect confidence in success be a terrible fit?"],
    ["L(p)=p^2(1-p)","Multiply the chances of these independent observations. If success is certain, the failure makes the whole product zero."],
    ["\\hat p=2/3","The product peaks at two thirds. Maximum likelihood chooses the setting that makes the observations we actually saw most plausible."],
  ] },
  'lesson-36': { earlier: 'lesson-32', frames: [
    ["5\\ \\text{wins in}\\ 5","Five independent wins in a row. How surprising is that if each side has an equal chance?"],
    ["(1/2)^5=1/32","For a side chosen beforehand, this is the most extreme winning result possible. Under a fair comparison it occurs once in thirty-two trials of five."],
    ["\\text{Data given fairness}\\ne\\text{fairness given data}","This one-sided p-value assumes fairness and asks about the data. It cannot tell us the probability that fairness itself is true."],
  ] },
  'lesson-37': { earlier: 'lesson-4', frames: [
    ["p=\\tfrac18","Why is an outcome with probability one eighth worth three bits of surprise?"],
    ["1\\to\\tfrac12\\to\\tfrac14\\to\\tfrac18","Count the halvings. Each halves the chance and adds one bit of surprise. It takes three."],
    ["-\\log_2(1/8)=3","The logarithm counts those steps. Average this surprise over the possible outcomes using their probabilities and we get entropy."],
  ] },
  'lesson-38': { earlier: 'lesson-37', frames: [
    ["p=q=[0.5,0.5]","A model knows a coin is perfectly fair. Should its prediction loss be zero?"],
    ["-\\log_2(0.5)=1","Either result still costs one bit. Even the best possible probabilities cannot remove the coin’s randomness."],
    ["H(p,q)-H(p)=1-1=0","Subtract the uncertainty already in the coin from cross-entropy. What remains is the extra cost of a mismatched prediction. Here this KL divergence is zero."],
  ] },
  'lesson-39': { earlier: 'lesson-37', frames: [
    ["B=A","A fair bit is copied into another bit. How much can looking at the copy teach us?"],
    ["H(A)=1\\quad H(A\\mid B)=0","Before seeing it we have one bit of uncertainty. Once we see the copy there is no uncertainty left."],
    ["I(A;B)=1-0=1","The reduction is the mutual information. A completely independent bit would leave us just as uncertain as before."],
  ] },
  'lesson-40': { earlier: 'lesson-3', frames: [
    ["[2,0]\\to[12,10]","Give both scores ten extra points. Should the winning class become more confident?"],
    ["e^{12}=e^{10}e^2","Softmax exponentiates each score. Adding ten multiplies every exponential by the same enormous factor."],
    ["\\frac{e^{10}e^2}{e^{10}(e^2+1)}=\\frac{e^2}{e^2+1}","Dividing by the sum cancels that factor. Score gaps determine the probabilities. Subtracting the largest score is therefore safe and helps avoid overflow."],
  ] },
  'lesson-41': { earlier: 'lesson-29', frames: [
    ["\\mu_{\\rm train}=10\\quad \\sigma_{\\rm train}=2","A new observation is fourteen. Why keep our old training mean and spread?"],
    ["z=(14-10)/2=2","The model learned that this number means two standard deviations above the training centre."],
    ["14-14=0","Centre the new observation on itself and it looks ordinary. Fit transformations using training data. Use validation for choices and reserve the test set for the final check."],
  ] },
  'lesson-42': { earlier: 'lesson-2', frames: [
    ["y_1=2\\quad y_2=8","Two observations at the same input disagree. Our line can only give one answer here. Where should it pass?"],
    ["\\hat y=2\\quad 0^2+6^2=36","Pass through the first point. One error disappears, but the other is six. Squaring makes that mistake expensive."],
    ["\\hat y=5\\quad 3^2+3^2=18","Move halfway. Now both predictions miss, yet the total squared error is cut in half."],
    ["(5+t-2)^2+(5+t-8)^2=18+2t^2","Move either way by an amount t. The linear changes cancel, leaving an extra square. Five really is best for these two rows. Least squares balances all the rows this way."],
  ] },
  'lesson-43': { earlier: 'lesson-34', frames: [
    ["s=0\\quad p={?}","A logistic classifier gives a score of zero. Why might it still predict a fifty percent chance?"],
    ["\\text{odds}=e^0=1","The score represents log-odds. Undo the logarithm and success and failure have equal weight."],
    ["p=1/(1+1)=0.5","One equal part out of two is half. The logistic function converts a score anywhere on the number line into a probability."],
  ] },
  'lesson-44': { earlier: 'lesson-41', frames: [
    ["\\text{Training error}\\approx0","A model fits every training set beautifully. Why could you still distrust its next guess?"],
    ["\\hat y_1=3\\qquad\\hat y_2=17","Keep the test input fixed. Train on a different sample. If the answer jumps from three to seventeen, the fitted rule depends strongly on which rows it saw."],
    ["\\text{Large variation across fits}","This is high variance. If all fits agreed but consistently missed in the same direction, we would investigate bias instead."],
  ] },
  'lesson-45': { earlier: 'lesson-44', frames: [
    ["[3,0]\\quad[2,2]","Two models fit equally well. Which one has smaller weights? The answer depends on what we count."],
    ["L_1:\\quad3<4","Add absolute values. Concentrating everything in one weight wins here."],
    ["L_2^2:\\quad9>8","Square before adding. Now the large weight is so costly the second model wins. The penalty changes what kind of solution training prefers."],
  ] },
  'lesson-46': { earlier: 'lesson-26', frames: [
    ["L(w)=(w-3)^2","We want the bottom of this curve. At weight one, how could the local slope tell us where to go?"],
    ["L'(1)=2(1-3)=-4","The line falls to the right. Subtracting a negative slope moves the weight right. How far should we move?"],
    ["1-0.25(-4)=2","Use a quarter of the slope. We land at two and the loss falls from four to one. Recompute the slope here before the next step."],
    ["1-1.25(-4)=6","Try the original step again with a larger learning rate. We cross the minimum and land at six. Loss rises to nine. Direction alone cannot choose a safe distance."],
  ] },
  'lesson-47': { earlier: 'lesson-46', frames: [
    ["g_1=6\\qquad g_2=-4","Could a one-example update move the opposite way to a full training step?"],
    ["(6-4)/2=1","Together the two slopes average to one. Subtracting that positive slope reduces the weight."],
    ["w-\\eta(-4)>w","Choose just the second example and we increase the weight instead. Random mini-batches trade cheaper updates against uncertainty in the direction."],
  ] },
  'lesson-48': { earlier: 'lesson-32', frames: [
    ["8\\ \\text{caught}\\quad2\\ \\text{missed}","Which mistake matters more, missing a positive or raising an unnecessary alarm? Watch which dots we count."],
    ["\\text{Recall}=8/10","Recall asks how many actual positives we found. The two misses stay in the denominator."],
    ["\\text{Precision}=8/20","Precision asks how many alerts were justified. The twelve false alarms now count against us. The two metrics differ because they ask different questions."],
  ] },
  'lesson-49': { earlier: 'lesson-19', frames: [
    ["[-1,-1]\\ [0,0]\\ [1,1]","These three points need two coordinates each. Could we store just one number per point and still recover them?"],
    ["\\text{Across}\\quad[0,0,0]","Look across the diagonal. All the points cast the same shadow. This coordinate cannot distinguish them."],
    ["\\text{Along}\\quad[-\\sqrt2,0,\\sqrt2]","Turn the axis along the diagonal. Now the positions separate completely. PCA keeps directions with the most variation. For these points one direction keeps everything."],
  ] },
  'lesson-50': { earlier: 'lesson-9', frames: [
    ["[1,1,0]\\to {?}","Three nearby points have labels one, one and zero. What would happen if we changed one of those ones to zero?"],
    ["\\text{KNN}\\quad1\\to0","A nearest-neighbour vote flips. It borrows the known labels of nearby examples."],
    ["\\text{k-means}\\quad\\mu\\to\\mu","The points themselves stayed put. K-means uses distances and centre coordinates alone, so its result is unchanged. Similar geometry can serve very different tasks."],
  ] },
  'lesson-51': { earlier: 'lesson-1', frames: [
    ["x\\to ax+b\\to c(ax+b)+d","Stack two straight-line rules. Have we gained the ability to draw a bend?"],
    ["(ca)x+(cb+d)","Expand the brackets. We still have a multiplier and a constant. Another straight-line layer would collapse in exactly the same way."],
    ["\\max(0,ax+b)","Flatten everything below zero. Now the slope can change. That single bend is why nonlinear activations matter."],
  ] },
  'lesson-52': { earlier: 'lesson-7', frames: [
    ["\\text{A}=1\\quad\\text{B}=2\\quad\\text{C}=3","Three unrelated categories get consecutive IDs. What accidental assumption could sneak into a numeric model?"],
    ["3-1=2(2-1)","The labels suggest an order and a distance. The first and third look twice as far apart as the first two."],
    ["[1,0,0]\\quad[0,1,0]\\quad[0,0,1]","Give each category a separate position instead. These one-hot vectors are equally far apart. A learned embedding can discover more useful relationships."],
  ] },
  'lesson-53': { earlier: 'lesson-13', frames: [
    ["4\\times3\\quad\\longrightarrow\\quad4\\times5","Four examples have three features each. Five neurons read each example. Do we need sixty different weights?"],
    ["3\\times5=15","A neuron needs three weights. Five neurons need fifteen. Every example goes through the same five neurons."],
    ["(4\\times3)(3\\times5)=4\\times5","The inner dimensions match because each neuron consumes three features. The outer dimensions count examples and outputs. Sharing weights keeps the parameter count fixed."],
  ] },
  'lesson-54': { earlier: 'lesson-22', frames: [
    ["h=ax\\quad\\hat y=bh\\quad L=(\\hat y-3)^2","An input of two passes through weights one and two. We predict four instead of three. Which weight has more influence on the loss?"],
    ["2\\to2\\to4\\to1","Keep the intermediate values. The first weight leaves two unchanged. The second doubles it. Squaring our miss gives a loss of one."],
    ["\\frac{\\partial L}{\\partial\\hat y}=2(4-3)=2","Now move backwards. Around this prediction the square has slope two. A tiny increase in the prediction raises the loss about twice as much."],
    ["\\frac{\\partial L}{\\partial b}=2h=4","The second weight multiplies the hidden value two. Multiply that saved value by the returning slope. We get four."],
    ["\\frac{\\partial L}{\\partial a}=2bx=8","For the first weight, travel through the second weight and the input. Two times two times two gives eight. Backpropagation reuses local slopes to measure each weight’s influence."],
  ] },
  'lesson-55': { earlier: 'lesson-54', frames: [
    ["(1/2)^{10}","Each layer passes back half of the arriving slope. How much survives ten links?"],
    ["1\\to0.5\\to0.25\\to0.125","The absolute loss at each link looks small. But the fractions multiply along the whole path."],
    ["1/1024","Less than one thousandth survives. This can make early layers learn slowly. Repeated multiplication by two instead makes the slope explode."],
  ] },
  'lesson-56': { earlier: 'lesson-44', frames: [
    ["L_{\\rm train}\\downarrow","Training loss falls for another ten rounds. Should we always keep the latest model?"],
    ["L_{\\rm valid}\\uparrow","On held-out examples, errors have started growing. The latest changes may capture quirks of the training sample."],
    ["t^*=\\arg\\min_t L_{\\rm valid}(t)","Keep the checkpoint with the best validation loss. Early stopping uses evidence from unseen examples while leaving the test set untouched."],
  ] },
  'lesson-57': { earlier: 'lesson-25', frames: [
    ["\\mathbb R^3\\to\\mathbb R^2","Three numbers go in and two come out. How many slopes describe the local response?"],
    ["J:\\ 2\\times3=6","Each output needs a slope for each input. Those six entries form the Jacobian."],
    ["H:\\ 3\\times3=9","For a single loss, ask instead how each of its three slopes changes with each input. Those nine second derivatives form the Hessian."],
  ] },
  'lesson-58': { earlier: 'lesson-19', frames: [
    ["\\sigma_1=5\\qquad\\sigma_2=0","A matrix has two singular values. One is five, the other zero. Which information survives?"],
    ["[u,v]\\to[5u,0]","In the right input and output coordinate systems, the transformation becomes simple stretches. One direction grows fivefold. The other vanishes."],
    ["\\operatorname{rank}=1","Only one direction survives. Singular value decomposition finds the directions before and after those stretches, even for a rectangular matrix."],
  ] },
  'lesson-59': { earlier: 'lesson-29', frames: [
    ["z=\\sum_i w_ix_i","Why start with smaller weights when a neuron receives more inputs?"],
    ["\\operatorname{Var}(z)\\propto n","Imagine independent centred contributions of equal spread. Doubling their count doubles the variance of their sum."],
    ["w\\to w/\\sqrt2","Divide the weight scale by the square root of two. Each contribution now has half the variance. That offsets the extra inputs and keeps signals in a useful range."],
  ] },
  'lesson-60': { earlier: 'lesson-51', frames: [
    ["-3\\longrightarrow-1","A neuron’s input moves by two. Can its output stay completely still?"],
    ["\\max(0,-3)=\\max(0,-1)=0","Both inputs are on the flat part of a rectified linear unit. It passes only positive inputs."],
    ["\\text{Slope}\\quad0\\to1","Cross zero into the positive region and the slope changes to one. The activation determines which small changes can pass through."],
  ] },
  'lesson-61': { earlier: 'lesson-47', frames: [
    ["g_t=0\\quad v_{t-1}=2","The gradient is zero right now. Could momentum still move the weight?"],
    ["v_t=0.9(2)+0=1.8","Keep ninety percent of the old velocity and add the new gradient. Earlier steps still leave a velocity of one point eight."],
    ["w\\gets w-\\eta v_t","Using that velocity continues the motion. Consistent gradients reinforce one another while rapidly reversing gradients tend to cancel."],
  ] },
  'lesson-62': { earlier: 'lesson-61', frames: [
    ["g=0\\qquad w=10","Adam’s running gradient estimates are zero. Could AdamW still shrink a weight?"],
    ["\\eta\\lambda=0.01","Suppose the learning rate times the decay strength is one hundredth. AdamW applies that shrinkage separately from the adaptive gradient step."],
    ["10(1-0.01)=9.9","The weight becomes nine point nine without any data gradient. Separating decay keeps Adam’s coordinate scaling out of that shrinkage."],
  ] },
  'lesson-63': { earlier: 'lesson-9', frames: [
    ["g=[6,8]","A gradient has length ten. How can we limit it to five without steering it in a new direction?"],
    ["\\frac{5}{10}[6,8]=[3,4]","Multiply both coordinates by the same half. The direction is unchanged and the length is now five."],
    ["[5,5]\\ne[3,4]","Cutting each coordinate off at five would rotate the arrow. Norm clipping limits the length of the whole vector."],
  ] },
  'lesson-64': { earlier: 'lesson-41', frames: [
    ["\\text{Training}\\quad[1,4,7]","A future input is missing. Which number could replace it consistently?"],
    [" \\text{Median}=4","The middle training observation is four. Save that number with the fitted model."],
    ["[?,100]\\to[4,100]","Use four even if the next batch contains a hundred. Computing a new median from that batch would make the prediction depend on which other rows arrived."],
  ] },
  'lesson-65': { earlier: 'lesson-44', frames: [
    ["1\\to2\\qquad3\\to6","Two rules fit the same observations. What makes us expect four in the middle?"],
    ["f(2)=4\\quad g(2)=100","Another rule could jump to a hundred at two and still fit both known points."],
    ["f(x)=2x","Choosing the smoother rule adds an assumption about unseen inputs. This preference is an inductive bias. Its usefulness depends on how the data really behave."],
  ] },
  'lesson-66': { earlier: 'lesson-28', frames: [
    ["100\\to1+99","One branch of a tree is perfectly pure. Can the split still be poor?"],
    ["G_{\\rm left}=0\\quad G_{\\rm right}=0.5","The pure branch has just one row. Nearly every example still goes into the mixed branch."],
    ["\\frac1{100}(0)+\\frac{99}{100}(0.5)=0.495","Weight each impurity by its share of rows. The result is barely below one half. A good split reduces uncertainty for many examples."],
  ] },
  'lesson-67': { earlier: 'lesson-46', frames: [
    ["r=[-2,6]","A new tree can give these two misses just one correction. What should it choose?"],
    ["(-2+6)/2=2","For squared error the best shared correction is the mean residual. Moving both predictions up by two helps the pair overall."],
    ["0.25(2)=0.5","Apply only a quarter of it. Both predictions rise by half a unit. The next tree sees what remains, so later trees depend on earlier ones."],
  ] },
  'lesson-68': { earlier: 'lesson-10', frames: [
    ["3\\quad\\vert\\quad5","Opposite classes come closest at three and five. Several boundaries separate them. Why prefer four?"],
    ["3.2-3=0.2","At three point two the nearest example is only a small step away. A tiny movement could change its class."],
    ["4-3=5-4=1","Centred at four we get the largest possible clearance on both sides. The points that hold the margin in place are the support vectors."],
  ] },
  'lesson-69': { earlier: 'lesson-50', frames: [
    ["[0,1,2,20]","Does twenty deserve its own cluster or is it noise? Both conclusions can come from the same data."],
    ["k=2\\quad\\mu=[1,20]","With two centres, k-means can save a large squared distance by giving twenty its own centre."],
    ["r=1.1\\quad\\text{minimum}=3","Count nearby points including each centre. One has three neighbours. Twenty only has itself and reaches no dense group. DBSCAN can therefore label it noise."],
  ] },
  'lesson-70': { earlier: 'lesson-48', frames: [
    ["100\\ \\text{scores near }0.8","A model ranks examples well. Should we trust its eighty percent predictions?"],
    ["100(0.8)=80","If the scores are calibrated, we expect roughly eighty positives in this group."],
    ["\\text{Observed}\\quad50/100=0.5","Only fifty appeared. This suggests overconfidence. Rescaling probabilities could improve calibration without changing the ranking."],
  ] },
  'lesson-71': { earlier: 'lesson-10', frames: [
    ["[2,2,7,7]\\quad[-1,1]","Can a tiny filter find where brightness changes without knowing where to look? Put minus one on the left and plus one on the right."],
    ["-2+2=0","The first two cells are equally dark. The right reading cancels the left. Our filter stays quiet."],
    ["-2+7=5","Slide one place. The window straddles the boundary. Suddenly we get five."],
    ["-7+7=0","Now both cells are bright, yet we are back to zero. The same weights detect change wherever it appears. That is the useful idea behind a convolutional layer."],
  ] },
  'lesson-72': { earlier: 'lesson-71', frames: [
    ["3\\ \\text{positions per window}","Stack two width-three filters. How many original positions influence a single interior output?"],
    ["[1,2,3]\\ [2,3,4]\\ [3,4,5]","With a stride of one, adjacent windows overlap. The second layer combines three neighbouring results."],
    ["\\text{Receptive field}=5","Count the distinct positions. One through five can reach this output. That footprint in the original input is its receptive field."],
  ] },
  'lesson-73': { earlier: 'lesson-1', frames: [
    ["h_t=2h_{t-1}+x_t","Double the old state and add the new input. Starting from zero, can this tiny memory tell which number arrived first?"],
    ["1,3\\to2(1)+3=5","Read one and then three. The earlier one passes through the doubling step. The final state is five."],
    ["3,1\\to2(3)+1=7","Reverse the inputs. Now three is doubled. Reusing a rule over time lets a recurrent network represent order."],
  ] },
  'lesson-74': { earlier: 'lesson-73', frames: [
    ["c_{\\rm old}=6","An LSTM holds six in a memory called a cell. If we block new writing, must the cell stay at six?"],
    ["0.5(6)=3","The forget gate controls how much old content survives. Keeping half leaves three."],
    ["c_{\\rm new}=3+0=3","The closed input gate adds nothing. Deciding what to keep, write and show are separate jobs."],
  ] },
  'lesson-75': { earlier: 'lesson-74', frames: [
    ["h=0.5\\quad\\tilde h=0","A gated recurrent unit proposes replacing a half with zero. Has it forgotten everything?"],
    ["80\\%\\ \\text{old}\\quad20\\%\\ \\text{new}","The update gate can keep part of the previous state. Suppose we write just one fifth of the replacement."],
    ["0.8(0.5)+0.2(0)=0.4","Four tenths survive. The reset gate helps form the proposal. The update gate decides how much actually enters memory."],
  ] },
  'lesson-76': { earlier: 'lesson-54', frames: [
    ["y=x+F(x)","If a learned branch goes flat, can a slope still reach the layer before it?"],
    ["F'(x)=0","Through this branch alone, a tiny input change produces no output change. Trace the direct route around it."],
    ["\\frac{dy}{dx}=1+0=1","The original input is added back. Its slope is one. That direct route lets gradients cross a residual block even when its learned branch is flat."],
  ] },
  'lesson-77': { earlier: 'lesson-73', frames: [
    ["x_1,x_2,\\ldots,x_n\\to h","To translate a sentence, could we squeeze every useful detail into the last state?"],
    ["h\\to y_1,y_2,\\ldots","A decoder can generate a sequence from this summary. Longer inputs put more pressure on that one state."],
    ["y_t\\gets h_1,\\ldots,h_n","Keep the intermediate states instead. Each output step can consult a different part of the input. This motivates attention."],
  ] },
  'lesson-78': { earlier: 'lesson-73', frames: [
    ["A\\longleftrightarrow B\\longleftrightarrow C","Can the first node hear from the last in one ordinary graph layer?"],
    ["A^{(0)}\\to B^{(1)}","Each node reads its immediate neighbours from the previous layer. Information from the first reaches the middle one."],
    ["B^{(1)}\\to C^{(2)}","Only on the next update does it reach the last node. Stacking layers expands the neighbourhood each node can use."],
  ] },
  'lesson-79': { earlier: 'lesson-52', frames: [
    ["\\text{low}\\quad\\text{low}\\quad\\text{log}","Nine characters. Can we shorten this sequence without losing a letter?"],
    ["\\text{lo}\\cdot\\text{w}\\quad\\text{lo}\\cdot\\text{w}\\quad\\text{lo}\\cdot\\text{g}","The letters L and O occur together three times. Give that pair its own token. Nine positions become six."],
    ["\\text{low}\\quad\\text{low}\\quad\\text{lo}\\cdot\\text{g}","Join the repeated pair again and only four positions remain. Byte-pair encoding trades a larger vocabulary for shorter sequences. The IDs then select embedding rows."],
  ] },
  'lesson-80': { earlier: 'lesson-79', frames: [
    ["[A,B,A]","The first and last tokens have identical IDs. How does a model know which came first?"],
    ["e_A=e_A","Looking up the same row twice gives exactly the same vector. The row alone says nothing about position."],
    ["e_A+p_1\\quad e_A+p_3","Add different position vectors and the copies become distinguishable. Other methods encode relative position when computing attention."],
  ] },
  'lesson-81': { earlier: 'lesson-10', frames: [
    ["q=[1,0]","A token needs information from two positions. How does it decide what to read and what to bring back?"],
    ["q\\cdot[2,1]=2\\quad q\\cdot[0,3]=0","The query only reads the first coordinate here. Comparing it with each key gives match scores of two and zero."],
    ["v_1=2\\quad v_2=10","Values are separate. Even the weaker match can carry a large number. Next we turn scores into shares."],
  ] },
  'lesson-82': { earlier: 'lesson-40', frames: [
    ["s=[2,0]\\quad v=[2,10]","The second key scored zero. Does its value of ten disappear? Watch the lower path."],
    ["[2,0]/\\sqrt2\\approx[1.414,0]","Two coordinates contributed to the comparison. Divide by the square root of two to control the score scale."],
    [" \\frac{[4.113,1]}{5.113}\\approx[0.804,0.196]","Exponentiate. The exponential of zero is one. Divide by the sum and the lower path still carries almost a fifth of the mixture."],
    ["0.8044(2)+0.1956(10)\\approx3.56","The smaller share multiplies the larger value. It contributes almost two units, more than the upper path contributes. Attention weights alone cannot tell us each contribution."],
  ] },
  'lesson-83': { earlier: 'lesson-82', frames: [
    ["[2,0]\\quad\\text{block position 2}","How do we make sure a future token cannot leak into our answer?"],
    ["e^0=1","Setting its score to zero fails. As we just saw, a zero still earns a positive share."],
    ["\\operatorname{softmax}([2,-\\infty])=[1,0]","Remove it before normalising. Negative infinity represents that exclusion. With one visible key, the whole share goes there."],
  ] },
  'lesson-84': { earlier: 'lesson-82', frames: [
    ["A\\quad B\\quad C","If one attention head prefers the first position, must another agree?"],
    ["[0.8,0.1,0.1]","One set of learned projections makes the first key the strongest match."],
    ["[0.1,0.2,0.7]","A different set can prefer the last position for the same input. Multi-head attention combines distinct mixtures through an output projection."],
  ] },
  'lesson-85': { earlier: 'lesson-76', frames: [
    ["x_1\\quad x_2\\quad x_3","Inside a Transformer block, which part can bring a fact from one token into another?"],
    ["u=x+\\operatorname{Attention}(x)","Attention mixes values from visible positions. Adding the old representation keeps a direct route for existing information."],
    ["y=u+\\operatorname{FFN}(u)","The feed-forward network works on each position separately with shared weights. We left out normalisation to isolate the difference between mixing positions and transforming features."],
  ] },
  'lesson-86': { earlier: 'lesson-83', frames: [
    ["\\text{Source}\\to\\text{Target}","Why can an encoder read the whole source but a generating decoder cannot read the whole target?"],
    ["x_1,x_2,x_3\\quad\\text{visible}","The source is already available. The encoder can combine clues from either side of a word."],
    ["y_1,y_2\\to {?}","The next target is the answer. A causal mask protects it while cross-attention lets the decoder consult the whole source."],
  ] },
  'lesson-87': { earlier: 'lesson-15', frames: [
    ["100\\to200\\ \\text{positions}","Double a sequence. Does its full attention score table also just double?"],
    ["100(100)=10{,}000","Originally each of a hundred queries compared itself with a hundred keys."],
    ["200(200)=40{,}000","Now we have twice as many queries and each has twice the work. This is where quadratic growth comes from."],
  ] },
  'lesson-88': { earlier: 'lesson-32', frames: [
    ["P(\\text{label}\\mid\\text{image})","If a classifier can recognise a bird, does that tell us how to draw one?"],
    ["P(\\text{bird}\\mid x)=0.99","It can score a particular picture. That says little about which feather patterns or poses are common."],
    ["P(\\text{image}\\mid\\text{bird})","Generating a bird asks for images given the label. We need a way to sample plausible pictures. The direction of the condition has changed."],
  ] },
  'lesson-89': { earlier: 'lesson-51', frames: [
    ["x\\to z\\to\\hat x","An autoencoder reproduces every training example exactly. Did it discover useful compression?"],
    ["z=x","With enough space, it could simply copy the input. Perfect reconstruction alone cannot distinguish copying from compression."],
    ["\\dim z<\\dim x","Restrict the number of coordinates. The encoder now has to select information the decoder can use. Check reconstruction on new inputs too."],
  ] },
  'lesson-90': { earlier: 'lesson-38', frames: [
    ["x\\to q(z\\mid x)","A variational autoencoder gives each input a distribution of possible codes. Why also compare it with a prior?"],
    ["z\\sim p(z)","To generate a sample we start with a code from the prior. The decoder may never have seen codes from some of its regions."],
    ["D_{\\rm KL}(q\\Vert p)","A penalty for departing from the prior encourages overlap. Too much pressure can erase useful distinctions. Training balances this against reconstruction."],
  ] },
  'lesson-91': { earlier: 'lesson-43', frames: [
    ["D(x)\\approx0.5","A discriminator gives real and generated examples nearly equal chances. Has the generator succeeded?"],
    ["\\text{real}\\to0.5\\quad\\text{fake}\\to0.5","With balanced classes a good judge cannot separate identical distributions. But a judge that learned nothing could also guess every time."],
    ["\\text{Same scores, two explanations}","The generator learns from that feedback. Check generated samples independently before treating uncertainty as evidence of quality."],
  ] },
  'lesson-92': { earlier: 'lesson-29', frames: [
    ["x_t=0.8x_0+0.6\\epsilon","The multipliers add to more than one. Why doesn’t variance grow here?"],
    ["0.8^2=0.64\\quad0.6^2=0.36","The original signal and independent noise each have unit variance. Scaling a variable squares the multiplier when measuring variance."],
    ["0.64+0.36=1","The variances add to one. A diffusion schedule can replace more of the signal with noise while keeping the overall scale stable."],
  ] },
  'lesson-93': { earlier: 'lesson-92', frames: [
    ["x_t=0.8x_0+0.6\\epsilon","If we know how much noise was added, why can’t we simply subtract it?"],
    ["x_0=(x_t-0.6\\epsilon)/0.8","We know the strength of the noise. Its random value is missing. Different clean inputs and draws could explain this same observation."],
    ["\\epsilon\\to\\hat\\epsilon_\\theta(x_t,t)","Train on known corruptions to estimate noise from the observation and time. A reverse sampler uses such estimates to move towards cleaner samples."],
  ] },
  'lesson-94': { earlier: 'lesson-20', frames: [
    ["2\\to8\\quad 0\\le t\\le1","Travel from two to eight along a straight path at constant speed in one time unit. What should a model learn a quarter of the way through?"],
    ["x(0.25)=2+0.25(6)=3.5","The current position is three and a half. But the useful target is how to move from that position."],
    ["v=8-2=6","The velocity is six throughout this path. Flow matching learns velocities from many example paths. Following the learned field transforms starting noise into samples."],
  ] },
  'lesson-95': { earlier: 'lesson-11', frames: [
    ["s(a,b)\\uparrow","Why do we need anything besides pulling matching embeddings together?"],
    ["e_1=e_2=e_3","Assign every example the same vector. Now all matching examples agree perfectly. We have also lost every distinction."],
    ["s(a,b)>s(a,c)","Ask a matching pair to score higher than a mismatched pair. A constant representation cannot win this comparison. That contrast supplies the learning signal."],
  ] },
  'lesson-96': { earlier: 'lesson-33', frames: [
    ["2\\ \\text{now}\\quad5\\ \\text{later}","Take two now or five after two steps. Which wins if each delay halves the value?"],
    ["5\\to2.5\\to1.25","Bring the future reward back one step at a time. Two halvings leave one and a quarter."],
    ["2>0.5^2(5)","The smaller immediate reward wins. Discounting changes how much future consequences contribute to a decision."],
  ] },
  'lesson-97': { earlier: 'lesson-96', frames: [
    ["r=3\\quad V_{\\rm next}=10","A transition pays three and lands in a state worth ten. Must we replay the entire future to estimate its value?"],
    ["0.8(10)=8","The next value already summarises the future under our policy. Discount it once to express it at the current step."],
    ["3+8=11","Add the immediate reward. Eleven is our one-step target. Averaging this pattern over transitions gives the Bellman relationship."],
  ] },
  'lesson-98': { earlier: 'lesson-97', frames: [
    ["Q=4\\quad\\text{target}=10","An experience suggests ten. Why might our action value move from four to only five and a half?"],
    ["10-4=6","New evidence exceeds the estimate by six. One transition could be unusually lucky."],
    ["4+0.25(6)=5.5","Move a quarter of the gap. Q-learning builds its target from the reward and best estimated next action value. Exploration helps reveal alternatives."],
  ] },
  'lesson-99': { earlier: 'lesson-96', frames: [
    ["R=6\\quad V=9","An action earned a positive return of six, yet its probability falls. Why?"],
    ["A=6-9=-3","We expected a return of nine here. The sampled action did three worse than that reference."],
    ["A\\,\\nabla\\log\\pi(a\\mid s)","A negative advantage reverses the direction that would increase the action’s log probability. Relative performance matters."],
  ] },
  'lesson-100': { earlier: 'lesson-99', frames: [
    ["A>0\\quad r=1.5","A successful action has become fifty percent more probable. How does PPO limit the incentive to keep increasing it?"],
    ["1+0.2=1.2","With a twenty percent clip, the upper comparison is one point two times the old probability."],
    ["\\min(1.5A,1.2A)=1.2A","For a positive advantage the smaller term wins. This sample gives no extra gain past that point. Other samples can still move the policy further."],
  ] },
  'lesson-101': { earlier: 'lesson-41', frames: [
    ["\\text{Logged actions}\\quad A,B","A policy trained on old records rates an unseen action C highest. How much evidence supports that estimate?"],
    ["Q(C)=100\\quad n_C=0","The number looks impressive. But here the records contain no direct observations of what action C did."],
    ["\\arg\\max Q=C","Optimisation can select precisely the estimate with the largest error. Offline learning needs special care about which actions the data cover."],
  ] },
  'lesson-102': { earlier: 'lesson-97', frames: [
    ["[0,0,8]\\quad\\gamma=0.5","Three actions. Only the last earns a reward. Can the first two learn anything from it?"],
    ["G_2=0+0.5(8)=4","Work backwards from eight. The middle action gets a return of four because the reward is one step away."],
    ["G_1=0+0.5(4)=2","Discount once more. The first return is two. It supplies a learning signal, though one sequence alone cannot prove which action caused success."],
  ] },
  'lesson-103': { earlier: 'lesson-83', frames: [
    ["A\\quad B\\quad C","A language model sees these three tokens during training. How many next-token predictions can we make inside this sequence?"],
    ["A\\to B\\qquad A,B\\to C","The first position predicts B. The second uses both earlier tokens to predict C."],
    ["[A,B]\\quad\\text{targets}\\quad[B,C]","Shift the targets by one position. A causal mask lets us train both predictions at once while keeping each answer out of its own context."],
  ] },
  'lesson-104': { earlier: 'lesson-38', frames: [
    ["p_{\\rm correct}=0.25","Suppose the correct token always receives probability one quarter. What does that feel like as a number of choices?"],
    ["-\\ln(1/4)=\\ln4","Negative log probability turns the small probability into a loss. Every position has the same loss, so averaging leaves it unchanged."],
    ["\\exp(\\ln4)=4","Exponentiate the average loss to get perplexity. Four means the same average surprise as picking uniformly from four possibilities, even with a huge vocabulary."],
  ] },
  'lesson-105': { earlier: 'lesson-103', frames: [
    ["[A,B]\\to[C,D]","If a prompt earns no direct loss, can it still shape what the model learns?"],
    ["[8,7,1,3]\\odot[0,0,1,1]","Here each token has a prediction loss. Zero out the two prompt losses. Only the reply terms survive."],
    ["(1+3)/2=2","Average over the two reply positions. Those predictions still read the prompt. Gradients can travel back through its representations even when its own losses are masked."],
  ] },
  'lesson-106': { earlier: 'lesson-58', frames: [
    ["100\\times100=10{,}000","Ten thousand weights. Can we change the behaviour of every output by training only four hundred numbers?"],
    ["(100\\times2)(2\\times100)","Keep the original matrix fixed. Pass the update through a narrow middle dimension of two. Multiplying the factors restores the original shape."],
    ["100(2)+2(100)=400","Both factors together have four hundred entries. Their product can change every output, but in at most two independent directions. That is the constraint in low-rank adaptation."],
  ] },
  'lesson-107': { earlier: 'lesson-43', frames: [
    ["r_A=6\\quad r_B=4","One answer scores six and the other four. What happens to predicted preference if we add ten to both?"],
    ["16-14=6-4=2","The difference stays at two. A pairwise logistic model uses just this difference."],
    ["P(A\\succ B)=\\sigma(2)","The preference probability stays put. Comparisons can teach us which reply wins without defining where zero reward lies."],
  ] },
  'lesson-108': { earlier: 'lesson-100', frames: [
    ["\\text{Reward}\\uparrow\\quad\\text{Quality}\\downarrow","Why could a model score higher while people like its answers less?"],
    ["\\text{Human choices}\\to\\hat r","We train a reward model on sampled comparisons. Suppose longer replies usually won because they explained more."],
    ["\\text{Length}\\uparrow\\to\\hat r\\uparrow","The policy might learn to repeat itself if the reward model relies on length. Independent human comparisons can expose that shortcut."],
  ] },
  'lesson-109': { earlier: 'lesson-107', frames: [
    ["\\text{Chosen}\\quad\\text{Rejected}","A policy favours the chosen reply three to one. Is that already an improvement over the reference?"],
    ["3/1\\quad\\text{versus}\\quad3/1","Suppose the reference has the same preference. The ratio between their odds is one."],
    ["\\log3-\\log3=0","The improvement in log odds is zero. Direct preference optimisation uses the preference label to push that difference upward without fitting a separate reward network."],
  ] },
  'lesson-110': { earlier: 'lesson-40', frames: [
    ["[0.6,0.3,0.1]\\quad p=0.8","The most likely token has sixty percent probability. Does top-p sampling always choose it?"],
    ["0.6<0.8\\le0.6+0.3","Keep tokens in descending order until their total reaches eighty percent. The first alone falls short. The first two suffice."],
    ["[0.6,0.3]/0.9=[2/3,1/3]","Divide by their remaining total so the shares add to one. The runner-up still wins about a third of the draws."],
  ] },
  'lesson-111': { earlier: 'lesson-83', frames: [
    ["A,B\\to A,B,C","When a decoder adds a third token, why can the first two keep their old keys and values?"],
    ["A\\gets A\\quad B\\gets A,B","The causal mask kept the future out of those computations. With the same prefix and settings, earlier states stay valid."],
    ["q_C\\to[k_A,k_B,k_C]","Cache the earlier keys and values. The new query still reads them, but we avoid rebuilding them at every step. Saved computation costs memory."],
  ] },
  'lesson-112': { earlier: 'lesson-6', frames: [
    ["10^6\\ \\text{weights}\\quad16\\ \\text{bits}","A million weights take sixteen bits each. How much storage can four-bit numbers save?"],
    ["16{,}000{,}000/8=2{,}000{,}000","Eight bits make a byte. The original weights take two million bytes."],
    ["4{,}000{,}000/8=500{,}000","One quarter of the raw storage remains. Quantisation also needs scales and rounds values. Measure the complete model and its accuracy before deciding."],
  ] },
  'lesson-113': { earlier: 'lesson-41', frames: [
    ["\\text{Same weights}\\quad\\text{new errors}","The weights are unchanged but the deployed model suddenly fails. Where might the difference begin?"],
    ["\\text{Same text}\\to[42]\\ \\text{or}\\ [4,2]","A changed tokenizer could send the same text to entirely different rows of the embedding table."],
    ["\\text{Text}\\to\\text{IDs}\\to\\text{scores}","Replay a fixed example. Compare intermediate IDs before comparing scores. Version preprocessing and model weights together so the tested path is reproducible."],
  ] },
  'lesson-114': { earlier: 'lesson-11', frames: [
    ["\\cos(q,d)=0.98","A passage almost perfectly matches the query direction. Does that guarantee it supports the answer?"],
    ["\\text{allowed}\\quad\\text{versus}\\quad\\text{forbidden}","Two passages can discuss the same rule and still make opposite claims. Shared subject matter may place them close together."],
    ["\\text{Retrieve}\\to\\text{verify}","Similarity helps select candidates. Check the text itself for the specific fact needed before relying on it."],
  ] },
  'lesson-115': { earlier: 'lesson-114', frames: [
    ["\\text{Needed passage at rank }8","A retrieval system gives a language model the top five results. The evidence is ranked eighth. Where should we look first?"],
    ["8>5","Even a perfect reader cannot cite the missing passage from the supplied context. The evidence disappeared before generation."],
    ["\\text{Index}\\to\\text{rank}\\to\\text{read}","Inspect how the text was split and ranked. Then test whether the model uses good evidence when it receives it. Those are separate failure points."],
  ] },
  'lesson-116': { earlier: 'lesson-115', frames: [
    ["\\text{Request}\\to\\text{Tool call}","An assistant has written a tool request. Has the requested action happened?"],
    ["\\text{Check}\\to\\text{execute}","The surrounding system must verify permission and arguments. Only then can the tool attempt the action."],
    ["\\text{Result}\\to\\text{next decision}","A tool can fail or return incomplete information. Inspect the result before reporting success, retrying or stopping. That feedback closes the agent loop."],
  ] },
  'lesson-117': { earlier: 'lesson-15', frames: [
    ["32\\times32\\ \\text{pixels}","How many positions are needed to represent an image as square patches?"],
    ["\\frac{32}{8}\\times\\frac{32}{8}=16","Eight-pixel patches fit four times along each side. Sixteen patches become sixteen vectors before extra tokens."],
    ["\\frac{32}{4}\\times\\frac{32}{4}=64","Halve the patch width and height. Four times as many positions now enter the model. Finer detail has a sequence-length cost."],
  ] },
  'lesson-118': { earlier: 'lesson-48', frames: [
    ["90/100=90\\%","Two systems get ninety examples right. Can they behave completely differently for a group of ten users?"],
    ["90/90\\quad0/10","The first gets every common case right and misses every case in the smaller group."],
    ["81/90\\quad9/10","The second reaches ninety percent in both groups. Equal overall scores can hide entirely different failures. Compare relevant groups and inspect the costly mistakes."],
  ] },
  'lesson-119': { earlier: 'lesson-87', frames: [
    ["8\\ \\text{requests in 2 seconds}","Eight requests finish together in two seconds. Did each person wait a quarter of a second?"],
    ["8/2=4","The system delivered four responses per second on average. This is throughput."],
    ["\\text{Wait per user}=2\\ \\text{s}","If all started and finished together, everyone waited two seconds. Batching can raise throughput without improving individual latency."],
  ] },
  'lesson-120': { earlier: 'lesson-41', frames: [
    ["P_{\\rm old}(X)\\ne P_{\\rm new}(X)","Your inputs have changed. Must accuracy have fallen?"],
    ["X=[\\text{signal},\\text{extra}]","Suppose only an unused feature shifts. The input distribution has changed but the model can still make the same predictions."],
    ["\\text{Alert}\\to\\text{check errors}","Use drift as an early warning. Compare errors on newly labelled examples to learn whether quality actually changed."],
  ] },
  'lesson-121': { earlier: 'lesson-32', frames: [
    ["\\text{Prior odds}=1:4","Evidence is twice as likely under the first hypothesis. Does that make it the favourite?"],
    ["\\frac14\\times2=\\frac12","Start with the prior odds. Multiply by the likelihood ratio. The support for the first hypothesis doubles."],
    ["1:2\\quad\\Rightarrow\\quad P=1/3","With two alternatives the first now gets one part out of three. Evidence can favour an idea without making it the most probable one."],
  ] },
  'lesson-122': { earlier: 'lesson-29', frames: [
    ["X=\\mu+\\epsilon","If we collect a thousand more readings, which uncertainty can disappear?"],
    ["\\operatorname{SD}(\\bar X)=\\sigma/\\sqrt n","For independent readings of equal spread, the mean becomes more precise. More data reduces our uncertainty about the centre."],
    ["\\operatorname{SD}(X)=\\sigma","An individual new reading still has its own noise. Knowing the centre perfectly cannot remove that randomness."],
  ] },
  'lesson-123': { earlier: 'lesson-40', frames: [
    ["[0.8,0.19,0.01]","A teacher picks the first class. Why show a smaller model the whole probability vector?"],
    ["[0.8,0.01,0.19]","Swap the two losing scores. The winning label stays the same, but the plausible alternative has changed."],
    ["\\text{Teacher probabilities}\\to\\text{student}","Distillation lets the student learn those distinctions. It can inherit mistakes too, so check it independently."],
  ] },
  'lesson-124': { earlier: 'lesson-40', frames: [
    ["8\\ \\text{experts}\\quad2\\ \\text{active}","If each token uses two out of eight experts, does expert storage drop by three quarters?"],
    ["2/8=25\\%","For equal-sized experts the router selects a quarter of the expert weights for this token."],
    ["\\text{Next token}\\to\\text{another pair}","Other tokens can need other experts. We still store all eight somewhere. Active computation and total storage answer different questions."],
  ] },
  'lesson-125': { earlier: 'lesson-87', frames: [
    ["[0,0]\\quad[0]","Can we compute attention in separate blocks and just average their answers? These three scores tie."],
    ["[2,2]\\quad[8]\\to(2+8)/2=5","The first block contains two values of two. The second contains one eight. Giving each block an equal vote produces five."],
    ["(2+2+8)/3=4","All three entries deserve equal shares, so the answer is four. Exact blockwise attention keeps normalising totals and weighted sums on a shared scale."],
  ] },
  'lesson-126': { earlier: 'lesson-73', frames: [
    ["h_t=0.5h_{t-1}+x_t","A state receives eight once and then only zeros. How long can that one input matter?"],
    ["8\\to4\\to2\\to1","Each transition halves the previous state. After three further steps one unit survives."],
    ["8(0.5)^k","The transition factor controls how fast old information fades. Multiple state coordinates can remember information over different time scales."],
  ] },
  'lesson-127': { earlier: 'lesson-99', frames: [
    ["[5,5,5,5]","Every response to the same prompt earns five. Can group comparison teach us which one was better?"],
    ["\\bar r=5","The group itself supplies a baseline. Subtract the average from each reward."],
    ["[0,0,0,0]","All relative advantages vanish. This group supplies no preference signal. A normalised implementation also needs to handle zero spread safely."],
  ] },
  'lesson-128': { earlier: 'lesson-47', frames: [
    ["2\\ \\text{rows}\\to5\\quad8\\ \\text{rows}\\to0","Two batches have mean gradients five and zero. Should their combined gradient be two and a half?"],
    ["(5+0)/2=2.5","That gives the two-row batch as much influence as the eight-row batch. Each row in the smaller batch counts four times as much."],
    ["\\frac{2(5)+8(0)}{10}=1","Rebuild each total and divide by the full row count. One is the gradient for an equally weighted set of ten examples."],
  ] },
  'lesson-129': { earlier: 'lesson-41', frames: [
    ["1,2,3\\to4","Imagine forecasting day four. What could go wrong with a random test split?"],
    ["\\text{Train on days }1,2,5","Day five can leak information about events that had not yet happened at prediction time. Even a fitted average can contain future information."],
    ["1,2,3,4\\to5","Move the cutoff forward in time. At each step rebuild features and preprocessing from what was available then. This tests the decision we actually face."],
  ] },
  'lesson-130': { earlier: 'lesson-31', frames: [
    ["P(Y\\mid X)\\quad\\text{versus intervention}","Two groups made different choices and got different outcomes. Did the choice cause the gap?"],
    ["X\\leftarrow Z\\rightarrow Y","A third factor can affect both the decision and the outcome. Sorting by the decision then also sorts people by that factor."],
    ["\\text{Random assignment}\\perp Z","Random assignment can break that link in expectation. Predicting an observed outcome and estimating what would happen after changing a decision require different evidence."],
  ] },
  'lesson-131': { earlier: 'lesson-54', frames: [
    ["h=2\\quad W=[0,0]","Two class scores start equal. The first class is correct. Which way will each weight move?"],
    ["[0.5,0.5]-[1,0]=[-0.5,0.5]","Softmax gives equal shares. With cross-entropy, subtract the target indicators to get the two score slopes."],
    ["2[-0.5,0.5]=[-1,1]","The same hidden feature supplied both scores. Multiply each returning slope by that feature to obtain the weight gradients."],
    ["W'=[0.1,-0.1]","Subtract one tenth of each gradient. Now the correct class has a positive weight and the other has a negative one."],
    ["s'=[0.2,-0.2]\\quad p_1\\approx0.599","Run the prediction again. The correct class rises from fifty percent to nearly sixty percent. This is one complete learning step."],
  ] },
  'lesson-132': { earlier: 'lesson-48', frames: [
    ["2\\ \\text{misses saved}\\quad7\\ \\text{extra alerts}","A new threshold prevents two misses but creates seven extra false alarms. Is it worth changing?"],
    ["2(4)=8","If a miss costs four units, catching two cases saves eight. Each extra false alarm costs one."],
    ["8-7=1","We save one unit overall. Check capacity too. Choose the threshold on validation data and evaluate that fixed choice on untouched examples."],
  ] },
};
