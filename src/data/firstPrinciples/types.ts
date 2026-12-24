export interface Formula {
  /** Complete equation, rather than isolated symbols. */
  latex: string;
  /** Define symbols in words and explain what this equation measures or does. */
  read: string;
}
export interface FirstPrinciples {
  problem: string;
  name: string;
  formulas: Formula[];
  /** Ordered, fixed-input example: calculate before touching the interactive lab. */
  steps: string[];
  meaning: string;
  application: string;
  check: { question: string; answer: string };
}

export function lesson(
  problem: string, name: string, formulas: [string, string][],
  steps: string[], meaning: string, application: string,
  question: string, answer: string,
): FirstPrinciples {
  return { problem, name, formulas: formulas.map(([latex, read]) => ({ latex, read })),
    steps, meaning, application, check: { question, answer } };
}
