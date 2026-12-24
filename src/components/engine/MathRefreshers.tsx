import { Latex } from './Latex';

const refreshers = [
  { title: 'Numbers, signs, fractions and percentages', formula: String.raw`3-5=-2,\quad \frac34=0.75=75\%`,
    text: 'A negative value is below zero (or points in the opposite direction). A fraction a/b means divide a by b, with b≠0. Percent means per hundred. Example: 15 of 60 examples = 15÷60=.25=25%. A percentage-point change from 40% to 50% is 10 points; relative change is 25%.' },
  { title: 'Order of operations and rearranging algebra', formula: String.raw`2(x+3)=14\Rightarrow x+3=7\Rightarrow x=4`,
    text: 'Parentheses first, then powers, multiplication/division, addition/subtraction. An equation states two quantities are equal. To solve it, do the same reversible operation to both sides. Example: check x=4 by substituting 2(4+3)=14. A coefficient multiplies a variable; a constant does not change.' },
  { title: 'Squares, roots, exponents and logarithms', formula: String.raw`3^2=9,\quad \sqrt9=3,\quad 2^{-2}=1/4,\quad \log_2 8=3`,
    text: 'A positive square root asks which nonnegative value squares to the input. Exponents generalize repeated multiplication; logs undo positive-base exponentials. If a negative number is squared, the result is positive. The radical √ is not a second variable.' },
  { title: 'Units, angles and trigonometry', formula: String.raw`\sin\theta=\frac{opp}{hyp},\quad \cos\theta=\frac{adj}{hyp},\quad 180^\circ=\pi\text{ rad}`,
    text: 'In a right triangle, opposite/adjacent are relative to the chosen angle; hypotenuse is longest side. For sides 3,4,5 and angle opposite 3, sine=.6 and cosine=.8. Radians measure angle via arc length divided by radius; calculus trigonometric derivatives assume radians.' },
  { title: 'Indices, shapes, superscripts and operators', formula: String.raw`X_{ij},\quad W^T,\quad x^2,\quad \sum_{i=1}^3x_i`,
    text: 'Subscripts select an entry: Xᵢⱼ row i, column j. Superscript T is transpose, while numeric superscript is a power. Sigma means sum. If x=[2,3,4], sum=9. Shape (m×n) means m rows, n columns. The arrow ← in an optimizer means replace the old value with the new expression.' },
  { title: 'Variables, random variables and distributions', formula: String.raw`P(X=x),\quad E[X]=\sum_x xP(X=x)`,
    text: 'A random variable is a numeric rule applied to random outcomes; a distribution assigns their probabilities (or continuous density). Bernoulli has outcomes 0/1, categorical chooses one of several categories, binomial counts successes in independent equal-probability Bernoulli trials, Gaussian is a continuous bell-shaped density. Example: Bernoulli p=.3 has expected value .3, not an outcome .3.' },
  { title: 'Inputs versus parameters versus hyperparameters', formula: String.raw`\hat y=f_\theta(x),\quad \theta\leftarrow\theta-\eta\nabla_\theta L`,
    text: 'x is data supplied to the model. θ denotes learned weights/biases; η is a learning rate chosen by the training procedure (a hyperparameter, not usually learned by ordinary backprop). y-hat is prediction, y target, L loss. Activations are temporary values computed along the way; gradients are sensitivities. Training changes θ, inference normally does not.' },
];
export function MathRefreshers() {
  return <details className="rounded-xl border border-[#243249] bg-[#111724] p-4 space-y-3">
    <summary className="cursor-pointer font-semibold text-[#93C5FD]">Math refreshers: arithmetic, algebra, symbols and prerequisites</summary>
    <p className="text-sm text-[#94A3B8]">Review a section whenever its notation is unfamiliar. No programming required.</p>
    {refreshers.map(r=><details key={r.title} className="border-t border-[#26354E] pt-2">
      <summary className="cursor-pointer text-sm font-medium text-[#E2E8F0]">{r.title}</summary>
      <Latex math={r.formula} display />
      <p className="text-sm leading-relaxed text-[#CBD5E1]">{r.text}</p>
    </details>)}
  </details>;
}
