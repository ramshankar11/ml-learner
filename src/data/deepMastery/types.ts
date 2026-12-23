export interface FormulaPiece {
  symbol: string;
  whyItIsHere: string;
  ifRemoved: string;
}

export interface DeepMasterySpec {
  lessonId: number;
  /** The exact naive question a learner actually wonders when staring at this formula */
  formulaQuestion: string;
  /** Piece-by-piece anatomy explaining what each symbol does and what breaks if removed */
  formulaPieces: FormulaPiece[];
  /** Concrete tiny numeric example you can verify in your head from scratch */
  workedExampleTitle: string;
  workedSteps: string[];
  /** Crisp 2–3 sentence answer you can speak confidently if someone quizzes you */
  sayOutLoud: string;
  /** #1 misconception students get wrong */
  misconception: { myth: string; truth: string };
  /** Direct thread connecting this foundation to modern AI (LLMs, Diffusion, RLHF, etc.) */
  modernAIBridge: string;
}
