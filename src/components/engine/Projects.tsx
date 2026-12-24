import { getLessonById } from '../../data/curriculum';

export const PROJECTS: [string, number[], string, string[], string, string][] = [
  ['Predict a house price', [29,41,42,46],
    'Training sizes have mean 100 and standard deviation 20 m². A house of size 120 sold for 8 price units. Predict with w=2 and b=4 on standardized size. Compute squared loss and update both knobs at rate .1.',
    ['Standardize using training data. (120−100)/20=1. Prediction=2×1+4=6. Error=6−8=−2. Squared loss=4.',
     'Weight slope=2×(−2)×1=−4. Bias slope=2×(−2)=−4. Subtract .1 times each, giving w=2.4 and b=4.4.',
     'New prediction=6.8. Loss=1.44. Compare against a mean-price baseline on unseen homes before concluding that the model generalizes.'],
    'Why must the test houses stay out of the scaling calculation?',
    'Including test homes lets their sizes influence the transformation used in training. Fit the mean and spread once on training homes, then reuse them for every new home.'],
  ['Classify spam', [34,38,43,48],
    'A spam example has x=2, label 1, w=b=0. Compute sigmoid probability, loss and a step at .2. Classify again at thresholds .5 and .8.',
    ['Score=0. Sigmoid gives .5. Loss=−ln(.5)=.693. Gradients are (.5−1)×2=−1 and .5−1=−.5.',
     'New w=.2 and b=.1. Score=.5 and probability≈.622. It clears .5 but fails .8.',
     'On held-out mail compare false alarms and missed spam at each threshold. Inspect important mail lost to filtering.'],
    'How would the cost of losing genuine mail affect your threshold?',
    'If losing genuine mail is expensive, try a higher threshold and check the trade-off on validation mail. Here .8 would also miss this spam message.'],
  ['Group customers', [9,29,50,69],
    'Weekly order counts are [1,3,8,12]. Use starting centers 1 and 8. Assign, update and compare total squared distance before and after.',
    ['Nearest-center groups are [1,3] and [8,12]. Original cost=0+4+0+16=20.',
     'New means are 2 and 10. Cost=1+1+4+4=10. Assign again. The groups stay the same.',
     'Changing the starting centers may change the result. With a second feature such as spend, check whether units dominate the distances.'],
    'What would a customer with 6 orders tell you about ties?',
    'With centers 2 and 10, both distances are 4. A stated tie rule, such as choosing the first center, makes assignments repeatable.'],
  ['Train a tiny neural network', [22,51,54,55],
    'Use x=2, h=ReLU(ax), prediction=bh, target 3 and a=1, b=2. Compute both squared-loss gradients using the old weights, then take a .05 step.',
    ['h=2. Prediction=4. Loss=1. Its prediction slope is 2. Gradient for b is 2×2=4.',
     'The returning slope for h is 2×2=4. ReLU has slope 1 here. Gradient for a is 4×1×2=8.',
     'New a=.6, b=1.8, prediction=2.16 and loss=.7056. The step crossed the target yet lowered the loss.'],
    'What happens to both gradients if a starts below zero?',
    'With positive x and negative a, ReLU outputs zero and has zero slope. The gradient for b contains h=0 and the gradient for a contains that zero slope. Neither weight moves on this example.'],
  ['Classify a tiny image', [51,71,72],
    'Use image rows [1,2,4], [2,1,0], [0,1,3]. A 2×2 filter subtracts bottom right from top left, stride 1. Apply ReLU, max pool and classify positive if the maximum is at least 2.',
    ['The four patch differences are 1−1, 2−0, 2−1 and 1−3. Output rows are [0,2] and [1,−2].',
     'ReLU gives [0,2] and [1,0]. Max pooling gives 2, so the threshold is met.',
     'Check a blank image and a shifted pattern. This toy filter was supplied by hand. A trained filter needs examples and an objective.'],
    'What location information was lost when you kept one maximum?',
    'The single maximum tells us the strength of the strongest match. It loses which patch produced it and how many other patches matched.'],
  ['From two tokens to the next word', [52,79,81,82,83,103,131],
    'Split “we run” into two tokens. Look up scalar embeddings [0,1]. For the last token use identity query, key and value projections, no position change, key width 1. With output weights [1,0], predict the next token from two choices. The first is correct. Use a single attention head without other blocks.',
    ['The last query is 1, keys [0,1], values [0,1]. It may read both positions. Scores [0,1] give weights [1/(1+e),e/(1+e)]≈[.269,.731].',
     'Hidden value=.269×0+.731×1=.731. Logits=[.731,0]. First probability≈.675. Loss=−ln(.675)≈.393.',
     'Output gradients ≈.731×[−.325,.325]=[−.238,.238]. At rate .1, update the head to [1.0238,−.0238]. Test other prefixes before trusting it.'],
    'Which numbers are learned weights and which ones would change for a new sentence?',
    'The embedding table, projections and output weights are model parameters held fixed for a new sentence. The selected embeddings, attention weights and scores depend on the tokens. Only the output weights were updated here.'],
  ['Choose a delayed reward', [96,97,98,102],
    'Stop now for 3 points or wait for 1 now and 4 next step. Use discount .75. For wait, old Q=2 and learning rate .5. Compute the target and update.',
    ['Stop is worth 3. Waiting is worth 1+.75×4=4. The sample favors waiting.',
     'The error is 4−2=2. New Q=2+.5×2=3. A single update has not yet reached the target.',
     'At discount .25 waiting is worth 2. Compare complete trajectories under both policies, including failures.'],
    'At which discount are the two choices tied?',
    'Set 1 + 4 × discount = 3. Subtract 1 and divide by 4 to get .5.'],
  ['Answer a question with evidence', [11,114,115,118],
    'Query [1,0] has candidate passages A=[1,0], B=[1,1], C=[0,1]. A and C contain required facts. Retrieve two in cosine order. Can you safely assert both facts?',
    ['Scores are 1, about .707 and 0. The top two are A and B, so recall is 1/2.',
     'Only A supports a required fact. Cite A for that part. Search again for the missing fact or say it is unverified.',
     'Evaluate retrieval coverage separately from whether each generated claim follows from a returned source.'],
    'How would you distinguish a missed passage from an unsupported answer?',
    'Check for the needed evidence in the retrieved passages first. If it was absent but available in the collection, retrieval missed it. If the answer makes an unsupported claim, that is a separate generation failure. Both can happen together.'],
  ['Adapt a frozen matrix', [17,58,106],
    'Use frozen 2×2 identity W. Update it by column [1,2] times row [1,−1] with scale 1. Apply the adapted matrix to input row [2,1]. Then compare rank-2 adapter size with a 100×50 matrix.',
    ['The update has rows [1,−1] and [2,−2]. The second row is twice the first, so its rank is 1.',
     'Adding the identity gives rows [2,−1] and [2,−1]. Multiplying the input gives [6,−3]. Here the final matrix also happens to have rank 1.',
     'The larger adapter needs 2×(100+50)=300 entries versus 5,000 for the full matrix. The frozen base still occupies storage.'],
    'Why does the tiny 2×2 example itself save no parameter count?',
    'The column and row each have two trainable entries. Their total of four equals the full matrix size. A rank constraint alone does not guarantee savings at small sizes.'],
  ['Add noise and recover a signal', [30,92,93],
    'A clean value 3 retains fraction .64 of signal variance. Draw noise −1. Compute the noisy value. Predict noise −.5, then estimate the clean input and noise loss.',
    ['Signal coefficient √.64=.8. Noise coefficient √.36=.6. The noisy input is .8×3−.6=1.8.',
     'Estimated clean value=(1.8−.6×(−.5))/.8=2.625. Noise loss=(−1+.5)²=.25.',
     'With perfect noise prediction the estimate becomes 3. Generation repeats denoising steps from random noise without access to a known clean target.'],
    'Why does a small signal coefficient amplify noise prediction errors?',
    'An error in predicted noise is multiplied by the noise coefficient and divided by the signal coefficient. With .6 and .8, an error of +.5 shifts the clean estimate by −.375. A smaller divisor magnifies that shift.'],
];

