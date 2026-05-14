export function recipeKey(a, b) {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return `${lo}:${hi}`;
}

export const RECIPE_OUTPUT_BY_KEY = {
  "1:2": 10,
  "2:3": 11,
  "1:3": 12,
};