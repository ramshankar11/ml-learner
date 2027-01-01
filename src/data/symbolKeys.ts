export const keys: Record<string, [string,string][]> = {
  'intro-3': [['x','input'],['2x','twice the input'],['y','output']],
  'intro-4': [['w','weight'],['b','bias'],['\\hat y','prediction']],
  'lesson-1': [['x','input'],['f','first rule'],['g','second rule']],
  'lesson-2': [['w','slope'],['b','intercept']],
  'lesson-5': [['i','position'],['x_i','value there'],['\\sum','add the terms']],
  'lesson-20': [['x','start'],['h','small step'],["f'","slope"]],
  'lesson-22': [['x','input'],['u','intermediate value'],['y','output']],
  'lesson-25': [['w','weight'],['b','bias'],['y','target'],['L','loss']],
  'lesson-29': [['\\bar x','mean'],['n','sample size'],['s^2','sample variance']],
  'lesson-30': [['r','radius'],['h','ring width'],['\\pi','about 3.14159']],
  'lesson-32': [['P','probability'],['P(A\\mid B)','chance of A given B']],
  'lesson-40': [['s','logit'],['S','sum of exponentials'],['p','probability']],
  'lesson-41': [['\\mu','training mean'],['\\sigma','training spread'],['z','scaled value']],
  'lesson-42': [['z','scaled input'],['e','signed error'],['L','loss']],
  'lesson-45': [['w','weight'],['\\lambda','penalty strength']],
  'lesson-46': [['g_w','weight slope'],['g_b','bias slope']],
  'lesson-53': [['X','batch'],['W','weight matrix']],
  'lesson-54': [['X','input rows'],['G','returning slopes'],['T','transpose']],
  'lesson-60': [['\\epsilon','small positive constant']],
  'lesson-81': [['q','what to look for'],['k','what to match against']],
  'lesson-90': [['x','observation'],['z','hidden code'],['q','encoder distribution'],['\\mathbb E_q','average under q']],
  'lesson-92': [['\\beta','power replaced'],['a','power retained overall']],
  'lesson-96': [['\\gamma','discount per step']],
  'lesson-99': [['A','advantage'],['p','action probability']],
  'lesson-100': [['r','probability ratio'],['A','advantage']],
  'lesson-119': [['N','weights'],['D','training tokens']],
  'lesson-131': [['h','hidden feature'],['p','predicted shares'],['y','target indicator'],["W'","updated weights"]],
};

// Only attach meanings to the example where the symbol is defined.
// A letter like "p" might stand for an unrelated quantity in the next part.
export const shotKeys:typeof keys={
  knob0:keys['intro-4'],
  spread9:[['x','reading'],['\\mu','mean'],['\\sigma','standard deviation'],['z','steps from mean']],
  spread11:[['N','number of values'],['x_i','one value'],['\\sigma^2','variance']],
  cases3:[['P','probability'],['\\mid','given']],
  cases4:[['A','positive'],['B','flagged'],['A\\cap B','both events']],
  cases7:[['P(B)','all flags'],['P(A\\mid B)','positive among flags']],
  cases8:[['A^c','outside A'],['P(B)','marginal probability of a flag']],
  att0:[['q','query'],['k_1','first key'],['k_2','second key']],
  width0:[['d','key width'],['s','match score']],
  att9:[['Q','queries'],['K','keys'],['\\top','transpose']],
  batch2:[['X','inputs'],['G','returning slopes'],['\\nabla_W L','weight gradients']],
};

function tokens(math:string) {
  return math.replace(/\\(?:text|operatorname|begin|end)\{[^}]*\}/g,'').match(/\\[a-zA-Z]+|[^\s]/g)??[];
}
export function workingTerms(code:string,math:string){
  if(!keys[code])return;
  const elements=tokens(math);
  return keys[code].filter(([name])=>{
    const term=tokens(name);
    return elements.some((_,i)=>term.every((t,j)=>elements[i+j]===t));
  });
}
