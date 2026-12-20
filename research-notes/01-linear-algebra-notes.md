# Playlist 1: Essence of Linear Algebra (3Blue1Brown)
Source: `http://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab`
Transcript source: Official English transcripts from `3b1b/captions` (16/16 videos ingested verbatim in `research-notes/raw/01_linear_algebra/`).

| # | Video ID | Title | Duration | Words | Core Concepts & Visual Intuition |
|---|---|---|---|---|---|
| 1 | `fNk_zzaMoSs` | Vectors \| Ch 1 | 9:52 | 1,793 | Three views of a vector (arrow in space, ordered list of numbers, abstract thing you can add/scale); vector addition (tip-to-tail) & scalar multiplication (stretching/flipping). |
| 2 | `k7RM-ot2NWY` | Linear combinations, span, and basis vectors \| Ch 2 | 9:59 | 1,655 | Coordinates as scalars multiplying basis vectors (`i-hat`, `j-hat`); linear combinations; span (all reachable points); linear dependence vs independence; basis definition. |
| 3 | `kYB8IZa5AuE` | Linear transformations and matrices \| Ch 3 | 10:59 | 1,810 | Functions mapping vectors to vectors with gridlines parallel and evenly spaced (origin fixed); a matrix's columns are literally where `i-hat` and `j-hat` land. |
| 4 | `XkY2DOUCWMU` | Matrix multiplication as composition \| Ch 4 | 10:04 | 1,653 | Multiplying two matrices = applying one transformation then another (read right-to-left); why `AB != BA`; tracking basis vectors gives the numeric rule. |
| 5 | `rHLEWRxRGiM` | Three-dimensional linear transformations \| Ch 5 | 4:46 | 691 | Extending matrices to 3D with `i-hat`, `j-hat`, `k-hat` landing spots forming columns of a 3×3 matrix; 3D composition. |
| 6 | `Ip3X9LOh2dk` | The determinant \| Ch 6 | 10:03 | 1,753 | Factor by which a transformation scales area (2D) or volume (3D); negative determinant = space flipped inside-out; determinant 0 = squished to lower dimension. |
| 7 | `uQhTuRlWMxw` | Inverse matrices, column space and null space \| Ch 7 | 12:09 | 1,991 | Solving `Ax = v` geometrically; inverse matrix undoes a transformation when det != 0; rank (output dimension), column space (all possible outputs), null space/kernel (vectors squished to zero). |
| 8 | `v8VSDg_WQlA` | Nonsquare matrices as transformations between dimensions \| Ch 8 | 4:27 | 729 | `m × n` matrices map `n`-D inputs into `m`-D outputs (e.g., 3×2 lifts a 2D plane into 3D space; 2×3 projects 3D down to 2D). Crucial foundation for neural layers & shape tracking! |
| 9 | `LyGKycYT2v0` | Dot products and duality \| Ch 9 | 14:12 | 2,333 | Geometric projection × length; sign shows alignment (same/perpendicular/opposite); duality between `1 × n` linear maps to the number line and dot products with a vector. |
| 10 | `eu6i7WJeinw` | Cross products \| Ch 10 | 8:54 | 1,515 | Signed parallelogram area (2D) and perpendicular vector with length = area (3D, right-hand rule). *(Low AI/ML core priority; optional side note)* |
| 11 | `BaM7OCEm3G0` | Cross products in the light of linear transformations \| Ch 11 | 13:10 | 2,103 | Duality connects 3D volume linear map to the cross product vector. *(Optional enrichment; not required for ML/LLM foundations)* |
| 12 | `jBsC34PxzoM` | Cramer's rule, explained geometrically \| Ch 12 | 12:12 | 2,131 | Solving linear systems via area ratios under transformation. *(Optional enrichment; not central to modern ML)* |
| 13 | `P2LTAUO1TdA` | Change of basis \| Ch 13 | 12:51 | 1,938 | Translating coordinates between two grid languages via `A` and `A⁻¹`; conjugating a transformation as `A⁻¹ M A` to express the same move in a different coordinate system. |
| 14 | `PFDu9oVAE-g` | Eigenvectors and eigenvalues \| Ch 14 | 17:16 | 2,573 | Vectors that stay on their own span during a transformation; eigenvalue = stretch factor; eigenbasis diagonalizes matrices for easy repeated application. (Direct bridge to PCA & covariance!) |
| 15 | `e50Bj7jn9IQ` | A quick trick for computing eigenvalues \| Ch 15 | 13:13 | 2,368 | Mean-product (trace/determinant) trick for 2×2 eigenvalues: `m ± sqrt(m² - p)`. |
| 16 | `TgKwz5Ikpc8` | Abstract vector spaces \| Ch 16 | 16:46 | 2,508 | Anything obeying vector addition & scaling axioms (arrows, lists, functions) behaves as a vector; framing math independently of coordinates. |

### Key Gaps Noted from Playlist 1 (for AI/ML Foundations)
- **Matrix Transpose (`Aᵀ`)** and outer products (`u vᵀ`) — heavily used in dot products, batch matrix ops, gradients, and PCA.
- **Vector Norms & Distances (`L1`, `L2`, Cosine Similarity, Euclidean Distance)** — dot product is taught, but length normalization, unit vectors, and angle-only similarity need explicit interactive lessons.
- **Batching / Higher-Rank Tensors (0D scalar → 1D vector → 2D matrix → 3D/4D tensor)** & **Broadcasting / Element-wise (Hadamard) vs. Matrix Multiplication** — essential so shapes never feel mysterious.
- **Orthogonality & Projections (least squares / subspace projection intuition)** — only touched briefly via dot product; critical for linear regression & PCA.
- **Positive Semi-Definite / Covariance Matrix & SVD intuition** (kept purely visual/foundational—why a matrix captures data spread & principal directions).
