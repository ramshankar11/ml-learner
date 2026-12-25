export interface Walkthrough {
  steps: [string, string, string];
  trace: string;
  question: string;
  explanation: string;
}

// The trace is paper pseudocode. Each question checks a different failure mode.
export const WALKTHROUGHS: Record<number, Walkthrough> = {
  1: {
    steps: [
      "Treat the bill as a list of operations. First count x items at w rupees each. That makes wx rupees.",
      "Delivery b is paid once per order. Add it after multiplying. The result f(x) is a number you can feed to another rule g.",
      "To study the discount, start with the ₹70 food total as input instead. Now f adds ₹10 and g halves the amount. g(f(70)) = 40 and f(g(70)) = 45. Read the inner parentheses first.",
    ],
    trace: "bill ← price × count + delivery",
    question: "Why does (price + delivery) × count seem right for one item?",
    explanation: "Both rules charge delivery once at count 1. Test two items and the second rule charges delivery twice.",
  },
  2: {
    steps: [
      "Assume a fixed increase w per unit. Two bills obey y₁=wx₁+b and y₂=wx₂+b.",
      "Subtract the first from the second. The same b cancels, leaving y₂−y₁=w(x₂−x₁). Divide by the change in input, then substitute back to get b.",
      "The line predicts a value for any x. Subtract it from an actual bill to measure what the line missed. A positive residual here means an underestimate.",
    ],
    trace: "slope ← (y₂ − y₁) / (x₂ − x₁)",
    question: "What if both orders contain two items?",
    explanation: "The denominator is zero. Equal bills repeat one constraint. Different bills contradict the assumption of a single exact price rule.",
  },
  3: {
    steps: [
      "One growth step at rate r changes 1 to 1+r. After n steps the factor is (1+r)ⁿ. Undo one step by dividing by 1+r.",
      "Split 100% growth over a year into n equal compounding periods. The final factor (1+1/n)ⁿ is 2, 2.25 and about 2.594 for n=1, 2 and 10.",
      "As periods get shorter this approaches 2.71828…, called e. Over x years the continuous factor is eˣ. L21 shows why its slope equals its value.",
    ],
    trace: "factor ← (1 + 1/n) raised to n",
    question: "Does doubling the time double the final amount?",
    explanation: "It squares the factor. Two yearly factors of 3 multiply to 9, while adding them would give 6.",
  },
  4: {
    steps: [
      "Write positive u and v as powers aʳ and aˢ. Require a positive base different from 1 so each exponent can be recovered uniquely.",
      "Multiplication joins the exponent counts. uv=aʳ⁺ˢ, so the log of the product is r+s. Division removes s and taking a power multiplies r.",
      "Changing base also follows. If y=aˣ then ln y=x ln a, so x=ln y / ln a. This explains the conversion between bits and natural logs later.",
    ],
    trace: "logRatio ← log(u) − log(v)",
    question: "Can you replace log(u+v) with log(u)+log(v)?",
    explanation: "Set u=v=1. The first is log 2. The second is zero, which would incorrectly treat addition as multiplication.",
  },
  5: {
    steps: [
      "An index tells you which item to read. For a sum, start at 0 because adding 0 leaves a number unchanged.",
      "For a product start at 1 because multiplying by 1 changes nothing. For a maximum remember the best value so far and the position that supplied it.",
      "A minimum uses the same comparison in reverse. The argument of the minimum is the winning input or position. Count from one in the formulas here.",
    ],
    trace: "bestIndex ← position of smallest loss",
    question: "Losses are [8,3,5]. Why would selecting model 3 be wrong?",
    explanation: "3 is the value. Its position is 2, or index 1 in a language that starts counting from zero.",
  },
  6: {
    steps: [
      "Let c be the largest score. Rewrite each eᶻ as eᶜ times e raised to z−c. Pull the shared factor outside the sum.",
      "Take the log. The product becomes a sum and ln(eᶜ)=c. Compute only shifted exponentials. All are at most 1 and at least one equals 1 for finite inputs.",
      "For [1000,1000], the answer is 1000+ln 2. The huge exponential never has to fit in computer memory as a finite number.",
    ],
    trace: "result ← c + log(sum(exp(scores − c)))",
    question: "Why does just subtracting the maximum give the wrong log sum?",
    explanation: "It removes a factor of eᶜ. Add c back after the log. In a probability ratio the common factor cancels instead.",
  },
  7: {
    steps: [
      "A list becomes a useful vector when positions have a shared meaning. Let position one count apples and position two count oranges.",
      "Combining baskets adds corresponding counts. Repeating a basket c times multiplies every count by c. Geometry extends this rule to fractions and negative scalars.",
      "Two baskets [1,3] plus one [2,1] give [4,7]. The output still has two coordinates. Adding them into 11 loses which fruit was which.",
    ],
    trace: "total ← 2 × basketA + basketB",
    question: "Why can two equal-length lists still give nonsense?",
    explanation: "If the second list orders oranges first, positions no longer match. Make the feature order consistent before adding.",
  },
  8: {
    steps: [
      "A span is the set of destinations reachable using scaled copies of the given arrows. Try reaching (3,1) with u=(1,1) and v=(1,−1).",
      "Writing au+bv=(3,1) gives a+b=3 and a−b=1. Add the equations to find a=2 and substitute to get b=1.",
      "For any (x,y) these same steps give a=(x+y)/2 and b=(x−y)/2. Each destination has one pair, so these arrows form a basis of the plane.",
    ],
    trace: "point ← 2 × u + v",
    question: "What if v is twice u?",
    explanation: "Every combination is (a+2b)u. You can only move on a line and several pairs reach the same point.",
  },
  9: {
    steps: [
      "Subtract coordinates to move the starting point to the origin. The gaps form perpendicular sides a and b of a right triangle.",
      "Put four copies inside a square of side a+b around a central square with side c, the diagonal length. Subtract their areas. c²=(a+b)²−4ab/2=a²+b².",
      "Take the nonnegative root to recover length. Repeat with the next perpendicular axis for more coordinates. If travel must follow grid lines, add absolute gaps instead.",
    ],
    trace: "distance ← sqrt(sum((x − y) squared))",
    question: "Does dropping the root preserve the nearest point and the units?",
    explanation: "For nonnegative distances the ordering survives. Length in metres becomes squared metres, so a threshold must also be squared.",
  },
  10: {
    steps: [
      "Point one axis along a nonzero arrow a. The signed length of b along that axis is ‖b‖ cos θ. Call it p.",
      "The perpendicular part has squared length ‖b‖²−p². Thus ‖a−b‖²=(‖a‖−p)²+‖b‖²−p².",
      "Expanding by coordinates gives ‖a‖²+‖b‖²−2Σaᵢbᵢ. Match cross terms to obtain Σaᵢbᵢ=‖a‖p. Divide by ‖a‖ to recover the projection length.",
    ],
    trace: "score ← sum(a × b coordinate by coordinate)",
    question: "If the dot product is zero, are the arrows perpendicular?",
    explanation: "Only for two nonzero arrows. A zero arrow also gives zero but has no defined direction.",
  },
  11: {
    steps: [
      "Double one vector. Its dot product and length both double. Dividing the score by both lengths removes that size effect.",
      "To bound the result, first divide each vector by its length. For unit vectors u and v, 0≤‖u−v‖²=2−2u·v, so u·v≤1.",
      "Use u+v to obtain u·v≥−1. This explains why cosine scores stay between −1 and 1 even in thousands of dimensions.",
    ],
    trace: "similarity ← dot(a,b) / (length(a) × length(b))",
    question: "What if a document has an all-zero embedding?",
    explanation: "The denominator is zero. Flag or skip this missing direction rather than interpreting a numerical fallback as evidence of dissimilarity.",
  },
  12: {
    steps: [
      "Suppose two outputs use the same two inputs. Write the first as ax₁+bx₂ and the second as cx₁+dx₂.",
      "Stack the coefficients in two rows. Each row asks one question about the input by taking a dot product.",
      "Regroup the terms by input instead. The result is x₁ times column one plus x₂ times column two. Thus each column shows what a unit input does.",
    ],
    trace: "outputs ← matrix applied to inputColumn",
    question: "How would you check which direction the matrix acts in?",
    explanation: "Feed [1,0] as a column. The result must equal the first column. Getting the first row suggests the axes were swapped.",
  },
  13: {
    steps: [
      "Apply B to x, then A to that result. The intermediate entry k is Σⱼ Bₖⱼxⱼ.",
      "Output i is Σₖ Aᵢₖ(Σⱼ Bₖⱼxⱼ). Rearrange the finite sums so each xⱼ has coefficient Σₖ AᵢₖBₖⱼ.",
      "Those coefficients form AB. With shapes 2×3 and 3×4, three intermediate terms contribute to each of eight output entries.",
    ],
    trace: "combined ← A @ B",
    question: "Why does the right matrix act first on a column?",
    explanation: "A(Bx) first computes Bx. With row vectors xAB, the left matrix acts first instead. Check the convention before reversing operations.",
  },
  14: {
    steps: [
      "Transposing swaps the labels of an entry. A row becomes a column. The coefficient of a reversed path through AB is Σₖ BₖⱼAᵢₖ.",
      "Read that sum as row j of Bᵀ times column i of Aᵀ. Therefore (AB)ᵀ=BᵀAᵀ.",
      "An elementwise product keeps both labels instead of summing over a shared one. Broadcasting repeats a missing or size-one axis to match the other operand.",
    ],
    trace: "output[row, feature] ← X[row, feature] + bias[feature]",
    question: "Can a square matrix hide a broadcasting mistake?",
    explanation: "Yes. One bias per row and one per feature can both fit. Test two rows and three features using distinct offsets.",
  },
  15: {
    steps: [
      "One token has D coordinates. One sequence has T such tokens. A batch has B sequences, so choosing one of each index gives B×T×D possible addresses.",
      "Flattening stores all these addresses in order. Reshaping groups that order differently. Permuting axes changes which indices refer to each value.",
      "For a 2×3 list with rows [1,2,3] and [4,5,6], a row-wise reshape to 3×2 starts [1,2]. A transpose starts [1,4].",
    ],
    trace: "tokenVector ← batch[example, position, all features]",
    question: "Does a matching count of elements prove a reshape is correct?",
    explanation: "No. Track a known token through the operation and check that all its coordinates still travel together.",
  },
  16: {
    steps: [
      "A matrix sends the two unit axes to u=(a,c) and v=(b,d). The transformed square is a parallelogram.",
      "For nonzero u, a perpendicular unit arrow is (−c,a)/‖u‖. Project v onto it to get signed height (ad−bc)/‖u‖.",
      "Multiply by base length ‖u‖. The result ad−bc includes orientation. Zero base also gives zero. In higher dimensions each new independent height multiplies volume.",
    ],
    trace: "signedArea ← a × d − b × c",
    question: "Does a negative determinant mean negative physical area?",
    explanation: "It means the orientation flipped. Take the absolute value for area. A zero result means the plane collapsed.",
  },
  17: {
    steps: [
      "Write ax+by=u and cx+dy=v. Multiply the first equation by d and the second by b, then subtract. The y terms cancel.",
      "This leaves (ad−bc)x=du−bv. Eliminating x instead gives (ad−bc)y=av−cu. The coefficients of u and v give the inverse matrix.",
      "If the determinant vanishes, some nonzero direction maps to zero. Adding it to any solution gives another solution. A two-sided inverse cannot choose the original input.",
    ],
    trace: "x ← solve(A, observedOutput)",
    question: "Why can an almost singular matrix still cause trouble?",
    explanation: "A tiny nonzero divisor magnifies rounding errors. A direct solver avoids forming an explicit inverse but cannot recover lost information.",
  },
  18: {
    steps: [
      "Put the new basis arrows into columns of P. New coordinates z describe the old point x=Pz.",
      "Apply the old transformation A to get APz. To write its output back in the new coordinates, solve Pz′=APz.",
      "Thus z′=P⁻¹APz. The right P enters the old frame and the inverse returns. The physical transformation stayed the same.",
    ],
    trace: "newOutput ← solve(P, A @ (P @ z))",
    question: "Why would just using AP be insufficient?",
    explanation: "It accepts new coordinates but returns old coordinates. Even the identity transformation would then appear as P.",
  },
  19: {
    steps: [
      "Seek a nonzero direction v whose output is a scalar multiple λv. Subtract λv from Av and factor to get (A−λI)v=0.",
      "An invertible matrix would force v=0. Hence det(A−λI)=0. For every root, solve the remaining linear equations for a nonzero vector.",
      "For diagonal entries 3 and 2, (3−λ)(2−λ)=0. The first axis stretches by 3 and the second by 2. Any nonzero multiple works.",
    ],
    trace: "residual ← length(A @ v − λ × v)",
    question: "Can a zero residual alone certify an eigenvector?",
    explanation: "The zero vector passes for every λ. Require nonzero length and compare the residual to the scale of the inputs.",
  },
  20: {
    steps: [
      "Average slope uses two points a distance h apart. For f(x)=x² the rise is (x+h)²−x²=2xh+h².",
      "Divide by h while h is nonzero. The slope is 2x+h. Let h approach zero from both sides to get 2x.",
      "At x=3, steps +.01 and −.01 give 6.01 and 5.99. They approach the same number. For absolute value at zero they approach opposite signs.",
    ],
    trace: "slopeEstimate ← (f(x+h) − f(x−h)) / (2h)",
    question: "Why can an extremely small h give zero on a computer?",
    explanation: "The two nearby outputs can round to the same stored number. Compare several step sizes before trusting a numerical derivative.",
  },
  21: {
    steps: [
      "For positive integer n, expand (x+h)ⁿ. There are n choices for a single h, giving nxⁿ⁻¹h. Higher powers of h vanish after subtraction, division by h and taking the limit.",
      "For eˣ, factor eˣ from the difference quotient. The remaining (eʰ−1)/h tends to 1 since eʰ=1+h+h²/2+… . Invert the relation eʸ=x. A small output change dx≈x dy gives dy/dx=1/x for ln x.",
      "In radians sin(x+h)=sin x cos h+cos x sin h. The small ratios sin h/h→1 and (cos h−1)/h→0 leave cos x. The cosine addition formula similarly leaves −sin x.",
    ],
    trace: "slope ← n × x raised to (n−1)",
    question: "Why can a degrees-based sine function give the wrong slope?",
    explanation: "A degree is π/180 radians. Its input conversion multiplies the derivative by π/180.",
  },
  22: {
    steps: [
      "For the product uv, change u and v by Δu and Δv. The product changes by vΔu+uΔv+ΔuΔv.",
      "Divide by the input change. For differentiable factors the last term tends to zero, leaving vu′+uv′.",
      "For composition the inner change is approximately u′Δx. Passing it through the outer slope gives approximately (dy/du)u′Δx. The remaining error divided by Δx tends to zero. Multiply along paths and add paths that meet.",
    ],
    trace: "gradient ← outerSlope × innerSlope",
    question: "For y=(3x+1)² why is 2(3x+1) incomplete?",
    explanation: "That is the slope with respect to the inside value. Increasing x changes that inside value three times as fast, so multiply by 3.",
  },
  23: {
    steps: [
      "Let A(x) accumulate signed area under a continuous curve from a fixed start to x. A(x+h)−A(x) is the thin strip just added.",
      "Divide by h to get its average height. As the strip narrows, continuity squeezes that average to f(x), so A′=f.",
      "Any other function F with derivative f differs by a constant. Subtracting F(a) from F(b) cancels it and recovers the signed area.",
    ],
    trace: "area ← sum(height × stripWidth)",
    question: "Why can adding all sampled heights give a growing result on a finer grid?",
    explanation: "Twice as many strips should each be half as wide. Without width you are counting samples instead of approximating an integral.",
  },
  24: {
    steps: [
      "A local quadratic model a+bh+ch² should match the value, slope and change in slope at h=0.",
      "Its first derivative is b+2ch and second derivative is 2c. Matching gives a=f(x), b=f′(x) and c=f″(x)/2.",
      "At a stationary point the linear term disappears. Positive curvature lifts both sides nearby, negative lowers them. Zero needs a closer look.",
    ],
    trace: "estimate ← value + slope × h + curvature × h² / 2",
    question: "Does zero second derivative rule out a minimum?",
    explanation: "x⁴ has a minimum at zero while x³ crosses through it. Both have zero first and second derivatives there.",
  },
  25: {
    steps: [
      "A partial derivative is a one-variable slope along a chosen axis. Freeze every other independent input.",
      "For L=(wx+b−y)², let e=wx+b−y. A change h in w makes the error e+hx. Subtract e², divide by h and obtain 2ex+hx².",
      "Take the limit to get 2ex. Moving b instead changes e by h, giving 2e. These two numbers answer different questions about the same loss.",
    ],
    trace: "slopeW ← (loss(w+h,b) − loss(w−h,b)) / (2h)",
    question: "What does changing w and b together measure?",
    explanation: "A slope along a combined direction. It cannot isolate how much each knob contributed.",
  },
  26: {
    steps: [
      "For a differentiable loss, a small vector step d changes the loss by approximately the sum of each partial slope times its step.",
      "That sum is the dot product g·d with the gradient g. For fixed step length it equals ‖g‖‖d‖cos θ.",
      "The smallest cosine is −1. Thus for nonzero g the fastest local decrease at fixed Euclidean length points opposite g. A step −ηg predicts a decrease η‖g‖².",
    ],
    trace: "newWeights ← oldWeights − rate × gradient",
    question: "Why calculate every slope before changing any knob?",
    explanation: "Changing one knob first moves the evaluation point. The remaining slopes would no longer describe the same local surface.",
  },
  27: {
    steps: [
      "A convex bowl lies below each chord connecting two points on its graph. Suppose a local minimum x had a lower point y elsewhere.",
      "Walk a fraction t toward y. The chord height is (1−t)L(x)+tL(y), strictly less than L(x) for any positive t up to 1.",
      "Convexity puts the surface no higher than that chord, contradicting a local minimum for arbitrarily small steps. Flat bottoms can still have several minimizers.",
    ],
    trace: "probe ← loss((1−t) × x + t × y)",
    question: "Does a zero gradient always end the search safely?",
    explanation: "For x²−y² at the origin both slopes vanish. Moving along y decreases loss. A stationary point can be a saddle.",
  },
  28: {
    steps: [
      "Imagine moving all observations to one balance point m. Keep the total unchanged. Then nm=Σxᵢ, so m is the sum divided by the count.",
      "Group identical values. A value appearing k times contributes k/n times its value to the mean. These fractions give the empirical distribution.",
      "For a histogram, relative frequency is the mass in a bin. To make rectangle area equal that mass divide by bin width as well.",
    ],
    trace: "density ← binCount / (totalCount × width)",
    question: "Why can a density be greater than 1?",
    explanation: "A bin of width .1 containing half the mass has height 5. Its area is still .5.",
  },
  29: {
    steps: [
      "Draw twice from [0,2] with equal chances, replacing each draw. The true mean and variance both equal 1. Pairs (0,0), (0,2), (2,0), (2,2) have squared gaps from their own means totaling 0, 2, 2, 0 respectively. Dividing each total by 2 gives .5 on average. Dividing by 1 gives 1.",
      "Let μ and σ² denote the population mean and variance. Let x̄ be the mean of n independent draws from that population. For each draw write Xᵢ−μ=(Xᵢ−x̄)+(x̄−μ). Square and sum. The cross term cancels because Σ(Xᵢ−x̄)=0. Hence Σ(Xᵢ−x̄)²=Σ(Xᵢ−μ)²−n(x̄−μ)².",
      "Over repeated samples the first sum on the right averages nσ². The sample mean has variance nσ²/n² because independent variances add, and dividing a sum by n divides its variance by n² (L33). Subtract n times that variance to get (n−1)σ². This is Bessel’s correction. Divide by n−1 for an unbiased variance estimate when n>1.",
    ],
    trace: "spread ← sqrt(sum((x − mean(x))²) / (count − correction))",
    question: "Which correction should a training scaler use? What if spread is zero?",
    explanation: "Use 0 to describe the training list or 1 for the sample estimate above. Keep the fitted convention at inference. A constant column has no defined z-score. Drop it or explicitly use a safe scale such as 1.",
  },
  30: {
    steps: [
      "A standard bell has shape exp(−x²/2). Let I be its area on the whole line. I² is the integral over the plane of exp(−(x²+y²)/2), by multiplying two copies.",
      "At radius r the function is constant around a circle. A thin ring has area about 2πr dr. Integrating gives 2π times the change in −exp(−r²/2) from 0 to infinity, or 2π. Thus I=√(2π).",
      "Divide by I to get total probability 1. Moving the center to μ and stretching horizontally by σ needs another division by σ to keep the area fixed. The central limit theorem concerns repeated standardized sums, a separate claim.",
    ],
    trace: "density ← exp(−z²/2) / (spread × sqrt(2π))",
    question: "Does a large dataset of individual coin flips become bell-shaped?",
    explanation: "No. Individual flips remain 0 or 1. The distribution of averages of many independent flips becomes approximately bell-shaped after appropriate centering and scaling.",
  },
  31: {
    steps: [
      "Subtract each feature’s mean. Covariance is now a dot product of the two centered lists divided by the count.",
      "Each standard deviation is the centered length divided by the square root of that same count. Divide covariance by the two spreads and the counts cancel.",
      "Correlation is cosine similarity of centered data. L11 therefore bounds it between −1 and 1 when both features vary. Matching sample corrections cancel too.",
    ],
    trace: "r ← dot(centeredX, centeredY) / (length(centeredX) × length(centeredY))",
    question: "Does r=0 imply no relationship?",
    explanation: "For X=[−1,0,1] and Y=X² the centered products sum to zero, yet X determines Y exactly.",
  },
  32: {
    steps: [
      "Restrict the population to cases satisfying B. Of these, the fraction also satisfying A is P(A and B)/P(B) when P(B)>0.",
      "Count the overlap the other way. Start with A and retain the fraction with B, giving P(A)P(B given A).",
      "Substitute for the overlap. To find the denominator, add the B cases coming from A and from its complement. This includes false alarms.",
    ],
    trace: "posterior ← trueAlarmMass / (trueAlarmMass + falseAlarmMass)",
    question: "Why can a sensitive detector still give many wrong alarms?",
    explanation: "A small false alarm rate multiplied by a very large unaffected population can outweigh true alarms. Count both groups.",
  },
  33: {
    steps: [
      "An expectation weights each possible value by its probability. Distribute the weights across a sum to see E[aX+bY]=aE[X]+bE[Y], even for dependent inputs.",
      "Expand the square (X−μ)² and use E[X]=μ. This gives variance E[X²]−μ². Apply the same expansion to X+Y to get Var(X)+Var(Y)+2Cov(X,Y).",
      "Independence makes the covariance zero. Repeating over n draws and dividing the sum by n scales variance by 1/n², producing σ²/n. That is the repeated-sample calculation used in L29.",
    ],
    trace: "variance ← mean((values − mean(values))²)",
    question: "Why use the centered version if both expressions agree on paper?",
    explanation: "Two large nearly equal rounded numbers can lose the small difference when subtracted. Centering first often protects the digits that matter.",
  },
  34: {
    steps: [
      "A probability between 0 and 1 gives positive odds p/(1−p). A log maps those odds to any real score z.",
      "Undo the log to get eᶻ=p/(1−p). Multiply across and collect p terms. This gives eᶻ=p(1+eᶻ).",
      "Divide both sides by 1+eᶻ and simplify. The resulting sigmoid maps any finite score back to a probability. Adding ln 2 to z doubles the odds.",
    ],
    trace: "probability ← sigmoid(score)",
    question: "Does doubling the odds double the probability?",
    explanation: "Odds of 1 give .5. Odds of 2 give 2/3. Probabilities must remain bounded.",
  },
  35: {
    steps: [
      "Independence makes the likelihood of an observed binary sequence a product. Each success contributes p and each failure contributes 1−p.",
      "Logs preserve the location of the maximum and turn the product into a sum. Set k/p−(n−k)/(1−p)=0 to get k(1−p)=(n−k)p.",
      "Thus k=np. For 0<k<n the second derivative −k/p²−(n−k)/(1−p)² is negative. All failures or all successes put the maximum at a boundary instead.",
    ],
    trace: "loss ← negative sum of log probabilities of observations",
    question: "Why can using raw products break a long sequence calculation?",
    explanation: "Many factors smaller than 1 can round the product to zero. Summing log probabilities keeps distinctions between unlikely sequences.",
  },
  36: {
    steps: [
      "Choose a statistic and a direction before looking at results. A p-value counts outcomes at least as extreme under a specified null model.",
      "For an independent sample mean with known spread σ, standardize by σ/√n. If that statistic is standard normal, about 95% of its values fall between −1.96 and 1.96.",
      "Rearrange the inequality to get the interval x̄ ± 1.96σ/√n. For a bootstrap, resample rows with replacement to approximate repeated experiments. Its reliability depends on the sampling design and statistic.",
    ],
    trace: "replicate ← statistic(draw n rows with replacement)",
    question: "Can a 95% interval guarantee a 95% chance that this fixed parameter is inside this particular interval?",
    explanation: "The frequentist guarantee concerns coverage over repetitions under the assumptions. Dependent observations may require resampling groups or time blocks.",
  },
  37: {
    steps: [
      "Ask for a surprise score that falls as probability rises and adds for independent events. Since their probabilities multiply, require I(pq)=I(p)+I(q).",
      "Choose one bit for a fair outcome. Then I(1/2ⁿ)=n. Taking roots extends this rule to fractional exponents. Continuity fills the gaps, giving −log₂ p.",
      "Average surprise with the actual probabilities. An event of probability zero contributes zero in the limiting average because p log p tends to zero.",
    ],
    trace: "bits ← sum of −p × log₂(p) over positive p",
    question: "Why would a uniform distribution over eight outcomes need three bits?",
    explanation: "Three yes/no answers can distinguish 2³ outcomes. Each event has surprise −log₂(1/8)=3.",
  },
  38: {
    steps: [
      "Use the true weights p but pay surprise −ln q. Subtract the cost using p itself. The difference is Σp ln(p/q), the extra average cost.",
      "For t>0, t−1−ln t has slope 1−1/t and a minimum of zero at t=1. Thus −ln t≥1−t.",
      "Set t=q/p on positive p terms. Multiply by p and sum to obtain KL≥Σ(p−q)≥0 over that support. Equality requires the distributions to match. Positive p with zero q gives infinite cost.",
    ],
    trace: "loss ← mean(−logProbabilityOfCorrectClass)",
    question: "Why does swapping p and q change the answer?",
    explanation: "The weights of the average change. If q rules out something p permits, the forward cost can be infinite while the reverse stays finite.",
  },
  39: {
    steps: [
      "If X and Y were independent, their joint probability would be the product of their separate probabilities.",
      "Compare the real joint distribution to that product using L38. This is mutual information, so it is nonnegative and vanishes exactly at independence.",
      "Replace p(x,y) by p(x)p(y given x). The log ratio splits into log p(y given x) minus log p(y). Averaging gives H(Y)−H(Y given X), the uncertainty removed on average.",
    ],
    trace: "score ← sum(joint × log₂(joint / independentJoint)) over observed pairs",
    question: "Why can two features have zero correlation yet positive mutual information?",
    explanation: "Squaring a symmetric variable can cancel linear association while revealing its magnitude. Mutual information compares the full joint pattern.",
  },
  40: {
    steps: [
      "Let aᵢ=exp(zᵢ/T) for positive T and S=Σaᵢ. Differentiate pᵢ=aᵢ/S with respect to zⱼ. Only aⱼ changes directly, at rate aⱼ/T.",
      "The numerator contributes pᵢ/T when i=j and zero otherwise. The denominator contributes −pᵢpⱼ/T for every i. Together these form one entry of the derivative table, the Jacobian.",
      "With T=1 and probabilities [.8,.2], raising the first score has slopes .16 and −.16. They sum to zero because total probability stays one.",
    ],
    trace: "probabilities ← softmax(scores / temperature, across classes)",
    question: "If each batch column sums to 1 instead of each example row, what went wrong?",
    explanation: "The operation ran across examples. Each person’s probabilities would depend on who else was in the batch.",
  },
  41: {
    steps: [
      "Imagine two equally good rules whose measured validation errors differ by chance. Selecting the lower score selects some favorable noise too.",
      "A fresh test set estimates the error of the selected rule without reusing those lucky observations. It must represent future usage and remain separate through selection.",
      "Fit every learned transformation on training rows only. Validation and test rows receive that same transformation. Group repeated customers or preserve time order when deployment requires it.",
    ],
    trace: "scaler ← fit(trainingRows) → transform(each split with scaler)",
    question: "Why does choosing a model repeatedly using test scores invalidate the final report?",
    explanation: "The test set has become part of selection. Reserve new untouched data for an honest final estimate.",
  },
  42: {
    steps: [
      "Include a column of ones in X for the intercept. Let w contain every coefficient. Each row has error eᵢ=ΣⱼXᵢⱼwⱼ−yᵢ. Changing wⱼ changes eᵢ at rate Xᵢⱼ.",
      "Differentiate the mean of squared errors. Entry j is (2/n)Σᵢ Xᵢⱼeᵢ. Stack entries to get (2/n)Xᵀ(Xw−y). Set this to zero and rearrange to XᵀXw=Xᵀy.",
      "Full column rank permits w=(XᵀX)⁻¹Xᵀy. Why a minimum? Adding a change d gives squared error ‖e‖²+2dᵀXᵀe+‖Xd‖². The middle term vanishes and the last cannot be negative. It is strictly positive for nonzero d at full rank.",
    ],
    trace: "weights ← leastSquares(X, y) → predictions ← X @ weights",
    question: "Why might two implementations predict identically with different weights?",
    explanation: "Duplicate columns allow opposite weight changes that cancel. Compare predictions and residuals. Use a least-squares solver, since forming XᵀX can worsen numerical precision.",
  },
  43: {
    steps: [
      "Assume log odds are linear, z=wx+b. L34 gives p=sigmoid(z). For a binary label, pʸ(1−p)⁽¹⁻ʸ⁾ selects p when y=1 and 1−p when y=0.",
      "Take the negative log to get binary cross-entropy. Its slope in p is −y/p+(1−y)/(1−p). The sigmoid slope is p(1−p), by differentiating 1/(1+e⁻ᶻ).",
      "Multiply and cancel to get −y(1−p)+(1−y)p=p−y. Chain through z to obtain (p−y)x and p−y for weight and bias.",
    ],
    trace: "loss ← binaryCrossEntropyWithLogits(rawScore, label)",
    question: "What happens if you apply sigmoid before a loss that expects logits?",
    explanation: "It applies sigmoid twice. A raw score of 0 should give .5 but the second sigmoid gives about .622.",
  },
  44: {
    steps: [
      "Fix one input. Write its new target Y=f+ε where f is the true mean and ε is independent zero-mean test noise. Let m be the average prediction over repeated training sets.",
      "Write Y−prediction as ε+(f−m)+(m−prediction). Squaring produces three squares and three cross terms.",
      "The noise has mean zero and is independent of the trained prediction. Prediction deviations average to zero too. All cross terms vanish on average, leaving noise variance, squared bias and prediction variance.",
    ],
    trace: "spread ← variance(predictions from refits at one fixed input)",
    question: "Why is variation across different houses the wrong measure of model variance?",
    explanation: "Genuine price differences enter that spread. Vary the training data while holding the house fixed.",
  },
  45: {
    steps: [
      "Isolate one weight. With data cost (w−a)²/2 and L2 penalty λw², set w−a+2λw=0 to obtain w=a/(1+2λ).",
      "With penalty λ times absolute w, the penalty slope is +λ to the right and −λ to the left. Solve on each side. Positive solutions require a>λ, negative ones require a<−λ.",
      "Between those thresholds the loss falls toward zero from the left and rises on the right, so zero wins exactly. This simple case explains sparsity. Correlated features interact in larger models.",
    ],
    trace: "weight ← sign(a) × max(abs(a) − penalty, 0)",
    question: "Why might penalizing raw feature weights be misleading?",
    explanation: "Measuring metres in millimetres divides the matching weight by 1000. Predictions can stay fixed while the penalty changes. Compare scales first.",
  },
  46: {
    steps: [
      "The first-order change from a step −ηg is −η‖g‖². Curvature matters when η is large.",
      "For L(w)=aw²/2 with a>0 the slope is aw. One update gives (1−ηa)w. To shrink every nonzero error require −1<1−ηa<1.",
      "Solve to find 0<η<2/a. This bound is specific to the quadratic. Momentum adds previous directions, so its stability also depends on the memory coefficient.",
    ],
    trace: "velocity ← β × velocity + gradient → weights ← weights − rate × velocity",
    question: "For a=4 why does rate .5 fail to improve the loss?",
    explanation: "The multiplier is −1. The sign flips but the square stays unchanged. A smaller rate such as .2 gives a multiplier of .2.",
  },
  47: {
    steps: [
      "Freeze the weights and write gᵢ for the slope from row i. Uniform sampling gives each row probability 1/n, so the expected slope is Σgᵢ/n.",
      "Average B independent draws. By linearity the mean stays the same. Component variance falls by 1/B because independent variances add and division squares the scale.",
      "Uniform sampling without replacement also preserves the mean for a fresh batch at fixed weights. Oversampling a class changes that mean unless corrected.",
    ],
    trace: "batchGradient ← sum(rowGradients) / batchCount",
    question: "What if you sum the loss while doubling the batch size?",
    explanation: "The expected gradient doubles for comparable batches. The same learning rate now makes a larger step.",
  },
  48: {
    steps: [
      "Use two different reference groups. Among predicted positives, correct ones give precision. Among actual positives, found ones give recall.",
      "Equally average the reciprocals, then invert to obtain the harmonic mean 2PR/(P+R). Substituting counts yields 2TP/(2TP+FP+FN).",
      "This F1 score ignores true negatives. A threshold changes who enters the predicted group, so compare thresholds using validation costs.",
    ],
    trace: "predictedPositive ← probability ≥ threshold",
    question: "How can 99% accuracy coexist with zero recall?",
    explanation: "If only one of 100 cases is positive, predicting negative for everyone misses it. Precision then has an empty denominator and needs an explicit reporting rule.",
  },
  49: {
    steps: [
      "For centered rows X and unit direction v, projected values are Xv. Their sample variance is (Xv)ᵀ(Xv)/(n−1)=vᵀCv with covariance C.",
      "A real symmetric C has perpendicular unit eigenvectors uᵢ forming a basis. Write v=Σaᵢuᵢ. Its squared length is Σaᵢ²=1. Substituting gives variance Σλᵢaᵢ² because crossed directions are perpendicular.",
      "This weighted average cannot exceed the largest eigenvalue. Its eigenvector attains the bound. Constrain the next direction to be perpendicular and repeat. Equal leading eigenvalues allow multiple answers.",
    ],
    trace: "scores ← (newRows − trainingMean) @ trainingDirections",
    question: "Did PCA fail if another library negates the first direction?",
    explanation: "Both directions span the same line. Scores reverse sign too, so reconstructing the projection gives the same points.",
  },
  50: {
    steps: [
      "For fixed centers the total squared distance is smallest when each point uses its nearest center. For a fixed group write each gap as (x−mean)+(mean−center).",
      "After squaring and summing, the cross term vanishes. The cost is within-group spread plus group size times squared distance from mean to center. The mean minimizes the second term.",
      "Alternating these operations cannot raise the cost for nonempty groups. In contrast, nearest neighbors vote over stored labels, naive Bayes multiplies conditionally independent evidence, and trees choose splits by impurity reduction.",
    ],
    trace: "assign each row to nearest center → replace each nonempty center with its group mean",
    question: "Why run clustering from several starting points?",
    explanation: "The cost can stop improving at a locally stable grouping. Compare final costs, handle empty groups explicitly and inspect sensitivity to scaling.",
  },
  51: {
    steps: [
      "Two bare affine layers give c(ax+b)+d=(ca)x+(cb+d), still one straight rule.",
      "With ReLU between them the inner value is clamped to zero when negative. The outer slope becomes zero there and ca on the positive side.",
      "For a=1 and b=−2 the bend occurs at x=2. Combining different bends lets a network represent changes of slope.",
    ],
    trace: "activation ← maximum(0, inputs @ weights + bias)",
    question: "Why can a unit stay inactive for every training row?",
    explanation: "If every preactivation is negative, the local derivative is zero. The output and the gradient through that branch both vanish.",
  },
  52: {
    steps: [
      "Represent a vocabulary choice by a vector of zeros with one 1 at its ID. Multiply that row by an embedding table E.",
      "In each output column the sum has just one surviving term, E at that ID. Direct lookup gives the same result with less work.",
      "Backward, only selected entries receive gradients through this lookup. If an ID occurs twice, both uses contribute to that row.",
    ],
    trace: "vectors ← gatherRows(embeddingTable, tokenIDs)",
    question: "Should increasing a token ID by one move its embedding a little?",
    explanation: "IDs are addresses. Neighboring rows may encode unrelated words. Check the tokenizer and table use the same mapping.",
  },
  53: {
    steps: [
      "Each output j needs a weight for each of d input features plus one bias. Stack h such columns. This gives dh+h parameters.",
      "For row i the jth score is ΣₖXᵢₖWₖⱼ+bⱼ. Sharing the same W across examples lets us write all rows as XW+b.",
      "A batch of B rows produces B×h activations. Increasing B changes memory for activations while the shared parameter count stays fixed.",
    ],
    trace: "scores ← batch @ weights + bias",
    question: "Why do some implementations transpose the stored weights?",
    explanation: "A table stored as output-by-input represents the same coefficients in the opposite order. Verify one score by hand before changing the shape.",
  },
  54: {
    steps: [
      "Let Z=XW+b and G be the loss slopes arriving at Z. Through an elementwise activation, first multiply arriving slopes by each local activation slope.",
      "A change in Wₖⱼ moves Zᵢⱼ at rate Xᵢₖ for every row i. Sum every path to get ΣᵢXᵢₖGᵢⱼ. Across all weights this is XᵀG.",
      "The same argument for each input gives GWᵀ and for each shared bias gives the column sums of G. Repeat backward layer by layer using the original weights.",
    ],
    trace: "dW ← transpose(X) @ G → dX ← G @ transpose(W) → db ← sumRows(G)",
    question: "Why might gradients be too small by exactly the batch size?",
    explanation: "If G already contains the derivative of a mean loss, dividing by the batch size again counts that averaging twice.",
  },
  55: {
    steps: [
      "On a scalar path the chain rule multiplies slopes. Ten slopes of .5 transmit 1/1024 of the final slope. Ten slopes of 2 transmit 1024 times as much.",
      "In many dimensions each layer transmits a direction through its derivative matrix. If each can stretch by at most .5, their product is bounded by .5 raised to the path length.",
      "An expanding direction in one layer may be shrunk by another. Track actual layer gradients. Centering and rescaling activations alone gives no universal gradient guarantee.",
    ],
    trace: "record length(gradient) at every layer before clipping",
    question: "Why can a small first-layer gradient coexist with a normal last-layer gradient?",
    explanation: "The first layer traverses more factors. Check activation saturation, weight scale and paths that bypass layers.",
  },
  56: {
    steps: [
      "A dropout mask keeps an activation a with probability 1−p and otherwise outputs zero. Its expected value would be (1−p)a.",
      "Divide retained activations by 1−p during training. The average now equals a for p<1, so evaluation can pass a unchanged.",
      "This preserves the mean at that operation only. Later nonlinearities can change the network average. Save the weights at the best validation step for early stopping.",
    ],
    trace: "output ← training ? mask × a / (1−p) : a",
    question: "Why might repeated predictions differ on the same input?",
    explanation: "Training mode may still be sampling masks. Switch to evaluation mode and verify that the same preprocessing is used.",
  },
  57: {
    steps: [
      "For a small input change d, output i changes approximately by Σⱼ(∂fᵢ/∂xⱼ)dⱼ. The table of coefficients is the Jacobian J.",
      "With arriving slopes g, the loss change is gᵀJd. Regroup as (Jᵀg)ᵀd to see why the backward pass uses the transpose.",
      "Apply the same construction to a scalar loss gradient to get the Hessian H. For L=x²+xy+2y² the rows are [2,1] and [1,4]. The off-diagonal terms capture interactions.",
    ],
    trace: "inputSlope ← transpose(J) @ outputSlope",
    question: "Must software build the entire Jacobian?",
    explanation: "No. It can propagate the weighted slopes directly. Check one direction d by comparing gᵀJd with (Jᵀg)ᵀd.",
  },
  58: {
    steps: [
      "AᵀA is symmetric and vᵀAᵀAv=‖Av‖²≥0. Choose perpendicular unit eigenvectors vᵢ with eigenvalues σᵢ². For σᵢ>0 set uᵢ=Avᵢ/σᵢ. Their dot products show these are perpendicular unit vectors too.",
      "Expand an input in the v basis. Each component maps to σᵢuᵢ, giving the SVD sum. Dropping terms leaves squared entry error Σ of their σᵢ² because the terms are perpendicular.",
      "Any rank-k approximation outputs in at most k directions. Projecting onto that space is the closest choice there. It captures Σσᵢ²‖Puᵢ‖² where P is projection. These fractions are each ≤1 and sum to at most k. They capture most by keeping the k largest terms.",
    ],
    trace: "compressed ← U[first k columns] @ diagonal(top k stretches) @ Vᵀ[first k rows]",
    question: "Does keeping 99% of squared size guarantee 99% accuracy?",
    explanation: "The guarantee concerns matrix reconstruction. A small discarded direction could separate two classes. Evaluate the task again.",
  },
  59: {
    steps: [
      "Let d independent centered contributions wᵢxᵢ form one preactivation. With independent weights and inputs its variance is d times weight variance times input variance.",
      "Forward preservation suggests weight variance 1/d_in. Backward propagation similarly suggests 1/d_out. Xavier balances their average multiplier at one, giving 2/(d_in+d_out).",
      "For symmetric preactivations, ReLU keeps half the second moment. Compensate by doubling the forward variance target to 2/d_in for He initialization. The post-ReLU mean need not be zero.",
    ],
    trace: "standardDeviation ← sqrt(2 / inputWidth)",
    question: "Why might the initial signal nearly disappear despite choosing the He formula?",
    explanation: "A random sampler may expect standard deviation. Passing variance instead squares the intended scale again.",
  },
  60: {
    steps: [
      "For a group let m be the mean, s=√(mean((x−m)²)+ε), and u=(x−m)/s. A change dx changes m by mean(dx) and s by mean(u×dx).",
      "Apply the quotient rule. du=(dx−mean(dx)−u×mean(u×dx))/s. Multiplying by arriving slopes g and collecting each dx gives (g−mean(g)−u×mean(g×u))/s as the input slopes.",
      "First fold any learned output scale into g. For RMSNorm omit centering and its mean-gradient term. For activations like SiLU, use the product rule on x times its sigmoid gate.",
    ],
    trace: "u ← (x − groupMean) / sqrt(groupVariance + epsilon)",
    question: "Why can normalizing across the batch change one example when another is added?",
    explanation: "Batch statistics depend on other rows. Layer normalization typically groups features within one token instead. Check exactly which axes are reduced.",
  },
  61: {
    steps: [
      "Expand the first two steps of an average starting at zero. m₁=(1−β)g₁ and m₂=(1−β)(βg₁+g₂). Each older observation receives another factor β.",
      "A second average of squares tracks recent size without cancelling signs. Its square root has the same units as a gradient.",
      "Dividing by that size makes steps less sensitive to a common positive rescaling when ε is small. Distinct coordinates get distinct step sizes.",
    ],
    trace: "squares ← decay × squares + (1−decay) × gradient²",
    question: "Why square before averaging?",
    explanation: "Gradients +4 and −4 average to zero but both have size 4. The average of squares is 16 and its root recovers 4.",
  },
  62: {
    steps: [
      "After t updates from zero the total weight on observed gradients is (1−β)(1+β+…+βᵗ⁻¹). Multiplying out cancels intermediate powers, leaving 1−βᵗ.",
      "For a constant expected gradient the expected moving average is therefore shrunk by that factor. Divide it out. Repeat for squared gradients using their own decay.",
      "AdamW applies a separate shrinkage −ηλw in addition to the adaptive step. Inserting λw into the gradient would also change the moving averages.",
    ],
    trace: "corrected ← movingAverage / (1 − decay raised to stepNumber)",
    question: "Why do we count the first update as step 1?",
    explanation: "At step zero the correction denominator is zero. Increment the counter when updating the averages.",
  },
  63: {
    steps: [
      "A cosine falls smoothly from 1 to −1 over angles 0 to π. Adding 1 and halving gives a multiplier from 1 to 0 over the chosen training period.",
      "To bound a gradient’s length by c while preserving direction, multiply it by c/‖g‖ only if its length exceeds c.",
      "Short vectors and zero stay unchanged. A schedule changes when steps shrink. Clipping changes how much a large gradient can contribute.",
    ],
    trace: "if length(g) > cap then scale g by cap / length(g)",
    question: "Does clipping every coordinate at 1 ensure vector length at most 1?",
    explanation: "The vector [1,1] passes both component checks but has length √2. Compare with the global norm.",
  },
  64: {
    steps: [
      "Seek a line mapping training minimum a to 0 and maximum b to 1. Subtract a to start at zero, then divide by b−a to make the range one.",
      "A new value beyond b legitimately maps above 1. Filling missing entries with a training median keeps the rule available when the target is unknown.",
      "Store the feature order, categories, fill values and scales as part of the fitted pipeline. Specify a fallback for unseen categories and constant columns.",
    ],
    trace: "fit preprocessing on training rows → reuse stored steps on validation and future rows",
    question: "Why can filling missing values before splitting bias a score?",
    explanation: "Future rows influence the median. Fit inside each training fold so the validation distribution cannot influence that choice.",
  },
  65: {
    steps: [
      "Ask what supplies the training signal. In supervised learning each labeled pair specifies an input and a target. Average its loss over the dataset.",
      "Hide a part of each input and use that part as a target. This creates a supervised-style loss from unlabeled text. Clustering instead minimizes distances to representatives.",
      "When choices affect later observations, immediate labels may be absent. A policy is a rule for choosing actions. Score it by rewards over time, as in L96.",
    ],
    trace: "context ← sequence without last token → targets ← sequence without first token",
    question: "Why can a next-token task show near-perfect results yet fail at generation?",
    explanation: "If the context at a position includes the answer, copying wins. Shift the labels and hide future positions.",
  },
  66: {
    steps: [
      "Draw two labels independently from a node with class proportions p. Matching on class c has probability p_c².",
      "Sum matches across classes and subtract from 1 to obtain Gini impurity. Weight each child by its share of examples to find expected impurity after a split.",
      "Subtract that weighted result from the parent impurity. Forests average many predictions. Less correlated tree errors cancel more effectively.",
    ],
    trace: "gain ← impurity(parent) − weightedMean(childImpurities, childCounts)",
    question: "Why can an unweighted child average choose a poor split?",
    explanation: "It lets one pure row count as much as a mixed child with 99 rows. Ask which child a randomly selected row actually reaches.",
  },
  67: {
    steps: [
      "Treat the current prediction F for each example as the adjustable quantity. Differentiate half the squared error (y−F)²/2 to obtain F−y.",
      "Fit the next tree to the negative slope y−F. Adding a fraction of its output moves predictions toward the correction.",
      "For a logistic score, the negative slope becomes y−sigmoid(F). The loss determines which correction the tree learns.",
    ],
    trace: "score ← score + learningRate × newTree(row)",
    question: "Why can averaging boosting trees like a forest give a wrong answer?",
    explanation: "Each tree is fitted to correct earlier predictions. Preserve the initial score and scaled sum of corrections.",
  },
  68: {
    steps: [
      "For labels ±1 the signed score y(w·x+b) measures whether a point lies on its correct side. A displacement along w changes the score at rate ‖w‖ per unit distance.",
      "The planes with scores +1 and −1 are 2/‖w‖ apart. Minimizing half the squared length widens this margin. Pay C for each unit by which a labeled score falls short of 1.",
      "In the hard-margin case attach nonnegative multipliers αᵢ to constraints 1−yᵢ(w·xᵢ+b)≤0. Setting the w derivative to zero yields w=Σαᵢyᵢxᵢ. Predictions now use dot products, which a valid kernel can replace.",
    ],
    trace: "score ← sum(multiplier × label × kernel(trainingPoint, x)) + bias",
    question: "Can every similarity table act as a kernel?",
    explanation: "It must be symmetric and positive semidefinite. Any vector of coefficients c must give cᵀKc≥0 because this is a squared feature-space length.",
  },
  69: {
    steps: [
      "Choose a radius ε and count data points within it, including the point itself in this convention. A core point meets the minimum count.",
      "Join reachable core points and attach nearby border points. Isolated points become noise. This permits curved groups without choosing a center.",
      "A standardized outlier score instead asks about distance from a global mean in spread units. Locally isolated points can be near that mean.",
    ],
    trace: "neighbors ← rows whose distance from query is at most radius",
    question: "Why can changing metres to millimetres erase a cluster?",
    explanation: "Numeric distances change but a fixed radius does not. Convert the radius too or fit a suitable feature scaling.",
  },
  70: {
    steps: [
      "In K-fold validation, fit K times. Each example contributes a held-out prediction from a model that did not train on that fold.",
      "For binary truth with actual probability p, expected squared probability error for a forecast q is p(1−q)²+(1−p)q²=(q−p)²+p(1−p). The Brier score therefore rewards calibrated probabilities.",
      "Class weights change the objective. A probability trained under different penalties may need recalibration on representative data before interpreting it as a frequency.",
    ],
    trace: "for each fold → fit on remaining folds → store held-out probabilities",
    question: "When do equally averaging fold means and averaging all row errors differ?",
    explanation: "Unequal fold sizes give each row different influence. Weight by row count for the average per example. Keep related rows together.",
  },
  71: {
    steps: [
      "With padded width n+2p, a filter of width k can start at offsets 0,s,2s,… up to n+2p−k. For a fitting undilated filter the number of starts is floor((n+2p−k)/s)+1.",
      "Each output is a dot product of a patch and the same filter. For incoming slope G at one output, the local filter gradient is G times that patch.",
      "Sum over all uses of the filter. Each input pixel likewise receives contributions from every covering patch, weighted by the corresponding filter entries. Most neural libraries use this unflipped operation called cross-correlation.",
    ],
    trace: "filterGradient ← sum over patches of (outputSlope × patch)",
    question: "Why can a central pixel receive more gradient contributions than a corner?",
    explanation: "With overlapping valid windows it belongs to more patches. Accumulate those contributions instead of overwriting them.",
  },
  72: {
    steps: [
      "Pooling groups nearby values. A mean gives each one equal influence. A unique maximum locally passes the whole arriving slope to its winning position.",
      "If previous neighboring outputs are j input pixels apart, a new window of k entries extends the covered region by (k−1)j.",
      "Stride s makes new positions sj pixels apart. Two size-3 stride-1 windows in successive layers see 3 then 5 original positions.",
    ],
    trace: "pooled ← maximum in each window → save winning positions",
    question: "Can you recover the whole window from a maximum and its position?",
    explanation: "No. The other entries are lost. Ties also require a stated gradient convention.",
  },
  73: {
    steps: [
      "Unroll the same recurrent cell once per input. With scalar hₜ=φ(axₜ+bh_previous), the local sensitivity to the previous state is bφ′.",
      "Start from the final loss. At each earlier step add its own output slope to the slope returning through the next cell. Multiply by the current activation slope to get the preactivation slope.",
      "Each copy used the same b, so add every preactivation slope times its previous state. This is backpropagation through time. Cutting the history removes some paths.",
    ],
    trace: "carry ← (localStateSlope + carry) × activationSlope × recurrentWeight",
    question: "Why reset hidden state between unrelated conversations?",
    explanation: "Otherwise the second conversation starts with information from the first. Reset at real boundaries, while preserving history within a sequence.",
  },
  74: {
    steps: [
      "A cell needs a path for storing information. Multiply old memory by forget gate f and candidate content by input gate i, then add. An output gate controls the visible part.",
      "Holding gates and candidate fixed, the direct slope of new memory with respect to the old is f. Over several steps these factors multiply.",
      "Ten gates of .99 retain about .904 of the direct signal. Ten gates of .5 retain about .001. Full gradients can also travel indirectly through hidden states and gates.",
    ],
    trace: "memory ← forget × memory + inputGate × candidate → hidden ← outputGate × tanh(memory)",
    question: "If the output gate is nearly zero, must the memory have been erased?",
    explanation: "No. The output gate can hide a large stored value. Inspect memory and the exposed hidden state separately.",
  },
  75: {
    steps: [
      "Start with the old hidden vector. Move a fraction z toward a candidate. Expanding old+z(candidate−old) gives (1−z)old+z candidate.",
      "A reset gate controls how much history is used to form the candidate. Here it multiplies the previous hidden vector before its matrix transform.",
      "At z=0 this convention copies the old vector. At z=1 it adopts the candidate. Some implementations name the complementary coefficient z.",
    ],
    trace: "hidden ← previous + update × (candidate − previous)",
    question: "What if your implementation changes everything at z=0?",
    explanation: "Check which term is multiplied by z. Also verify whether reset occurs before or after the matrix product, since they need not commute.",
  },
  76: {
    steps: [
      "For a residual layer, change x by d. The direct branch changes by d and the learned branch changes approximately by Jd.",
      "Together this is (I+J)d. For arriving gradient g the returning signal is g+Jᵀg. The first term can pass unchanged without multiplying through the learned branch.",
      "If the feature dimensions differ, a projection P may replace the copy. The direct term then becomes Pᵀg. Check the skip path before assuming an identity.",
    ],
    trace: "output ← input + learnedChange(input)",
    question: "Does a skip connection guarantee a nonzero gradient?",
    explanation: "Take learnedChange(x)=−x. The two branches cancel exactly and the result is constant.",
  },
  77: {
    steps: [
      "A token is one sequence unit. A prefix is everything already seen. Finish a variable-length output with an end token so stopping receives a probability too.",
      "Apply conditional probability twice. Given source x, the chance of output a then b is P(a given x) times P(b given a and x). Repeat for the remaining tokens.",
      "The encoder supplies source information. During teacher forcing the decoder receives the true previous tokens. Taking a negative log turns the product into a sum of per-token losses.",
    ],
    trace: "decoderInput ← start followed by correct prefix → target ← next token",
    question: "Why can a good training score coexist with bad long sequences?",
    explanation: "At generation the model conditions on its own earlier mistakes. Test complete generated sequences as well as individual predictions.",
  },
  78: {
    steps: [
      "Neighbors of a graph node have no intrinsic order. A sum is unchanged by permutation. Dividing by neighbor count also removes direct scaling with degree.",
      "Transform the node and the neighbor mean separately, then add and activate. Repeating once more lets information travel across two edges.",
      "Using one fixed snapshot per layer preserves this distance interpretation. Updating neighbors in place may let information travel farther within one step.",
    ],
    trace: "newStates ← aggregate all nodes using oldStates",
    question: "What happens at an isolated node?",
    explanation: "The empty mean would divide by zero. Specify zero neighbor contribution or a self-loop and test that convention.",
  },
  79: {
    steps: [
      "Begin with basic units and count adjacent pairs in training text. Replacing a common pair by one unit can shorten many sequences.",
      "Record the merge order and apply that same vocabulary and ordering to new text. Each resulting ID selects one row of a V×d embedding table.",
      "An ID carries no magnitude. Sequence length determines how many rows are fetched. Vocabulary size determines how many rows are stored.",
    ],
    trace: "ids ← savedTokenizer(text) → vectors ← embeddingTable[ids]",
    question: "Can you replace the tokenizer with another of identical vocabulary size?",
    explanation: "The shapes may match while meanings change. Check known text, special tokens and the exact ID-to-row mapping.",
  },
  80: {
    steps: [
      "Rotating (a,b) by angle θ combines the rotated unit arrows (cos θ,sin θ) and (−sin θ,cos θ) with coefficients a,b.",
      "A rotation preserves length and its transpose undoes the rotation. At positions m and n, the dot product of rotated q and k is qᵀR(mω)ᵀR(nω)k.",
      "Rotations in one plane add their angles. The middle product is R((n−m)ω). Shifting both positions equally leaves this relative angle unchanged. Each coordinate pair can use a different frequency ω.",
    ],
    trace: "rotatedPair ← rotate(pair, position × frequency)",
    question: "Why can restarting positions at zero for each new cached token break generation?",
    explanation: "Previously rotated keys retain old angles. The new query must use a consistent position so the intended differences survive.",
  },
  81: {
    steps: [
      "One token needs a description of what it seeks, what it offers for matching and what information to deliver. Learn a separate linear map for each job.",
      "With T rows of width d, a d×k query matrix produces T×k queries. Keys must have the same matching width. Values may have a different width v.",
      "One row of Q times all columns of Kᵀ gives T scores. Those scores will weight T value rows to produce one vector of width v.",
    ],
    trace: "queries, keys, values ← X @ Wq, X @ Wk, X @ Wv",
    question: "Why can accidentally swapping keys and values run without a shape error?",
    explanation: "With equal widths both products fit. Keys change which positions are selected. Values change what arrives. Hold the scores fixed and test one value change.",
  },
  82: {
    steps: [
      "Let one query and key have d independent pairs of independent centered components with variance 1. For each product qᵢkᵢ the mean is zero. Its expected square is E[qᵢ²]E[kᵢ²]=1.",
      "Add d such products. Variances add to d, so standard deviation grows as √d. Divide the score by √d and its variance becomes d/d=1. Real learned coordinates need not satisfy these simplifying assumptions.",
      "Exponentials amplify large score gaps. A gap of 10 gives odds e¹⁰ before scaling. At d=100 the same gap becomes 1 and odds become e. Softer selection leaves more room for gradients.",
    ],
    trace: "weights ← rowSoftmax((Q @ transpose(K)) / sqrt(keyWidth)) → output ← weights @ V",
    question: "Why can dividing by the token count create strange behavior as prompts get longer?",
    explanation: "The number of terms in each dot product is key width. The token count changes how many alternatives compete, a different dimension.",
  },
  83: {
    steps: [
      "Causal generation permits only keys up to the current position. We want forbidden positions to contribute zero to the normalized sum.",
      "Adding negative infinity before exponentiation gives zero mass. Allowed entries then divide only by the remaining mass. Padding masks remove nonexistent positions too.",
      "If every entry is excluded, there is no distribution to normalize. Skip that query or specify a safe zero-output convention.",
    ],
    trace: "scores ← exclude blocked keys → weights ← rowSoftmax(scores)",
    question: "Why is setting forbidden scores to zero unsafe?",
    explanation: "exp(0)=1. A forbidden position can still receive weight, especially if the valid scores are negative.",
  },
  84: {
    steps: [
      "One head uses one distribution over positions per query. Different heads can assign different weights to the same positions.",
      "A head producing T×v features contributes v columns. Concatenating h heads side by side yields T×(hv), preserving token order.",
      "The output projection mixes those columns back to the required width. With fixed total width d and equal head widths d/h, each head scales by √(d/h).",
    ],
    trace: "joined ← concatenate heads along features → output ← joined @ outputMatrix",
    question: "What goes wrong if heads are joined along time?",
    explanation: "The sequence now has hT positions. Head outputs for the same token are treated as separate tokens.",
  },
  85: {
    steps: [
      "Attention mixes information across positions. A feed-forward network then transforms the features of each position with shared weights.",
      "In this pre-normalized design, normalize a copy, compute the attention change and add it to the original. Normalize that updated state before calculating the second change.",
      "Each branch must return to the residual width. If both learned changes are zero the block copies its input even though normalization ran inside it.",
    ],
    trace: "u ← x + attention(norm(x)) → y ← u + feedForward(norm(u))",
    question: "Why is using norm(x) in the second branch a mistake here?",
    explanation: "It bypasses the attention update when calculating the second change. Use u unless intentionally implementing a parallel design.",
  },
  86: {
    steps: [
      "An encoder can read across the observed input. A causal decoder must hide future target tokens. Cross-attention lets each decoder query search the encoded source.",
      "For M target positions and N source positions the score table is M×N. Normalize across N sources. Multiplying by N value rows returns M output rows.",
      "The source can be read in full when already available. Mask target history separately to preserve next-token prediction.",
    ],
    trace: "context ← softmaxAcrossSource(Qtarget @ Ksourceᵀ / sqrt(keyWidth)) @ Vsource",
    question: "Why can equal source and target lengths hide a transposition bug?",
    explanation: "Both orientations look square. Test two target tokens against five source tokens and require two output rows.",
  },
  87: {
    steps: [
      "For full-width projections, query, key, value and output each cost d² coefficients. Expanding to width f and shrinking back adds df+fd.",
      "Each of h heads compares T queries with T keys, using d/h products per pair. Multiply to get T²d products for scoring. Combining values adds comparable work.",
      "Doubling context roughly quadruples this dense attention work without changing these learned projection sizes. Biases, embeddings and alternative architectures change the parameter count.",
    ],
    trace: "projectionWeights ← 4 × d² + 2 × d × f",
    question: "Does dividing the same width into more heads automatically multiply parameter count?",
    explanation: "No. With narrower heads the sums of projection widths stay fixed. The number of materialized score entries can still increase.",
  },
  88: {
    steps: [
      "For a possible prefix, conditional probability equals joint probability divided by prefix probability. Multiply back to express the joint using the prefix and the next-token probability.",
      "Apply the same step to each shorter prefix until only the first token remains. The intermediate prefix probabilities cancel in the product of ratios.",
      "Sampling follows this factorization in order. Scoring a fixed sequence instead reads its known tokens and adds their log probabilities. Include termination when scoring a complete variable-length output.",
    ],
    trace: "sequenceLogProbability ← sum of each observed next-token log probability",
    question: "Why might a longer answer have lower joint probability even if it reads well?",
    explanation: "Each added factor is at most one. Compare average token loss for a length-normalized measure and check correctness separately.",
  },
  89: {
    steps: [
      "A short code z must carry enough information to reconstruct x. The decoder produces one guess for each code.",
      "With squared error, the best guess for several inputs sharing z is their mean. Expand each difference around that mean. The cross term sums to zero as in L50.",
      "If two inputs map to the same code, differences between them may be unrecoverable. A powerful unrestricted identity map avoids this pressure entirely.",
    ],
    trace: "reconstruction ← decoder(encoder(input))",
    question: "Why can a nearly perfect copy still fail to generate new images?",
    explanation: "It may only decode codes seen during training. Random codes need not land near them. Check the distribution of codes before sampling.",
  },
  90: {
    steps: [
      "Bayes gives ln p(x)=ln p(x,z)−ln p(z given x). Add and subtract ln q(z given x) and average over q. This splits the result into E_q[ln p(x,z)−ln q] plus KL(q to the true posterior).",
      "KL is nonnegative by L38, so the first term is a lower bound on log evidence, called ELBO. Split p(x,z) into p(x given z)p(z). Negating the bound gives reconstruction cost plus KL(q to prior).",
      "For q normal with mean μ and positive spread σ against a standard normal, the log density ratio is −ln σ−(z−μ)²/(2σ²)+z²/2. Average using E[(z−μ)²]=σ² and E[z²]=μ²+σ². This gives (μ²+σ²−1−ln σ²)/2.",
    ],
    trace: "noise ← standardNormal() → z ← mean + spread × noise → reconstruction ← decoder(z)",
    question: "Why separate the noise draw from the learned quantities?",
    explanation: "For fixed noise, the slopes of z in mean and spread are 1 and noise. We can backpropagate through an ordinary arithmetic expression and average over fresh draws.",
  },
  91: {
    steps: [
      "At one location write p for real density and q for generated density. A discriminator score d contributes p ln d+q ln(1−d) to the original objective.",
      "For p,q positive set p/d−q/(1−d)=0. Thus d=p/(p+q), a maximum since the second derivative is negative. Equal positive densities give .5.",
      "Let m=(p+q)/2. Substitute the best discriminator and integrate. Each log splits into a log ratio to m minus ln 2. The result is KL(p to m)+KL(q to m)−2 ln 2, twice Jensen–Shannon divergence minus a constant.",
    ],
    trace: "train discriminator on real and detached fake samples → update generator through fixed discriminator",
    question: "Does a score of .5 prove the generator has matched the data?",
    explanation: "A poorly trained discriminator can also guess randomly. The argument assumes an optimal discriminator and the original minimax objective.",
  },
  92: {
    steps: [
      "Write one noising step as x₁=√α₁ x₀+√(1−α₁) ε₁ with independent standard normal noise. Substitute this into x₂=√α₂ x₁+√(1−α₂) ε₂.",
      "The signal multiplier becomes √(α₁α₂). The two independent noise terms have total variance α₂(1−α₁)+(1−α₂)=1−α₁α₂.",
      "Their sum is again Gaussian, so one standard normal times √(1−α₁α₂) has the same distribution. Repeat to get the product through any step. This reproduces the marginal at one time, not an entire shared trajectory.",
    ],
    trace: "retained ← cumulativeProduct(1 − noiseVariances)[t] → noisy ← sqrt(retained) × clean + sqrt(1−retained) × noise",
    question: "Can you reuse exactly the same noise draw at every sequential step?",
    explanation: "That introduces correlation. Cross terms change the variance and invalidate the independent-noise derivation.",
  },
  93: {
    steps: [
      "Starting from L92, subtract the noise term and divide by the signal coefficient to isolate x₀. Replace unknown noise by the network estimate.",
      "For fixed noisy input and time, expand squared noise error around the conditional mean noise. The cross term averages to zero. The best squared-error prediction is that conditional mean.",
      "Substituting it into the linear reconstruction gives the conditional mean clean signal. A sampler uses estimates over many steps. The mean alone need not be one plausible sharp image.",
    ],
    trace: "noiseEstimate ← network(noisy, time) → cleanEstimate ← (noisy − noiseScale × noiseEstimate) / signalScale",
    question: "Why can a small prediction error cause a large error late in forward noising?",
    explanation: "It is multiplied by noiseScale/signalScale. Once the signal is tiny, inversion is sensitive. Use the sampler’s actual schedule and avoid division by zero.",
  },
  94: {
    steps: [
      "At t=0 require the noise endpoint x₀ and at t=1 the data endpoint x₁. A straight path is x₀+t(x₁−x₀). Its derivative is x₁−x₀.",
      "Different pairs may cross the same location. Minimizing squared error there recovers the mean velocity conditional on location and time, by the same expansion as L93.",
      "A solver starts from noise. Over a short time h the change is approximately h times the learned velocity. Re-evaluate after moving because the field can vary.",
    ],
    trace: "repeat from t=0 to 1 → x ← x + step × velocity(x,t) → advance time",
    question: "Why could a single step be wrong even if the training paths were straight?",
    explanation: "The learned field averages many paths. Its velocity along a generated trajectory can change with position and time.",
  },
  95: {
    steps: [
      "Treat each image as a query and its matching text as the correct class among candidate captions. Divide similarity scores by a positive temperature and normalize as in L40.",
      "The negative log probability of the matched caption is cross-entropy. Its score slope is (probability−target indicator)/temperature. This pulls up matching scores and pushes down competitors.",
      "For guided denoising a separate technique compares estimates with and without text. The difference is the estimated effect of the condition. Scale 0 uses the unconditional estimate and 1 uses the conditional one.",
    ],
    trace: "targets ← matching column for each image → loss ← crossEntropy(scores / temperature, targets)",
    question: "What breaks if the captions are shuffled independently?",
    explanation: "The diagonal no longer identifies the matches. Carry pair IDs through the shuffle or the objective will reward unrelated pairs.",
  },
  96: {
    steps: [
      "A state should summarize the history needed to predict the next reward and state given an action. This is the Markov assumption.",
      "A policy supplies action probabilities and the environment supplies transition probabilities. Multiply them along a path to obtain its probability given the start.",
      "Weight future rewards by successive powers of γ. With bounded rewards of magnitude at most R and 0≤γ<1, the total magnitude is bounded by R/(1−γ) via the geometric sum.",
    ],
    trace: "state → choose action → observe reward and next state → repeat",
    question: "Is the most recent price enough for an inventory decision?",
    explanation: "Two shops with that price but different stock levels can have different outcomes. Include information relevant to the transition and reward.",
  },
  97: {
    steps: [
      "Split the return into the first reward plus γ times the remaining return. Condition on the current state and average over the action and next state.",
      "Under a fixed policy the expected remainder from the next state is its value. For optimal control after the first action, choose the action with highest expected future value in each observed next state.",
      "In a finite discounted problem with bounded rewards, if two value tables differ by at most d, their maxima and averages differ by at most d. One Bellman update shrinks the bound to γd. Repetition forces agreement for γ<1.",
    ],
    trace: "target ← reward + discount × nextValue",
    question: "When should the future term be zero?",
    explanation: "At a genuinely terminal state. A data collection time limit can stop a recorded sequence while future rewards remain possible.",
  },
  98: {
    steps: [
      "The Bellman target involves an average over possible next states. Replace that average by one observed reward and next state to get a noisy target.",
      "Blend the old estimate and target using (1−α)old+α target. Regroup as old+α(target−old). The difference is the temporal-difference error.",
      "The maximum estimates future greedy behavior even if the action was collected while exploring. In ε-greedy selection the best action can also be drawn during random exploration.",
    ],
    trace: "Q[state,action] ← old + rate × (target − old)",
    question: "Why can choosing the best known action forever miss the true best action?",
    explanation: "An untried action may start with a poor estimate. Without exploration it gets no new data.",
  },
  99: {
    steps: [
      "For a finite episode let τ denote all states and actions. Expected return J sums Pθ(τ) times its return. For positive probabilities, ∇P=P∇ln P by differentiating the log.",
      "If only the policy depends on θ, the log of the path probability has gradient equal to the sum of the action log gradients. Substitute into the sum for J to obtain an expectation of return times those gradients.",
      "Given the history, the action log gradient averages to Σₐ∇π(a given state)=∇1=0. Past rewards and action-independent baselines therefore drop out in expectation. For discounted start-state return, keep the time discount γᵗ with relative future returns.",
    ],
    trace: "loss ← −fixedAdvantage × logProbability(chosenAction)",
    question: "Why hold the advantage fixed when computing this actor gradient?",
    explanation: "Differentiating through a learned baseline adds another term outside this estimator. Train the critic with its own loss.",
  },
  100: {
    steps: [
      "A batch sampled from an old policy contains actions in old proportions. At a fixed state multiply by newProbability/oldProbability to convert that action average to the new one when support permits.",
      "PPO uses a conservative surrogate. With positive advantage, increasing the ratio above 1+δ stops earning extra credit. With negative advantage, decreasing it below 1−δ stops earning extra credit.",
      "Taking the smaller of raw and clipped products implements both cases. The critic estimates future value. Reward plus discounted next value minus current value estimates one-step advantage.",
    ],
    trace: "objective ← minimum(ratio × A, clip(ratio,1−δ,1+δ) × A)",
    question: "Does clipping force the new policy to stay within the interval?",
    explanation: "No. It limits an incentive in the sampled objective. Shared parameters can still move probabilities outside the interval.",
  },
  101: {
    steps: [
      "Demonstrations provide an observed action at each recorded state. Maximizing their likelihood yields a sum of negative log action probabilities for minimization.",
      "An outcome reward instead scores an entire trajectory. Two sequences can receive the same score even if one took unsafe shortcuts.",
      "The learned policy changes which states it visits. Evaluate on its own trajectories, including states missing from expert demonstrations. Add explicit constraints for unacceptable behavior.",
    ],
    trace: "simulate policy → record return, failures and constraint violations separately",
    question: "Why can a support agent earn high reward while leaving people unhappy?",
    explanation: "Rewarding closed tickets alone encourages premature closing. Measure verified resolution and reopenings on held-out cases.",
  },
  102: {
    steps: [
      "Start with zero future return at a terminal endpoint. Work backward to avoid recalculating overlapping sums.",
      "For rewards [1,0,4] and γ=.5, the last return is 4, the previous is 2 and the first is 2. Subtract each state’s baseline from its own return.",
      "Pair the result with the log probability of the action actually taken at that state. A positive advantage favors that action and a negative one discourages it.",
    ],
    trace: "for each step in reverse → returnNow ← reward + discount × returnNext",
    question: "Why reset the running return at episode boundaries?",
    explanation: "Otherwise rewards from the next episode would be credited to unrelated earlier actions.",
  },
  103: {
    steps: [
      "Each hidden row describes a prefix. A learned matrix with one column per vocabulary item converts that row into one score for every possible next token.",
      "For [A,B,C], the row ending in A predicts B and the one ending in B predicts C. A causal mask prevents looking ahead. Normalize over vocabulary entries.",
      "Take the negative log probability of each correct next token and average only valid positions. For batch size B, length T and vocabulary V the raw score shape is B×T×V.",
    ],
    trace: "scores ← hidden @ outputWeights + bias → match scores before last to IDs after first",
    question: "What if the training library shifts targets internally?",
    explanation: "Shifting manually as well can train a two-token jump. Inspect one actual input and target pair at the loss boundary.",
  },
  104: {
    steps: [
      "The chain rule of probability turns a sequence likelihood into a product of conditional predictions. Taking negative logs and averaging gives loss per predicted token.",
      "Exponentiating that average gives the reciprocal geometric mean of correct-token probabilities. If every probability is 1/4, loss is ln 4 and perplexity is 4.",
      "Repeated mini-batch updates estimate the training objective. Held-out perplexity measures prediction on unseen text under the same tokenization. It does not measure truthfulness directly.",
    ],
    trace: "perplexity ← exp(totalNegativeLogProbability / validTokenCount)",
    question: "Why can averaging batch perplexities distort the result?",
    explanation: "Exponentiation is nonlinear and batches can contain different token counts. Add losses and counts first, then exponentiate once.",
  },
  105: {
    steps: [
      "A conversation contains both context and desired responses. For response-only supervision mark response targets with 1 and all other targets with 0.",
      "Multiply each token loss by that mask. Divide by the count of ones so an extra long prompt does not automatically dilute the response gradient.",
      "Prompt tokens can still influence the response through attention. A loss mask decides where to score. An attention mask decides what can be read.",
    ],
    trace: "loss ← sum(targetMask × tokenLoss) / sum(targetMask)",
    question: "What if truncation removes every response token?",
    explanation: "The denominator is zero and there is no supervised target. Filter or rebuild the example before reducing the batch.",
  },
  106: {
    steps: [
      "A rank-r change maps input features through r intermediate coordinates. First multiply a row by A, then by B. Associativity gives the equivalent full update AB.",
      "Every column of AB is a combination of r columns of A, so the update rank is at most r. The frozen base can retain a larger rank.",
      "Storing A and B costs inputWidth×r+r×outputWidth. Scale their product by α/r in this convention. The base remains needed for inference unless the change is merged.",
    ],
    trace: "output ← X @ frozenW + (scale / rank) × ((X @ A) @ B)",
    question: "Why can initializing both factors to zero stall training?",
    explanation: "The slope for either factor contains the other. With both zero neither receives a useful first gradient. One nonzero factor permits a zero initial change with a learning path.",
  },
  107: {
    steps: [
      "Assign positive strengths exp(r) to two candidate responses. If preference probability is proportional to strength, divide the preferred strength by their sum.",
      "Divide top and bottom by exp(preferred score). This gives sigmoid(preferred score−other score). Taking the negative log gives the pairwise loss.",
      "Adding the same constant to both scores cancels. Comparisons identify relative rewards within a prompt without fixing their absolute level.",
    ],
    trace: "loss ← −logSigmoid(reward(chosen) − reward(rejected))",
    question: "What if a model gives every answer 100 points?",
    explanation: "Equal strengths still give probability .5. A large absolute reward does not establish a useful preference ordering.",
  },
  108: {
    steps: [
      "For one prompt let p be the policy and q the reference. The KL cost is the average under p of ln(p/q). Thus reward minus β times this log ratio is a sample contribution to the objective.",
      "For positive β and a finite set of candidates, form u proportional to q exp(reward/β). Let Z be the sum that makes u normalize to one.",
      "Expand KL(p to u). Rearranging gives objective=β ln Z−β KL(p to u). L38 shows the maximum occurs at u. This describes an ideal unrestricted optimum on the reference support.",
    ],
    trace: "score ← reward − β × (policyLogProbability − referenceLogProbability)",
    question: "Can a single sampled log ratio be negative if KL cannot?",
    explanation: "Yes. A response may be less likely under the new policy. Nonnegativity applies to the average weighted by the new policy.",
  },
  109: {
    steps: [
      "From the L108 optimum, take logs of p=q exp(reward/β)/Z. Rearranging gives reward=β ln(p/q)+β ln Z.",
      "Subtract rewards for two answers to the same prompt. The normalization constant cancels. Insert the remaining difference into the L107 preference sigmoid.",
      "Use a trainable policy in this expression and minimize negative log preference. This gives DPO under the stated reward and preference assumptions. Keep the reference fixed.",
    ],
    trace: "gap ← (chosenLogP − chosenLogRef) − (rejectedLogP − rejectedLogRef) → loss ← −logSigmoid(β × gap)",
    question: "Why must both responses share a prompt?",
    explanation: "Different prompts have different normalizing constants. Subtracting their scores need not cancel those constants.",
  },
  110: {
    steps: [
      "For scores a and b, softmax odds are exp((a−b)/T). Lower positive temperature increases the advantage of the higher score.",
      "Top-k keeps a fixed number. Nucleus sampling sorts by probability and takes the shortest prefix reaching the chosen mass. Discarded mass must be removed from the denominator.",
      "Dividing retained probabilities by their sum is conditional probability on that set. Draw a token and extend the context. Greedy decoding selects a maximum directly.",
    ],
    trace: "probabilities ← softmax(scores / T) → retain allowed set → renormalize → sample",
    question: "Why handle T=0 separately?",
    explanation: "Division by zero is undefined. Use an explicit highest-score rule with a tie convention.",
  },
  111: {
    steps: [
      "A causal layer cannot read later tokens. With fixed inference settings and consistent positions, old keys and values stay the same when one token is appended.",
      "Save those tensors for each layer. A new query still compares with all permitted keys, but earlier projections need no recomputation.",
      "Count both keys and values, then multiply by batches, layers, cached positions, key-value heads, coordinates per head and bytes per coordinate. This excludes temporary attention work and storage overhead.",
    ],
    trace: "append new key and value → attend with new query to cached prefix",
    question: "Can two prompts share cached entries just because their lengths match?",
    explanation: "No. Reuse requires a matching prefix and compatible model, position and mask settings. Keep unrelated requests isolated.",
  },
  112: {
    steps: [
      "Choose a real spacing s>0 between integer codes. Dividing by s measures how many steps from zero. Round to the nearest step and add the code z representing zero.",
      "Clip to the representable integer range. Decode by subtracting z and multiplying by s. Without clipping, rounding error in real units is at most s/2.",
      "P weights at b bits require about Pb/8 bytes of packed payload. Scales, zero points, padding and work buffers add overhead.",
    ],
    trace: "code ← clamp(round(value / scale) + zeroPoint) → restored ← scale × (code − zeroPoint)",
    question: "When does the half-step error bound fail?",
    explanation: "A value outside the supported range saturates at an endpoint. Test unusually large magnitudes as well as typical ones.",
  },
  113: {
    steps: [
      "Pretraining uses observed text continuations. Supervised fine-tuning changes which examples and positions are scored. Preference training uses comparisons or reward signals.",
      "Each stage starts from a particular weight snapshot. Changing the tokenizer, prompt template or adapters can also change outputs, even with the same base weights.",
      "Inference repeatedly computes conditional probabilities with a chosen snapshot. Updating the context or cache is different from taking a gradient step.",
    ],
    trace: "load model, tokenizer and template together → encode → generate → decode",
    question: "Why can a model seem to forget a conversation after restarting?",
    explanation: "Context and cache may have been discarded. Using information during inference does not normally write it into weights.",
  },
  114: {
    steps: [
      "Normalize each nonzero document row and the query to unit length. Their dot products are then cosine similarities by L11.",
      "Stack the rows into a matrix. One matrix-vector product scores all documents. Sorting retrieves the largest k scores. Approximate search may miss some exact neighbors.",
      "For known relevant set G, count distinct retrieved relevant items and divide by the size of G. This is recall at k. Relevance labels and neighbor agreement answer different questions.",
    ],
    trace: "scores ← normalizedDocuments @ normalizedQuery → retrieve largest k",
    question: "Why can ranking raw dot products return different results?",
    explanation: "Document length in embedding space can increase the score. Check whether the embedding model expects normalized vectors and handle zero vectors.",
  },
  115: {
    steps: [
      "Retrieval selects a context. Generation then conditions on the query, the selected documents and the generated prefix. Retrieved facts help only if the needed passages survive selection and truncation.",
      "Reserve room for instructions and the expected answer. Subtract both from the total token budget to determine what can be included as evidence.",
      "If one specific passage is required for supported success, the chance of retrieving and using it is retrieval probability times conditional success given retrieval. Inspect both stages separately.",
    ],
    trace: "retrieve → filter access → fit evidence into budget → generate → check claims against passages",
    question: "If the right document was retrieved, why might its fact be missing?",
    explanation: "The useful sentence may be outside the inserted chunk, dropped during packing or ignored. Inspect the actual prompt and support for each claim.",
  },
  116: {
    steps: [
      "Each action is chosen using recorded history. The environment or tool then supplies an observation that can change the next choice.",
      "Multiply the conditional action and observation probabilities along the history to score a possible path. A deterministic tool has probability one for its actual output under fixed conditions.",
      "A tool call adds information or changes the world. Validate inputs and permissions before execution. Set an action budget and stop when the goal is verified or evidence is insufficient.",
    ],
    trace: "propose action → validate → execute once → record result → decide whether to stop",
    question: "A payment tool timed out. Should an agent immediately repeat the payment?",
    explanation: "The action may have succeeded. Check its recorded status or use a supported duplicate-prevention key before retrying.",
  },
  117: {
    steps: [
      "A vision encoder turns image patches into feature rows. A learned projection maps each row to the text model’s feature width.",
      "With M image rows and T text rows of width d, stacking along the sequence gives (M+T)×d. Attention can now connect a text query to image positions.",
      "A compatible shape alone does not align meanings. Paired training must reward matching features. Image rows also consume positions in this design.",
    ],
    trace: "imageTokens ← visionFeatures @ projection → sequence ← stackRows(imageTokens, textTokens)",
    question: "Why might valid tensor shapes still produce irrelevant captions?",
    explanation: "Check image normalization, patch order, placeholder positions and the trained projection. A random projection can have exactly the expected shape.",
  },
  118: {
    steps: [
      "A pass indicator is 1 or 0. Since its square equals itself, its variance is p−p². An average of n independent identically distributed indicators has variance p(1−p)/n.",
      "Use the observed fraction as an estimate of p and take the square root for approximate standard error. For comparisons on the same prompts, analyze paired differences.",
      "Near 0 or 1 and with small samples, a simple normal interval can mislead. Group repeated prompts from one case when estimating uncertainty.",
    ],
    trace: "differencePerCase ← newScore − oldScore → average over cases",
    question: "Why does 10 out of 10 yield zero estimated standard error in the shortcut?",
    explanation: "The plug-in estimate uses p=1. Perfect observed performance does not establish certainty. Use a suitable binomial interval and more diverse cases.",
  },
  119: {
    steps: [
      "One dense weight typically participates in a multiplication and addition per token. Counting these separately gives about 2N forward operations for N active dense weights.",
      "Backward work includes contributions to input slopes and weight slopes, roughly two more comparable products. Multiply by D tokens to estimate 6ND operations.",
      "For full sequences an update using B sequences of T valid tokens covers BT tokens. Divide total tokens by this count. Adjust for accumulation, padding and partial updates.",
    ],
    trace: "estimatedWork ← 6 × activeDenseWeights × trainingTokens",
    question: "Does this estimate predict exact runtime?",
    explanation: "It omits hardware utilization, communication, memory traffic and context-dependent work. Time representative steps on the intended hardware.",
  },
  120: {
    steps: [
      "Overall error is a weighted average of errors in subgroups. It can increase because the mix of groups changes or because outcomes within a group change.",
      "Compare incoming features with training data to detect distribution shifts. A change in outcomes at the same input can occur even if feature counts stay fixed.",
      "Log model version and prediction time. When labels arrive, join by case and compute errors for the corresponding window and relevant subgroups.",
    ],
    trace: "log prediction → match delayed label → compare slice error with baseline",
    question: "What if you only evaluate cases that already received a quick response?",
    explanation: "Slow cases may be systematically harder. Use mature cohorts and report missing-label rates.",
  },
  121: {
    steps: [
      "Bayes gives posterior proportional to likelihood times prior. The evidence denominator is constant when comparing parameter values within the same model.",
      "Taking logs gives log likelihood plus log prior. For a zero-mean Gaussian prior of fixed variance σ², negative log density contributes w²/(2σ²) plus a constant.",
      "Summing independent weight penalties gives L2 regularization with a particular coefficient. If the likelihood loss is averaged instead of summed, divide the penalty by the same sample count.",
    ],
    trace: "objective ← sum(negativeLogLikelihoods) + sum(weights²) / (2 × priorVariance)",
    question: "Is a most probable parameter the same as averaging predictions over the posterior?",
    explanation: "No. A single maximum ignores other plausible settings. A broad or multi-peaked posterior can produce quite different averages.",
  },
  122: {
    steps: [
      "Fix the input. Let m be the overall predictive mean and mθ the mean with one particular model setting. Write Y−m=(Y−mθ)+(mθ−m).",
      "Square and average. For fixed θ, the first term has mean zero, so its product with the fixed second term averages to zero.",
      "What remains is average within-model variance plus variance of model means. This separates outcome noise from uncertainty over settings under the model assumptions.",
    ],
    trace: "totalVariance ← mean(withinModelVariances) + populationVariance(modelMeans)",
    question: "Can all models agree and still be wrong?",
    explanation: "Yes. Shared training gaps can bias every model. Agreement only measures variation among the chosen models.",
  },
  123: {
    steps: [
      "A teacher distribution gives relative probabilities even among incorrect labels. Cross-entropy against it differs from forward KL by a fixed teacher entropy.",
      "At temperature T the student score gradient is (student−teacher)/T. At high T with fixed scores, both approach uniform and their difference also scales roughly as 1/T by expanding exp(z/T) near 1.",
      "Multiplying by T² offsets that approximate shrinkage. This is a scaling choice. Pruning instead multiplies parameters by a mask to remove selected connections.",
    ],
    trace: "softLoss ← T² × KL(teacherAtT to studentAtT) → blend with hard-label loss",
    question: "Why might a pruned dense model run at the same speed?",
    explanation: "A dense multiplication may still process all the zeros. Speedups require a compatible sparse representation or smaller dense shapes.",
  },
  124: {
    steps: [
      "An expert is a subnetwork. A router scores which experts suit each token. Softmax turns those scores into positive weights summing to one.",
      "Select the largest k. In this convention divide each kept weight by the selected sum. Then the weighted outputs form a mixture whose coefficients again total one.",
      "Different tokens can use different experts. Only selected expert computations run per token, but all expert weights must remain accessible.",
    ],
    trace: "select experts → send token copies → combine weighted outputs at original token position",
    question: "What if all tokens choose the same expert?",
    explanation: "One worker may overflow while others sit idle. Measure routing counts and what happens to excess tokens.",
  },
  125: {
    steps: [
      "For processed scores keep maximum m, denominator D=Σexp(s−m) and numerator N=Σexp(s−m)v. Output is N/D.",
      "When a new maximum m′ appears, multiply both old sums by exp(m−m′). Every previous term now uses m′. Add new terms using the same shift.",
      "This preserves the exact normalized sum in real arithmetic by induction. Process blocks instead of materializing the full score table. Initialize from the first valid block and handle fully masked rows separately.",
    ],
    trace: "rescale old numerator and denominator → add block contributions → divide once",
    question: "Why might two correct attention kernels disagree in their last digits?",
    explanation: "Floating-point addition rounds intermediate results. Different reduction orders can produce small differences. Compare with a tolerance and check masks first.",
  },
  126: {
    steps: [
      "A state carries information forward. With fixed A and B, substitute h₁=Ah₀+Bx₁ into h₂=Ah₁+Bx₂ to get A²h₀+ABx₁+Bx₂.",
      "At later steps each earlier input is multiplied by more copies of A. In a scalar system a magnitude below 1 fades older inputs, while one above 1 can amplify them.",
      "Reading through C and adding Dx gives the current output. Input-dependent matrices can change how strongly a particular item survives.",
    ],
    trace: "state ← A @ oldState + B @ input → output ← C @ state + D @ input",
    question: "Why can resetting state for each chunk ruin a long prediction?",
    explanation: "Earlier inputs survive through the state. Carry it between contiguous chunks of the same sequence and clear it at unrelated boundaries.",
  },
  127: {
    steps: [
      "Sample multiple completions for one prompt. Subtract their group mean rewards to express relative performance. Centered rewards sum to zero.",
      "Divide by the group spread with a small stabilizer. This reduces scale differences between prompts. A group with identical rewards has zero relative signal.",
      "Multiply by the new-to-old probability ratio and apply a clipped surrogate as in L100. Group normalization changes the learning signal and does not by itself establish factual correctness.",
    ],
    trace: "advantages ← center and scale within each prompt → apply clipped policy objective",
    question: "Why is a batch-wide mean different?",
    explanation: "Hard prompts can have lower rewards across all their completions. Mixing prompts compares difficulty as well as quality within each group.",
  },
  128: {
    steps: [
      "If worker j averages nⱼ valid token gradients, multiply its average by nⱼ to recover its sum. Add sums and divide by total valid tokens.",
      "For means 2 and 8 based on 3 and 1 tokens, the correct combined mean is (6+8)/4=3.5. Averaging workers equally gives 5.",
      "For equal full batches, multiply examples per worker, worker count and accumulation steps to get examples per update. Masked token counts may still differ.",
    ],
    trace: "globalGradient ← sum(workerMean × validCount) / sum(validCount)",
    question: "Why can large batches still underweight long examples?",
    explanation: "Averaging per sequence gives each sequence equal influence regardless of token count. Choose deliberately between a token and a sequence objective.",
  },
  129: {
    steps: [
      "At forecast time t only observations available by t can be features. Shift a series so the two latest readings form one row and the following value is its target.",
      "This is linear regression with lagged features. Move the forecast origin forward to repeat evaluation, refitting only on data available at each origin.",
      "Compare average absolute error with a persistence baseline that predicts the last known value. For several steps ahead, avoid feeding actual future readings into recursive forecasts.",
    ],
    trace: "features ← [value at t, value at t−1] → predict value at t+1",
    question: "Why can a random row split look excellent?",
    explanation: "Neighboring windows share observations. Training can expose later periods or even targets to the model. Split by time and forecast horizon.",
  },
  130: {
    steps: [
      "For each person imagine outcomes Y(1) with treatment and Y(0) without it. Only one can be observed. The population effect averages their difference.",
      "With consistency, no interference and randomized assignment with both arms possible, each arm represents its corresponding potential outcome on average. Subtracting observed group means then estimates the effect without systematic assignment bias.",
      "For observational adjustment require comparable groups given measured pre-treatment factors and overlap. Compare outcomes within each such group, then average differences using the target population mix. Unmeasured causes can invalidate this.",
    ],
    trace: "effect ← sum(groupWeight × (treatedMean − controlMean) within each group)",
    question: "Can higher recovery among treated patients establish a benefit?",
    explanation: "If healthier patients chose treatment more often, the observed difference can reflect baseline health. State the assignment assumptions before drawing a causal conclusion.",
  },
  131: {
    steps: [
      "For the correct class y, write −ln(exp(zᵧ)/Σexp(z)) as ln Σexp(z)−zᵧ. Differentiating the log sum in zⱼ gives exp(zⱼ)/Σexp(z)=pⱼ. Subtract 1 only when j=y.",
      "For zⱼ=ΣᵢhᵢWᵢⱼ the weight slope is hᵢ times the score slope. The slope returning to hᵢ sums Wᵢⱼ times the score slopes over j. Use the original W.",
      "For h=[2,1], a zero head and true first class, score slopes are [−.5,.5]. The first weight slope is −1. A .2 step increases that weight to .2. The earlier hidden gradient is initially zero because W was zero.",
    ],
    trace: "scores ← h @ W → delta ← probabilities − oneHotTarget → dW ← outer(h,delta) → update W",
    question: "What should happen if the same constant is added to both logits?",
    explanation: "Probabilities, loss and score slopes stay unchanged. The two score slopes must sum to zero. Test these facts before trusting a training loop.",
  },
  132: {
    steps: [
      "Start with the decision the prediction will inform. Define what is available at decision time, what counts as success, and what errors cost.",
      "Fit parameters using training loss. Choose a system against a baseline on validation data. Evaluate the selected system on untouched cases representative of deployment.",
      "For actions, an observed average reward by action can be misleading when assignment is biased. Use justified intervention estimates or a controlled trial. Include compute, human review and failure costs in the decision.",
    ],
    trace: "define target and baseline → split → fit → validate → test → monitor and roll back if needed",
    question: "A model saves ₹3 per case but costs ₹2 to run and needs ₹20 review on one case in ten. Should it ship on savings alone?",
    explanation: "Average review costs ₹2. Net savings are 3−2−2=−₹1 per case. Compare alternatives, uncertainty and safety requirements before deploying.",
  },
};
