import { useState } from 'react';
import { answerMatches } from '../engine/IndependentCheck';
import { WorkedMath } from './Working';
import { MathText } from './MathText';
import type { Working } from '../../data/workings';

interface Challenge extends Working {
  prompt:string;
  answer:number;
  hint:string;
  lesson:number;
}

export const challenges:Challenge[] = [
  {
    title:'Keep the test row out of training',lesson:29,
    prompt:'Fit the mean and population standard deviation on $[3,9]$. What z-score should the held-out input 15 receive?',
    answer:3, hint:'Use just two rows to estimate the scale. How far is 15 from their centre?',
    rows:[['Centre','(3+9)/2=6'],['Spread','\\sqrt{(9+9)/2}=3'],['Scale the new row','(15-6)/3=3']],
    conclusion:'Changing a future input changes its z-score. It must leave the training mean and spread untouched.'
  },
  {
    title:'Make one prediction update',lesson:46,
    prompt:'Use the raw inputs $[1,3]$ and targets $[2,6]$. Start with $w=1$ and $b=0$. Take one gradient step on mean squared error at rate $0.05$. Update both settings. What is the new mean squared error?',
    answer:0.89,hint:'Find both slopes from the original errors. Then predict again with both new settings.',
    rows:[['Initial errors','[1-2,3-6]=[-1,-3]'],['Weight and bias slopes','[-1-9,-1-3]=[-10,-4]'],['New weight','1-0.05(-10)=1.5'],['New bias','0-0.05(-4)=0.2'],['New predictions','[1.7,4.7]'],['New loss','(0.09+1.69)/2=0.89']],
    conclusion:'The original loss was 5. The factor two from the square cancelled the division by two rows. A training improvement still needs testing on new examples.'
  },
  {
    title:'Count what a layer learns',lesson:53,
    prompt:'A batch of eight rows has four features per row. A dense layer has three neurons with one bias each. How many learned numbers are shared across the batch?',
    answer:15,hint:'How many weights and biases belong to just one neuron?',
    rows:[['Weight matrix','4\\times3=12'],['Bias vector','3'],['Total','12+3=15']],
    conclusion:'The output has 24 entries. Its size changes with the batch, while the parameter count stays fixed.'
  },
  {
    title:'Trace a gradient through ReLU',lesson:54,
    prompt:'A weight multiplies feature values $[2,5]$ on two rows. Scores before ReLU are $[-1,4]$. The loss slopes at the two outputs are $[3,2]$, already scaled. What slope reaches this weight?',
    answer:10,hint:'Which score stays below zero if the weight moves by a tiny amount?',
    rows:[['Apply the two local slopes','[3(0),2(1)]=[0,2]'],['Sum the contributions','2(0)+5(2)=10']],
    conclusion:'The first row has a large returning slope, but the inactive ReLU blocks it. The second row still trains the shared weight.'
  },
  {
    title:'Choose a decision threshold',lesson:70,
    prompt:'A false alarm costs 2 and a missed positive costs 8. Correct decisions cost zero. At what calibrated probability do the two actions tie? Give a decimal.',
    answer:0.2,hint:'A positive decision only costs money when the answer is negative.',
    rows:[['Match the expected costs','2(1-p)=8p'],['Collect terms','2=10p'],['Threshold','p=0.2']],
    conclusion:'Above this threshold a positive decision is cheaper on average. Choose model settings using validation. Keep the test set untouched until the procedure is fixed.'
  },
  {
    title:'Mask before averaging',lesson:83,
    prompt:'Three positions have values $[3,9,30]$. At the second position all raw scores tie. With causal attention including the current token, what is the output?',
    answer:6,hint:'The first two positions can be read. How much weight is left for each?',
    rows:[['After masking','[0,0,-\\infty]'],['Softmax shares','[1/2,1/2,0]'],['Weighted result','3/2+9/2=6']],
    conclusion:'We shifted both allowed scores to zero without changing their relative size. Changing the third value must leave this output unchanged.'
  },
  {
    title:'Score only the reply',lesson:105,
    prompt:'A prompt has tokens $[A,B,C]$ and the reply is $[D,E]$. The next-token losses in order are $[7,5,1,2]$. What is the reply-only mean?',
    answer:1.5,hint:'Write the target under each input. Which target first belongs to the answer?',
    rows:[['Targets','[B,C,D,E]'],['Loss mask','[0,0,1,1]'],['Average','(1+2)/2=1.5']],
    conclusion:'C is a prompt input used to predict D. Ignoring the loss for predicting C does not hide it from later positions.'
  },
  {
    title:'Update a language model score',lesson:131,
    prompt:'A single hidden feature equals 3. Two output weights start at zero. The first class is correct. With softmax log loss and rate 0.1, what is the new weight for the first class?',
    answer:0.15,hint:'Start from equal probabilities. The score slope is probability minus the target indicator.',
    rows:[['Score slope','0.5-1=-0.5'],['Weight slope','3(-0.5)=-1.5'],['New weight','0-0.1(-1.5)=0.15']],
    conclusion:'The positive update raises the correct score for this feature. A larger score gives that class a larger share of the probability.'
  },
  {
    title:'Locate a missing source',lesson:114,
    prompt:'Four documents contain relevant evidence. Two of them appear in the first three search results. What is recall at three as a decimal?',
    answer:0.5,hint:'Recall asks what share of all relevant material was found.',
    rows:[['Relevant documents retrieved','2'],['Relevant documents available','4'],['Recall','2/4=0.5']],
    conclusion:'Inspect the actual text passed to the model. If the crucial fact never arrived, investigate retrieval or truncation. If it arrived, check how the generated answer used it.'
  },
  {
    title:'Quantify uncertainty',lesson:118,
    prompt:'A model succeeds on 200 of 400 independent cases drawn from the same population. Estimate the standard error of its success rate as a decimal.',
    answer:0.025,hint:'Find the variance of a single binary outcome first. Divide by the number of cases before taking the square root.',
    rows:[['Observed rate','200/400=0.5'],['Estimated variance per case','0.5(1-0.5)=0.25'],['Standard error','\\sqrt{0.25/400}=0.025']],
    conclusion:'This measures the sampling uncertainty of the estimated rate. Repeated versions of the same question may make the independent-case estimate too optimistic.'
  }
];

