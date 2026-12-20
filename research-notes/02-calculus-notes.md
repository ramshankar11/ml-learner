# Playlist 2: Essence of Calculus (3Blue1Brown)
Source: `http://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr`
Transcript source: Official English transcripts from `3b1b/captions` (12/12 videos ingested verbatim in `research-notes/raw/02_calculus/`).

| # | Video ID | Title | Duration | Words | Core Concepts & Visual Intuition |
|---|---|---|---|---|---|
| 1 | `WUvTyaaNkzM` | The essence of calculus \| Ch 1 | 17:05 | 2,904 | Unwrapping circle rings into triangles to reveal area-slope duality; calculus as breaking curves into tiny straight pieces and adding them back up. |
| 2 | `9vKqVkMQHKk` | The paradox of the derivative \| Ch 2 | 16:50 | 2,917 | Instantaneous rate of change as the slope of a curve when zooming in (tiny nudge `dx` causes tiny nudge `df`); resolving the "0/0 at an instant" paradox. |
| 3 | `S0_qX4VJhMQ` | Derivative formulas through geometry \| Ch 3 | 17:34 | 3,108 | Visual nudges on squares/cubes/reciprocals/unit circle to derive power rule (`x²`, `x³`, `xⁿ`), `1/x`, and `sin/cos` derivatives without blind memorization. |
| 4 | `YG15m2VwSjA` | Visualizing the chain rule and product rule \| Ch 4 | 15:56 | 2,554 | Product rule (area changes on a rectangle); **Chain rule** as multiplying tiny nudge ratios along stacked number lines (the literal heartbeat of backpropagation!). |
| 5 | `m2MIpDrF7Es` | What's so special about Euler's number e? \| Ch 5 | 13:50 | 2,174 | Exponential growth where rate of change is proportional to current value; `eˣ` is the unique curve whose slope equals its height everywhere; natural log `ln(x)` inverse intuition. |
| 6 | `qb40J4N1G4k` | Implicit differentiation \| Ch 6 | 14:43 | 2,525 | Nudging both `x` and `y` on a constraint curve (`x² + y² = 25`) to see how coupled variables respond together. |
| 7 | `kfF40MiS7zA` | Limits \| Ch 7 | 18:24 | 3,076 | Formalizing "approaching arbitrarily close" (epsilon-delta intuition) so derivatives and continuous curves rest on solid ground; L'Hôpital's rule intuition. |
| 8 | `rfG8ce4nNh0` | Integration and the fundamental theorem \| Ch 8 | 20:46 | 3,363 | Area under a curve = accumulating tiny rectangles (`f(x) dx`); **Fundamental Theorem of Calculus**: the derivative of accumulated area recovers the height (vital for probability densities!). |
| 9 | `FnJqaIESC2s` | What does area have to do with slope? \| Ch 9 | 12:38 | 1,999 | Average value of a continuous curve = total area divided by width — connects directly to **expected value** and continuous probability distributions. |
| 10 | `BLkz5LGWIHw` | Higher order derivatives \| Ch 10 | 5:39 | 873 | Second derivative = curvature (how fast the slope itself is bending: bowl curving up vs hill curving down). Core intuition for **convexity, saddle points, and step sizes**! |
| 11 | `3d6DsjIBzJ4` | Taylor series \| Ch 11 | 22:20 | 3,521 | Approximating any smooth curve near a point using local value + slope + curvature (polynomials). Explains why local linear/quadratic approximations drive gradient descent & second-order intuition. |
| 12 | `CfW845LFOOE` | The other way to visualize derivatives \| Ch 12 | 12:00+ | (fetched) | Transformational view: derivative as local linear stretching factor of a number line mapping (bridges directly to Jacobian intuition later!). |

### Key Gaps Noted from Playlist 2 (for AI/ML Foundations)
- **Multivariable Calculus — Partial Derivatives & Gradients (`∂f/∂x`, `∇f`)**: Playlist 2 is strictly 1D single-variable calculus! Modern ML optimizes functions of *thousands* of parameters simultaneously. We must add **3D loss landscapes, partial derivatives (holding other knobs still), and the gradient arrow (steepest uphill/downhill)**!
- **Directional Derivatives & Level Curves (Contour Plots)**: Understanding why the gradient points perpendicular to contour rings and why narrow ravines cause gradient descent to zigzag.
- **Computational Graphs & Reverse-Mode Chain Rule (Backpropagation Primitive)**: Ch 4 gives 1D chain rule; learners need a tiny interactive 3-node arithmetic graph showing **forward pass → local slope → backward pass multiplying gradients** so "backprop" feels like grade-school arithmetic.
- **Logarithm Laws & Log-Loss Numerics (`log(a·b) = log a + log b`)**: Ch 5 introduces `eˣ`, but ML uses `ln` everywhere (turning tiny multiplied probabilities into clean negative sums and preventing numerical underflow).
- **Local Minima, Global Minima, Saddle Points & Convexity**: Only briefly implied via Ch 10 curvature; essential before gradient descent.
- **Numerical Gradient Checking (Finite Differences)** & **Exploding/Vanishing Gradients Intuition** (multiplying many slopes `<1` or `>1` along a chain).
