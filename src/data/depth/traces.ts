// Python is displayed as text. Only the numeric key is used by the web app.
export interface Trace {
  lesson: number;
  task: string;
  python: string;
  answer: number;
  reason: string;
}

export const TRACE_VARIANTS = 5;

export function phaseTrace(phase: number, variant: number): Trace {
  if (!Number.isInteger(variant) || variant < 0 || variant >= TRACE_VARIANTS) {
    throw new RangeError('Unknown exercise variant');
  }
  const n = variant + 2;
  function make(lesson: number, task: string, lines: string[], answer: number, reason: string) {
    return {lesson, task, python: lines.join('\n'), answer, reason};
  }
  switch (phase) {
    case 1:
      return make(2, 'Evaluate a straight line at the given input.', [
        'w = 12', 'b = 7', 'x = '+n, 'prediction = w * x + b', 'print(prediction)',
      ], 12*n+7, 'The product is '+12*n+'. Add the intercept once to get '+(12*n+7)+'.');
    case 2:
      return make(10, 'Combine the two features into one score.', [
        'x = [3, '+n+']', 'w = [4, -2]', 'score = x[0]*w[0] + x[1]*w[1]', 'print(score)',
      ], 12-2*n, 'The first pair contributes 12. The negative second weight subtracts '+2*n+'.');
    case 3:
      return make(17, 'Undo the second row of a triangular linear system.', [
        'y1 = '+n, 'y2 = 15', 'x1 = y1', 'x2 = (y2 - x1) / 2', 'print(x2)',
      ], (15-n)/2, 'The forward equations were y1=x1 and y2=x1+2*x2. Remove the known first contribution, then divide the remaining '+(15-n)+' by 2.');
    case 4:
      return make(22, 'Follow both factors of the chain rule for loss = u².', [
        'x = '+n, 'u = 3*x - 2', 'du_dx = 3', 'dL_du = 2*u', 'print(dL_du * du_dx)',
      ], 6*(3*n-2), 'The inner result is '+(3*n-2)+'. The outer slope is '+2*(3*n-2)+'. Multiply by 3 to measure change with respect to x.');
    case 5:
      return make(29, 'Calculate sample variance after estimating the mean.', [
        'x = [10, 10+'+n+', 10-'+n+']', 'mean = sum(x) / len(x)', 'gaps = [(v-mean)**2 for v in x]', 'print(sum(gaps) / (len(x)-1))',
      ], n*n, 'The mean stays 10. The two nonzero gaps each contribute '+n*n+'. Divide their sum by 2 for the sample correction.');
    case 6:
      return make(40, 'Read the relative probability of the second class.', [
        'from math import exp, log', 'scores = [0, log('+n+')]','mass = [exp(s) for s in scores]', 'print(mass[1] / sum(mass))',
      ], n/(n+1), 'Exponentiation undoes the log. The masses are 1 and '+n+'. Divide the second by '+(n+1)+'.');
    case 7:
      return make(42, 'Update a weight once using squared loss on one example.', [
        'w = 1', 'x = '+n, 'target = 8', 'error = w*x - target', 'gradient = 2*error*x', 'w = w - 0.05*gradient', 'print(w)',
      ], 1-.1*n*(n-8), 'The signed error is '+(n-8)+' and the gradient is '+2*n*(n-8)+'. Subtracting a negative step makes the weight larger.');
    case 8:
      return make(54, 'Add contributions to the gradient of a shared weight.', [
        'inputs = [2, '+n+']', 'slopes = [3, -1]', 'dw = 0', 'for x, g in zip(inputs, slopes):', '    dw = dw + x*g', 'print(dw)',
      ], 6-n, 'The loop pairs the two lists. The first example contributes 6. The second adds −'+n+'. Both used the same weight.');
    case 9:
      return make(62, 'Undo the initial shrinkage of an Adam moving average.', [
        'beta = 0.5', 'm = 0', 'for g in [3, '+n+']:', '    m = beta*m + (1-beta)*g', 'print(m / (1-beta**2))',
      ], (3+2*n)/3, 'After the first step m=1.5. After the second m=' + (.75+.5*n) + '. The two observations have total weight .75.');
    case 10:
      return make(67, 'Add one boosting correction to an existing prediction.', [
        'prediction = '+n, 'target = 10', 'correction = target - prediction', 'prediction += 0.25 * correction', 'print(prediction)',
      ], n+.25*(10-n), 'The tree fits a residual of '+(10-n)+' in this example. Only a quarter of that correction is added.');
    case 11:
      return make(71, 'Take a difference filter across neighboring pixels, then pool.', [
        'pixels = [1, '+n+', 8]', 'edges = []', 'for i in range(2):', '    gap = pixels[i+1] - pixels[i]', '    edges.append(max(0, gap))', 'print(max(edges))',
      ], Math.max(n-1,8-n), 'The two valid windows give '+(n-1)+' and '+(8-n)+'. Both pass ReLU. Max pooling keeps the larger.');
    case 12:
      return make(82, 'Read one attention output from two allowed positions.', [
        'from math import exp', 'scores = [1, 1]', 'values = [1, '+n+']', 'mass = [exp(s) for s in scores]', 'total = sum(mass)', 'a, b = [v/total for v in mass]', 'print(a*values[0] + b*values[1])',
      ], (1+n)/2, 'The scores tie, so each position gets half of the weight. Average the values, not the raw scores.');
    case 13:
      return make(93, 'Recover a clean estimate from a noisy input.', [
        'noisy = '+n, 'predicted_noise = -1', 'signal = noisy - 0.6*predicted_noise', 'print(signal / 0.8)',
      ], (n+.6)/.8, 'Subtracting the estimated negative noise adds .6. Divide by the original signal coefficient to undo the shrinkage.');
    case 14:
      return make(98, 'Update the value of an action at a nonterminal step.', [
        'q = 1', 'future = [1, '+n+']', 'target = 2 + 0.5*max(future)', 'q += 0.5*(target - q)', 'print(q)',
      ], 1.5+.25*n, 'Discount the best future value to get a target of '+(2+n/2)+'. Move halfway from 1 to this target.');
    case 15:
      return make(105, 'Average only the losses belonging to response tokens.', [
        'losses = [8, 7, 1, '+n+']', 'mask = [0, 0, 1, 1]', 'kept = 0', 'for v, m in zip(losses, mask):', '    kept += v*m', 'print(kept / sum(mask))',
      ], (1+n)/2, 'The first two zero mask entries remove the prompt losses. The remaining sum is '+(1+n)+' over two positions.');
    case 16:
      return make(114, 'Measure retrieval recall with one relevant result in the first two.', [
        'relevant = set(range('+n+'))', 'ranked = [9, 1, 0]', 'top = set(ranked[:2])', 'hits = top & relevant', 'print(len(hits) / len(relevant))',
      ], 1/n, 'Relevant IDs run from 0 to '+(n-1)+'. Of the first two results, only ID 1 is relevant. The denominator counts all relevant IDs.');
    case 17:
      return make(128, 'Combine gradients from unequal worker batches.', [
        'counts = [1, '+n+']', 'means = [8, 2]', 'total = 0', 'for c, g in zip(counts, means):', '    total += c*g', 'print(total / sum(counts))',
      ], (8+2*n)/(1+n), 'The workers contributed 8 and '+2*n+' in total. Divide by '+(1+n)+' valid tokens.');
    case 18:
      return make(131, 'Update the correct output weight of a two-class model with tied scores.', [
        'hidden = '+n, 'weights = [0.0, 0.0]', 'p = [0.5, 0.5]', 'target = [1, 0]', 'delta = p[0] - target[0]', 'weights[0] -= 0.2*hidden*delta', 'print(weights[0])',
      ], n*.1, 'The first score gradient is −.5. Multiply by the hidden input to get '+(-.5*n)+'. Subtracting .2 times this gradient increases the correct score weight.');
    default: throw new RangeError('Unknown phase');
  }
}