export function FinalReview({openLesson}:{openLesson:(id:number)=>void}) {
  const [index,select]=useState(0);
  const [passed,record]=useState<number[]>([]);
  const [raw,write]=useState('');
  const [result,show]=useState<'start'|'retry'|'right'|'shown'>('start');
  const item=challenges[index];
  const solved=result==='right'||result==='shown';
  function visit(n:number) {
    select(n);
    write('');
    show('start');
  }
  return <div className="rounded-2xl border border-[#34526a] bg-[#0f1a29] p-4 sm:p-6 space-y-4">
    <p className="text-sm text-[#9ee5d2]" aria-live="polite">Problem {index+1} of {challenges.length} · {passed.length} solved this visit</p>
    <h2 className="font-semibold text-xl">{item.title}</h2>
    <p><MathText text={item.prompt}/></p>
    {!solved && <form className="flex flex-wrap gap-3" onSubmit={e=>{
      e.preventDefault();
      if (!answerMatches(raw,item.answer)) return show('retry');
      record(old=>old.includes(index)?old:[...old,index]);
      show('right');
    }}>
      <input className="min-w-0 flex-1 rounded-lg border border-[#415976] bg-[#0a111b] p-2" required aria-label="Your answer" placeholder="Number only"
        value={raw} onChange={e=>{write(e.target.value);show('start')}}/>
      <button className="rounded-lg bg-[#8ddac5] px-4 py-2 font-medium text-[#09251f]">Check answer</button>
    </form>}
    <div role="status">{result==='retry'?'Try again. '+item.hint:result==='right'?'Correct.':result==='shown'?'Worked solution · no pass recorded':''}</div>
    {solved && <WorkedMath item={item}/>}
    <div className="flex gap-4 text-[#add5ff] text-sm flex-wrap">
      <button onClick={()=>openLesson(item.lesson)}>Revisit lesson {item.lesson}</button>
      <button onClick={()=>solved?visit(index):show('shown')}>{solved?'Try again':'Show solution'}</button>
    </div>
    <div className="flex justify-between text-[#98ebd4]">
      <button disabled={!index} className="disabled:opacity-40" onClick={()=>visit(index-1)}>Previous problem</button>
      <button onClick={()=>visit((index+1)%challenges.length)}>{index===challenges.length-1?'Return to first':'Next problem'}</button>
    </div>
    {passed.length===challenges.length && <p>All ten solved. Now change one input in each problem and predict which quantities will stay fixed. Explain your reason before recalculating.</p>}
  </div>;
}
