import { useState } from 'react';
import { MathRefreshers } from './MathRefreshers';

const pages = [
  ['What can a machine learn?',
    'Artificial intelligence (AI) includes programs that make decisions, recognize patterns or generate content. Some follow rules written by people. In machine learning (ML), examples help select a rule. Deep learning uses many connected layers of simple calculations to learn useful representations.',
    'Imagine a shop. One item costs ₹45 delivered, two cost ₹80. Can you predict a bill for three? First try without a formula.',
    'If the shop charges the same rate for each extra item, one more adds ₹35. Three would cost ₹115. We assumed the pattern continues. A bulk discount could break it.'],
  ['What are we trying to predict?',
    'Each order is an example, or row. A collection of rows is a dataset. A feature is information available at prediction time, such as item count. The target or label is the answer we want, here the final bill. A model is a rule that maps features to predictions.',
    'Which is the feature for a two-item order, 2 or 80? Would using the final receipt as an input be fair?',
    '2 is the feature. ₹80 is the target. The final receipt would give away the answer before prediction. This is called leakage.'],
  ['Which knobs change?',
    'Try ₹30 per item plus ₹10 delivery. For two items, the prediction is 2 × 30 + 10 = ₹70. The rate and delivery charge are parameters, numbers the model can adjust. The quantity comes from the customer. It stays fixed for this example.',
    'Changing delivery to ₹20 also predicts ₹80. Why is one bill insufficient to learn both knobs?',
    '₹30 × 2 + ₹20 and ₹35 × 2 + ₹10 both give ₹80. Only the second rule also predicts ₹45 for one item. More examples can separate rules that look identical on one row.'],
  ['How do we choose a better rule?',
    'Subtract actual from predicted to get a signed error. ₹70 − ₹80 = −₹10, meaning the estimate is low. One loss is the square of that error. (−10) × (−10) = 100. Squaring keeps positive and negative mistakes from cancelling.',
    'For the same bill, which guess has a smaller squared loss, ₹76 or ₹85?',
    '₹76 misses by −4, giving 16. ₹85 misses by +5, giving 25. The first has smaller loss. Optimization searches for parameter settings that lower a chosen objective across training examples.'],
  ['Training, testing and using a model',
    'Training adjusts parameters. A hyperparameter is a setting of the learning procedure, such as how large a step to try. Validation examples help select these settings. A separate test set estimates performance on unseen cases. Applying the learned rule to a new order is inference.',
    'At ₹35 per item plus ₹10, what happens on a new four-item order with a ₹20 discount?',
    'The model predicts ₹150 but the bill is ₹130. Fitting two earlier bills did not guarantee generalization, the ability to work on new examples. A discount feature might help if it is available in advance.'],
  ['Where the knob picture stops',
    'Predict a bill from labeled orders and you have supervised learning. Group similar orders without labels and you have unsupervised learning. Hide part of a message and learn to predict it for self-supervised learning. Learn actions from rewards over time for reinforcement learning.',
    'Could you guess a bill without fitting any price formula?',
    'Yes. Store old orders and average the bills of similar ones. This is a nearest-neighbor approach. It relies on examples and a similarity rule. Adjustable weights are one family of learning methods.'],
  ['Read the symbols slowly',
    'A letter stands for a value. When x = 2, 3x means 3 × 2. Parentheses group work. 3(x + 1) = 9, while 3x + 1 = 7. An equals sign says both sides have the same value. A fraction is division. A square multiplies a number by itself. A square root reverses that for nonnegative numbers.',
    'A point (2, 80) means go 2 across on the horizontal input axis and 80 up on the vertical output axis. What change connects (1, 45) to this point?',
    'Move 1 to the right and 35 up. We call the vertical change divided by the horizontal change the slope. In the next lessons you will name the rule and calculate that slope.'],
];

export function BeforeYouStart({expanded = false}: {expanded?:boolean}) {
  const [step,setStep] = useState(0);
  const [open,setOpen] = useState(expanded);
  const [title,idea,prompt,answer] = pages[step];
  const [reveal,setReveal] = useState(false);
  function move(index:number) { setStep(index); setReveal(false); }
  return <section className="bg-[#101c26] border border-[#26475a] rounded-xl p-4 text-[15px] leading-relaxed text-[#cfdeeb]">
    <button type="button" aria-expanded={open} className="flex justify-between w-full gap-3 items-center text-left font-semibold text-[#9ad9fc]" onClick={()=>setOpen(!open)}>
      Phase 0 · Before your first formula <span aria-hidden="true">{open?'−':'+'}</span>
    </button>
    {open && <div className="space-y-3 mt-3">
      <h2 className="font-display text-xl text-white">{title}</h2>
      <p>{idea}</p><p className="text-[#f9d69b]">{prompt}</p>
      {reveal ? <p className="border-l-2 border-[#67d7b5] pl-3">{answer}</p> :
      <button type="button" onClick={()=>setReveal(true)} className="text-sm text-[#92caff]">Show the reasoning</button>}
      <div className="flex gap-2 items-center justify-between text-sm">
        <button type="button" disabled={step===0} className="text-[#92caff] disabled:opacity-40" onClick={()=>move(step-1)}>Previous</button>
        <span>{step+1} of {pages.length}</span>
        <button type="button" className="rounded-md bg-[#a4dafb] text-[#102433] px-3 py-1.5 font-semibold"
          onClick={()=>step+1<pages.length?move(step+1):setOpen(false)}>{step+1<pages.length?'Next idea':'Finish introduction'}</button>
      </div>
      <MathRefreshers />
    </div>}
  </section>;
}
