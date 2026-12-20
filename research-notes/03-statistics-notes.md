# Playlist 3: Statistics Fundamentals (StatQuest — Josh Starmer)
Source: `http://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9`
Ingestion status: **62/62 video metadata items (IDs, exact titles, durations) ingested directly from YouTube.** Raw YouTube caption tracks were **blocked** by YouTube (`LOGIN_REQUIRED: Sign in to confirm you're not a bot`) on the watch page / Innertube player API; no official public transcript repo exists for StatQuest. Concepts below are mapped from the exact verified playlist video list and noted transparently.

### Grouped Topic Inventory (62 Videos)

#### A. Describing Data & Core Distributions (Videos 1–7, 32–34, 46, 51–53, 62)
- Histograms (`qBigTkBLU6g`), Main Ideas behind Probability Distributions (`oI3hZJqXJuc`), Normal Distribution (`rzFX5NWojp0`), Mean/Median/Mode (`-14BImgVENA`), Exponential Distribution (`wtLQUjfomig`), Population vs Estimated Parameters (`vikkiwjQqfU`), Mean/Variance/Standard Deviation (`SzZ6GpcfoQY`), Bar Charts vs Pie Charts (`RiEZ_hEf96A`), Boxplots (`fHLhBnmwUM0`), **Logarithms (`VSi0Z04fWj0`)**, Sampling from a Distribution (`XLCWeSVzHUU`), Quantiles & Percentiles (`IFKQLDmRK0Y`), QQ plots (`okjYjClSjOg`), Quantile Normalization (`ecjN6Xpv6SE`), Why Dividing by N Underestimates Variance / Bessel's correction (`sHRBg6BhKjI`).

#### B. Models, Hypothesis Testing & Uncertainty (Videos 8–17, 25–31, 35, 48–50)
- What is a Mathematical Model (`yQhTtdq_y9M`), Hypothesis Testing & Null Hypothesis (`0oc49DyA3hU`), Alternative Hypotheses (`5koKb5B_YWo`), p-values & calculation (`vemZtEM63GY`, `JQc3yx0-Q9E`), Fisher's Exact / Hypergeometric (`udyAvvaMjfM`), p-hacking (`HDCOUXE3HMM`), FDR (`L3nlGfSyHV0`), Statistical Power & Power Analysis (`Rsc5znwR5FA`, `VX_M3tIyiYk`), Central Limit Theorem (`YAlJCEDH2uY`), Replicates & Effective Sample Size (`Exk0OoRG0PQ`, `67zCIqdeXpo`), SD vs Standard Error (`A82brFpdr9g`, `XNgt7F6FqDU`), Bootstrapping (`Xz0x-8-cgaQ`, `N4ZQQqyIf6k`), Confidence Intervals (`TqOeMYtOc1w`), Significance Thresholds, t-tests, One/Two-Tailed (`KEofcJ1tfkI`, `nnBJeb_I-q8`, `bsZGt-caXO4`).

#### C. Relationships, Probability & Bayes (Videos 18–24)
- Covariance (`qtaqvPAeEJY`), Pearson's Correlation (`xZ_z8KWkhXE`), Conditional Probabilities (`_IgyaD7vOOA`), **Bayes' Theorem (`9wCnvr7Xw4E`)**, Expected Values — Discrete & Continuous (`KLs_7b7SKi4`, `OSPr6G6Ka-U`), Binomial Distribution (`J8jNoF-K8E8`).

#### D. Regression & Linear Models (Videos 36–45)
- R-squared (`2AQKmw14mHM`), Essence of Linear Regression (`aFDOzpTeg0s`), Least Squares & Fitting a Line (`PaFPbb66DxQ`), Lowess/Loess (`Vf7oJ6z2LCc`), Linear Regression & Multiple Regression (`7ArmBVF2dCs`, `zITIFTsivN8`, R demos), Linear Models for t-tests/ANOVA (`NF5_btOaCig`), **Design Matrices (`CqLGvwi-5Pc`)**.

#### E. Likelihood, Odds & Log-Odds (Videos 54–60)
- Probability vs Likelihood (`pYxNSUDSFH4`), **Maximum Likelihood Estimation (MLE)** — Overview, Exponential, Binomial, Normal (`XepXtl9YKwc`, `p3T-_LMrvBc`, `4KKV9yZCoM4`, `Dn6b9fCIUpM`), **Odds & Log(Odds)** (`ARfXDSkQf1Y`), **Odds Ratios & Log(Odds Ratios)** (`8nm0G-1uJzA`).

*(Videos 47 & 61 are channel culture/personal stories: `Bam!!!`, `Frank Starmer Clearly Explained` — excluded from curriculum.)*

### Key Gaps Noted from Playlist 3 (for AI/ML Foundations)
- **Information Theory (Surprise, Entropy, Cross-Entropy, KL Divergence)** — completely absent from StatQuest Statistics Fundamentals, yet it is the #1 probability bridge to modern AI/LLM loss functions!
- **Joint vs Marginal vs Conditional Distributions & Law of Total Probability** — worth giving a crisp interactive 2D table/area visual before Bayes & Cross-Entropy.
- **Discrete Categorical / Softmax / Multinomial Distributions & Sampling (Temperature, Top-k, Top-p intuition)** — StatQuest covers Binomial & Normal, not turning arbitrary scores into multi-class probabilities or how sampling from a categorical distribution works.
- **i.i.d. Assumption & Law of Large Numbers (LLN)** — fundamental reason why training on shuffled batches and averaging losses works.
- **Signal vs Noise / Correlation ≠ Causation & Simpson's Paradox** — critical data-literacy intuition for avoiding spurious model patterns.
