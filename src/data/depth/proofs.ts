// Extra arguments for results that require more tools than the main example.
// A later dependency is a suggested return point, never a forward prerequisite.
export interface Argument {
  title: string;
  revisit?: number;
  steps: string[];
}

export const ARGUMENTS: Record<number, Argument> = {
  3: {
    title: 'Why do compounding and the exponential series agree?',
    revisit: 21,
    steps: [
      'Multiply n copies of (1+1/n). To get a term containing k small fractions, choose k of the n copies. There are n(n−1)…(n−k+1)/k! choices because rearranging the same k picks does not change the term.',
      'Multiply by 1/nᵏ. The contribution becomes (1−0/n)(1−1/n)…(1−(k−1)/n)/k!. For fixed k the factors approach 1, leaving 1/k!.',
      'Each contribution is between zero and 1/k!. Beyond k=K the sum is bounded by 2/(K+1)! for K≥1, since each next term is at most half the preceding one. Make this tail tiny first, then take n large for the finite remaining terms.',
      'The limit is therefore 1+1+1/2!+1/3!+… . The same expansion with x/n yields the exponential series, with absolute tail bounded by twice the first omitted absolute term once K exceeds 2 times the magnitude of x.',
    ],
  },
  19: {
    title: 'Why can a symmetric matrix use perpendicular axes?',
    revisit: 49,
    steps: [
      'Take a real symmetric matrix C. The continuous quantity vᵀCv reaches a maximum on the unit sphere because the sphere is closed and bounded in finite dimensions. Call a maximizing direction u.',
      'For any unit vector w perpendicular to u, a path cos(t)u+sin(t)w stays on the sphere. At t=0 the slope of the quadratic along this path must vanish. The product rule gives wᵀCu+uᵀCw=2wᵀCu=0.',
      'Cu therefore has no component perpendicular to u, so Cu=λu. Symmetry gives uᵀCw=(Cu)ᵀw=0, meaning C keeps the remaining perpendicular space inside itself.',
      'Repeat on that smaller space until no dimensions remain. The selected unit vectors are perpendicular eigenvectors forming a basis. This argument is used for covariance matrices in PCA and AᵀA in SVD.',
    ],
  },
  21: {
    title: 'Where do the two trigonometric limits come from?',
    steps: [
      'For 0<h<π/2 on the unit circle, the inner triangle, circular sector and outer tangent triangle have areas sin(h)/2, h/2 and tan(h)/2. The sector area uses radians. The triangles fit inside and outside it respectively.',
      'Their areas give sin h ≤ h ≤ sin h / cos h. Divide through to trap sin h / h between cos h and 1. Both bounds tend to 1. The ratio is unchanged when h is negated.',
      'Use 1−cos h=sin²h/(1+cos h). Divide by h. This is (sin h/h) times sin h/(1+cos h), which tends to zero. These are the two limits needed for the sine and cosine derivatives.',
    ],
  },
  30: {
    title: 'Why do averages approach a bell curve?',
    revisit: 39,
    steps: [
      'This proof sketch uses two Fourier results stated below. Start with independent, identically distributed draws with finite positive variance. Center and scale each draw to obtain Y with mean 0 and variance 1. The standardized sum is Z=(Y₁+…+Yₙ)/√n.',
      'A characteristic function records the average rotating arrow φ(t)=E[cos(tY)]+i E[sin(tY)], with i²=−1. It encodes the distribution. Multiplying two unit arrows adds their angles. Independence lets averages of products factor, so the function for Z is φ(t/√n) raised to n.',
      'A second-order expansion gives φ(u)=1−u²/2 plus a remainder negligible relative to u². The linear term vanishes because the mean is zero. The quadratic coefficient uses E[Y²]=1. Finite second moment justifies the expansion of this expectation.',
      'For fixed t we now have (1−t²/(2n) plus a remainder negligible relative to 1/n) raised to n. The compounding limit gives exp(−t²/2).',
      'This is the characteristic function of a standard normal. The continuity theorem for characteristic functions converts that convergence into convergence in distribution. Those last two Fourier results are used here without proof. This is a limiting claim, with no universal sample size at which the approximation becomes exact.',
    ],
  },
  36: {
    title: 'Why can a fixed model generalize beyond a test sample?',
    revisit: 41,
    steps: [
      'For an independent test loss X between 0 and 1, define F(t)=ln E[exp(tX)]. Its first derivative is the mean under weights proportional to exp(tX). Differentiating again gives the variance under those weights.',
      'Any variable on [0,1] with mean m has variance at most m−m²≤1/4 since X²≤X. Thus F(0)=0, F′(0)=E[X] and F″≤1/4 give F(t)≤t E[X]+t²/8 by integrating twice for positive t.',
      'For n independent identically distributed losses, multiply the centered exponential expectations. The expectation of exp(t times their centered sum) is at most exp(nt²/8). On a mean error of at least ε this variable is at least exp(tnε).',
      'Its expectation must cover at least that level times the event probability. Divide to bound the probability by exp(nt²/8−tnε). Set t=4ε to get exp(−2nε²). Apply the same argument to 1−X and add the two tail bounds.',
    ],
  },
  49: {
    title: 'Population or sample covariance in PCA?',
    steps: [
      'Center each column with its training mean. The covariance table contains a dot product for each pair of columns, divided by the chosen count.',
      'Changing the denominator from n to n−1 for n>1 multiplies the whole table by n/(n−1). If Cv=λv then (aC)v=(aλ)v. The eigenvalues change scale while the directions and explained fractions stay the same.',
      'Using different denominators for different entries would break this reasoning. Keep the convention consistent and use the same centering at inference.',
    ],
  },
  68: {
    title: 'Why does the Gaussian kernel correspond to dot products?',
    steps: [
      'Expand the squared gap as ‖x‖²+‖y‖²−2x·y. For γ>0 the kernel factors into exp(−γ‖x‖²), exp(−γ‖y‖²) and exp(2γ x·y).',
      'Expand the third factor as a series. Its kth term is (2γ)ᵏ/k! times (x·y)ᵏ. For k=2 the dot product of all ordered coordinate products xᵢxⱼ with yᵢyⱼ is precisely (x·y)². The same multiplication works for k factors.',
      'For each degree scale those features by the square root of its coefficient and by the input’s own first factor. Concatenating all degrees gives the kernel as a dot product. Its squared feature length is K(x,x)=1. Computing the kernel avoids constructing this infinite list.',
    ],
  },
  82: {
    title: 'Trace a gradient back through attention',
    revisit: 131,
    steps: [
      'For one query write its output o=Σaⱼvⱼ and incoming vector slope g. Each value receives aⱼg. Each attention weight has slope bⱼ=g·vⱼ.',
      'Use the softmax derivatives from L40. The slope at score j is aⱼ(bⱼ−Σaᵢbᵢ). With weights [.5,.5], scalar values [2,4] and g=1, the average b is 3. The two score slopes are −.5 and .5.',
      'Each score is a scaled dot product. The query receives the sum of score slopes times their keys divided by √d. Key j receives its score slope times the query divided by √d. Add contributions when several queries use the same key or value.',
    ],
  },
  93: {
    title: 'How does one reverse step use the noise estimate?',
    steps: [
      'Write a for the previous cumulative retention and b for the current single-step retention, each between 0 and 1. Given clean x₀, the previous noisy scalar u is normal with mean √a x₀ and variance 1−a. The observed next scalar x given u has mean √b u and variance 1−b.',
      'Bayes says the conditional density for u is proportional to the product of these two bell curves. Take minus twice the log and ignore terms constant in u. The result is (u−√a x₀)²/(1−a)+(x−√b u)²/(1−b).',
      'Collect terms Au²−2Bu. Here A=1/(1−a)+b/(1−b), and B=√a x₀/(1−a)+√b x/(1−b). Completing the square gives A(u−B/A)² plus a constant. The posterior mean is B/A and its variance is 1/A.',
      'At generation x₀ is unknown. A common discrete sampler substitutes the predicted clean value in that mean and adds fresh normal noise using a chosen reverse variance. At the clean endpoint take the limiting mean without adding noise. This fitted transition approximates reversal.',
    ],
  },
  131: {
    title: 'Check a computed gradient without trusting the implementation',
    steps: [
      'Freeze the input, target, randomness and all weights except one. Evaluate the same loss at w+h and w−h. Subtract and divide by 2h. Taylor expansion cancels the even terms, leaving the true derivative plus an error of order h² when the third derivative is bounded.',
      'For the first head weight in the example, take h=.01. Only the correct logit moves by ±.02. The two losses are ln(1+exp(−.02)) and ln(1+exp(.02)). Their difference is −.02, so the numerical slope is −1.',
      'Compare with the backward pass before updating. Try a range of h values. A nondifferentiable activation boundary, changing dropout mask or tiny rounded step can make this check misleading.',
    ],
  },
};
