# Playlist 4: Machine Learning (StatQuest — Josh Starmer)
Source: `http://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF`
Ingestion status: **106/106 video metadata items (IDs, exact titles, durations) ingested directly from YouTube (including continuation page for videos 101–106).** Raw YouTube caption tracks were **blocked** by YouTube (`LOGIN_REQUIRED: Sign in to confirm you're not a bot`); no official public transcript repo exists for StatQuest. Concepts below are mapped from the exact verified playlist video list and noted transparently.

### Grouped Inventory — IN SCOPE (Foundational ML & Core Neural Primitives)
- **ML Evaluation & Generalization (Videos 1–6, 23, 50):** Intro to ML, Cross Validation, Confusion Matrix, Sensitivity/Specificity/Precision/Recall, Bias & Variance, ROC & AUC, One-Hot / Label / Target Encoding.
- **Information Theory Basics (Videos 7–8):** Entropy (for data science), Mutual Information.
- **Linear & Logistic Models (Videos 9–22):** Least Squares, Linear & Multiple Regression, Design Matrices, Odds & Log-Odds, Logistic Regression + MLE + Deviance.
- **Regularization (Videos 25–28):** Ridge (L2), Lasso (L1), Elastic Net, Ridge vs Lasso geometry.
- **Geometry, Dimensionality & Similarity (Videos 30–32, 35, 37, 39–43, 71):** PCA, LDA, MDS/t-SNE (conceptual), K-means, Hierarchical clustering, DBSCAN, K-nearest neighbors, **Cosine Similarity**.
- **Probabilistic & Tree Foundations (Videos 44–49, 52–53):** Naive Bayes & Gaussian Naive Bayes, Decision Trees, Regression Trees, Pruning, Random Forests (bagging intuition).
- **Optimization & Chain Rule (Videos 55–57):** Chain Rule, **Gradient Descent**, **Stochastic Gradient Descent (SGD)**.
- **Margin Intuition (Videos 72–74):** SVM main ideas & kernel trick intuition (conceptual only, keeping it light).
- **Core Neural Building Blocks (Videos 76–85, 89, 95–96):** Essential Neural Networks (weights, bias, weighted sum), Backpropagation intuition & Chain Rule across parameters, **ReLU**, Multiple Inputs & Outputs (layers), **ArgMax & SoftMax + derivative**, **Cross Entropy + derivative**, **Word Embeddings intuition (vectors for meaning)**, **Tensors for Neural Networks**, **Essential Matrix Algebra for Neural Networks**.

### Explicitly EXCLUDED (Respecting the Strict Foundations-Only Scope Boundary)
- **Complex Deep/Frontier Architectures:** CNNs (#86), RNNs (#87), LSTMs (#88), Seq2Seq (#90), Full Attention & Transformer architectures (#91–94, #97). *(Note: Cosine similarity, dot products, Softmax, embeddings-as-vectors, and matrix multiplication are ALL taught as pure foundational bricks—just NOT full Transformer internals.)*
- **RL / RLHF Pipelines:** Reinforcement Learning & RLHF (#103–106).
- **Framework-Specific Coding Tutorials:** R demos, Python walkthroughs, PyTorch/Lightning tutorials (#21, #24, #29, #33–34, #38, #51, #54, #68, #75, #98–102).
- **Heavy Tree-Boosting Variants & Off-Topic:** AdaBoost/Gradient Boost/XGBoost/CatBoost deep math details (#58–70), Bam (#36), Troll 2 (#63), Precision/Recall song (#5). *(Decision tree + bagging/boosting *high-level* ensemble intuition can be one compact conceptual comparison if useful.)*

### Key Gaps Noted from Playlist 4 (for AI/ML Foundations)
- **Pre-Math Fluency (Variables, Functions, Sigma Notation `∑`, Product Notation `∏`, Sets, Piecewise & Exponents/Logs)** — zero-background learners need this *before* Linear Algebra or Statistics!
- **Vectors/Tensors Operations Details:** Element-wise (Hadamard `⊙`) product, Broadcasting, Transpose (`ᵀ`), Norms (`L1`/`L2`), and **Live Shape Tracking** (`(B, D_in) @ (D_in, D_out) → (B, D_out)`).
- **Multivariable Optimization Reality:** Partial derivatives, Gradient vector (`∇L`), Contour plots, **Learning Rate dynamics** (converge vs oscillate vs explode), **Momentum & Adaptive Steps (Adam intuition)**, Convex vs Non-convex / Saddle points, Batch vs Mini-batch vs Stochastic noise.
- **Numerical Stability & Practical Primitives:** Log-Sum-Exp trick (why Softmax subtracts `max(z)` so `exp(1000)` doesn't overflow to `NaN`!), **Floating-point overflow/underflow intuition**, **Feature Scaling / Standardization (z-score) & Normalization**, **Activation Functions landscape** (Linear vs Step vs Sigmoid vs Tanh vs ReLU vs GELU intuition — why linearity collapses!), **Vanishing/Exploding Gradients** (repeatedly multiplying small/large numbers), **Weight Initialization intuition** (keeping variance steady), **Dropout & Weight Decay intuition** as regularization, and **Layer Normalization / Batch Normalization** as simple mean-0, variance-1 rescaling (without tying it to a Transformer!).
- **Data Leakage & Train / Validation / Test Split Discipline** — fundamental practical ML literacy.
- **KL Divergence & Perplexity intuition** (built directly on top of Cross-Entropy & Entropy, staying 100% foundational).
