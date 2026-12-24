// Review routes are cross-references. Only prerequisites in curriculum.ts are dependency edges.
export const BLOCK_ROUTES: Record<string,number[]> = {
  dot:[10,11,82], linear:[13,15,53,81], square:[9,29,42,45], logexp:[4,6,40,104],
  grad:[22,26,54,57], nonlin:[51,60,74], residual:[55,76,85], eigen:[17,49,58,106],
  norm:[29,55,60], bayes:[32,50,121], info:[37,38,39,108], opt:[41,46,47,62,70],
};
export const MODERN_ROUTES: Record<string,number[]> = {
  'attention-flash':[81,82,83,111,125], 'rope-multimodal':[79,80,81,95,117],
  'lora-quant':[58,106,112,123], moe:[85,124], diffusion:[92,93,94],
  'rlhf-dpo':[100,107,108,109,127], 'rag-search':[114,115], 'scaling-reasoning':[44,87,119],
};
export const CHECK_ROUTES: Record<string,number[]> = {
  'vec-dot-cosine':[10,11], 'det-rank-lora':[17,58,106], 'eigen-pca':[19,49],
  'chain-backprop':[22,54,57], 'vanish-residual':[55,59,60,76], 'opt-adam':[46,47,61,62],
  'bayes-base':[32,48], 'entropy-ce-kl':[37,38], 'softmax-lse':[6,40,110],
  'bias-var-leak':[41,44,64], 'metrics-rare':[48,70], 'modern-transformer':[79,81,82,85,103,131],
};
export const DESIGN_ROUTES: Record<string,number[]> = {
  'Forecast a number':[41,42,67,129],
  'Answer from documents':[103,114,115,118],
  'Choose actions over time':[96,97,102,116],
};
