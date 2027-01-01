// One controlled change to a worked example. A second coordinate means
// the quantities live in a plane. Otherwise show signed, zero-based lengths.
type Point=[label:string,x:number,y?:number];
export interface Experiment {
  title:string;
  measure:string;
  pairs:[Point,Point];
  ask:[math:string,voice:string];
  explain:[math:string,voice:string];
}
export const experiments:Record<number,Experiment> = {
  2: {
    title: "What if we shift both points?", measure: "Rise per step", pairs: [["Through 7 and 13",2],["Through 17 and 23",2]],
    ask: ["\\frac{13-7}{5-2}=2","Raise both heights by ten. With the same run of three, should our line tilt?"],
    explain: ["\\frac{23-17}{5-2}=2\\quad b=17-2(2)=13","The extra tens subtract away. Only the starting height moves. Shifting all targets equally changes the bias and leaves this slope alone."],
  },
  3: {
    title: "Can equal percentages undo each other?", measure: "Amount", pairs: [["Initial",10],["After both changes",9.6]],
    ask: ["10(1.2)=12","Increase ten by twenty percent. If we now remove twenty percent, will that take us back to ten?"],
    explain: ["12(1-0.2)=12-2.4=9.6","The second percentage acts on twelve. We remove two point four after adding only two. A percentage needs a base."],
  },
  4: {
    title: "A doubling below one", measure: "Log base two", pairs: [["One eighth",-3],["One quarter",-2]],
    ask: ["\\log_2(1/8)=-3","One eighth takes three halvings from one. Double it. Will its logarithm double too?"],
    explain: ["\\log_2(2/8)=\\log_2(1/4)=-2","Doubling undoes one halving. Multiplication by two always adds one to this logarithm, even below one."],
  },
  5: {
    title: "An extra observation", measure: "Mean", pairs: [["6, 2, 4",4],["6, 2, 4, 4",4]],
    ask: ["(6+2+4)/3=4","Add a fourth observation exactly at the old mean. The total increases. Must the mean go up?"],
    explain: ["(12+4)/4=4","Four more units come with one extra place to share them. The new row contributes precisely its own share."],
  },
  6: {
    title: "When does rounding matter?", measure: "Difference in thousandths", pairs: [["Subtract first",3],["Round first",0]],
    ask: ["1000(1.004-1.001)=3","Measure the gap in thousandths. What if the inputs have already been stored to two decimal places?"],
    explain: ["1000(1.00-1.00)=0","Both numbers have the same stored value. Scaling the result afterwards cannot restore the digits we threw away."],
  },
  7: {
    title: "Same numbers, different order", measure: "Displacement", pairs: [["Original",2,5],["Reordered",5,2]],
    ask: ["[2,5]+[-1,3]=[1,8]","Exchange the first vector’s coordinates. The arrow is equally long. Will the same correction still land at one, eight?"],
    explain: ["[5,2]+[-1,3]=[4,5]","The long component now points across. The correction still removes one horizontally and adds three vertically. Positions in a feature vector carry meaning."],
  },
  8: {
    title: "Can one new coordinate unlock a plane?", measure: "Second direction", pairs: [["Dependent",6,9],["Independent",6,10]],
    ask: ["[6,9]-3[2,3]=[0,0]","Subtract three copies of our first arrow. What happens if we raise only the second arrow’s tip by one?"],
    explain: ["[6,10]-3[2,3]=[0,1]","We can now move straight up. Subtract three of those vertical moves from the first arrow and we can also move straight across. Together the arrows reach the plane."],
  },
  9: {
    title: "What survives normalisation?", measure: "Vector", pairs: [["Original",3,4],["Unit length",0.6,0.8]],
    ask: ["[3,4]/5=[0.6,0.8]","Make the original arrow ten times longer. Where will its tip land after normalisation?"],
    explain: ["[30,40]/50=[0.6,0.8]","Its length also grows tenfold. Both factors cancel in the division. With the unit arrow alone we cannot reconstruct the original length."],
  },
  10: {
    title: "When does cancellation break?", measure: "Dot product", pairs: [["Second entry −2",0],["Second entry −1",3]],
    ask: ["[2,3]\\cdot[3,-2]=6-6=0","Move the second arrow’s last coordinate up by one. Which product will change?"],
    explain: ["[2,3]\\cdot[3,-1]=6-3=3","Only the second product changes. Its partner was three, so a one-unit edit adds three. The arrows now have some alignment."],
  },
  11: {
    title: "Reverse the multiplication", measure: "Entries in result", pairs: [["Row by column",1],["Column by row",4]],
    ask: ["[3,4][3,4]^T=25","Reverse the two factors. Do we still get one number? Follow the dimensions that face outwards."],
    explain: ["\\begin{bmatrix}3\\\\4\\end{bmatrix}[3,4]=\\begin{bmatrix}9&12\\\\12&16\\end{bmatrix}","The column offers two rows. The row offers two columns. Each output position gets one product. The old answer survives as the sum down the diagonal."],
  },
  12: {
    title: "Where did that change go?", measure: "Output", pairs: [["Input 4, 5",13,15],["Input 5, 5",15,15]],
    ask: ["[4,5]\\mapsto[13,15]","Increase just the first input by one. Can you tell which output stays put without redoing the multiplication?"],
    explain: ["\\Delta y=[2(1)+1(0),\\,0(1)+3(0)]=[2,0]","The first column tells us the response to a unit change in input one. Its zero cuts the path to the second output."],
  },
  13: {
    title: "Which entry matters most?", measure: "Selected output", pairs: [["Column 2, 5",22],["Column 2, 6",26]],
    ask: ["[1,4]\\cdot[2,5]=22","Increase the five to six. Why might this matter more than raising the two to three?"],
    explain: ["1(2)+4(6)=26","The changed value is paired with four. An equal change in the other slot would have been multiplied by just one. The row tells us how strongly each input can affect this output."],
  },
  14: {
    title: "What survives a shared bias?", measure: "Gap in column one", pairs: [["Original",2],["With bias",2]],
    ask: ["3-1=2","Add two to every entry in column one. Can this make two different rows look more alike in that column?"],
    explain: ["(3+2)-(1+2)=2","Both rows move together. Their separation is fixed. Sharing a bias lets us move a whole column without changing the differences within it."],
  },
  15: {
    title: "Is counting entries enough?", measure: "Number of values", pairs: [["2 by 3 by 4",24],["4 by 3 by 2",24]],
    ask: ["2(3)(4)=24","Exchange the first and last axes. The number of stored values is unchanged. Can we still read four features from the last axis?"],
    explain: ["4(3)(2)=24","Only two positions remain on the last axis. A shape tells us which entries belong together. A total cannot replace it."],
  },
  16: {
    title: "What if a side collapses?", measure: "Mapped unit edges", pairs: [["First edge",2,0],["Second edge",3,0]],
    ask: ["\\det\\begin{bmatrix}2&0\\\\0&3\\end{bmatrix}=6","Turn the second edge until it points along the first. Both lengths survive. What area is left?"],
    explain: ["\\det\\begin{bmatrix}2&3\\\\0&0\\end{bmatrix}=0","The base still has length two but the perpendicular height is zero. An entire square has collapsed onto a line. Distinct inputs must now coincide."],
  },
  17: {
    title: "Two clues for two unknowns", measure: "Possible inputs", pairs: [["Sum alone",2,3],["Sum and difference",1,4]],
    ask: ["x+y=5\\qquad x-y=-3","Both pairs give the same sum. Add the difference as another observation. How does adding the two equations help?"],
    explain: ["2x=5-3=2\\quad x=1,\\ y=4","The opposite signs on y make it disappear. Now x is fixed, and the sum fixes y. A second copy of the sum could never have done this."],
  },
  18: {
    title: "Change the order of two maps", measure: "Final coordinates", pairs: [["Scale then shear",7,3],["Shear then scale",10,3]],
    ask: ["(2,3)\\to(4,3)\\to(7,3)","Double the horizontal coordinate, then add the height. What if we add the height first?"],
    explain: ["(2,3)\\to(5,3)\\to(10,3)","Now the height gets doubled as part of the horizontal sum. The extra three tells us exactly why order matters."],
  },
  19: {
    title: "Does every arrow just stretch?", measure: "Vector", pairs: [["Input",1,1],["Output",2,5]],
    ask: ["(0,3)\\mapsto(0,15)","The vertical arrow stretches fivefold. Try a diagonal arrow with both coordinates one. Is there a single multiplier for this arrow?"],
    explain: ["(1,1)\\mapsto(2,5)","The first coordinate demands a multiplier of two and the second demands five. The direction turns, so this diagonal is not an eigenvector."],
  },
  21: {
    title: "Raise the curve", measure: "Slope at two", pairs: [["Constant 7",11],["Constant 70",11]],
    ask: ["f(x)=2x^2+3x+7","Replace seven by seventy. Does the curve become steeper at two?"],
    explain: ["f'(2)=4(2)+3=11","Every height increased by sixty-three. Any height difference is unchanged. A derivative only sees those differences."],
  },
  23: {
    title: "Does twice the time give twice the area?", measure: "Accumulated distance", pairs: [["First second",1],["First two seconds",4]],
    ask: ["\\int_0^1 2t\\,dt=1","Keep moving with speed twice the elapsed time. Does another second add just as much distance as the first?"],
    explain: ["\\int_0^2 2t\\,dt=2^2=4","The speed graph is a triangle. Doubling the time doubles both the base and the height. Four times the area means four times the distance."],
  },
  24: {
    title: "A flat top or a flat bottom?", measure: "Change at 0.1", pairs: [["Square",0.01],["Negative square",-0.01]],
    ask: ["f'(0)=0\\quad f(x)=x^2","Flip the curve upside down. Both slopes at zero are flat. Can both points be minima?"],
    explain: ["-0.1^2-0=-0.01","On the flipped curve moving either way lowers the height. The second derivative is negative two. The same zero slope now sits at a maximum."],
  },
  25: {
    title: "Which parameter gets no signal?", measure: "Loss slope at zero input", pairs: [["Bias",-6],["Weight",0]],
    ask: ["x=0,\\ b=2,\\ y=5","Our guess is three too low. Before calculating, can changing the weight help this particular example?"],
    explain: ["\\partial_b L=2(-3)=-6\\quad\\partial_w L=-6(0)=0","Every possible weight is multiplied by zero. This row can teach us about the bias while saying nothing about the weight."],
  },
  26: {
    title: "Can the right direction hurt?", measure: "Loss", pairs: [["Start at one",9],["Step size 1.5",36]],
    ask: ["L'(1)=-6","A negative slope tells us to move right. Try a learning rate of one and a half. Does the sign alone guarantee improvement?"],
    explain: ["w'=1-1.5(-6)=10\\quad (10-4)^2=36","We crossed the minimum at four and landed twice as far away. The slope was local. The step was large enough to leave that neighbourhood."],
  },
  27: {
    title: "A hidden downhill direction", measure: "Height", pairs: [["Along x",1],["Along y",-1]],
    ask: ["f(x,y)=x^2-y^2","At the origin a one-unit step along x takes us uphill. If we checked just that line, what would we miss?"],
    explain: ["f(0,1)=-1\\qquad f(t,t)=0","The same step along y goes downhill. On the diagonal the contributions cancel completely. One slice cannot classify the whole surface."],
  },
  28: {
    title: "What did another row change?", measure: "Share of ones", pairs: [["Three out of five",0.6],["Four out of six",0.6667]],
    ask: ["3/5=0.6","Observe one more one. Should the proportion jump by one fifth?"],
    explain: ["\\frac{3+1}{5+1}=\\frac46\\approx0.667","The new row belongs in both counts. Holding the denominator at five would count a success without counting its trial."],
  },
  30: {
    title: "Why can the tiny square disappear?", measure: "Extra area divided by width", pairs: [["Width 1",9.4248],["Width 0.01",6.3146]],
    ask: ["r=1\\quad \\Delta A/h=2\\pi+\\pi h","At radius one the area added per unit of width still has an extra term. Which part shrinks if the ring becomes a hundred times thinner?"],
    explain: ["h=0.01\\quad \\Delta A/h=2.01\\pi","The extra term still contains the width. It tends to zero, leaving the circumference. That is why a thin ring contributes circumference times thickness in the integral."],
  },
  31: {
    title: "What about a negative scale?", measure: "Correlation", pairs: [["Original",0.7],["Reverse Y",-0.7]],
    ask: ["\\rho(X,Y)=0.7","Multiply every y by minus ten. The units cancel as before. What happens to the sign?"],
    explain: ["\\rho(X,-10Y)=\\frac{-10}{10}(0.7)=-0.7","Covariance reverses sign. Standard deviation measures size, so it grows by positive ten. The strength stays the same and the direction reverses."],
  },
  33: {
    title: "Can an average of zero hide risk?", measure: "Expected squared outcome", pairs: [["Certain zero",0],["Six or minus two",12]],
    ask: ["6(0.25)-2(0.75)=0","Getting zero for sure has the same mean. How could we distinguish the two possibilities with one more average?"],
    explain: ["36(0.25)+4(0.75)=12","Square each outcome before weighting it. The certain zero contributes nothing. The other choice has variance twelve because its mean is zero and its outcomes spread on both sides."],
  },
  34: {
    title: "Exchange success and failure", measure: "Log odds", pairs: [["Success",1.099],["Failure",-1.099]],
    ask: ["\\ln(0.75/0.25)=\\ln 3","Call failure the event of interest. We have the same data. What becomes of the log odds?"],
    explain: ["\\ln(0.25/0.75)=\\ln(1/3)=-\\ln 3","The odds become their reciprocal. Taking a logarithm changes that reciprocal into a sign flip. Zero sits exactly at even odds."],
  },
  35: {
    title: "Ordered or unordered?", measure: "Probability", pairs: [["Heads, heads, tails",0.125],["Any two heads",0.375]],
    ask: ["p=0.5\\quad p^2(1-p)=1/8","For three independent fair flips, does one eighth answer the question about exactly two heads?"],
    explain: ["3(1/8)=3/8","The tail can occupy any of three places. The arrangements cannot occur together, so their probabilities add. A specified order only gets one of those shares."],
  },
  36: {
    title: "Which tail counts?", measure: "Area beyond two", pairs: [["Right tail",0.02275],["Both tails",0.0455]],
    ask: ["1-\\Phi(2)\\approx0.02275","Under a standard normal model, a value of two looks unusual. If a value of minus two would also count, what is missing?"],
    explain: ["2(1-\\Phi(2))\\approx0.0455","The mirror tail has equal area. Count it only when the original question treats both directions as evidence. The choice must precede seeing the result."],
  },
  37: {
    title: "One more bit", measure: "Balanced questions", pairs: [["8 possibilities",3],["16 possibilities",4]],
    ask: ["2^3=8","Double the number of equally likely possibilities. Must we ask twice as many yes or no questions?"],
    explain: ["16\\to8\\to4\\to2\\to1","One extra balanced question brings us back to eight. Every doubling adds one bit. That is why this count grows like a logarithm."],
  },
  38: {
    title: "Confident and wrong", measure: "Average cost in bits", pairs: [["Forecast 80 / 20",1.322],["Forecast 99 / 1",3.329]],
    ask: ["-\\tfrac12\\log_2(0.8\\cdot0.2)\\approx1.322","The true events are equally likely. Give one of them ninety-nine percent instead. Can the gain on it pay for the other half of the cases?"],
    explain: ["-\\tfrac12\\log_2(0.99\\cdot0.01)\\approx3.329","Getting the favoured outcome nearly certain saves very little. The other outcome now costs over six bits whenever it occurs, and that happens half the time."],
  },
  39: {
    title: "Same marginals, new relationship", measure: "Mutual information in bits", pairs: [["Always equal",1],["Independent",0]],
    ask: ["P(1,1)=1/2","Keep both bits individually fair but toss them independently. Can seeing the first bit still remove any uncertainty about the second?"],
    explain: ["\\log_2\\!\\frac{1/4}{(1/2)(1/2)}=0","Each pair now occurs exactly as often as independence predicts. All four ratios are one. Each contributes zero information."],
  },
  40: {
    title: "Why do other probabilities fall?", measure: "First class share", pairs: [["Masses 1 and 1",0.5],["Masses 1 and 3",0.25]],
    ask: ["p_1=\\frac1{1+1}","Keep the first score fixed. Raise the second score so its exponential triples. What changes for the first class?"],
    explain: ["p_1=\\frac1{1+3}=\\tfrac14","Its numerator never moved. The larger shared denominator cut its probability in half. The negative cross derivative describes the same competition for a tiny change."],
  },
  41: {
    title: "Learning from the future", measure: "Training mean", pairs: [["Training alone",12],["With future row",13.333]],
    ask: ["(10+14)/2=12","If the future observation sixteen enters our scaler, does that affect the two original training rows even if its target stays hidden?"],
    explain: ["(10+14+16)/3=13.33\\ldots","Their centre moves. Both rows now encode something about the future. Split the data before fitting any transformation that learns from it."],
  },
  43: {
    title: "Why can a confident mistake still teach?", measure: "Slope for a true positive", pairs: [["Probability 0.5",-0.5],["Probability 0.01",-0.99]],
    ask: ["\\frac{dL}{ds}=p-1","A sigmoid is nearly flat near zero probability. If the true label is one, does the training signal vanish there too?"],
    explain: ["(-1/p)\\,p(1-p)=-(1-p)","The log loss becomes steeper as probability shrinks. Its reciprocal factor cancels the small probability in the sigmoid derivative. A confident mistake can still send a strong negative slope."],
  },
  44: {
    title: "Fix the average only", measure: "Mean squared error", pairs: [["Predictions 2 and 6",5],["Predictions 3 and 7",4]],
    ask: ["\\bar y=4,\\quad y=5","Lift both guesses by one. Their mean now hits the truth. Did the entire error disappear?"],
    explain: ["\\frac{(3-5)^2+(7-5)^2}{2}=4","The one unit of squared bias vanished. The spread around the mean stayed the same. Removing a systematic error leaves the variability behind."],
  },
  45: {
    title: "Which way does the penalty push?", measure: "New weight", pairs: [["Full penalty",-1.8],["Half penalty",-1.9]],
    ask: ["w=-2,\\quad\\eta=0.1,\\quad\\lambda=0.5","Ignore the data for one step. Our penalty slope is negative. Does subtracting it make the weight larger in magnitude?"],
    explain: ["-2-0.1(-2)=-1.8\\quad -2-0.1(-1)=-1.9","Both moves bring a negative weight closer to zero. Halving this penalty halves the movement. The numerical value of lambda only makes sense alongside the formula."],
  },
  47: {
    title: "Reverse the examples", measure: "Final weight", pairs: [["Two then four",1.12],["Four then two",1.04]],
    ask: ["0\\to0.4\\to1.12","Two individual steps trained first on two and then on four. Would reversing the examples give the same final weight?"],
    explain: ["0\\to0.8\\to0.8-0.2(0.8-2)=1.04","The second gradient sees the weight left by the first update. A single batch average computes both slopes at the same weight, so reversing these rows leaves that average alone."],
  },
  48: {
    title: "One correct alert", measure: "Fraction", pairs: [["Precision",1],["Recall",0.1]],
    ask: ["10\\ \\text{actual positives},\\quad1\\ \\text{alert}","A detector raises one alert among ten actual positives. That alert is correct. Has it found everything?"],
    explain: ["\\text{precision}=1/1\\quad\\text{recall}=1/10","The denominator for precision is just the one alert. Recall must include the nine positives we missed. A perfect answer to the first question can hide a poor answer to the second."],
  },
  49: {
    title: "Which direction carries the label?", measure: "Fraction retained", pairs: [["Total variance",0.9],["Third-axis variance",0]],
    ask: ["(6+3)/(6+3+1)=0.9","Imagine the label depends on the sign of the third coordinate alone, with the other two statistically independent of it. Is ninety percent enough?"],
    explain: ["(x,y,z)\\mapsto(x,y)\\quad (0,0,\\pm1)\\mapsto(0,0)","Opposite labels now occupy the same point. All variation along the decisive axis disappeared. Principal components preserve spread without consulting labels."],
  },
  50: {
    title: "Three votes or five?", measure: "Share voting B", pairs: [["Three neighbours",0.6667],["Five neighbours",0.4]],
    ask: ["A,\\ B,\\ B\\quad\\Rightarrow\\quad2/3","Two farther neighbours both vote A. Does B lose any of its supporters?"],
    explain: ["A,\\ B,\\ B,\\ A,\\ A\\quad\\Rightarrow\\quad2/5","The two B votes remain. The neighbourhood expanded around them. Changing the number of neighbours changes how far a training example can influence the decision."],
  },
  51: {
    title: "Can the same input switch on?", measure: "Output after ReLU", pairs: [["Bias zero",0],["Bias two",1]],
    ask: ["\\max(0,2-3)=0","Keep the measurements and weights fixed. Increase the bias by two. Does the output rise by two?"],
    explain: ["\\max(0,2-3+2)=1","The first unit of increase only takes the score to zero. Only the next unit passes through. This bend is precisely what a purely linear rule lacks."],
  },
  52: {
    title: "Blend two lookups", measure: "Embedding", pairs: [["Second row",4,0],["Equal mixture",3,0.5]],
    ask: ["[0,1,0]E=[4,0]","Replace the single one by half on the first row and half on the second. Are we still choosing one item?"],
    explain: ["0.5[2,1]+0.5[4,0]=[3,0.5]","We built a point halfway between two rows. A one-hot vector selects an address. More general weights let the same multiplication mix information."],
  },
  53: {
    title: "Twice as many examples", measure: "Parameter count", pairs: [["Four examples",8],["Eight examples",8]],
    ask: ["X:(4,3)\\quad W:(3,2)","Feed twice as many rows through the same dense layer. We get twice as many outputs. Which settings must we add?"],
    explain: ["(8,3)(3,2)\\to(8,2)\\quad 3(2)+2=8","No new settings are needed. The same six weights and two biases act on every row. The extra cost is doing the calculation more times and storing more outputs."],
  },
  55: {
    title: "Which side of one?", measure: "Gradient after ten links", pairs: [["Each slope 0.9",0.3487],["Each slope 1.1",2.5937]],
    ask: ["0.9^{10}\\approx0.349","Start with a gradient of one. Move every local slope from just below one to just above one. Will the change still be small after ten links?"],
    explain: ["1.1^{10}\\approx2.594","Multiplication repeats the change. One chain shrinks and the other grows. Over much longer chains a small difference per layer can dominate the result."],
  },
  56: {
    title: "Keep only one in four", measure: "Surviving value", pairs: [["Half kept",8],["Quarter kept",16]],
    ask: ["0.5(8)+0.5(0)=4","Reduce the chance of keeping the activation to one quarter. How large must a survivor be to keep the same average of four?"],
    explain: ["0.25(16)+0.75(0)=4","It must be sixteen. The expectation stays fixed, but most runs are now zero and occasional runs much larger. Equal means do not imply equal variability."],
  },
  57: {
    title: "Turn off the interaction", measure: "Slope in x", pairs: [["At y = 0",2],["At y = 1",5]],
    ask: ["L_x=2x+3y,\\quad x=1","Hold x at one and raise y from zero to one. Why does the slope in a different direction change?"],
    explain: ["(2+3)-2=3","The product term couples the two directions. Remove that term and both slopes become two. A mixed second derivative measures exactly this dependence."],
  },
  58: {
    title: "Which piece should we discard?", measure: "Squared reconstruction error", pairs: [["Discard 3",9],["Discard 4",16]],
    ask: ["4^2+3^2=25","We can keep one singular direction. Would discarding the larger direction cost only one extra unit of squared error?"],
    explain: ["4^2-3^2=(4-3)(4+3)=7","For perpendicular directions, also called orthogonal, squared lengths add. A difference of one in length becomes seven in squared cost. That is why we keep the larger singular value."],
  },
  59: {
    title: "Double the incoming connections", measure: "Second moment after ReLU", pairs: [["100 inputs",1],["200 inputs",2]],
    ask: ["100(0.02)/2=1","Keep the same independent inputs with unit second moment and the same symmetric weight distribution. What if we double the input count?"],
    explain: ["200(0.02)/2=2\\quad 200(0.01)/2=1","The added contributions double the second moment. To restore it, halve each weight’s variance. The scale of a typical weight changes by a square root."],
  },
  60: {
    title: "Can scaling recover a difference?", measure: "Output gap", pairs: [["Scale three",0],["Scale thirty",0]],
    ask: ["[4,4]\\to[0,0]","Two equal inputs became two zeros. Can a much larger learned scale recover the difference between the original entries?"],
    explain: ["30[0,0]+[2,2]=[2,2]","No difference existed in the first place. Epsilon makes division well-defined. A common scale and shift can move both entries but cannot make them distinct."],
  },
  61: {
    title: "How long does the first jolt last?", measure: "Fraction of first update left", pairs: [["Retention 0.8",0.32768],["Retention 0.5",0.03125]],
    ask: ["0.8^5\\approx0.328","Suppose the next five gradients are zero. How much of the initial update survives when we change retention to one half?"],
    explain: ["0.5^5=1/32","Every quiet step multiplies what remains. With half retention, just over three percent survives. Higher retention means a longer memory of old directions."],
  },
  62: {
    title: "Is the next average biased too?", measure: "Estimate at step two", pairs: [["Before correction",0.95],["After correction",5]],
    ask: ["m_1=0.5,\\quad g_2=5","Observe five again. If the first correction was only a special case, the second estimate should already read five. Does it?"],
    explain: ["m_2=0.9(0.5)+0.1(5)=0.95\\quad\\frac{0.95}{1-0.9^2}=5","Only nineteen percent of the second estimate comes from observed gradients. The remaining eighty-one percent still belongs to the artificial starting zero. Dividing by the observed share removes that effect."],
  },
  63: {
    title: "What if we cap each coordinate?", measure: "Gradient", pairs: [["Original",6,8],["Capped separately",5,5]],
    ask: ["[6,8]\\cdot0.5=[3,4]","Norm clipping halves both coordinates. What if instead we limit each coordinate to five?"],
    explain: ["\\|[5,5]\\|=\\sqrt{50}>5","The new vector points along a diagonal and is still too long. A single shared factor preserves the original ratio of three to four and limits total length."],
  },
  64: {
    title: "The next value is larger", measure: "Rescaled value", pairs: [["Training maximum",1],["Future value 16",1.5]],
    ask: ["(12-4)/(12-4)=1","Our largest training value mapped to one. What does the same fitted scale do to sixteen?"],
    explain: ["(16-4)/(12-4)=1.5","It lands above one because the ruler is fixed. Clipping all such results to one would erase the difference between twelve and sixteen."],
  },
  65: {
    title: "Where should we measure next?", measure: "Gap between predictions", pairs: [["At one",0],["At two",2]],
    ask: ["1=1^2","We have two competing rules. If measurements are exact, would repeating the example at one tell us which rule fits better?"],
    explain: ["2^2-2=2","At one they agree regardless of how many times we ask. At two the predictions separate. An informative measurement is one that can tell the alternatives apart."],
  },
  66: {
    title: "A pure leaf can mislead", measure: "Weighted Gini impurity", pairs: [["Split after 1",0.3333],["Split after 2",0]],
    ask: ["A\\mid A,B,B","The first split makes one leaf perfectly pure. Does that alone make it a good split?"],
    explain: ["A,A\\mid B,B\\quad\\Rightarrow\\quad\\tfrac24(0)+\\tfrac24(0)=0","Three quarters of the rows still occupied a mixed leaf. Moving the cut one place produces two pure groups. The weights force us to account for both sides of the question."],
  },
  67: {
    title: "Let the next tree take a full step", measure: "Last prediction", pairs: [["Quarter step",4.5],["Full step",9]],
    ask: ["3+0.25(6)=4.5","The new tree proposes a correction of six for the last example. Why leave some of that error behind?"],
    explain: ["3+1(6)=9","The full correction hits this row exactly. It also trusts this tree completely on nearby examples. A smaller rate leaves later trees room to revise it. Whether that helps needs a validation check."],
  },
  68: {
    title: "Same boundary, new score units", measure: "Gap between scores ±1", pairs: [["Slope two",1],["Slope four",0.5]],
    ask: ["2x-4=0\\Rightarrow x=2","Double the score everywhere. Does the boundary shift? Do the positions at scores minus one and plus one stay fixed too?"],
    explain: ["4x-8=\\pm1\\quad\\Rightarrow x=1.75,\\ 2.25","Zero is still at two, but the score levels moved inward. A geometric margin needs a fixed score convention. The decision boundary alone cannot define the score scale."],
  },
  69: {
    title: "Can the middle point join both ends?", measure: "Neighbours including self", pairs: [["Radius 0.9",1],["Radius 1",3]],
    ask: ["x=1,\\quad[0,1,2,9]","Require three points including the centre. At radius just under one, the middle point is alone. What changes at exactly one?"],
    explain: ["|0-1|=|2-1|=1","Both endpoints enter together. The centre becomes a core point and can connect them even though the endpoints are two units apart. Nine is still isolated."],
  },
  70: {
    title: "When should we act?", measure: "Expected cost at 5%", pairs: [["Raise alert",0.95],["Stay silent",0.45]],
    ask: ["1-p=9p\\Rightarrow p=0.1","At fifteen percent an alert was cheaper. Suppose the probability falls to five percent. Which cost is smaller now?"],
    explain: ["1-0.05=0.95\\qquad 9(0.05)=0.45","Silence is cheaper here. The switch happens at ten percent because a missed positive costs nine times a false alarm. A universal threshold of one half would ignore those costs."],
  },
  71: {
    title: "What does the filter ignore?", measure: "Filter output", pairs: [["Window 4, 6, 8",-4],["Window 9, 11, 13",-4]],
    ask: ["4-8=-4","Add five to every value in this window. Should the filter report a change?"],
    explain: ["(4+5)-(8+5)=-4","The end weights are opposite and the middle weight is zero. The extra fives cancel. This filter responds to differences. A fixed zero pad at the boundary would need separate care."],
  },
  72: {
    title: "Which inputs can reach the next layer?", measure: "Distinct input positions", pairs: [["Stride two",5],["Stride one",4]],
    ask: ["\\{1,2,3\\}\\cup\\{3,4,5\\}","Combine two neighbouring windows again, but start the second only one place later. Both windows still have three entries. What changed?"],
    explain: ["\\{1,2,3\\}\\cup\\{2,3,4\\}=\\{1,2,3,4\\}","Two positions are shared instead of one. Count each original input only once. Smaller stride can shrink the region that influences a later unit."],
  },
  73: {
    title: "Does order survive a sum?", measure: "Final memory", pairs: [["4 then 0 then 0",1],["0 then 0 then 4",4]],
    ask: ["4\\to2\\to1","Put the four at the end of the sequence. The total input is still four. Will the final memory agree?"],
    explain: ["0\\to0\\to4","An early four passes through two halvings. A late four passes through none. The repeated update gives the model a way to distinguish order."],
  },
  74: {
    title: "Close only the write gate", measure: "Cell value", pairs: [["Write half",5.5],["Write nothing",6]],
    ask: ["0.75(8)+0.5(-1)=5.5","Leave the forget gate alone. Set the input gate to zero. Do we get the old memory of eight back?"],
    explain: ["0.75(8)+0(-1)=6","The retained part is still six. Closing the input gate prevents a new write. It cannot restore what the forget gate has already removed."],
  },
  75: {
    title: "Whose share grows?", measure: "Updated state", pairs: [["Gate 0.25",0.5],["Gate 0.75",0.7]],
    ask: ["h'=0.4+z(0.8-0.4)","Rewrite the update as the old state plus part of a gap. Increase z by one half. How far should the state move?"],
    explain: ["0.4+0.75(0.4)=0.7","The gap is four tenths. Moving halfway across it adds two tenths. Here z weights the candidate. If a formula uses z on the old state, increasing it has the opposite effect."],
  },
  76: {
    title: "Can a shortcut cancel?", measure: "Returning slope", pairs: [["Branch slope 0.02",1.02],["Branch slope −1",0]],
    ask: ["y=x+F(x)","The identity path contributes one. Is that a guarantee that the returning slope can never be zero?"],
    explain: ["F'(x)=-1\\Rightarrow 1+F'(x)=0","A rise along the direct path can be exactly undone by a fall along the learned path. The shortcut supplies an additional route. The contributions still add with their signs."],
  },
  77: {
    title: "A prefix or a complete reply?", measure: "Probability", pairs: [["Starts with A, B",0.4],["Stops after A, B",0.1]],
    ask: ["P(A,B)=0.8(0.5)=0.4","What does the product count if we leave out the final stop probability?"],
    explain: ["P(A,B,\\mathrm{end})=0.4(0.25)=0.1","Many replies may begin with the same two tokens. Only a quarter of these stop here. Predicting the end is itself a conditional decision."],
  },
  78: {
    title: "Duplicate every neighbour", measure: "Aggregated message", pairs: [["Mean",3],["Sum",12]],
    ask: ["[1,5]\\to[1,5,1,5]","Suppose the same two messages each arrive twice. Which aggregation can still tell that four messages arrived?"],
    explain: ["(1+5+1+5)/4=3\\qquad\\sum=12","The average removes this change in count. The sum doubles. If degree matters to the task, a mean alone may discard useful evidence."],
  },
  79: {
    title: "What does one merge save?", measure: "Dense attention scores", pairs: [["Five tokens",25],["Three tokens",9]],
    ask: ["[a,b,a,b,c]\\to[ab,ab,c]","The sequence lost forty percent of its positions. Does a full table of attention scores shrink by forty percent too?"],
    explain: ["1-\\frac{3^2}{5^2}=\\frac{16}{25}=64\\%","Both the number of queries and the number of keys fell. The table loses sixteen cells. Other parts of a model may have different costs."],
  },
  80: {
    title: "One rotation or two?", measure: "Dot product", pairs: [["Both rotated",0],["Only first rotated",1]],
    ask: ["[0,1]\\cdot[-1,0]=0","Both arrows made the same quarter turn. Undo just the second turn. Why should their match change now?"],
    explain: ["[0,1]\\cdot[0,1]=1","They now point together. A common rotation preserves the angle between them. A relative rotation changes that angle, letting a score depend on separation."],
  },
  81: {
    title: "Keep the keys, change the question", measure: "Two match scores", pairs: [["Query 1, 2",2,4],["Query 2, 1",4,2]],
    ask: ["[1,2]\\cdot[2,0]=2\\quad[1,2]\\cdot[0,2]=4","The second key wins. Swap just the query coordinates. Must we change anything stored at the other tokens to reverse the ranking?"],
    explain: ["[2,1]\\cdot[2,0]=4\\quad[2,1]\\cdot[0,2]=2","Each key reads a different coordinate. More emphasis on the first coordinate reverses their scores. Different queries can extract different information from exactly the same context."],
  },
  83: {
    title: "Does a zero score hide the future?", measure: "Future token share", pairs: [["Score set to zero",0.5],["Position excluded",0]],
    ask: ["\\exp(0)=1","The first position must ignore the second. Both scores are zero. Could we mask the second by setting it to zero?"],
    explain: ["\\frac{e^{-\\infty}}{e^0+e^{-\\infty}}=0","Zero is a real competitor after exponentiation. Driving the forbidden score towards negative infinity sends its mass to zero. At least one allowed key must remain."],
  },
  84: {
    title: "What does the output projection learn?", measure: "Projected output", pairs: [["Subtract heads",-4.2],["Average heads",4.7]],
    ask: ["2.6-6.8=-4.2","Hold both attention heads fixed. Can their combined answer change sign without moving any attention weight?"],
    explain: ["0.5(2.6)+0.5(6.8)=4.7","The output projection decides how to combine the two messages. A difference compares them. An average keeps what they share. The attention maps alone cannot tell us the final result."],
  },
  85: {
    title: "Follow one changed token", measure: "Block outputs", pairs: [["Inputs 2 and 6",9,15],["Inputs 2 and 8",10.5,19.5]],
    ask: ["[2,8]+[5,5]=[7,13]","Keep equal attention. Increase just the second input from six to eight. Why did the first position also move?"],
    explain: ["[7,13]+0.5[7,13]=[10.5,19.5]","The average carried one extra unit across positions. The final calculation works separately at each position. It amplifies a change that attention already delivered."],
  },
  86: {
    title: "Which side adds a row?", measure: "Cross-attention scores", pairs: [["2 queries, 4 keys",8],["3 queries, 4 keys",12]],
    ask: ["2\\times4=8","Add one target query while holding four source keys fixed. Which comparisons have to be added?"],
    explain: ["3\\times4=12","The new query needs one score for each source key. A new source key instead would add one column, just two scores in the original table."],
  },
  87: {
    title: "What does a fixed window save?", measure: "Scores at length 200", pairs: [["Dense",40000],["Window of eight",1600]],
    ask: ["200^2=40{,}000","Let each position compare against at most eight keys. What upper bound replaces this square?"],
    explain: ["200(8)=1{,}600","Each new query adds at most eight comparisons. The saving comes with a restriction. A faraway position may now need several layers to influence this one."],
  },
  88: {
    title: "Suppose the first token was B", measure: "Joint probability", pairs: [["A then B",0.3],["B then A",0.1]],
    ask: ["P(A,B)=0.6(0.5)=0.3","Is reversing a sequence the same as swapping two factors in this product? Suppose A follows B a quarter of the time."],
    explain: ["P(B,A)=0.4(0.25)=0.1","The conditioning context changed. The second factor now answers a different question. Swapping the order of two numbers in a product could never account for that."],
  },
  89: {
    title: "Two inputs, one code", measure: "Reconstruction error", pairs: [["Input 2 and 8",9],["Input 5 and 5",0]],
    ask: ["(2+8)/2=(5+5)/2=5","Both inputs reach the decoder as five. Could a better deterministic decoder recover both originals perfectly?"],
    explain: ["5\\mapsto[5,5]\\quad (0^2+0^2)/2=0","The decoder has to return the same answer in both cases. It can favour one original or compromise, but the encoder has erased the difference."],
  },
  90: {
    title: "When is the bound exact?", measure: "Lower bound", pairs: [["Gap 1",-4],["Gap 0",-3]],
    ask: ["\\ln p(x)=-3,\\quad D_{\\rm KL}=1","Hold the model fixed. The approximate posterior starts one unit of divergence from the true posterior. Can we raise the bound without making this example more probable?"],
    explain: ["\\mathrm{ELBO}=\\ln p(x)-D_{\\rm KL}=-3-0","Matching the true posterior closes the gap. The bound improved by one while the model probability stayed fixed. Its two sources of improvement are easy to confuse."],
  },
  91: {
    title: "What if the judge is certain?", measure: "Generator loss", pairs: [["Real score 0.2",1.609],["Real score 0.01",4.605]],
    ask: ["-\\ln(0.2)\\approx1.609","Suppose the discriminator assigns an even smaller probability of being real to the generated example. Does this generator loss level off?"],
    explain: ["-\\ln(0.01)\\approx4.605","The cost keeps growing towards infinity as that probability approaches zero. This objective rewards the generator for raising the discriminator’s estimate on generated examples."],
  },
  92: {
    title: "Why is the coefficient a square root?", measure: "Signal variance", pairs: [["Multiply by 0.64",0.4096],["Multiply by 0.8",0.64]],
    ask: ["\\operatorname{Var}(X)=1","We want to retain sixty-four percent of signal variance. Why not multiply the signal itself by point six four?"],
    explain: ["\\operatorname{Var}(0.8X)=0.8^2=0.64","Each deviation gets multiplied by the coefficient before it is squared. Multiplying by point six four would keep only about forty-one percent of the original variance."],
  },
  93: {
    title: "One error in the noise guess", measure: "Recovered signal", pairs: [["Exact noise",3],["Noise estimated as 0",2.25]],
    ask: ["x_t=1.8,\\quad\\epsilon=-1","Keep the noisy observation fixed. Suppose we predict zero noise instead of minus one. How much of that mistake reaches the reconstructed signal?"],
    explain: ["(1.8-0.6(0))/0.8=2.25","The missed correction was point six. Dividing by point eight enlarges the error to point seven five. At weaker signal levels this division can amplify errors even more."],
  },
  94: {
    title: "Two short steps or one long one?", measure: "Position at time 0.5", pairs: [["One step",5],["Two steps",5]],
    ask: ["2+0.5(6)=5","Start again at two. Replace the half step by two quarter steps. What allowed us to use six again on the second step?"],
    explain: ["2+0.25(6)+0.25(6)=5","This path has constant velocity. A learned field may change with position and time. Smaller steps let us query it again before travelling the rest of the way."],
  },
  95: {
    title: "Add another competing example", measure: "Correct match share", pairs: [["One rival",0.8],["Two rivals",0.6667]],
    ask: ["4/(4+1)=0.8","The correct pair has the same score. Give it one more rival with mass one. Can the training loss rise even though the match stayed just as strong?"],
    explain: ["4/(4+1+1)=2/3","Yes. More mass competes in the denominator. The correct share shrinks and its negative logarithm rises. Which alternatives we train against matters."],
  },
  96: {
    title: "How patient must we be?", measure: "Discounted value at 0.6", pairs: [["Take three now",3],["Wait two steps",2.88]],
    ask: ["8\\gamma^2=3","We can take three now or eight after two delays. Someone chooses a discount of point six. Is that patient enough to wait?"],
    explain: ["8(0.6)^2=2.88\\quad\\gamma_*=\\sqrt{3/8}\\approx0.612","The discount acts twice. We are just below the break-even point, where both choices have equal present value. Slightly more patience would change the decision."],
  },
  97: {
    title: "Swap the transition chances", measure: "Current value", pairs: [["Rare high value",5],["Likely high value",7]],
    ask: ["2+0.5(0.75(4)+0.25(12))=5","Keep the immediate reward and both future values fixed. What if the more valuable state becomes three times as likely as the other?"],
    explain: ["2+0.5(0.25(4)+0.75(12))=7","The expected next value rises from six to ten. Only half that increase reaches today because the future is discounted once. The probabilities and the discount do different jobs."],
  },
  98: {
    title: "When does the future disappear?", measure: "Update target", pairs: [["Episode ended",4],["Continuing",9]],
    ask: ["r=4,\\quad\\gamma=0.5,\\quad V'=10","An episode ends with a reward of four. Suppose the same reward instead takes us to another state worth ten. What belongs in the target?"],
    explain: ["4+0.5(10)=9","A genuine terminal event has no future return. In the continuing case the next state adds five. Stopping a recording early is different from the task actually ending."],
  },
  99: {
    title: "A good reward can still disappoint", measure: "Loss slope", pairs: [["Baseline 5",-1.2],["Baseline 10",0.8]],
    ask: ["A=8-5=3","Keep the return eight and action probability point six. In a state where we normally get ten, should the same action still be encouraged?"],
    explain: ["A=8-10=-2\\quad -A(1-0.6)=0.8","The advantage is now negative. Subtracting this positive loss slope lowers the chosen action’s score. The comparison is against what we expected here."],
  },
  100: {
    title: "Reverse the advantage", measure: "Objective with negative A", pairs: [["Clipped term",-3.6],["Chosen minimum",-4.5]],
    ask: ["r=1.5,\\quad A=-3","The ratio is still one and a half. This time the action was worse than expected. Does the upper clip hide the cost of making it more likely?"],
    explain: ["\\min(1.5(-3),1.2(-3))=-4.5","The more negative term wins. Moving too far in a harmful direction is still penalised. Clipping removes the incentive for excessive improvement on this sample."],
  },
  101: {
    title: "Can we fix an incentive?", measure: "Score for five attempts", pairs: [["Failure costs 3",7],["Failure costs 9",1]],
    ask: ["5(2)-3=7","One clean success earns two points. How large must the cost of one failure be before five attempts with one failure score less?"],
    explain: ["10-c<2\\Rightarrow c>8","Nine makes the five attempts worth only one. This repairs our comparison, but another behaviour may still exploit the rule. Check the outcome we wanted as well as the score."],
  },
  102: {
    title: "Move the final reward earlier", measure: "Starting return", pairs: [["At step three",3],["At step two",5]],
    ask: ["1+0.5^2(8)=3","Keep the total reward equal to nine. Pay the eight one step earlier. Which factor disappears from the starting return?"],
    explain: ["1+0.5(8)=5","The reward crosses one fewer delay. The same eight is now worth four at the start instead of two. Timing alone changes which trajectory the agent prefers."],
  },
  103: {
    title: "An answer visible too soon", measure: "Average loss", pairs: [["True next token",1.04],["Copy current token",0]],
    ask: ["[A,B]\\longrightarrow[B,A]","What if a mistake in our training pairs asks each position to predict its own visible token? Imagine a perfect copier."],
    explain: ["[A,B]\\to[A,B]\\qquad-\\ln(1)=0","The copier gets zero loss while demonstrating no ability to predict what comes next. Shifting the targets creates the intended question. Masking prevents a shortcut to the shifted answer."],
  },
  104: {
    title: "Does order affect this score?", measure: "Perplexity", pairs: [["0.25 then 0.5",2.828],["0.5 then 0.25",2.828]],
    ask: ["(0.25\\cdot0.5)^{-1/2}\\approx2.828","Swap only the two assigned probability values. Can this summary tell which position was harder?"],
    explain: ["(0.5\\cdot0.25)^{-1/2}\\approx2.828","The product is unchanged. Perplexity compresses the losses into one value. Reordering actual tokens could change the conditional probabilities themselves."],
  },
  105: {
    title: "Which denominator belongs here?", measure: "Loss per scored token", pairs: [["Divide by all",0.3465],["Divide by scored",0.693]],
    ask: ["0(1.386)+1(0.693)=0.693","Only one reply token was scored. What goes wrong if we divide by two because the sequence contains two predictions?"],
    explain: ["0.693/(0+1)=0.693","An extra masked prompt token would appear to improve the loss. Counting only scored positions keeps the reported cost per reply token comparable across prompt lengths."],
  },
  106: {
    title: "When does a factorisation cost more?", measure: "Trainable update entries", pairs: [["Rank two",28],["Rank four",56]],
    ask: ["8(2)+2(6)=28","The dense update has forty-eight entries. Raise the inner dimension of the two trainable factors to four. Are we still saving parameters?"],
    explain: ["8(4)+4(6)=56","Both factors widen. Their combined count is now larger than the dense update. Savings depend on choosing a sufficiently small rank for the matrix dimensions."],
  },
  107: {
    title: "Same winner, different confidence", measure: "Preference probability", pairs: [["Difference 2",0.881],["Difference 4",0.982]],
    ask: ["13-11=3-1=2","Adding ten to both scores did nothing. What if we double both original scores instead?"],
    explain: ["\\frac{1}{1+e^{-(6-2)}}\\approx0.982","Multiplication changes the gap. The winner is the same, yet the implied preference is stronger. A ranking alone does not fix this probability."],
  },
  108: {
    title: "When does the preferred policy switch?", measure: "Objective at penalty 0.5", pairs: [["Policy A",0.95],["Policy B",1.1]],
    ask: ["1-2(0.1)>1.3-2(0.4)","Policy B earns more reward but moves farther from the reference. Reduce the price of that movement from two to a half. Does A still win?"],
    explain: ["1-0.5(0.1)=0.95\\quad1.3-0.5(0.4)=1.1","The extra reward of point three now exceeds the extra penalty of point fifteen. The coefficient states how much departure we are willing to pay for."],
  },
  109: {
    title: "Improve both replies equally", measure: "Preference probability", pairs: [["Unequal ratios",0.8],["Equal ratios",0.5]],
    ask: ["\\ln2-\\ln0.5=\\ln4","Start a fresh pair. Suppose both replies are twice as likely under the new model as under the reference. Has one gained relative to the other?"],
    explain: ["\\ln2-\\ln2=0\\quad\\sigma(0)=0.5","Each reply improved by the same factor, so their log improvements cancel. The preference signal is about their relative gain over the reference."],
  },
  110: {
    title: "Which comparisons survive filtering?", measure: "Odds of first versus second", pairs: [["All tokens",1.667],["Two retained",1.667]],
    ask: ["0.5/0.3=5/3","Both retained probabilities rose after dropping the third token. Did the first become more favoured relative to the second?"],
    explain: ["\\frac{0.5/0.8}{0.3/0.8}=\\frac53","The common normaliser cancels. Filtering changes which tokens are possible and preserves the odds between the survivors when their scores are unchanged."],
  },
  111: {
    title: "Add one more cached token", measure: "Cache bytes", pairs: [["Three positions",96],["Four positions",128]],
    ask: ["2(4)(3)(2)(2)=96","Each position keeps a four-number key and value in each of two layers. Each number needs two bytes. How many bytes does one more token add?"],
    explain: ["2(4)(2)(2)=32\\quad96+32=128","Only the new keys and values need storage. The old ones are reused, though the new query may still read the entire history."],
  },
  112: {
    title: "Do four bits guarantee half the size?", measure: "Bytes for 100 weights", pairs: [["Packed values only",50],["Plus five scales",60]],
    ask: ["100(4)/8=50","Store one two-byte scale per group of twenty weights. How much space did the packed weight count leave out?"],
    explain: ["50+(100/20)(2)=60","Five scales add ten bytes. Quantised values need a way back to their approximate original magnitudes. Those reconstruction settings count towards storage too."],
  },
  113: {
    title: "A new answer or a new model?", measure: "Prediction at four", pairs: [["Original weight",14],["Updated weight",18]],
    ask: ["3(4)+2=14","We changed the input to four and got fourteen. Now keep four fixed and increase the learned weight from three to four. Which experiment changed the model?"],
    explain: ["4(4)+2=18","The second experiment changed the rule for future predictions. Ordinary inference can produce different answers with the exact same learned settings."],
  },
  114: {
    title: "Retrieve one more relevant item", measure: "Recall", pairs: [["Three results",0.5],["Four results",0.75]],
    ask: ["\\{1,2,3\\}\\to\\{1,2,3,8\\}","The relevant set is one, three, eight and nine. Add eight to the returned list. Which denominator grows, the one for precision or the one for recall?"],
    explain: ["\\text{precision}=3/4\\quad\\text{recall}=3/4","The list grew to four, so the precision denominator grew. The number of relevant items stayed four. The two fractions agree here only because those counts now coincide."],
  },
  115: {
    title: "Can we afford a fourth passage?", measure: "Passages that fit", pairs: [["400 free tokens",3],["480 free tokens",4]],
    ask: ["\\lfloor400/120\\rfloor=3","Three passages leave forty tokens unused. How many more tokens do we need to free for a fourth?"],
    explain: ["4(120)-400=80","The fourth costs one hundred and twenty but forty were available. Trimming eighty tokens elsewhere crosses the threshold, assuming the passage size already includes its formatting."],
  },
  116: {
    title: "Which stage should improve?", measure: "Overall success", pairs: [["Original",0.72],["Perfect tool stage",0.8]],
    ask: ["P(T,A)=0.9(0.8)=0.72","Suppose the tool always succeeds and the chance of a correct answer given tool success remains eighty percent. Would the whole system be perfect?"],
    explain: ["1(0.8)=0.8","The second stage still loses one in five. Improving the first stage buys eight percentage points here. This calculation needs a conditional success rate, with no independence assumption."],
  },
  117: {
    title: "Half the patch width", measure: "Image tokens", pairs: [["8 px patches",16],["4 px patches",64]],
    ask: ["(32/8)^2=16","Halve the patch side length. Are there twice as many image tokens, or four times as many?"],
    explain: ["(32/4)^2=64\\quad(64+8)^2=5184","There are twice as many patches along each axis. Add the same eight text tokens. A full attention table now needs nine times the original five hundred and seventy-six entries."],
  },
  118: {
    title: "Exactly nine or at least nine?", measure: "Qualifying sequences", pairs: [["Exactly nine",220],["At least nine",299]],
    ask: ["\\binom{12}{9}=220","In twelve independent fair trials, should an even better result count when we ask how often we would see at least nine wins?"],
    explain: ["220+66+12+1=299","Include ten, eleven and twelve wins. The qualifying sets are disjoint, so we add their counts. Divide by the same four thousand and ninety-six equally likely sequences."],
  },
  119: {
    title: "Spend twice on both inputs", measure: "Rough training operations", pairs: [["Starting estimate",48000],["Both doubled",192000]],
    ask: ["6(200)(40)=48{,}000","Double the model size and the number of training tokens. By what factor does this rough dense-model estimate grow?"],
    explain: ["6(400)(80)=192{,}000","Every token now activates twice as many parameters and there are twice as many tokens. These factors multiply. Hardware time also depends on utilisation and memory traffic."],
  },
  120: {
    title: "Is the return trip symmetric?", measure: "Relative change in percent", pairs: [["2 up to 3",50],["3 down to 2",-33.333]],
    ask: ["(3-2)/2=0.5","Go back from three percent to two percent. The rate moved by the same number of percentage points. Is the relative drop fifty percent?"],
    explain: ["(2-3)/3=-1/3","We now divide by three. The relative drop is about a third. Percentage points describe the gap, while relative change measures it against the starting value."],
  },
  121: {
    title: "Can we count the evidence twice?", measure: "Posterior probability", pairs: [["One observation",0.5],["Two independent ones",0.8]],
    ask: ["\\tfrac14(4)=1","One observation brought the odds to one. Suppose we get another equally informative observation, independent of the first given either hypothesis. What changes?"],
    explain: ["1(4)=4\\quad p=4/(1+4)=0.8","The new likelihood ratio multiplies the current odds. Duplicating the old report would add no evidence. Its conditional likelihood ratio after seeing the first copy would be one."],
  },
  122: {
    title: "What if the models agree?", measure: "Predictive variance", pairs: [["Means 4 and 8",6],["Means 6 and 6",2]],
    ask: ["4+(1+3)/2=6","Make both model means six. Keep their internal variances one and three. Does all predictive uncertainty disappear?"],
    explain: ["0+(1+3)/2=2","Disagreement about the mean disappeared. Each model still predicts a spread of possible outcomes. Their average within-model variance remains two."],
  },
  123: {
    title: "Which teacher has more to say?", measure: "Probability of runner-up", pairs: [["Close call",0.4],["Clear favourite",0.01]],
    ask: ["[0.6,0.4]\\quad[0.99,0.01]","Both teachers choose the first class. If the student sees only the winning label, can it tell which teacher nearly chose the other class?"],
    explain: ["0.4/0.01=40","The first gives the runner-up forty times as much probability. A soft target preserves that comparison. A single winning label discards it."],
  },
  124: {
    title: "What if we skip renormalising?", measure: "Combined output", pairs: [["Raw weights",4.5],["Rescaled weights",6]],
    ask: ["0.5(3)+0.25(12)=4.5","We send the input to two experts. Their selected weights add to three quarters. How much does the missing quarter change a weighted average?"],
    explain: ["4.5/(0.5+0.25)=6","Dividing restores a total weight of one. Without that division the result also reflects the total selected mass. These are different routing conventions."],
  },
  125: {
    title: "Which heads still do work?", measure: "Number of heads", pairs: [["Queries",16],["Stored key groups",4]],
    ask: ["16/4=4","Let each group of four query heads share keys and values. Does this mean only four queries remain?"],
    explain: ["4/16=0.25","Sixteen queries can still ask different questions. What shrinks to a quarter is the key and value cache at fixed head width. The queries still need scores."],
  },
  126: {
    title: "What if the first input stays alive?", measure: "Contribution at step three", pairs: [["Retention 0.8",3.84],["Retention 1",6]],
    ask: ["6(0.8)^2=3.84","Hold the later inputs fixed. Replace retention point eight by one. How much of the first input now survives?"],
    explain: ["6(1)^2=6","Both transitions copy the old state without shrinking it. This preserves that contribution, though repeated new inputs can then accumulate without bound."],
  },
  127: {
    title: "Raise every reward by ten", measure: "Top standardised score", pairs: [["Rewards 1, 3, 5",1.225],["Rewards 11, 13, 15",1.225]],
    ask: ["(5-3)/\\sqrt{8/3}\\approx1.225","Every reply now earns ten more points. Did the best reply become any better relative to its group?"],
    explain: ["(15-13)/\\sqrt{8/3}\\approx1.225","The group mean moved by ten too. The deviations and their spread stayed fixed. This relative score cannot tell whether the entire group improved."],
  },
  128: {
    title: "Which average represents a token?", measure: "Average loss", pairs: [["Equal batch weights",3],["Equal token weights",4]],
    ask: ["(1+5)/2=3","Two tokens have average loss one. Six have average loss five. If we sample a token uniformly, which group are we three times as likely to pick?"],
    explain: ["\\tfrac28(1)+\\tfrac68(5)=4","The larger group must carry three times the weight. Averaging the two means directly would give each token in the small group three times as much influence."],
  },
  129: {
    title: "Move the forecast origin", measure: "Last-value forecast", pairs: [["Before observing 12",9],["After observing 12",12]],
    ask: ["[4,7,9]\\to9","The next observation is twelve. Can a valid forecast ever use twelve as its input?"],
    explain: ["[4,7,9,12]\\to12","Yes, once we advance the forecast date. The same number that leaked the answer yesterday is useful history today. Every feature needs a time at which it became available."],
  },
  130: {
    title: "Does a group gap prove a cause?", measure: "Observed group gap", pairs: [["Random assignment",3],["Self-selection",3]],
    ask: ["8-5=3","Keep the recorded outcomes but let people choose their own group. Will the numerical difference change? Will its interpretation change?"],
    explain: ["(6+10)/2-(4+6)/2=3","The arithmetic is identical. The groups might already have differed before treatment. Random assignment protects the comparison on average. A difference of means alone cannot supply that protection."],
  },
  131: {
    title: "Why does the first gradient stop?", measure: "Slope reaching hidden value", pairs: [["Initial head",0],["After one update",-0.0745]],
    ask: ["(-0.5)(0)+(0.5)(0)=0","The loss gave strong slopes to both output scores. Why did none reach the hidden value? Repeat the backward pass after updating the two output weights."],
    explain: ["(-0.423)(0.08808)+(0.423)(-0.08808)\\approx-0.0745","Each returning slope is multiplied by its output weight. Initially both multipliers were zero. Now the signs combine so both paths pull the hidden value in the same direction. Earlier layers can finally learn."],
  },
  132: {
    title: "Would you change your model now?", measure: "Absolute error on new rows", pairs: [["Frozen model B",1.5],["New candidate",1]],
    ask: ["B:\\ (1+2)/2=1.5","A new candidate fitted after seeing the test results misses both rows by one. Does its smaller measured error settle which model to ship?"],
    explain: ["(1+1)/2=1","We used these outcomes to develop the alternative. That turns them into development evidence. Freeze the choice and evaluate on fresh representative rows against a baseline. That is the same test we needed in the very first lesson."],
  },
};
