# First-principles learning audit

## Goal

Learn the mathematics and mechanisms of ML before implementing models in code. A learner should be able to explain what problem a concept solves, read its equations, calculate a small example, interpret the result, and identify its role in a real ML system.

## Findings (baseline: 9e39b91)

- The curriculum is broad (56 lessons in 8 phases). The existing guides, labs, algorithms, glossary, and deep mastery metadata are valuable and should remain available.
- The main problem is sequencing: `ConceptDeepDiveCard` starts with isolated formula pieces. The complete formula is often in the narrative's live `EquationUnfolder`, so it is possible to see fragments or numbers from a moving lab before knowing the full mathematical rule.
- Some lessons use metaphors where a learner needs a reproducible calculation. Lesson 50's live equations for K-means/KNN are mostly prose/vote summaries and the other two algorithms do not have full equations in that unfolding.
- Terms such as likelihood, posterior, rank, and entropy require definitions and assumptions; analogies alone do not explain why those operations are appropriate.
- The mobile layout placed the lab above the narrative, and the challenge options displayed explanatory feedback before the learner answered. This makes a passed quiz a weak proxy for understanding.
- Several existing explanations overgeneralized mathematical facts: convexity vs strict convexity, eigenvalue magnitude vs sign, MLE applicability, PCA variance vs predictive information, and probability vs calibration.

## Change

Every active lesson now begins with:

1. A specific problem and plain-language meaning of the concept's name.
2. Explicit prerequisite lesson buttons.
3. Whole equations rendered using KaTeX, with notation and purpose explained. Workflow concepts such as data splitting and tensor shape are identified as such, not presented as invented laws.
4. A repeatable fixed-input, by-hand calculation, with intermediate results.
5. Interpretation, limitations/assumptions and a concrete connection to ML.
6. A distinct self-check with a concealed worked answer (not automatically graded).
7. Access to the existing interactive lab and deeper material.

The fixed examples intentionally don't all match the initial lab settings. This distinguishes paper calculations from interactive experiments. Existing progress keys and lab implementations are unchanged; the "Quiz passed" label reflects what the existing progress system actually verifies.

## How to learn

A suggested through-line, in addition to the existing prerequisites:

- Lesson 2: what weights, biases and predictions mean.
- Lessons 7–14: many features and weighted sums together.
- Lessons 20–27: differentiating an error with respect to parameters.
- Lesson 29: scaling and the meaning of center/spread.
- Lessons 32–40: probability, likelihood, log-loss and softmax.
- Lessons 41–47: a full training loop, honest data split, fitting and optimizer updates.
- Lessons 51–55: neural layers, representations, backprop and gradient stability.
- Algorithms → Transformer: put those primitives together.

For conceptual mastery, reproduce the fixed examples without help, explain why each formula is needed, try the different-number self-check, and predict what will happen when changing one lab input. A quiz pass is not proof of comprehensive mastery.

## Validation and scope

Run `npm run lint`, `npm test`, and `npm run build`. Tests validate exact coverage of active lessons, prerequisite references, complete guide structure, and strict KaTeX parsing in addition to the project's original math tests. The examples and text need ongoing editorial review; tests cannot establish teaching effectiveness. This PR does not add a new architecture curriculum or require programming, and does not claim every subtopic in ML is exhausted. The algorithms lab and original detailed lessons remain available.

## Expanded end-to-end curriculum

The initial audit addressed the original eight phases. The follow-up extends the curriculum to 132 lessons across 18 phases, including 76 added lessons with independent numerical experiments and manually reviewed practice. The new phases cover the model families and modern AI topics listed in the repository README. All existing original lesson IDs and interactive labs remain; navigation, deep links and local progress now use the curriculum instead of a hard-coded limit of 56.

The final two lessons connect a tiny vocabulary softmax, cross-entropy, backpropagation and SGD in a hand-calculated update, then contrast supervised prediction, grounded retrieval and decision-making system design. The searchable study roadmap links every phase, includes math refreshers and has checkpoints for explaining concepts without notes.

The new sliders vary actual numeric quantities in toy equations, not arbitrary animation. The practice worksheet has concealed worked feedback and an explicit self-review action. It does not pretend to automatically grade free-text explanations. No coding is required of the learner. The aim is broad essential conceptual and mathematical readiness for practical implementation, rather than a guarantee of expertise or coverage of all future AI research.
