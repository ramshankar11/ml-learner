import { ReviewLinks } from './ReviewLinks';

// Each excerpt continues from the previous one. Combined, they form a Python 3 program.
export const TRAINING_STEPS = [
  {
    title: 'Keep a future case out of training',
    code: `train = [(10, 3), (14, 7)]
test_x, test_y = 16, 9
rate = 0.25
w, b = 0.0, 0.0`,
    explain: 'Pairs contain order size and cost. The two training rows can change w and b. The future row is for evaluation only. Fix the learning rate and number of steps in advance for this demonstration.',
  },
  {
    title: 'Fit the scale once',
    code: `n = len(train)
mean = sum(x for x, y in train) / n
squares = [(x-mean)**2 for x, y in train]
scale = (sum(squares) / n)**0.5
if scale == 0:
    scale = 1.0
rows = [((x-mean)/scale, y) for x, y in train]`,
    explain: 'The mean of 10 and 14 is 12. Both squared gaps are 4, so the population spread is √4=2. Raising to 0.5 takes the square root. The transformed rows are (−1,3) and (1,7). The if block handles constant inputs. In Python == tests equality.',
  },
  {
    title: 'Predict, measure, differentiate and update twice',
    code: `for step in range(2):
    dw, db, loss = 0.0, 0.0, 0.0
    for z, y in rows:
        prediction = w*z + b
        error = prediction - y
        loss += error**2 / n
        dw += 2*error*z / n
        db += 2*error / n
    print(step, loss, dw, db)
    w -= rate * dw
    b -= rate * db`,
    explain: 'Indentation groups lines. The inner loop visits both rows before either parameter moves. The outer loop starts a fresh sum each time. Each print shows the step number, mean loss and the two slopes before updating.',
  },
  {
    title: 'Use the learned rule once on the future case',
    code: `z = (test_x - mean) / scale
forecast = w*z + b
baseline = sum(y for x, y in train) / n
print(forecast, abs(forecast-test_y))
print(baseline, abs(baseline-test_y))`,
    explain: 'Use the saved mean and spread. The test target enters only when measuring the absolute error with abs. The baseline always predicts the training mean cost. Predict both printed lines before continuing.',
  },
];

export function TrainingLoop({onOpen, expanded}: {onOpen: (id:number)=>void; expanded?:boolean}) {
  return <details open={expanded} className="rounded-xl border border-[#3a5165] bg-[#101e29] p-4 space-y-4 text-sm leading-relaxed text-[#d5e1ef]">
    <summary className="cursor-pointer font-semibold text-base text-[#a4dcff]">From paper to Python · one complete training loop</summary>
    <p>Try after Lesson 46. Write a table with columns for the step, prediction, error, loss, weight slope and bias slope. These four blocks form one Python program. Read them in order. No editor is required.</p>
    {TRAINING_STEPS.map(({title,code,explain},index)=><div key={title} className="space-y-2">
      <h4 className="font-semibold text-[#afe2cc]">{index+1}. {title}</h4>
      <pre className="bg-[#09131d] text-[13px] rounded-lg p-3 overflow-x-auto" tabIndex={0}><code>{code}</code></pre>
      <p>{explain}</p>
    </div>)}
    <details className="space-y-3">
      <summary className="cursor-pointer font-semibold text-[#a4dcff]">Compare every printed value</summary>
      <p><code>0 29.0 -4.0 -10.0</code> · Both predictions are zero. Errors are −3 and −7. Loss is (9+49)/2=29. The weight slope is 3−7=−4 and bias slope is −3−7=−10. The update gives w=1 and b=2.5.</p>
      <p><code>1 7.25 -2.0 -5.0</code> · Predictions are 1.5 and 3.5. Errors are −1.5 and −3.5. The mean of 2.25 and 12.25 is 7.25. Slopes are 1.5−3.5=−2 and −1.5−3.5=−5. Now w=1.5 and b=3.75.</p>
      <p><code>6.75 2.25</code> · New z=(16−12)/2=2. Forecast=1.5×2+3.75=6.75. The target is 9, so the absolute miss is 2.25.</p>
      <p><code>5.0 4.0</code> · Training targets average 5. The baseline misses by 4. The learned rule wins on this one case. One example gives little evidence about future performance.</p>
    </details>
    <p className="text-[#ffdda5]">Without notes, change the future input to 18. Which lines should change? What if you move the two update lines into the inner loop?</p>
    <details className="space-y-2">
      <summary className="cursor-pointer font-semibold text-[#a4dcff]">Check your explanation</summary>
      <p>Only the forecast line changes if the target stays 9. The new z is 3, prediction 8.25 and absolute miss .75. The training trace must be identical. If it changes, look for leaked test data.</p>
      <p>Moving the updates inside the inner loop changes the model after one row. The second row would then use different weights, and the running sums would also count the first gradient twice. For a per-row optimizer, recompute the gradient for that row alone and choose a suitable learning rate.</p>
    </details>
    {!expanded && <ReviewLinks ids={[2,22,26,29,41,42,46,47,54,131]} onOpenLesson={onOpen}/>}
  </details>;
}
