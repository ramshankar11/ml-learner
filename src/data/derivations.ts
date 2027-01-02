// Every shot ties an observation to the equation that explains it.
// "covered" is the number of opening paragraphs taught here in the player's
// own words. The reading remains intact and playback continues from there.
export type Shot = [state: string, formula: string, voice: string];
export type Derivation = { covered:number; scenes:{title:string;shots:Shot[]}[] };
export const derivations:Record<string,Derivation> = {
  'intro-1': { covered: 4, scenes: [
    { title: "What did the examples tell us?", shots: [
      ["fit0","1\\to3\\qquad2\\to5\\qquad3\\to7","Let’s see the same pairs as points. Each arrow below pairs an input with a measured answer. On the graph, move right to the input and up to the gold dot. What stays the same between dots?"],
      ["fit1","5-3=2\\qquad7-5=2","Read the bottom numbers from left to right. Each time we move one place across, we climb two. That tells us how fast the answers change."],
      ["fit2","1(2)=2\\quad2(2)=4\\quad3(2)=6","So let's double the input. The green dots climb at exactly the right rate. Every single answer is still wrong. Which part of our guess needs fixing?"],
      ["fit3","3-2=5-4=7-6=1","Look at the vertical gaps. Each is one. If we changed how steeply the line climbs, the gaps would change by different amounts. We need the same change everywhere."],
      ["fit4","\\text{prediction}=2x+1","Lift the entire line by one. Now it passes through all three observations. The letter x gives us a space to put whichever input we want to use."],
    ] },
    { title: "The answer we have never seen", shots: [
      ["fit5","2(4)+1=9","Follow the same rise one step further. Four now points to nine. The hollow dot marks a guess. The three solid dots mark answers we actually measured."],
      ["fit6","\\text{Guess }9\\qquad\\text{observed }8","Imagine the next real answer is eight. Was it a mistake to learn the rule? What did getting three answers right actually establish?"],
      ["fit7","9-8=1","We know how well the rule fits the three examples. We needed a new example to discover how far off it could be elsewhere. This tension between fitting and predicting runs through the whole course."],
      ["fit4","\\underbrace{2}_{\\text{rise}}\\ x + \\underbrace{1}_{\\text{start}}","We chose to try a straight line. The examples told us which rise and starting height to use. The rule is the model. Finding those two settings from examples is learning."],
    ] },
  ] },
  'intro-4': { covered: 4, scenes: [
    { title: "Which knob controls which mistake?", shots: [
      ["knob0","\\hat y=wx+b","The two controls are parameters. The weight w multiplies the input x and the bias b adds a fixed amount. A little roof over y marks a prediction. Which setting lifts the whole line?"],
      ["knob1","w=1,\\ b=0\\quad\\Rightarrow\\quad[1,3]","Start with a weight of one and no bias. The line just copies the inputs. Our targets are three and seven. We are short by two on the left and four on the right."],
      ["knob2","b:0\\to2\\quad\\Rightarrow\\quad[3,5]","Try adding two to every answer. The left dot is perfect. The right dot still needs another two. No amount of sliding the line up and down will fix both."],
      ["knob3","w:1\\to2,\\ b=0\\quad\\Rightarrow\\quad[2,6]","Undo that change. Increase the multiplier by one instead. The left guess rises by one, and the right guess rises by three. Now both misses are exactly one."],
      ["knob4","w=2,\\ b=1\\quad\\Rightarrow\\quad[3,7]","One last lift fixes both. The bias controls a shared shift. The weight determines how strongly each input changes the answer."],
      ["knob5","\\hat y(0)=2(0)+1=1","Imagine the input were zero. The weight would have no influence at all. That is why looking where the line crosses the vertical axis tells us the bias."],
    ] },
    { title: "Can one answer identify both settings?", shots: [
      ["knob6","2(2)+1=2+3=5","Keep only the point at input two. The green line doubles and adds one. The blue line adds three to the input. Can a single correct answer tell us which settings to keep?"],
      ["knob7","2(3)+1=7\\qquad 3+3=6","Move to three. Now the lines separate. Repeat the input two a hundred times and they would still agree there. Varying the inputs lets us distinguish a shared shift from a change of slope."],
    ] },
  ] },
  'lesson-20': { covered: 4, scenes: [
    { title: "What would a slope at a point mean?", shots: [
      ["slope0","f(x)=x^2\\qquad f(2)=4","Use the simplest curved loss, a squared input. At two the height is four. The derivative is the slope right there. If slope needs two points, where do we put the second?"],
      ["slope1","\\frac{9-4}{3-2}=5","Take one step to the right. The height rises by five. The gold line describes the whole trip. Can you see how it cuts across the bend?"],
      ["slope2","\\frac{6.25-4}{2.5-2}=4.5","Halve the step. The new height is six and a quarter. Our rise is two and a quarter over half a step. The slope has already changed."],
      ["slope3","\\frac{4.41-4}{2.1-2}=4.1","Shrink the step to a tenth and we get four point one. A much shorter trip gives a better view of how the curve is pointing where we started."],
      ["slope4","\\frac{3.61-4}{1.9-2}=3.9","Now approach from the other side. Both rise and run are negative. The slope is positive, just below four. Why do both sides head for four?"],
    ] },
    { title: "Where the extra piece goes", shots: [
      ["tile0","(2+h)^2-2^2","Look at a square with side two. Increase its width and height by a little amount called h. The extra area is exactly the rise on our graph."],
      ["tile1","2h+2h+h^2","There are two thin strips. Each has area two times h. And there is a tiny corner that neither strip covers. Its area is h squared."],
      ["tile2","\\frac{4h+h^2}{h}=4+h","Slope is extra area per unit increase in side length. Divide every piece by h. The strips contribute four. The corner contributes just h."],
      ["slope5","h\\to0\\quad\\Longrightarrow\\quad f'(2)=4","The smaller the step, the less that corner matters. We never divide by zero. We ask which slope the line approaches. Four is the derivative at two."],
    ] },
  ] },
  'lesson-22': { covered: 2, scenes: [
    { title: "Follow a tiny change", shots: [
      ["chain0","u=3x-2\\qquad L=u^2","Call the first result u and its squared loss L. Starting at input two, the first stage triples the input and subtracts two. What number reaches the square, and how sensitive is it there?"],
      ["chain1","2\\ \\longrightarrow\\ 4\\ \\longrightarrow\\ 16","Triple two and subtract two. That gives four. Squaring gives sixteen. We will keep this row visible so that we can measure every change against it."],
      ["chain2","2.01\\ \\longrightarrow\\ 4.03","Increase the first setting by one hundredth. The middle value moves by three hundredths. Subtracting a fixed two made no difference to the size of the movement."],
      ["chain3","4.03^2=16.2409","The loss rose by just over twenty-four hundredths. Which of those two arrows made that change so large?"],
      ["chain4","\\frac{0.03}{0.01}=3\\qquad\\frac{0.2409}{0.03}=8.03","Divide the change at each arrow by what arrived there. One arrow multiplied its incoming change by three. The next multiplied that change by just over eight."],
      ["chain5","\\frac{\\Delta L}{\\Delta u}\\frac{\\Delta u}{\\Delta x}=\\frac{\\Delta L}{\\Delta x}","The middle change appears once below the line and once above it. It cancels. This is why rates along a path multiply. Adding three and eight would answer no useful question here."],
      ["chain6","\\frac{dL}{dx}=\\underbrace{2(4)}_{8}\\underbrace{(3)}_{3}=24","Shrink the first movement towards zero. The square’s rate approaches twice four. Our final rate is twenty-four. This way of following one change through a chain of functions is the chain rule."],
    ] },
  ] },
  'lesson-29': { covered: 15, scenes: [
    { title: "When does a gap of two matter?", shots: [
      ["spread0","[9,11]\\qquad[5,15]","Standard deviation gives us that ruler. Start by marking each group’s mean of ten. How far above the mean is twelve, before we account for the different spreads?"],
      ["spread1","12-10=2","The raw gap gives the same answer twice. Yet in the top group twelve lies beyond both observations. In the bottom group it is quite close to the middle."],
      ["spread2","[-1,1]\\qquad[-5,5]","Slide the centre to zero. The positions now show signed deviations. A negative deviation means below the mean. Could we average these deviations to measure spread?"],
      ["spread3","\\frac{-1+1}{2}=\\frac{-5+5}{2}=0","Both come out zero. This will happen for every list, because the mean is the balance point. We have thrown away precisely the difference we wanted to measure."],
    ] },
    { title: "Why square, then take a square root?", shots: [
      ["spread4","(-1)^2=1\\qquad(-5)^2=25","Try turning each distance into the side of a square. A step left and a step right of the same size now contribute equal areas. Neither can erase the other."],
      ["spread5","\\frac{1+1}{2}=1\\qquad\\frac{25+25}{2}=25","Average the areas. That average is variance. We could have used absolute distances too. Squaring gives unusually large gaps more influence. Five times the distance contributes twenty-five times the area."],
      ["spread6","\\sqrt{1}=1\\qquad\\sqrt{25}=5","To compare an area with a distance would mix units. Find the side length of a square with the average area. That is the standard deviation, back in the original units."],
    ] },
    { title: "Build a ruler from the data", shots: [
      ["spread7","z_1=\\frac{12-10}{1}=2","Lay the first ruler over our original gap. Its ticks are one unit apart. It takes two ticks to get from ten to twelve."],
      ["spread8","z_2=\\frac{12-10}{5}=0.4","Now each tick spans five units. The very same gap covers only two fifths of a tick. This signed tick count is called a z-score."],
      ["spread9","z=\\frac{x-\\mu}{\\sigma}","Read the formula as two instructions. Subtract the mean, called mu, to choose the origin. Divide by the standard deviation, called sigma, to choose the size of one step."],
      ["spread10","\\frac{1200-1000}{500}=0.4","Suppose our measurements were metres. Switch to centimetres. The gap grows a hundredfold and so does the ruler. Their ratio stays fixed. This lets us compare features measured in different units."],
      ["spread11","\\mu=\\frac{\\sum_i x_i}{N}\\qquad\\sigma^2=\\frac{\\sum_i(x_i-\\mu)^2}{N}","For more than two points, repeat exactly the same construction. Average the values. Square each individual gap and average the squares. Take the square root to make your ruler."],
    ] },
  ] },
  'lesson-32': { covered: 8, scenes: [
    { title: "Which cases are we counting?", shots: [
      ["cases0","100\\ \\text{cases}\\qquad10\\ \\text{positive}","Restricting the count to a particular group gives a conditional probability. First mark the ten actual positives among all hundred cases. How will that group differ from the cases the detector flags?"],
      ["cases1","8\\ \\text{caught}\\quad 2\\ \\text{missed}","An event is a set of outcomes. Here the event “positive” has ten dots. Eight are flagged, so the chance of a flag among positives is eight in ten. Can we reverse that statement?"],
      ["cases2","8+12=20\\ \\text{flags}","Bring the negatives back. Twelve of them also raised a flag. The first question never asked us to count those twelve. The question about trust absolutely depends on them."],
      ["cases3","P(\\text{positive}\\mid\\text{flag})=\\frac8{20}=0.4","Hide everything without a flag. Eight genuine positives remain among twenty flags. The vertical bar means given. What follows it selects the group we keep."],
    ] },
    { title: "Build Bayes’ rule from the dots", shots: [
      ["cases4","P(A\\cap B)=\\frac{10}{100}\\frac8{10}=0.08","The joint probability is the chance that both events happen. To reach a green dot, first land among the ten positives, then among the eight flagged within those ten."],
      ["cases5","P(A\\cap B)=\\frac{20}{100}\\frac8{20}=0.08","Count in the reverse order. A fifth of the observations are flagged. Two fifths of those are positive. Both routes end at the same eight dots."],
      ["cases6","P(A)P(B\\mid A)=P(B)P(A\\mid B)","These are two names for a single overlap. The rule we need comes from writing that fact as an equation. Can you isolate the fraction of flags that are genuine?"],
      ["cases7","P(A\\mid B)=\\frac{P(A)P(B\\mid A)}{P(B)}","Divide both sides by the probability of a flag. That is Bayes’ rule. The top counts the overlap as a share of everyone. The bottom converts it into a share of the flagged group."],
      ["cases8","P(B)=0.1(0.8)+0.9(12/90)=0.20","A with a raised c means the complement, the ninety negatives. Add flags from positives and negatives. This gives the overall, or marginal, probability of a flag."],
    ] },
    { title: "Same detector, different population", shots: [
      ["cases9","50(0.8)=40\\qquad50(12/90)\\approx6.67","What if half the population is positive? Keep the detector’s two rates unchanged. Per hundred cases we now expect forty real flags and about seven false ones. These are average counts over many batches."],
      ["cases10","\\frac{40}{40+6.67}\\approx86\\%","Trust in a flag has climbed from forty percent to about eighty-six percent. The detector stayed the same. We changed how common positives were before we saw any evidence."],
      ["cases3","P(A)=0.1\\qquad P(A\\mid B)=0.4","Return to our original hundred observations with twelve false alarms. Compare the rate before we look at a flag with the rate after seeing it."],
    ] },
  ] },
  'lesson-42': { covered: 21, scenes: [
    { title: "Can a worse-looking line be better?", shots: [
      ["reg0","(1,3)\\quad(2,6)\\quad(3,7)","Finding the best straight line is linear regression. Our rule for comparing lines is called least squares. We tested a line missing the middle point by one. Could moving it a little reduce the total cost?"],
      ["reg1","\\hat y=2x+1\\quad\\Rightarrow\\quad[3,5,7]","Connect the two end points. Two answers are perfect. Only the middle one is wrong, by one unit. It looks difficult to beat."],
      ["reg2","0^2+(-1)^2+0^2=1","The vertical gaps are prediction minus observation. Put a square on each gap. Our total cost is the area of the one visible square."],
      ["reg3","\\hat y=2x+1+\\tfrac13","Now move the line up a third. Look at the two new squares at the ends. We have made two perfect predictions worse. Would you move it back?"],
      ["reg4","(\\tfrac13)^2+(-\\tfrac23)^2+(\\tfrac13)^2=\\tfrac69","The old square occupied nine little ninths. The new ones cover one, four and one. We gave up two ninths at the ends and saved five in the middle. Missing every point wins."],
    ] },
    { title: "Derive the lift", shots: [
      ["reg5","E(t)=t^2+(t-1)^2+t^2","Where did that third come from? Start again at the original line. Call the amount we lift it t. Each end now misses by t. The middle started one below, so its miss is t minus one."],
      ["reg6","E(t)=3t^2-2t+1","Expand the middle square. It adds one more squared t, subtracts two t and adds one. The graph on the right now shows the cost of each possible lift."],
      ["reg7","E'(t)=6t-2=0\\ \\Rightarrow\\ t=\\tfrac13","At the bottom, the cost stops falling and starts rising. Set the slope equal to zero. Six times the lift must equal two. That gives one third. We have solved one knob."],
    ] },
    { title: "Why the tilt has a different rule", shots: [
      ["reg8","e_i=wx_i+b-y_i\\qquad L=\\frac1n\\sum_i e_i^2","Now allow both settings to move. Fit one line by minimising its mean squared error. Dividing by the fixed number of observations changes the scale of the cost, but leaves the best line in place."],
      ["reg9","\\frac{\\partial L}{\\partial b}=\\frac2n\\sum_i e_i","A tiny bias change moves every prediction equally. Each square contributes twice its signed error. When the upward and downward pulls balance, the signed errors sum to zero."],
      ["reg10","\\bar y=w\\bar x+b","Zero total error means the average prediction equals the average target. The line has to pass through this gold cross, the two means. Now we can turn the line about that point."],
      ["reg11","\\frac{\\partial L}{\\partial w}=\\frac2n\\sum_i x_i e_i","At fixed bias, changing the weight lifts the third prediction three times as far as the first. Each error’s pull now includes its input. We have to balance these pulls too."],
      ["reg12","u_i=x_i-\\bar x\\qquad v_i=y_i-\\bar y","Move the origin to the cross. Call the new horizontal distances u and the new heights v. Our line now goes through zero, so the errors are simply weight times u minus v."],
      ["reg13","\\sum_i u_i(wu_i-v_i)=0","Why may we use the shifted inputs in the slope equation? Subtracting the mean input from every multiplier subtracts a constant times the sum of the errors. We already made that sum zero."],
      ["reg14","w\\sum_i u_i^2=\\sum_i u_iv_i","Distribute the first u over the brackets and move the subtracted sum to the other side. The same weight appears in every row, so we can take it outside the sum."],
      ["reg15","w=\\frac{7/3+0+5/3}{1+0+1}=2","For these points, the centred inputs are minus one, zero and one. Multiply each by its centred target. Divide the sum by the squared horizontal distances. The tilt is two. If all inputs were identical, this division would fail."],
      ["reg16","b=\\bar y-w\\bar x=\\frac{16}{3}-2(2)=\\frac43","We know the line must pass through the cross. Substituting its coordinates gives a starting height of four thirds. We have recovered the same lift, this time allowing the tilt to change too."],
    ] },
  ] },
  'lesson-46': { covered: 10, scenes: [
    { title: "Why would subtraction help?", shots: [
      ["descent0","L(w)=(w-3)^2","Here we can check our steps because we know the whole curve. The loss is the squared distance of the weight from three. At weight one the loss is four. How steep is the drop just to the right?"],
      ["descent1","L(1)=4\\qquad L(1.1)=3.61","Nudge the weight to the right. The loss falls. A tenth of a unit to the right saved point three nine. The local slope should be close to minus four."],
      ["descent2","L'(1)=2(1-3)=-4","Differentiate the square. The slope tells us the change in loss per unit change in weight, for a very small step. A negative slope says increasing the weight helps here."],
      ["descent3","w_{\\rm new}=w-\\eta L'(w)","We want a positive move when the slope is negative and a negative move when it is positive. Subtracting does both. Eta is the learning rate. It converts the slope into an actual distance."],
      ["descent4","1-0.25(-4)=2\\qquad L(2)=1","Try a quarter. We move one unit right. The loss falls from four to one. If we blindly repeated that same movement, we could eventually pass the bottom."],
      ["descent5","2-0.25(-2)=2.5","Recompute the slope at two. It is only minus two now. So the next movement is half as long. This repeating calculation is gradient descent."],
    ] },
    { title: "The difference between crossing and diverging", shots: [
      ["descent6","w_{\\rm new}-3=(1-2\\eta)(w-3)","Track how far the weight is from three. The slope is twice that signed gap. Subtract three from both sides of the update and factor out the old gap. What fraction remains?"],
      ["descent7","\\eta=0.75\\quad1-2\\eta=-0.5","Restart at one. This time we jump to four, then two and a half. A negative multiplier means crossing the minimum. Half the distance remains after every step. Crossing is fine."],
      ["descent8","\\eta=1\\quad1-2\\eta=-1","At a rate of one the weight bounces between one and five. The side changes but the distance stays the same. No progress."],
      ["descent9","\\eta=1.25\\quad1-2\\eta=-1.5","With a still larger rate the weight jumps to six. We overshot so far that the loss grew. Now each jump makes the distance fifty percent larger."],
      ["descent10","L=\\tfrac12 aw^2\\qquad0<\\eta<\\tfrac2a","On a bowl centred at zero with positive curvature a, the multiplier is one minus eta times a. Its size must be below one. Steeper directions need smaller steps. This is one reason input scaling matters."],
    ] },
    { title: "Two settings, one prediction", shots: [
      ["grad0","x=2,\\quad\\hat y=wx+b,\\quad y=5","Return to a prediction with a weight and a bias. At weight one and bias zero we get two. We want five. Our loss is nine."],
      ["grad1","\\frac{dL}{d\\hat y}=2(2-5)=-6","Increasing the prediction by a little would lower that squared loss. Now trace the two ways we could increase the prediction."],
      ["grad2","g_b=-6(1)=-6\\quad g_w=-6(2)=-12","The bias reaches the prediction unchanged. The weight is multiplied by the input two. The same adjustment to the weight therefore has twice the local effect."],
      ["grad3","(1,0)-0.1(-12,-6)=(2.2,0.6)","Compute both slopes at the old settings. Then change both together. With a rate of one tenth the new prediction is five. Hitting the target in one step was a coincidence."],
      ["grad4","(3.4,1.2)\\ \\Rightarrow\\ \\hat y=8","What if we double that rate? At a rate of one fifth the weight becomes three point four and the bias one point two. The prediction is eight. We are back to a squared loss of nine."],
      ["grad5","v_{\\rm new}=r v_{\\rm old}+g","One refinement is to keep part of the preceding direction. Retain half of a previous velocity of two and add a gradient of three. The result is four. We will return to this idea in momentum."],
    ] },
  ] },
  'lesson-54': { covered: 11, scenes: [
    { title: "Which weight deserves more of the change?", shots: [
      ["bp0","x=2,\\quad a=1,\\quad b=2,\\quad y=3","Trace the forward calculation before going backwards. The input is two. The weights are one and two. Our target is three. How does each weight contribute to the final miss?"],
      ["bp1","h=ax=2\\qquad\\hat y=bh=4","Follow the input. The first multiplication leaves two unchanged. Save that hidden value. The second multiplication doubles it. We are one too high."],
      ["bp2","L=(\\hat y-3)^2=(4-3)^2=1","Square the miss. The loss is one. This is the forward pass. We now have a number we can try to improve. Let’s test each weight separately before reaching for a derivative."],
      ["bp3","a:1\\to1.01\\qquad L=1.04^2=1.0816","Raise the first weight by one hundredth. The hidden value rises by two hundredths. The second weight doubles that change. A four-hundredths increase in the prediction raises loss by about eight hundredths."],
      ["bp4","b:2\\to2.01\\qquad L=1.02^2=1.0404","Reset the first weight. Now raise only the second by one hundredth. The prediction increases by two hundredths. The loss rises about four hundredths. Why did the first nudge have twice the effect?"],
    ] },
    { title: "Reuse what we just calculated", shots: [
      ["bp5","\\frac{\\partial L}{\\partial\\hat y}=2(\\hat y-3)=2","Both weights affect the same prediction. Start where their paths meet. A miss of one gives the squared loss a slope of two. Keep that two for both paths back through the network."],
      ["bp6","\\frac{\\partial L}{\\partial b}=2\\cdot h=2(2)=4","To reach the second weight, ask what multiplies it. The answer is the hidden value two that we saved. Multiply the returning slope by that value. The second weight gets four."],
      ["bp7","\\frac{\\partial L}{\\partial h}=2\\cdot b=2(2)=4","Now take the other route. If the hidden value changed, what would multiply its change? The second weight. That is another two. This four belongs to the hidden value. The two fours happen to agree here."],
      ["bp8","\\frac{\\partial L}{\\partial a}=4\\cdot x=4(2)=8","One link remains. The first weight multiplies the input, two. A change there reaches the loss at eight times the original size. This explains both nudge experiments without rerunning the whole network for every parameter."],
      ["bp9","a'=1-0.01(8)=0.92\\quad b'=1.96","Only now does the optimiser step in. Subtract one hundredth of each slope from the corresponding weight. Changing the second weight any sooner would have corrupted the return path to the first."],
      ["bp10","\\hat y'=1.96(0.92)(2)=3.6064\\quad L'\\approx0.368","Run the updated network. The prediction moved towards three, and the loss fell from one to about point three seven. Backpropagation found the slopes. Gradient descent chose how far to move."],
    ] },
    { title: "What if one signal has two jobs?", shots: [
      ["fork0","L=(h-1)^2+(h-4)^2\\quad h=2","Let the same hidden value feed two losses. The first wants it closer to one. The second wants it closer to four. Which message should we pass back?"],
      ["fork1","2(2-1)=2\\qquad2(2-4)=-4","Increasing the shared value increases the first loss at rate two and reduces the second at rate four. Both changes happen at the same time."],
      ["fork2","\\frac{dL}{dh}=2-4=-2","Add the two changes. Total loss falls at rate two. Multiply slopes along a single path, and add messages where paths meet. That is the rule that lets a large network reuse its work."],
    ] },
    { title: "Where the transpose comes from", shots: [
      ["batch0","Z=XW+b\\quad G_{rj}=\\frac{\\partial L}{\\partial Z_{rj}}","A batch reuses the same weight on many examples. Each row supplies another path to the same loss. G records the slope returning to each score after accounting for the activation."],
      ["batch1","\\frac{\\partial L}{\\partial W_{ij}}=\\sum_r X_{ri}G_{rj}","Focus on one weight. Its input is the highlighted feature in each row. Multiply each input by its returning slope, then add the rows. Here we get one times zero plus three times one."],
      ["batch2","\\nabla_W L=X^\\top G","This is a dot product between two columns. Our ordinary multiplication rule wants a row followed by a column. Turn the input column into a row by transposing X. Every weight now gets its own dot product."],
      ["batch3","\\nabla_b L=\\sum_r G_{r,:}\\qquad\\nabla_X L=GW^\\top","The bias adds its slopes across rows. For an input, multiply each returning slope by its connecting weight and add. Transposing W lines up those pairs. Keep any averaging already in G."],
    ] },
  ] },
  'lesson-82': { covered: 11, scenes: [
    { title: "Matching and carrying are different jobs", shots: [
      ["att0","q=[1,0]\\qquad k_1=[2,1],\\quad k_2=[0,5]","Where did those approximate shares come from? Use the query and two keys shown here. Compare the keys first. Keep the values two and ten aside until we know the weights."],
      ["att1","q\\cdot k_1=1(2)+0(1)=2","The query asks for the first coordinate. Multiply matching entries and add. The first key earns a score of two. We have measured how well it matches, but we have not touched its value yet."],
      ["att2","q\\cdot k_2=1(0)+0(5)=0","The five is paired with zero, so the second score is zero. Dividing by the sum would give it no share at all. With mixed signs we could even get negative shares. How can we avoid that?"],
    ] },
    { title: "Why divide by the square root?", shots: [
      ["width0","s=q_1k_1+\\cdots+q_dk_d","Before softmax turns scores into shares, check how wide the scores can spread by chance. Each extra coordinate adds a product. Assume independent products centred at zero with variance one."],
      ["width1","d=4:\\quad\\operatorname{Var}(s)=4,\\quad\\operatorname{SD}(s)=2","Four independent contributions give four times the variance. That means twice the typical spread in scores. Wider vectors can look more decisive without carrying any better evidence."],
      ["width2","d=16:\\quad\\operatorname{SD}(s)=4","With sixteen terms, a typical score is four units away in this standard-deviation sense. Softmax would magnify those larger differences, pushing more mixtures towards a single winner."],
      ["width3","\\operatorname{SD}(s/\\sqrt d)=1","Divide by the square root of the key width. The typical spread returns to one under our assumptions. This is the same idea as using a standard deviation as a ruler."],
    ] },
    { title: "Watch what actually arrives", shots: [
      ["att3","[2,0]/\\sqrt2\\approx[1.414,0]","Return to our two-coordinate keys. Divide both scores by the square root of two. The second still reads zero. Watch what happens when we exponentiate."],
      ["att4","[e^{1.414},e^0]\\approx[4.113,1]","A score of zero becomes one, a perfectly positive amount. Softmax now has two positive quantities it can convert into shares."],
      ["att5","[4.113,1]/5.113\\approx[0.8044,0.1956]","Divide by the total. The top path carries about eighty percent of its value. The bottom carries about twenty percent. Which contribution do you expect to be larger?"],
      ["att6","0.8044(2)\\approx1.61\\quad0.1956(10)\\approx1.96","Now bring in the values. Four fifths of two is smaller than one fifth of ten. The weaker match sends more. The thickness of a path tells us a fraction, not the amount that arrived."],
      ["att7","0.8044(2)+0.1956(10)\\approx3.56","Add the unrounded contributions. The mixture is about three point five six. The final number is between the values because the two positive shares sum to one."],
      ["att8","0.8044(2)+0.1956(2)=2","Change just the second value to two. The matching scores and shares are untouched. The output now has to be two. This separates the jobs of the keys and the values."],
    ] },
    { title: "From one query to a whole sequence", shots: [
      ["att9","S=QK^\\top/\\sqrt d","Give every position its own query row. To compare a query with every key, turn the key rows into columns. One matrix product gives a table of scores. Each row belongs to one query."],
      ["att10","[\\ln3,0]\\to[3,1]\\to[0.75,0.25]","Suppose another row has these scaled scores. Exponentiating gives three and one. Divide by that row’s own total, four. Each query gets its own budget of one."],
      ["att11","\\operatorname{softmax}(QK^\\top/\\sqrt d)V","Multiply each row of shares by the values. Our first query receives three point five six. The next receives four. For vector values, repeat this calculation for every coordinate with the same shares."],
      ["att12","[0.75,0.25]\\ \\longrightarrow\\ [1,0]","A zero score still earns a share. To hide a future answer, exclude that position before turning scores into shares. For our final calculation, both positions are allowed."],
    ] },
  ] },
  'intro-2': { covered: 4, scenes: [
    { title: "Which number can the model see?", shots: [
      ["rows0","[2,5]","Here is how we record the example. Two is the input, the information the model will see. Five is the target, the answer we want it to predict. Which number belongs on each side of the test?"],
      ["rows1","2\\longrightarrow\\ ?","Cover the five. If we let the model see the answer, it could just copy it. Leaving only the two forces the model to use its rule."],
      ["rows2","2+2=4","Suppose our rule just doubles. Four is a prediction. Notice that we could write it down with the target still hidden."],
      ["rows3","\\text{target }5\\quad\\text{prediction }4","Now uncover the five. It came from a measurement. The four came from our rule. Even if we fix the rule and get five, these two numbers have different jobs."],
    ] },
    { title: "A new measurement or a new example?", shots: [
      ["rows4","3\\ \\text{rows},\\quad 3\\ \\text{targets}","Put the pairs back alongside one another. A row records one example. A column records the same kind of measurement across examples. Together the rows form a dataset."],
      ["rows5","3\\times 2=6\\ \\text{inputs}","Measure a second feature on every row. Count the blue boxes. We doubled the input numbers. Did we double the evidence about how many targets we can predict correctly?"],
      ["rows6","4\\times 2=8\\ \\text{inputs}","We still had just three answers to check. To get another example, add a row. It brings two more measurements and one new target."],
    ] },
    { title: "What does a one mean?", shots: [
      ["rows7","\\text{amount}\\quad0,\\ 1,\\ 2,\\ldots","If a target of one means one item, predicting two is off by one item. We care about numerical distance. Predicting an amount is regression."],
      ["rows8","0=\\text{off}\\qquad1=\\text{on}","If one means on and zero means off, swapping their names changes nothing about which switch you picked. These numbers name categories. Choosing a category is classification."],
    ] },
  ] },
  'intro-3': { covered: 4, scenes: [
    { title: "Which part gets doubled?", shots: [
      ["blocks0","y=2x+1","Read the blocks as a sentence. Each blue group holds the same unknown amount, called x. Together with one extra block they make y, the answer. The equals sign says the two sides have the same value."],
      ["blocks1","2(3)+1=3+3+1=7","Give each blue group three blocks. A number next to parentheses means multiply. Do that before adding the one. The equals signs tell us each way of counting gives the same total."],
      ["blocks2","2(3+1)=4+4=8","Move just one parenthesis. Now the extra block sits inside the group being copied. Look for the second gold block. That is the whole difference between seven and eight."],
    ] },
    { title: "Working backwards without guessing", shots: [
      ["blocks3","2x+1=7","Hide the blue blocks this time. The rule has already run and we can see its total. What must we remove before we can share the rest equally between the two groups?"],
      ["blocks4","2x+1-1=7-1","Take off the gold block. Remove one from the other side too, so the two ways of counting still agree. We have undone the last operation first."],
      ["blocks5","2x=6\\qquad x=6/2=3","Split the six remaining blocks evenly. Division by two tells us the size of one group. Each group must hold three."],
      ["blocks6","2(2)+1=5","Try two instead. Both blue groups shrink by one. The gap is two, yet we need to change x by just one. Why?"],
      ["blocks7","2(3)+1=7","Every change to x happens in two places. The multiplier tells us how a change in the input becomes a change in the answer. We will keep using that idea to train models."],
    ] },
  ] },
  'intro-5': { covered: 4, scenes: [
    { title: "Can two wrong answers look perfect?", shots: [
      ["miss0","3-5=-2","First keep the direction of each miss. Subtract the target five from the guess three. The result is minus two, which tells us the guess was two too low. What sign will the other guess have?"],
      ["miss1","7-5=+2","The other guess is seven. It is just as far from five but on the other side. Watch what happens if we simply add the signed errors."],
      ["miss2","(-2)+2=0","We get the same answer as two perfect predictions. This tells us the misses balance. How could we measure the size of the mistakes without letting them cancel?"],
      ["miss3","|-2|=|2|=2","One option is distance from zero. These vertical bars mean absolute value. Both distances are two. Either error now contributes a positive cost. We call a cost for being wrong a loss."],
    ] },
    { title: "Why square a mistake?", shots: [
      ["miss4","(-2)^2=(-2)(-2)=4","Taking the size of a miss stopped cancellation. Squaring also stops it and makes large misses cost much more. The raised two means multiply the number by itself. What happens to minus two?"],
      ["miss5","\\frac{4+4}{2}=4","Add the two costs and share the total equally between the two guesses. The bar means divide. Sharing equally gives the arithmetic mean. Now you can read the name mean squared error backwards."],
      ["miss6","2^2=4\\qquad4^2=16","Double a miss. Its length doubles. Its cost under squaring grows fourfold, because both sides of the square double. Can that change which prediction we learn?"],
    ] },
    { title: "Two costs choose different answers", shots: [
      ["cost0","\\text{targets }0,\\ 0,\\ 9","Suppose we must make the same guess for all three rows. First predict zero. Two guesses are exact. The third misses by nine."],
      ["cost1","9^2=81","All the cost comes from that one miss. Its length is nine and its square has area eighty-one. Now move our prediction to three."],
      ["cost2","3+3+6=12","We gave up two perfect guesses to make the worst miss smaller. Total distance increases from nine to twelve. By this measure we made things worse."],
      ["cost3","3^2+3^2+6^2=54","Look at the areas. Shrinking the big square saves forty-five. The two small squares cost only eighteen together. By this measure we improved. Choosing a loss tells training which trade to make."],
    ] },
  ] },
  'intro-6': { covered: 4, scenes: [
    { title: "Which answers get to change the rule?", shots: [
      ["held0","\\text{prediction}=2x+b","Let the first three answers choose the amount we add after doubling. We call this training. Can the resulting rule predict the hidden fourth answer too? That ability to handle new cases is generalisation."],
      ["held1","b=0\\quad\\Rightarrow\\quad\\frac{1+1+1}{3}=1","With zero bias every guess is one too small. Each squared error is one. Look down the column. What single change could fix all three?"],
      ["held2","b=1\\quad\\Rightarrow\\quad\\frac{0+0+0}{3}=0","Add one. Choosing settings from data is training. Searching for a setting that improves a particular score is optimisation. Here that score, our objective, is the mean squared error."],
      ["held3","2(4)+1=9","Freeze the settings. Feed in four and get nine. Using a fitted model to make a prediction is called inference. We still haven't looked at the last answer."],
    ] },
    { title: "When does a test stop being a test?", shots: [
      ["held4","(9-8)^2=1","Now uncover the measurement. It is eight, one below our new prediction. The adjustment that fixed the training examples hurt this one. Is a single new example enough to choose the better rule?"],
      ["held5","2(4)+0=8","We could switch back to zero bias and announce a perfect test score. Which number just helped us choose the bias?"],
      ["held6","\\text{new input }5\\longrightarrow\\ ?","Eight helped us choose. That makes this row part of model selection. We can use it that way, but we now need fresh examples to test our choice."],
    ] },
  ] },
  'intro-7': { covered: 4, scenes: [
    { title: "What is doing the learning?", shots: [
      ["near0","1\\to3\\quad2\\to5\\quad3\\to7","Using examples to choose rules is called machine learning, one way of building artificial intelligence. Look at these three input and answer pairs. Could a system use them without ever fitting a line?"],
      ["near1","x=2.2","Suppose we store the three examples. For a new input, return the answer of the closest example. Put the new point just to the right of two. Which answer will we copy?"],
      ["near2","2.2-2=0.2\\quad 3-2.2=0.8","Two is closer, so the prediction is five. Add another training point closer still and our answer can change. Learning from experience can happen even without a line or adjustable weights."],
      ["near3","2(2.2)+1=5.4","The fitted line gives five point four instead. Both methods learned from examples paired with answers. That is supervised learning. Other methods find structure in unlabelled data or learn from rewards for actions."],
    ] },
    { title: "Can a rule learn what to pass on?", shots: [
      ["pipe0","3\\to 2(3)+1=7","We have used the line to make a final guess. A network can use that guess as the input to another rule instead. Start with three. What reaches the second rule?"],
      ["pipe1","7^2=7\\times7=49","Seven, so a second calculation that squares its input gives forty-nine. We just made a chain. This illustrates the wiring of layers. It takes more than joining two fixed rules to learn a network."],
      ["pipe2","3\\to6\\to36","Remove one from the first output. The final answer drops by thirteen. A tiny edit upstream can have a much larger effect downstream."],
      ["pipe3","49-36=13","Deep learning trains neural networks with multiple layers. Each can learn features for the next. To train an early layer, we need to know how its changes reach the final mistake. First we need a way to describe these chains."],
    ] },
  ] },
  'lesson-1': { covered: 16, scenes: [
    { title: "Did the rule change?", shots: [
      ["func0","f(3)=2(3)+1=7","Follow the first path again. Each stage is a function, a rule giving one output per allowed input. Read f of three as applying our first rule to three. Which numbers belong to the rule itself?"],
      ["func1","f(4)=2(4)+1=9","Replace the three by four. Watch the two and the one. Neither moves. A function gives a single output for each input it accepts. The input can change while the function stays the same."],
      ["func2","2(3)+1=7\\quad 5(3)+1=16","Now hold the input at three. Give the multiplier a different value. Seven and sixteen are both possible because we have two different rules. Predicting uses one rule. Training can change the rule itself."],
      ["func3","f(x)=wx+b","Think of each column as a whole function. Changing x moves down a column. Changing the weight w or bias b selects another column. Does knowing an answer always tell us which row we used?"],
    ] },
    { title: "Why can a function lose information?", shots: [
      ["domain0","g(x)=x^2","We know what the first rule can produce. Now look at the rule that squares it, called g. Starting from its answer nine, can we tell which number went in?"],
      ["domain1","(-3)^2=3^2=9","The two paths meet. We can recover the size of the input but we have lost its sign. Both paths are allowed. This is still a function in the forward direction."],
      ["domain2","x\\ge 0\\quad\\Longrightarrow\\quad x=3\\ \\text{if }x^2=9","What if we only accept zero or larger inputs? The lower line under the comparison allows equality. The negative path disappears. The collection of inputs we allow is called the domain."],
      ["domain3","x<3\\qquad 1/x:\\ x\\ne 0","The point of a less-than sign faces the smaller value. Three is excluded on the top line. The lower line shows an unavoidable restriction. One divided by zero would require a number that gives one when multiplied by zero."],
      ["domain4","A=\\{1,2\\}\\qquad B=\\{2,3\\}","Suppose two rules accept different sets of inputs. A set lists distinct possibilities. To compare their answers for the same input, which input can we use?"],
      ["domain5","2\\in A\\quad A\\cap B=\\{2\\}","Two belongs to A and also to B. This shared part is their intersection. Only here can we run both rules."],
      ["domain6","A\\cup B=\\{1,2,3\\}","If either rule is enough, take their union. Even though two appears twice in the picture, it only belongs in the answer once."],
    ] },
    { title: "What exactly gets squared?", shots: [
      ["order0","f(x)=2x+1\\qquad g(x)=x^2","Now allow every number into the square again. Feeding the result of one function into another is called composition. Which input does the square see on the top path?"],
      ["order1","g(f(3))=g(7)=49","The square sees seven. Now swap the order. We still do one doubling, one addition and one square. Should that give the same answer?"],
      ["order2","f(g(3))=f(9)=19","This time we square only the three. The extra one is added at the very end. If you follow a neural network layer by layer, the same question matters. What reached each operation?"],
      ["order3","(g\\circ f)(x)=(2x+1)^2","The small circle means composition. Start next to x and read outwards. The f on the right runs first. The square on the left acts on everything f returned."],
      ["order4","(f\\circ g)(x)=2x^2+1","The other order squares just x. Try zero. Both routes return one. Agreement at one input can hide the difference between two rules. Which pieces of the square are we missing?"],
      ["order5","(2x+1)^2=(2x)^2+2x+2x+1","Take x equal to two. Each side of the square is four plus one. The large square gives sixteen and the corner gives one. Where do the remaining eight come from?"],
      ["order6","4x^2+4x+1=16+8+1=25\\quad(x=2)","Each blue strip is one by four. In general, each is one by twice x. Their combined area gives the middle term, four x. Now follow the same pieces in the multiplication."],
    ] },
  ] },
};