export function Projects({onOpenLesson}: {onOpenLesson:(id:number)=>void}) {
  return <details className="rounded-xl bg-[#111724] border border-[#243249] p-4 space-y-3">
    <summary className="text-[#9dd5ff] cursor-pointer font-semibold">Before coding · {PROJECTS.length} paper projects</summary>
    <p className="text-sm text-[#bfccdf]">Solve each case before opening the walkthrough. Compare intermediate values, explain your assumptions, then answer the last question aloud. These are self-assessed.</p>
    {PROJECTS.map(([title,ids,task,steps,question,explanation])=><details className="border-t border-[#27384e] py-3 text-sm space-y-3 leading-relaxed" key={title}>
      <summary className="cursor-pointer text-base font-medium text-white">{title}</summary>
      <p>{task}</p>
      <details><summary className="cursor-pointer text-[#72dfbe]">Compare your steps</summary>
        <ol className="list-decimal pl-5 space-y-2 mt-2">{steps.map(step=><li key={step}>{step}</li>)}</ol></details>
      <p className="text-[#fbd48e]">{question}</p>
      <details><summary className="cursor-pointer text-[#72dfbe]">Check your reasoning</summary>
        <p className="mt-2">{explanation}</p>
      </details>
      <div className="flex gap-3 flex-wrap">{ids.map(id=><button key={id} type="button" onClick={()=>onOpenLesson(id)} className="text-[#98ccff]">L{id} · {getLessonById(id)?.shortTitle}</button>)}</div>
    </details>)}
  </details>
}
