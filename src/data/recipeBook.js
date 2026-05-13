/**
 * Prepared recipe book — NOT aligned with the validator’s canonical table.
 * Candidates must fix key ordering, ids, and lookup to match real crafting outcomes.
 */

/** BUG: uses insertion order string, not sorted min:max with ":" separator. */
export function recipeKey(a, b) {
  return `${a}-${b}`;
}

/**
 * BUG: wrong output id for (1,2); missing one pair vs canonical simulator.
 * Canonical pairs (unordered): (1,2)->10, (2,3)->11, (1,3)->12
 */
export const RECIPE_OUTPUT_BY_KEY = {
  "1-2": 99,
  "2-3": 11,
  "1-3": 12,
};
